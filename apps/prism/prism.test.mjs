import { test } from 'node:test';
import assert from 'node:assert/strict';
import prism from './worker.mjs';
import microapps from './microapps-worker.mjs';

const origin = 'https://jemueldaniel.website';
const get = (worker, path, method='GET') =>
  worker.fetch(new Request(origin+path, {method}));
const ids = html => [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const unique = html => {
  const values = ids(html);
  assert.equal(values.length, new Set(values).size, 'Duplicate HTML element IDs');
};
const read = async (worker, path) => {
  const response = await get(worker, path);
  assert.equal(response.status, 200, path);
  return response.text();
};

test('homepage prioritizes Ask Daniel and preserves original portfolio essentials', async () => {
  const html = await read(prism, '/');
  unique(html);
  assert.match(html, /id="topAskDaniel"/);
  assert.match(html, /function openJDChat\(\)/);
  assert.ok(html.includes("location.hash==='#ask'"));
  assert.match(html, /href="\/resume"/);
  assert.match(html, /href="\/cover-letter"/);
  assert.equal((html.match(/class="cap case-study"/g) || []).length, 5);
  assert.ok(html.includes('prefers-reduced-motion'));
});

test('recruiter application navigator is visible and its evidence cards are rendered outside the hidden assistant', async () => {
  const html = await read(prism, '/');
  const nav = html.indexOf('id="jdDemoNavigator"');
  const mainStart = html.indexOf('<main');
  const mainEnd = html.indexOf('</main>', mainStart);
  const showcase = html.indexOf('<section class="hp-app-showcase"');
  const results = html.indexOf('id="jdDemoResults"', nav);
  const hiddenAssistant = html.indexOf('<section class="mono-assistant"');
  assert.ok(nav > mainStart && nav < showcase && showcase < mainEnd, 'Navigator is placed in visible main content before the app showcase');
  assert.ok(results > nav && results < showcase, 'Navigator has a dedicated visible result region');
  let insideHiddenAssistant = false;
  if (hiddenAssistant >= 0 && hiddenAssistant < nav) {
    const sectionTags = /<\/?section\b[^>]*>/gi;
    sectionTags.lastIndex = hiddenAssistant;
    let depth = 0;
    let token;
    while ((token = sectionTags.exec(html)) && token.index < nav) {
      if (token[0].startsWith('</')) depth -= 1;
      else depth += 1;
    }
    insideHiddenAssistant = depth > 0;
  }
  assert.equal(insideHiddenAssistant, false, 'Navigator is not nested in the hidden assistant section');
  assert.match(html, /messages=document\.getElementById\('jdDemoResults'\)/, 'Evidence cards append to the visible result region');
  assert.match(html, /messages\.replaceChildren\(card\)/, 'Selecting another app replaces stale evidence results');
  assert.match(html, /open\.focus\(\{preventScroll:true\}\)/, 'The actual app destination receives focus after selection');
});

test('catalog exposes ten distinct visuals and exactly scoped statuses', async () => {
  const html = await read(prism, '/apps/');
  unique(html);
  assert.equal((html.match(/class="card" data-stage/g) || []).length, 10);
  assert.equal((html.match(/class="app-art /g) || []).length, 10);
  assert.equal((html.match(/data-stage="live"/g) || []).length, 4);
  assert.equal((html.match(/data-stage="local"/g) || []).length, 6);
  assert.equal((html.match(/data-stage="pending"/g) || []).length, 0);
  for (const path of [
    '/apps/live/#workflow','/apps/live/#knowledge','/apps/agent/',
    '/apps/social/','/apps/pay/','/apps/workbench/',
    '/apps/code/','/apps/contract/','/apps/interface/','/apps/project/'
  ]) assert.ok(html.includes('href="'+path+'"'), 'Missing '+path);
  assert.match(html, /id="appSearch"/);
  assert.match(html, /href="\/#ask"/);
});

test('each independent app page is semantically complete and honest', async () => {
  for (const slug of ['code','project','interface','social','contract']) {
    const html = await read(microapps, '/apps/'+slug+'/');
    unique(html);
    assert.match(html, /<main\b/);
    assert.match(html, /href="\/#ask"/);
    assert.ok(html.includes('prefers-reduced-motion'));
    assert.match(html, /<h1>/);
  }
  const contract = await read(microapps, '/apps/contract/');
  assert.match(contract, /Run a real, pinned EthereumJS EVM/);
  assert.match(contract, /No deployed contract, blockchain state, Solidity compiler/);
});

test('Interface Lab native validation form is present inside its labeled disclosure', async () => {
  const html = await read(microapps, '/apps/interface/');
  const match = html.match(/<details\b[^>]*\bid="v17NativeExtras"[^>]*>/);
  assert.ok(match, 'The native testbench disclosure is present in the rendered page');
  const opening = match[0];
  const start = html.indexOf(opening);
  const mainEnd = html.indexOf('</main>', start);
  assert.ok(start >= 0 && mainEnd > start, 'The native testbench disclosure is inside the Interface Lab main content');
  const disclosure = html.slice(start, mainEnd);
  assert.ok(disclosure.includes('<summary>Native control testbench'), 'The disclosure has a visible, named native summary');
  assert.doesNotMatch(opening, /\sopen(?:\s|=|>)/i, 'The actual rendered disclosure is initially collapsed');
  assert.match(disclosure, /<form id="validation">/);
  assert.match(disclosure, /<label for="validatedText">Required example field<\/label>/);
  assert.match(disclosure, /<input id="validatedText" type="text" minlength="3" maxlength="30" required placeholder="Enter 3\+ characters">/);
  assert.match(disclosure, /<button type="submit" class="btn">Validate field<\/button>/);
  assert.match(disclosure, /<p class="status" id="uiStatus" role="status" aria-live="polite">/);

  const script = await read(microapps, '/apps/interface/app.js');
  assert.match(script, /\$\('validation'\)\.addEventListener\('submit'/);
  assert.match(script, /checkValidity\(\)/);
  assert.match(script, /emit\('native_form'/);
});

test('known browser modules are served, unknown nested paths rejected', async () => {
  for (const slug of ['code','project','interface','social','contract']) {
    const response = await get(microapps, '/apps/'+slug+'/app.js');
    assert.equal(response.status, 200, slug);
    assert.match(response.headers.get('content-type'), /javascript/);
    assert.ok((await response.text()).length > 500);
  }
  for (const path of [
    '/apps/code/app.js/evil','/apps/code/unexpected',
    '/apps/contract/app.js/evil','/apps/interface/other','/apps/unknown/'
  ]) assert.equal((await get(microapps, path)).status, 404, path);
  assert.equal((await get(microapps, '/apps/social/', 'POST')).status, 405);
  assert.equal((await get(prism, '/', 'POST')).status, 405);
});

test('public pages contain no known private markers or external script tags', async () => {
  for (const [worker, paths] of [
    [prism, ['/','/apps/']],
    [microapps, ['/apps/social/','/apps/contract/','/apps/code/']]
  ]) {
    for (const path of paths) {
      const html = await read(worker, path);
      assert.ok(!/jemueldanieljobs|castractseedprompt|BEGIN PRIVATE KEY/i.test(html), path);
      assert.ok(!/<script[^>]+src=["']https?:\/\//i.test(html), path);
    }
  }
});
test('recruiter source links pin the currently deployed Microapps V2 and Workbench V9 modules', async () => {
  const html = await read(prism, '/');
  const microapps = 'https://github.com/jemueldaniel/danielcodes/blob/bfa9a47d69c5804cf5550477014b4eda69629719/apps/prism/microapps-worker.mjs';
  const workbench = 'https://github.com/jemueldaniel/danielcodes/blob/b354410fe1e1cc7d74e93ccc73c431db2d3acff1/apps/workbench/worker.mjs';
  assert.equal(html.split(microapps).length - 1, 4, 'Social, Code, Interface, and Project point to the exact live Microapps V2 source');
  assert.equal(html.split(workbench).length - 1, 1, 'Developer Workbench points to the exact live V9 source commit');
  assert.equal(html.includes('feat/workform-visual-inspectors-v5-20261012/apps/prism/microapps-worker.mjs'), false);
  assert.equal(html.includes('feat/daniel-api-workbench-20261011/apps/workbench/worker.mjs'), false);
});


test('all ten catalog cards expose pinned public source and app-specific verification links', async () => {
  const html = await read(prism, '/apps/');
  const gridStart = html.indexOf('id="appGrid"');
  const gridEnd = html.indexOf('</div></section>', gridStart);
  assert.ok(gridStart >= 0 && gridEnd > gridStart, 'Catalog app grid exists');
  const grid = html.slice(gridStart, gridEnd);
  const cards = [...grid.matchAll(/<article class="card" data-stage="[a-z]+"[\s\S]*?<\/article>/g)].map(match => match[0]);
  assert.equal(cards.length, 10, 'Exactly ten application cards remain in the catalog');

  const expected = ['workflow','knowledge','agent','social','pay','workbench','code','contract','interface','project'];
  const ids = [];
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const resources = card.match(/<div class="card-resources" data-app-resources="([^"]+)"[^>]*>([\s\S]*?)<\/div>/);
    assert.ok(resources, 'Application '+(i+1)+' has a visible source/test links region');
    ids.push(resources[1]);
    const links = [...resources[2].matchAll(/<a\b([^>]*)>(.*?)<\/a>/g)];
    assert.ok(links.length >= 2, resources[1]+' has both source and verification destinations');
    for (const link of links) {
      const attrs = link[1];
      assert.match(attrs, /href="https:\/\/github\.com\/jemueldaniel\/danielcodes\/(?:blob|tree)\/[0-9a-f]{40}\//, 'Every source/evidence destination is a pinned public GitHub commit');
      assert.match(attrs, /target="_blank"/);
      assert.match(attrs, /rel="noopener noreferrer"/);
      assert.doesNotMatch(attrs, /localhost|127\.0\.0\.1|\.internal/i);
    }
  }
  assert.deepEqual(ids, expected, 'Each link group belongs to the correct app and is in catalog order');

  assert.ok(html.includes('/apps/cloud-live/deployed-v1'), 'Workflow and Knowledge point to the recovered deployed V1 source snapshot');
  assert.ok(html.includes('4761b14190a5f7c4c8f71d069630b4a0ac72e846/apps/agent/worker.mjs'), 'Agent points to the exact deployed V7 Worker source, not the held V18 cockpit');
  assert.ok(html.includes('bfa9a47d69c5804cf5550477014b4eda69629719/apps/prism/microapps-worker.mjs'), 'Microapps point to the exact active V2 Worker source');
  assert.ok(html.includes('b354410fe1e1cc7d74e93ccc73c431db2d3acff1/apps/workbench/worker.mjs'), 'Workbench points to the exact active V9 Worker source');
  assert.ok(html.includes('Browser-preview source'), 'Daniel Pay source remains explicitly a browser preview, not a real wallet or production payment service');
});
