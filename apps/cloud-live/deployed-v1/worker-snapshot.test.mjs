import {test} from 'node:test';
import assert from 'node:assert/strict';
import deployed from './worker.mjs';

const origin='https://jemueldaniel.website';
const request=(path,method='GET')=>deployed.fetch(new Request(origin+path,{method}));

test('recovered production V1 serves its exact UI module pair without database access',async()=>{
  const page=await request('/apps/live/');
  assert.equal(page.status,200);
  assert.match(page.headers.get('content-type'),/text\/html/);
  assert.equal(page.headers.get('x-content-type-options'),'nosniff');
  assert.match(page.headers.get('content-security-policy'),/default-src 'self'/);
  const html=await page.text();
  assert.match(html,/Workflow \+ Knowledge Lab/);
  assert.match(html,/id="wf-save"/);
  assert.match(html,/id="doc-title"/);
  assert.match(html,/\/apps\/live\/app\.js/);

  const script=await request('/apps/live/app.js');
  assert.equal(script.status,200);
  assert.match(script.headers.get('content-type'),/application\/javascript/);
  const js=await script.text();
  assert.ok(js.length>5000);
  assert.match(js,/\/apps\/api/);
});

test('recovered production V1 rejects unexpected paths and unsupported methods',async()=>{
  const outside=await request('/private/');
  assert.equal(outside.status,404);
  assert.deepEqual(await outside.json(),{ok:false,error:'NOT_FOUND'});

  const unknown=await request('/apps/unknown/');
  assert.equal(unknown.status,404);
  assert.deepEqual(await unknown.json(),{ok:false,error:'NOT_FOUND'});

  const put=await request('/apps/live/','PATCH');
  assert.equal(put.status,405);
  assert.equal(put.headers.get('content-type'),'application/json; charset=utf-8');
  assert.deepEqual(await put.json(),{ok:false,error:'METHOD_NOT_ALLOWED'});
});
