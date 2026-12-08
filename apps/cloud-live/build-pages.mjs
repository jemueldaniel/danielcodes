import {readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const checkOnly = process.argv.includes('--check');
const artifacts = [
  {source: 'page.html', output: 'page.mjs', exportName: 'liveHtml'},
  {source: 'client.js', output: 'client.mjs', exportName: 'liveJs'},
];

let stale = false;
for (const artifact of artifacts) {
  // Git may check text files out as CRLF on Windows. Normalize source text so
  // generated module contents are deterministic across Windows and Linux.
  const source = (await readFile(path.join(root, artifact.source), 'utf8')).replace(/\r\n/g, '\n');
  const expected = `export const ${artifact.exportName} = ${JSON.stringify(source)};\n`;
  const outputPath = path.join(root, artifact.output);
  let actual = '';
  try {
    // Normalize the generated file's physical line endings as well. Its
    // embedded source remains LF-canonical; only the file terminator varies.
    actual = (await readFile(outputPath, 'utf8')).replace(/\r\n/g, '\n');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  if (actual === expected) {
    process.stdout.write(`SYNC ${artifact.output}\n`);
    continue;
  }
  if (checkOnly) {
    stale = true;
    process.stderr.write(`STALE ${artifact.output}: regenerate from ${artifact.source}\n`);
    continue;
  }
  await writeFile(outputPath, expected, 'utf8');
  process.stdout.write(`WROTE ${artifact.output} from ${artifact.source}\n`);
}

if (checkOnly && stale) process.exitCode = 1;
