'use strict';
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'C:/Users/xlqxl/node_modules/playwright-core');

(async()=>{
 const worker=(await import('./worker.mjs')).default;
 const server=http.createServer(async(req,res)=>{
  try{
   if(req.url==='/assets/portrait.jpg'){
    res.writeHead(200,{'content-type':'image/jpeg'});
    res.end(await fs.readFile(path.join(__dirname,'../../assets/portrait.jpg')));
    return;
   }
   const response=await worker.fetch(new Request('http://127.0.0.1'+req.url,{method:req.method}));
   res.writeHead(response.status,Object.fromEntries(response.headers));
   res.end(Buffer.from(await response.arrayBuffer()));
  }catch(error){res.writeHead(500);res.end(error.stack)}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_EXECUTABLE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args:['--no-first-run','--disable-extensions']});
 let checks=0;
 const errors=[];
 function pass(ok,label){assert.ok(ok,label);checks++;console.log('PASS',label)}
 try{
  for(const width of [320,360,390,430,768,1024,1280,1440,1920]){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
   const page=await context.newPage();
   page.on('pageerror',error=>errors.push({width,message:error.message}));
   await page.goto(origin+'/apps/workbench/',{waitUntil:'networkidle'});
   const theme=await page.evaluate(()=>{
    const root=document.documentElement;
    const styles=[...document.querySelectorAll('style')].map(node=>node.textContent||'').join('\\n');
    return {
     meta:document.querySelector('meta[name="color-scheme"]')?.content||'',
     scheme:getComputedStyle(root).colorScheme,
     background:getComputedStyle(document.body).backgroundColor,
     backgroundToken:getComputedStyle(root).getPropertyValue('--bg').trim(),
     accent:getComputedStyle(root).getPropertyValue('--accent').trim(),
     styles
    };
   });
   pass(theme.meta==='dark','First-render color-scheme metadata is dark at '+width);
   pass(theme.scheme==='dark','Computed browser color scheme is dark at '+width);
   pass(theme.background==='rgb(11, 17, 25)'&&theme.backgroundToken==='#0b1119','Workbench canvas computes to the dark navy token at '+width);
   pass(theme.accent==='#9ecbff','Ice-blue accent token is active at '+width);
   pass(!theme.styles.includes('prefers-color-scheme:dark'),'No OS-dependent palette override remains at '+width);
   pass(await page.locator('#wbCompareButton').count()===1,'Response comparison control exists at '+width);
   pass(await page.locator('#wbCompareButton').isDisabled(),'Comparison waits for two confirmed JSON responses at '+width);
   pass(await page.locator('#wbCompareState').innerText()==='Waiting for two confirmed JSON responses.','Initial empty state is explicit at '+width);
   pass(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No horizontal overflow at '+width);

   await page.evaluate(()=>{
    document.getElementById('wbRequestCount').textContent='1';
    document.getElementById('output').textContent=JSON.stringify({workflow:{id:'workflow-1',revision:1},removed:'old value',stable:true});
    document.getElementById('http-status').textContent='HTTP 200';
    document.getElementById('request-summary').textContent='POST /apps/api/session | 17ms client-observed | UI fixture one';
   });
   await page.waitForFunction(()=>document.getElementById('wbCompareState')?.textContent.includes('One confirmed JSON response'));
   pass(await page.locator('#wbCompareButton').isDisabled(),'One response cannot be compared at '+width);

   await page.evaluate(()=>{
    document.getElementById('http-status').textContent='Pending';
    document.getElementById('request-summary').textContent='POST /apps/api/workflows | pending';
   });
   await page.waitForFunction(()=>document.getElementById('wbCompareState')?.textContent.includes('new request is in progress'));
   pass(await page.locator('#wbCompareButton').isDisabled(),'Pending second request retains one confirmed response without enabling comparison at '+width);

   await page.evaluate(()=>{
    document.getElementById('wbRequestCount').textContent='2';
    const output=document.createElement('pre');
    output.id='output';
    output.textContent=JSON.stringify({workflow:{id:'workflow-1',revision:2},added:'<img src=x onerror=alert(1)>',stable:true});
    document.getElementById('output').replaceWith(output);
    const status=document.createElement('span');
    status.id='http-status';
    status.textContent='HTTP 201';
    document.getElementById('http-status').replaceWith(status);
    const summary=document.createElement('p');
    summary.id='request-summary';
    summary.textContent='POST /apps/api/workflows | 28ms client-observed | UI fixture two';
    document.getElementById('request-summary').replaceWith(summary);
   });
   await page.waitForFunction(()=>document.getElementById('wbCompareButton')?.disabled===false);
   pass(await page.locator('#wbCompareButton').isEnabled(),'Second confirmed JSON response enables comparison at '+width);
   await page.locator('#wbCompareButton').click();
   await page.waitForFunction(()=>document.getElementById('wbCompareState')?.textContent.includes('3 field differences'));
   const state=await page.locator('#wbCompareState').innerText();
   pass(state.includes('3 field differences'),'Three genuine path differences are summarized at '+width);
   pass(await page.locator('#wbCompareChanges li').count()===3,'Each path difference has a row at '+width);
   const paths=await page.locator('#wbCompareChanges').innerText();
   pass(paths.includes('$.added')&&paths.includes('$.removed')&&paths.includes('$.workflow.revision'),'Added, removed and changed JSON paths are identified at '+width);
   pass(await page.locator('#wbCompareChanges img').count()===0,'Untrusted JSON values stay text-only in the diff at '+width);
   pass((await page.locator('#wbCompareSource').innerText()).includes('/apps/api/session')&&(await page.locator('#wbCompareSource').innerText()).includes('/apps/api/workflows'),'Comparison names the two observed operations at '+width);

   await page.evaluate(()=>{
    document.getElementById('output').textContent='Transport outcome unknown';
    document.getElementById('http-status').textContent='Unknown';
    document.getElementById('request-summary').textContent='No confirmed HTTP response';
   });
   await page.waitForFunction(()=>document.getElementById('wbCompareButton')?.disabled===true&&document.getElementById('wbCompareState')?.textContent.includes('unconfirmed'));
   pass(await page.locator('#wbCompareChanges li').count()===0,'Unconfirmed transport clears prior comparison evidence at '+width);
   pass(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Comparison preserves viewport fit after reset at '+width);
   await context.close();
  }
  pass(errors.length===0,'No uncaught browser errors '+JSON.stringify(errors));
  console.log('TOTAL',checks,'BROWSER_CHECKS_PASS');
 }finally{
  await browser.close();
  await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()));
 }
})().catch(error=>{console.error(error.stack);process.exitCode=1});
