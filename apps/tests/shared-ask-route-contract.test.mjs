import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {liveHtml} from '../cloud-live/page.mjs';
import {liveJs} from '../cloud-live/client.mjs';

const read=(path)=>readFileSync(new URL(path,import.meta.url),'utf8');
const popup='/ui-20261011/chat-widget-v9.js';
const hasOnlyNonModalPopup=(html)=>{
  assert.equal(html.split('<script defer src="'+popup+'"></script>').length-1,1);
  for(const marker of ['aria-modal="true"','<dialog','modal-backdrop','overlay-backdrop']) {
    assert.equal(html.includes(marker),false,'unexpected blocking overlay marker: '+marker);
  }
};

test('Workflow and Knowledge page defaults dark with the shared nonmodal Ask Daniel popup',()=>{
  const html=read('../cloud-live/page.html');
  assert.ok(html.includes('data-theme="dark"'));
  assert.ok(html.includes('id="theme" type="button" aria-pressed="true">Light mode'));
  hasOnlyNonModalPopup(html);
  assert.ok(html.includes('--bg:#0a0e15'));
  assert.ok(html.includes('--accent:#c5dfff'));
});

test('compiled Cloudflare HTML and JS are byte-for-byte synchronized with their editable sources',()=>{
  assert.equal(liveHtml,read('../cloud-live/page.html'));
  assert.equal(liveJs,read('../cloud-live/client.js'));
});

test('résumé has one shared Ask Daniel popup and preserves clean monochrome print pages',()=>{
  const html=read('../../resume/index.html');
  assert.ok(html.includes('data-theme="dark"'));
  hasOnlyNonModalPopup(html);
  assert.ok(html.includes('background:#0a0e15'));
  assert.ok(html.includes('background:#ffffff;color:#111827'));
  assert.ok(html.includes('@media print{html,body{background:#fff!important'));
  const start=html.indexOf('.portrait{');
  assert.notEqual(start,-1);
  const end=html.indexOf('}',start);
  assert.ok(!html.slice(start,end).includes('filter:'));
});

test('cover letter uses the dark navy identity, meaningful hiring links and shared Ask Daniel popup',()=>{
  const html=read('../../cover-letter/index.html');
  assert.ok(html.includes('data-theme="dark"'));
  hasOnlyNonModalPopup(html);
  assert.ok(html.includes('Open cover letter PDF'));
  assert.ok(html.includes('Download editable Word copy'));
  assert.ok(html.includes('prefers-reduced-motion:reduce'));
});

test('all shared Ask Daniel script inclusions remain same-origin and avoid modal backdrops',()=>{
  for(const path of ['../cloud-live/page.html','../pay/index.html','../../resume/index.html','../../cover-letter/index.html']){
    const html=read(path);
    assert.ok(html.includes('src="'+popup+'"'));
    for(const marker of ['aria-modal="true"','<dialog','backdrop']) assert.equal(html.includes(marker),false);
  }
});

[executed on device: xlq (8633819c-ff4f-44f0-a467-a05503db33a9)]