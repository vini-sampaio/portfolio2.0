// Fails when an em dash appears in source or content (project rule: no em dashes in copy).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dirs = ['src', 'assets'];
const EM_DASH = '—';
const hits = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|mdx?|json|css)$/.test(name)) {
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        if (line.includes(EM_DASH)) hits.push(`${relative(root, p)}:${i + 1}: ${line.trim()}`);
      });
    }
  }
}
for (const d of dirs) walk(join(root, d));
if (hits.length) {
  console.error(`Em dashes are not allowed in copy (${hits.length}):\n${hits.join('\n')}`);
  process.exit(1);
}
console.log('check:copy: no em dashes');
