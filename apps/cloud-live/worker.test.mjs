import {test,beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import handler from './worker.mjs';

function env(){
 const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON;'+readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
 const wrap=sql=>{
  const st=sqlite.prepare(sql);
  return {bind(...args){return {async first(){return st.get(...args)||null},async all(){return {results:st.all(...args)}},async run(){const meta=st.run(...args);return {meta:{changes:meta.changes}}}}}}
 };
 return {DB:{prepare:wrap},sqlite};
}
const BASE='https://jemueldaniel.website';
const req=(path,method='GET',b,cookie,origin=BASE)=>new Request(BASE+path,{method,headers:{...(b!==undefined?{'content-type':'application/json','x-workform-csrf':'1','origin':origin}:{}),...(cookie?{'cookie':cookie}:{})},...(b!==undefined?{body:JSON.stringify(b)}:{})});
async function call(e,path,m='GET',b,cookie,origin=BASE){const r=await handler.fetch(req(path,m,b,cookie,origin),e);let json=null;if((r.headers.get('content-type')||'').includes('json'))json=await r.json();return {status:r.status,json,cookie:r.headers.get('set-cookie')?.split(';')[0]||''};}
async function guest(e){const r=await call(e,'/apps/api/session','POST',{});assert.equal(r.status,201);return {cookie:r.cookie,workspace:r.json.workspaceId}}
function uuid(){return crypto.randomUUID()}
test('real Worker UI and health require D1 and preserve content safety',async()=>{const e=env();const health=await call(e,'/apps/api/health');assert.equal(health.status,200);assert.equal(health.json.databaseReady,true);const html=await handler.fetch(req('/apps/live/'),e);assert.equal(html.status,200);const markup=await html.text();assert.match(markup,/Daniel Workflow Studio/);assert.match(markup,/data-theme=\"dark\"/);assert.match(markup,/<button class=\"pill\" id=\"theme\" type=\"button\" aria-pressed=\"true\">Light mode<\/button>/);assert.match(markup,/ui-20261011\/chat-widget-v9\.js/);assert.doesNotMatch(markup,/aria-modal=\"true\"|<dialog\b|modal-backdrop|overlay-backdrop/i);const js=await handler.fetch(req('/apps/live/app.js'),e);assert.equal(js.status,200);assert.match(js.headers.get('content-security-policy'),/connect-src 'self'/);assert.equal((await handler.fetch(req('/apps/not-real'),e)).status,404);});
test('CSRF, guest cookie, isolation, reset and expiry',async()=>{const e=env();assert.equal((await call(e,'/apps/api/session','POST',{},null,'https://evil.test')).status,403);assert.equal((await call(e,'/apps/api/workflows')).status,401);const a=await guest(e),b=await guest(e);assert.notEqual(a.cookie,b.cookie);assert.notEqual(a.workspace,b.workspace);assert.equal((await call(e,'/apps/api/session','GET',undefined,a.cookie)).json.workspaceId,a.workspace);const deleted=await call(e,'/apps/api/reset','POST',{confirm:'DELETE MY GUEST WORKSPACE'},a.cookie);assert.equal(deleted.status,200);assert.equal((await call(e,'/apps/api/session','GET',undefined,a.cookie)).status,401);assert.equal((await call(e,'/apps/api/session','GET',undefined,b.cookie)).status,200);});
test('workflow graph save update stale fence run receipt and deterministic replay',async()=>{const e=env(),g=await guest(e),operation=uuid();const input={operationId:operation,name:'Test flow',input:' Alpha beta beta ',steps:['normalize','keywords','word_count','sha256']};const first=await call(e,'/apps/api/workflows','POST',input,g.cookie);assert.equal(first.status,201);assert.equal(first.json.workflow.revision,1);const replay=await call(e,'/apps/api/workflows','POST',input,g.cookie);assert.equal(replay.json.replayed,true);const workflowId=first.json.workflow.id;const runId=uuid();const started=await call(e,'/apps/api/runs','POST',{workflowId,operationId:runId},g.cookie);assert.equal(started.status,201);assert.equal(started.json.run.output.steps[1].output[0].word,'beta');const run=await call(e,'/apps/api/runs/'+started.json.run.id,'GET',undefined,g.cookie);assert.deepEqual(run.json.run,started.json.run);const again=await call(e,'/apps/api/runs','POST',{workflowId,operationId:runId},g.cookie);assert.equal(again.json.replayed,true);const revised=await call(e,'/apps/api/workflows','POST',{id:workflowId,expectedRevision:1,operationId:uuid(),name:'Rev 2',input:'hello',steps:['normalize']},g.cookie);assert.equal(revised.status,200);assert.equal(revised.json.workflow.revision,2);const stale=await call(e,'/apps/api/workflows','POST',{id:workflowId,expectedRevision:1,operationId:uuid(),name:'Stale',input:'hello',steps:['normalize']},g.cookie);assert.equal(stale.status,409);});
test('workflow run to persistent Knowledge doc to Unicode retrieval and saved evaluation',async()=>{const e=env(),g=await guest(e);const wf=await call(e,'/apps/api/workflows','POST',{operationId:uuid(),name:'Translate',input:'Greek λογική and multilingual evidence. Evidence matters.',steps:['normalize','keywords']},g.cookie);const run=await call(e,'/apps/api/runs','POST',{operationId:uuid(),workflowId:wf.json.workflow.id},g.cookie);const dr=await call(e,'/apps/api/documents','POST',{operationId:uuid(),sourceRunId:run.json.run.id,title:'Imported evidence'},g.cookie);const doc=dr.json.document;const actual=await call(e,'/apps/api/documents/'+doc.id,'GET',undefined,g.cookie);assert.match(actual.json.document.text,/λογική/);const search=await call(e,'/apps/api/search?q='+encodeURIComponent('λογική'), 'GET',undefined,g.cookie);assert.equal(search.status,200);assert.equal(search.json.results[0].documentId,doc.id);assert.match(search.json.results[0].passage.text,/λογική/);const eval1=await call(e,'/apps/api/evaluations','POST',{operationId:uuid(),cases:[{query:'λογική',expectedDocumentId:doc.id}]},g.cookie);assert.equal(eval1.json.evaluation.accuracy,100);const saved=await call(e,'/apps/api/evaluations','GET',undefined,g.cookie);assert.equal(saved.json.evaluations.length,1);});
test('cannot read another workspace workflow run documents or evaluations',async()=>{const e=env(),a=await guest(e),b=await guest(e);const wf=await call(e,'/apps/api/workflows','POST',{operationId:uuid(),name:'private',input:'secret document',steps:['sha256']},a.cookie);assert.equal((await call(e,'/apps/api/workflows','GET',undefined,b.cookie)).json.workflows.length,0);const run=await call(e,'/apps/api/runs','POST',{operationId:uuid(),workflowId:wf.json.workflow.id},a.cookie);assert.equal((await call(e,'/apps/api/runs/'+run.json.run.id,'GET',undefined,b.cookie)).status,404);const doc=await call(e,'/apps/api/documents','POST',{operationId:uuid(),title:'Secret',text:'sensitive source'},a.cookie);assert.equal((await call(e,'/apps/api/documents/'+doc.json.document.id,'GET',undefined,b.cookie)).status,404);assert.equal((await call(e,'/apps/api/search?q=sensitive','GET',undefined,b.cookie)).json.results.length,0);});
test('reject unsupported steps and long input',async()=>{const e=env(),g=await guest(e);for(const b of [{name:'Bad',input:'hi',steps:['eval']},{name:'Bad',input:'hi',steps:Array(9).fill('normalize')},{name:'Bad',input:'a'.repeat(2001),steps:['normalize']}]){const r=await call(e,'/apps/api/workflows','POST',{operationId:uuid(),...b},g.cookie);assert.equal(r.status,422)} });

test('run replay remains idempotent after workflow revision and rejects another workflow',async()=>{
 const e=env(),g=await guest(e);
 const created=await call(e,'/apps/api/workflows','POST',{operationId:uuid(),name:'Replay case',input:'old original source',steps:['normalize','sha256']},g.cookie);
 assert.equal(created.status,201);
 const workflowId=created.json.workflow.id,operationId=uuid();
 const first=await call(e,'/apps/api/runs','POST',{workflowId,operationId},g.cookie);
 assert.equal(first.status,201);
 const edited=await call(e,'/apps/api/workflows','POST',{id:workflowId,expectedRevision:1,operationId:uuid(),name:'Replay case revised',input:'new source text',steps:['lowercase']},g.cookie);
 assert.equal(edited.status,200);
 const replay=await call(e,'/apps/api/runs','POST',{workflowId,operationId},g.cookie);
 assert.equal(replay.status,200);
 assert.equal(replay.json.replayed,true);
 assert.deepEqual(replay.json.run,first.json.run);
 const other=await call(e,'/apps/api/workflows','POST',{operationId:uuid(),name:'Unrelated',input:'third source text',steps:['sha256']},g.cookie);
 const conflict=await call(e,'/apps/api/runs','POST',{workflowId:other.json.workflow.id,operationId},g.cookie);
 assert.equal(conflict.status,409);
 assert.equal(conflict.json.error,'OPERATION_CONFLICT');
});


test('HTML and JSON responses ship strict same-origin security headers',async()=>{
 const e=env();
 const html=await handler.fetch(req('/apps/live/'),e);
 assert.equal(html.status,200);
 const htmlPolicy=html.headers.get('content-security-policy')||'';
 assert.match(htmlPolicy,/default-src 'self'/);
 assert.match(htmlPolicy,/form-action 'self'/);
 assert.match(htmlPolicy,/frame-ancestors 'none'/);
 assert.equal(html.headers.get('x-content-type-options'),'nosniff');
 const api=await handler.fetch(req('/apps/api/health'),e);
 const apiPolicy=api.headers.get('content-security-policy')||'';
 assert.match(apiPolicy,/default-src 'none'/);
 assert.equal(api.headers.get('cross-origin-resource-policy'),'same-origin');
 assert.equal(api.headers.get('permissions-policy'),'camera=(), microphone=(), geolocation=()');
 assert.equal(api.headers.get('cache-control'),'no-store');
});

test('request body reader stops at 10 KB without trusting Content-Length',async()=>{
 const e=env(),g=await guest(e);let cancelled=false;
 const stream=new ReadableStream({
  start(controller){controller.enqueue(new Uint8Array(6000));controller.enqueue(new Uint8Array(6000));},
  cancel(){cancelled=true;}
 });
 const request=new Request(BASE+'/apps/api/workflows',{
  method:'POST',
  headers:{'content-type':'application/json','origin':BASE,'x-workform-csrf':'1','cookie':g.cookie},
  body:stream,
  duplex:'half'
 });
 const response=await handler.fetch(request,e);
 assert.equal(response.status,413);
 assert.equal((await response.json()).error,'BODY_TOO_LARGE');
 assert.equal(cancelled,true);
});
