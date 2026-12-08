import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const generatorSource = readFileSync(new URL('./build-pages.mjs', import.meta.url), 'utf8');

test('generated module checks are line-ending independent across Windows and Linux', t => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'workform-build-pages-'));
  t.after(() => rmSync(directory, {recursive: true, force: true}));

  const generatorPath = path.join(directory, 'build-pages.mjs');
  writeFileSync(generatorPath, generatorSource);

  const fixtures = [
    {
      source: 'page.html',
      output: 'page.mjs',
      exportName: 'liveHtml',
      text: '<!doctype html>\r\n<html lang="en">\r\n<body>fixture</body>\r\n</html>\r\n'
    },
    {
      source: 'client.js',
      output: 'client.mjs',
      exportName: 'liveJs',
      text: 'export function run() {\r\n  return 42;\r\n}\r\n'
    }
  ];

  for (const fixture of fixtures) {
    writeFileSync(path.join(directory, fixture.source), fixture.text);
    const normalized = fixture.text.replace(/\r\n/g, '\n');
    const generated = `export const ${fixture.exportName} = ${JSON.stringify(normalized)};\r\n`;
    writeFileSync(path.join(directory, fixture.output), generated);
  }

  const check = spawnSync(process.execPath, [generatorPath, '--check'], {
    cwd: directory,
    encoding: 'utf8'
  });
  assert.equal(check.status, 0, check.stderr || check.stdout);
  assert.match(check.stdout, /SYNC page\.mjs/);
  assert.match(check.stdout, /SYNC client\.mjs/);

  const pageOutput = path.join(directory, 'page.mjs');
  writeFileSync(pageOutput, 'export const liveHtml = "tampered";\r\n');
  const stale = spawnSync(process.execPath, [generatorPath, '--check'], {
    cwd: directory,
    encoding: 'utf8'
  });
  assert.equal(stale.status, 1, 'content mismatches must still fail check mode');
  assert.match(stale.stderr, /STALE page\.mjs/);
  assert.match(stale.stdout, /SYNC client\.mjs/);
});
