'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname);
const workerPath = path.join(root, 'worker.mjs');
const clientPath = path.join(root, 'response-compare-v9.js');
let worker = fs.readFileSync(workerPath, 'utf8');
const eol = worker.includes('\r\n') ? '\r\n' : '\n';
const client = fs.readFileSync(clientPath, 'utf8').replace(/\r\n/g, '\n');
const marker = 'const WB_RESPONSE_COMPARE_CLIENT=';
const tagName = 'const WB_RESPONSE_COMPARE_TAG=';
const tagValue = 'const WB_RESPONSE_COMPARE_TAG="<script src=\\"/apps/workbench/response-compare.js\\" defer></script>";';

let declarationStart = worker.indexOf(marker);
if (declarationStart < 0) {
  const insertion = worker.indexOf('const JD_POPUP_V9_TAG=');
  if (insertion < 0) throw new Error('Cannot find Worker source insertion point');
  worker = worker.slice(0, insertion) + marker + '"";' + eol + worker.slice(insertion);
  declarationStart = worker.indexOf(marker);
}

let declarationEnd = worker.indexOf(eol, declarationStart);
if (declarationEnd < 0) declarationEnd = worker.length;
worker = worker.slice(0, declarationStart) + marker + JSON.stringify(client) + ';' + worker.slice(declarationEnd);

if (!worker.includes(tagName)) {
  declarationStart = worker.indexOf(marker);
  declarationEnd = worker.indexOf(eol, declarationStart);
  if (declarationEnd < 0) declarationEnd = worker.length;
  worker = worker.slice(0, declarationEnd) + eol + tagValue + worker.slice(declarationEnd);
}

const htmlOld = "replace('</body>',JD_POPUP_V9_TAG+'</body>')";
const htmlNew = "replace('</body>',JD_POPUP_V9_TAG+WB_RESPONSE_COMPARE_TAG+'</body>')";
if (worker.includes(htmlOld)) worker = worker.replace(htmlOld, htmlNew);
else if (!worker.includes(htmlNew)) throw new Error('Workbench HTML injection point not found');

const routeOld = "if(url.pathname==='/apps/workbench/health')";
const routeMarker = "if(url.pathname==='/apps/workbench/response-compare.js')";
const routeNew = routeMarker + "return new Response(WB_RESPONSE_COMPARE_CLIENT,{status:200,headers:{...HEADERS,'content-type':'application/javascript; charset=utf-8','cache-control':'public,max-age=120'}});";
if (worker.includes(routeOld)) {
  if (!worker.includes(routeMarker)) worker = worker.replace(routeOld, routeNew + routeOld);
} else if (!worker.includes(routeMarker)) {
  throw new Error('Workbench route insertion point not found');
}

fs.writeFileSync(workerPath, worker, 'utf8');
console.log('Generated Workbench response comparison asset from canonical source.');
console.log('Canonical UTF-8 bytes:', Buffer.byteLength(client));
console.log('Worker UTF-8 bytes:', Buffer.byteLength(worker));
