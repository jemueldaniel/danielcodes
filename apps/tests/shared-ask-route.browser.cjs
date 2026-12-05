'use strict';
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');

const ROOT=path.resolve(__dirname,'..','..');
const liveWorker=require('../cloud-live/worker.mjs').default;
const prismWorker=require('../prism/worker.mjs').default;
const sqlite=new DatabaseSync(':memory:');
sqlite.exec('PRAGMA foreign_keys=ON;'+fs.readFileSync(path.join(ROOT,'apps/cloud-live/schema.sql'),'utf8'));
const DB={prepare(sql){const statement=sqlite.prepare(sql);return{bind(...args){return{
 async first(){return statement.get(...args)||null},
 async all(){return{results:statement.all(...args)}},
 async run(){const result=statement.run(...args);return{meta:{changes:result.changes}}}
}}}}};
const env={DB};
const mime=p=>({'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.pdf':'application/pdf','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}[path.extname(p)]||'application/octet-stream');
const counts={checks:0,errors:[]};
function check(value,label){assert.ok(value,label);counts.checks++;console.log('PASS',label)}
async function sendWorker(worker,req){return worker.fetch(req,env)}
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const pathname=url.pathname;
  if(pathname==='/assets/portrait.jpg'){
   const p=path.join(ROOT,'assets','portrait.jpg');res.writeHead(200,{'content-type':'image/jpeg'});res.end(fs.readFileSync(p));return;
  }
  if(pathname==='/api/chat/stream'&&req.method==='POST'){
   let body='';for await(const part of req)body+=part;
   const parsed=JSON.parse(body);if(!parsed.question)throw Error('Chat prompt missing');
   res.writeHead(200,{'content-type':'text/event-stream','cache-control':'no-store','access-control-allow-origin':'*'});
   res.end('data: '+JSON.stringify({type:'delta',text:'I can point you to the public Workflow Studio, Knowledge Lab and engineering proof.'})+'\n\n'+'data: '+JSON.stringify({type:'done',evidence:[{area:'Public portfolio'}]})+'\n\n');return;
  }
  if(pathname==='/apps/pay/'||pathname==='/apps/pay'){
   const body=fs.readFileSync(path.join(ROOT,'apps/pay/index.html'));res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(body);return;
  }
  if(pathname==='/apps/pay/ledger.mjs'){
   const body=fs.readFileSync(path.join(ROOT,'apps/pay/ledger.mjs'));res.writeHead(200,{'content-type':'application/javascript; charset=utf-8'});res.end(body);return;
  }
  if(pathname==='/resume/'||pathname==='/resume'){
   res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(fs.readFileSync(path.join(ROOT,'resume/index.html')));return;
  }
  if(pathname==='/cover-letter/'||pathname==='/cover-letter'){
   res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(fs.readFileSync(path.join(ROOT,'cover-letter/index.html')));return;
  }
  const headers=new Headers();
  for(const [k,v] of Object.entries(req.headers)){if(k==='host'||k==='connection'||k==='content-length')continue;if(Array.isArray(v))headers.set(k,v.join(', '));else if(v!==undefined)headers.set(k,String(v))}
  if(pathname.startsWith('/apps/api/'))headers.set('origin','https://jemueldaniel.website');
  const request=new Request('https://jemueldaniel.website'+req.url,{method:req.method,headers,...(['GET','HEAD'].includes(req.method)?{}:{body:await new Promise((resolve,reject)=>{const chunks=[];req.on('data',c=>chunks.push(c));req.on('end',()=>resolve(Buffer.concat(chunks)));req.on('error',reject)})})});
  const worker=pathname.startsWith('/apps/live/')||pathname.startsWith('/apps/api/')?liveWorker:prismWorker;
  const response=await sendWorker(worker,request);
  const out={};for(const [k,v] of response.headers)out[k]=v;
  res.writeHead(response.status,out);res.end(Buffer.from(await response.arrayBuffer()));
 }catch(error){res.writeHead(500,{'content-type':'text/plain'});res.end(String(error.stack||error))}
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'0.0.0.0',resolve));
 const origin='http://localhost:'+server.address().port;
 const executable=process.env.PLAYWRIGHT_EXECUTABLE||undefined;
 const browser=await chromium.launch({headless:true,...(executable?{executablePath:executable}:{}),args:['--no-first-run','--disable-extensions','--disable-background-networking']});
 try{
  for(const width of [320,390,768,1440]){
   const context=await browser.newContext({viewport:{width,height:920},reducedMotion:'reduce'});
   const page=await context.newPage();
   page.on('pageerror',e=>counts.errors.push(e.message));
   for(const route of ['/apps/live/','/apps/pay/','/resume/','/cover-letter/']){
    const response=await page.goto(origin+route,{waitUntil:'networkidle'});
    check(response.status()===200,route+' loads at '+width);
    await page.locator('#jd-popup-v9 .jd-launcher').waitFor({state:'visible',timeout:6000});
    check(await page.locator('#jd-popup-v9 .jd-panel').isHidden(),route+' popup starts closed at '+width);
    check((await page.locator('html').getAttribute('data-theme'))==='dark',route+' defaults dark at '+width);
    check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' has no horizontal overflow at '+width);
    const avatar=page.locator('#jd-popup-v9 .jd-launcher img');
    await avatar.evaluate(img=>img.decode());
    check(await avatar.evaluate(img=>img.naturalWidth>0&&getComputedStyle(img).filter==='none'),route+' portrait loads in natural color at '+width);
    await page.locator('#jd-popup-v9 .jd-launcher').click();
    check(await page.locator('#jd-popup-v9 .jd-panel').isVisible(),route+' opens nonmodal popup at '+width);
    check(await page.locator('#jd-popup-v9 [aria-modal="false"]').count()===1,route+' popup is explicitly nonmodal at '+width);
    check(await page.locator('#jd-popup-v9 textarea').evaluate(el=>document.activeElement===el),route+' focuses composer at '+width);
    const panel=await page.locator('#jd-popup-v9 .jd-panel').boundingBox();
    check(Boolean(panel&&panel.x>=0&&panel.x+panel.width<=width+1),route+' popup fits the viewport at '+width);
    await page.keyboard.press('Escape');
    check(await page.locator('#jd-popup-v9 .jd-panel').isHidden(),route+' closes with Escape at '+width);
    if(route==='/apps/pay/'){
      await page.locator('#from').selectOption('A');await page.locator('#to').selectOption('B');await page.locator('#amount').fill('125');
      await page.locator('#transfer-form button[type="submit"]').click();
      await page.waitForFunction(()=>document.querySelector('#balance-a')?.textContent==='875');
      check(await page.locator('#balance-b').innerText()==='1,125','Pay creates a balanced fictional transfer at '+width);
      await page.locator('#replay').click();
      check((await page.locator('#walletReceipt').innerText()).includes('safe replay'),'Pay replay does not create another debit at '+width);
    }
    if(route==='/apps/live/'&&width===390){
      await page.locator('#jd-popup-v9 .jd-launcher').click();
      await page.locator('#jd-popup-v9 textarea').fill('Tell me about Workflow Studio and the Knowledge Lab');
      await page.locator('#jd-popup-v9 .jd-send').click();
      await page.waitForFunction(()=>document.querySelector('#jd-popup-v9 .jd-messages')?.textContent.includes('real isolated guest'),null,{timeout:5000});
      check((await page.locator('#jd-popup-v9 .jd-messages').innerText()).includes('Workflow Studio'),'Ask Daniel answers a recruiter topic in context');
      await page.locator('#jd-popup-v9 .jd-close').click();

      await page.locator('#wf-save').click();
      await page.waitForFunction(()=>document.querySelector('#wf-status')?.textContent.toLowerCase().includes('saved'),null,{timeout:10000}).catch(async error=>{throw new Error('Workflow save failed: '+await page.locator('#wf-status').innerText()+'; session: '+await page.locator('#session-status').innerText()+'; '+error.message)});
      await page.locator('#wf-run').click();
      await page.waitForFunction(()=>document.querySelector('#wf-status')?.textContent.includes('Run persisted as'),null,{timeout:10000});
      check((await page.locator('#wf-output').innerText()).length>20,'Workflow Studio executes and returns a saved run result');
      await page.locator('#tab-knowledge').click();
      await page.locator('#doc-save').click();
      await page.waitForFunction(()=>document.querySelector('#doc-status')?.textContent.toLowerCase().includes('saved'),null,{timeout:10000}).catch(async error=>{throw new Error('Knowledge save failed: '+await page.locator('#doc-status').innerText()+'; session: '+await page.locator('#session-status').innerText()+'; '+error.message)});
      await page.locator('#search-run').click();
      await page.waitForFunction(()=>document.querySelector('#search-status')?.textContent.toLowerCase().includes('matched documents'),null,{timeout:10000});
      check((await page.locator('#search-results').innerText()).length>0,'Knowledge Lab saves and retrieves a document');
    }
   }
   await context.close();
  }
  check(counts.errors.length===0,'No uncaught page errors: '+JSON.stringify(counts.errors));
  console.log('TOTAL',counts.checks,'SHARED ASK / DARK PAGE BROWSER ASSERTIONS PASS');
 }finally{
  await browser.close();sqlite.close();await new Promise(resolve=>server.close(resolve));
 }
})().catch(error=>{console.error(error.stack||error);process.exitCode=1});

[executed on device: xlq (8633819c-ff4f-44f0-a467-a05503db33a9)]