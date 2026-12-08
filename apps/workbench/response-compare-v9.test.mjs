import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import worker from './worker.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const normalizeEol=text=>text.replace(/\r\n/g,'\n');
const canonical=normalizeEol(await readFile(path.join(here,'response-compare-v9.js'),'utf8'));
const workerSource=normalizeEol(await readFile(path.join(here,'worker.mjs'),'utf8'));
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
 assert.equal(normalizeEol(await response.text()),canonical);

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

test('Workbench V10 theme is dark-first, monochrome and ice-blue without OS light-mode dependence',async()=>{
 const page=await get('/apps/workbench/');
 assert.equal(page.status,200);
 const html=await page.text();
 assert.match(html,/<meta name="color-scheme" content="dark">/);
 assert.match(html,/:root\{color-scheme:dark;[^}]*--bg:#0b1119;[^}]*--fg:#eef4fb;[^}]*--panel:#121b27;[^}]*--edge:#2b3b4f;[^}]*--sub:#1a2635;[^}]*--accent:#9ecbff;[^}]*--muted:#a7b8cc/);
 assert.doesNotMatch(html,/prefers-color-scheme\s*:\s*dark/i,'The initial palette must not depend on the visitor OS theme');
 assert.doesNotMatch(html,/#806448|#cbb398|#f6f5f0|#232521/i,'The old warm/light palette must not be emitted');
 const css=html.match(/<style>([\s\S]*?)<\/style>/)?.[1]||'';
 assert.ok(css.length>1000,'The first-party page theme is present in the emitted HTML');
 assert.match(css,/color-scheme:dark/);
 assert.match(css,/--accent:#9ecbff/);
});


test('Workbench V10 final theme wins over the legacy cascade',async()=>{
 const page=await get('/apps/workbench/');
 assert.equal(page.status,200);
 const html=await page.text();
 const root=html.indexOf('<html lang="en" id="wbV10Root">');
 const legacy=html.indexOf('id="workbench-dark-stage"');
 const finalTheme=html.indexOf('id="wb-v10-theme-final"');
 assert.ok(root>=0,'Workbench root has a stable V10 theme scope');
 assert.ok(legacy>=0,'Legacy style layer remains accounted for');
 assert.ok(finalTheme>legacy,'Final V10 theme is emitted after legacy Workbench styles');
 const css=html.slice(finalTheme,html.indexOf('</style>',finalTheme));
 assert.match(css,/html#wbV10Root\s*\{[\s\S]*--bg:#0b1119!important/);
 assert.match(css,/--accent:#9ecbff!important/);
 assert.match(css,/html#wbV10Root body[\s\S]*background-color:#0b1119!important/);
 assert.match(css,/html#wbV10Root \.panel[\s\S]*background:#121b27!important/);
 assert.match(css,/html#wbV10Root \.wb-ask-circle img[\s\S]*filter:none!important/);
});
