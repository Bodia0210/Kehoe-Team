/** Dependency-free preflight: syntax, load order, local runtime links and required docs. */
import { readFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scripts = ['app.js', 'attachments.js', 'milestones.js', 'hr.js'];
for (const name of scripts) execFileSync(process.execPath, ['--check', resolve(root, name)]);
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const loaded = [...html.matchAll(/<script\s+src="\.\/([^"?]+)[^"]*"\s+defer/g)].map((m) => m[1]);
if (JSON.stringify(loaded) !== JSON.stringify(scripts))
  throw new Error('Unexpected classic-script order.');
for (const match of html.matchAll(/(?:src|href)="\.\/([^"?#]+)[^"]*"/g)) {
  await access(resolve(root, match[1]));
}
for (const name of [
  'README.md',
  'docs/ARCHITECTURE.md',
  'docs/DATA.md',
  'docs/SECURITY.md',
  'docs/OPERATIONS.md',
  'docs/ACCEPTANCE.md',
  'docs/ROADMAP.md',
  'docs/HANDOVER.md',
  'docs/VALIDATION.md',
  'docs/START-HERE-UK.md',
  'NOTICE.md',
])
  await access(resolve(root, name));
console.log('PASS: JavaScript syntax, script order, entry-page links and handover documents.');
