import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import worker from './worker.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const canonical=await readFile(path.join(here,'response-compare-v9.js'),'utf8');
const workerSource=await readFile(path.join(here,'worker.mjs'),'utf8');
const get=async pathname=>worker.fetch(new Request('https://jemueldaniel.website'+pathname));

test('Workbench V9 serves the canonical response comparison module from the same origin',async()=>{
 const page=await get('/apps/workbench/');
 assert.equal(page.status,200);
 const html=await page.text();
 assert.match(html,/<script src="\/apps\/workbench\/response-compare\.js" defer><\/script>/);
 assert.match(html,/id="wbExplorer"/);
 assert.match(canonical,/compareButton\.id = 'wbCompareButton'/);
 assert.match(canonical,/title\.id = 'wbCompareTitle'/);
 assert.doesNotMatch(html,/aria-modal="true"/);

 const response=await get('/apps/workbench/response-compare.js');
 assert.equal(response.status,200);
 assert.match(response.headers.get('content-type'),/javascript/);
 assert.equal(await response.text(),canonical);

 const embedded=workerSource.match(/const WB_RESPONSE_COMPARE_CLIENT=("(?:\\.|[^"\\])*");/s);
 assert.ok(embedded,'generated Worker comparison source exists');
 assert.equal(JSON.parse(embedded[1]),canonical,'generated Worker bytes are synchronized with canonical source');
});

test('Workbench V9 comparison is bounded, tab-memory-only, and avoids HTML execution sinks',async()=>{
 assert.match(canonical,/MAX_RESPONSE_CHARS = 65536/);
 assert.match(canonical,/MAX_FIELDS = 64/);
 assert.match(canonical,/MAX_DEPTH = 6/);
 assert.match(canonical,/MAX_RENDERED_CHANGES = 48/);
 assert.match(canonical,/new MutationObserver\(scheduleInspection\)\.observe\(document\.body/);
 assert.match(canonical,/const outputNode = byId\('output'\)/);
 assert.match(canonical,/const statusNode = byId\('http-status'\)/);
 assert.match(canonical,/const summaryNode = byId\('request-summary'\)/);
 assert.match(canonical,/Two confirmed JSON responses/);
 assert.match(canonical,/transport outcome is unconfirmed/i);
 assert.match(canonical,/if \(\/Pending\/\.test\(statusText\)\)/);
 assert.match(canonical,/HTTP\\s\+\[1-5\]\\d\\d/);
 assert.match(canonical,/last two confirmed responses remain available/);
 assert.doesNotMatch(canonical,/\binnerHTML\b/);
 assert.doesNotMatch(canonical,/\beval\s*\(|new Function\s*\(/);
 assert.doesNotMatch(canonical,/localStorage|sessionStorage|indexedDB/);
});

test('Workbench V9 route keeps the Worker GET-only and rejects unexpected paths',async()=>{
 const post=await worker.fetch(new Request('https://jemueldaniel.website/apps/workbench/response-compare.js',{method:'POST'}));
 assert.equal(post.status,405);
 assert.equal(post.headers.get('allow'),'GET');
 assert.equal((await get('/apps/workbench/not-allowed')).status,404);
 assert.equal((await get('/apps/workbench/health')).status,200);
});
