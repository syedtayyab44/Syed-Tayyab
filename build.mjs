import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.dirname(fileURLToPath(import.meta.url));
const run = spawnSync(process.execPath, [path.join(root, 'orchestrator/run.mjs')], { cwd: root, stdio: 'inherit' });
if (run.error) throw run.error;
if (run.status !== 0) process.exit(run.status ?? 1);

const source = path.join(root, 'site');
const output = path.join(root, 'dist');
await fs.rm(output, { recursive: true, force: true });
await fs.mkdir(output, { recursive: true });
for (const entry of await fs.readdir(source, { withFileTypes: true })) {
  const from = path.join(source, entry.name);
  const to = path.join(output, entry.name);
  if (entry.isDirectory()) await fs.cp(from, to, { recursive: true });
  else if (entry.isFile()) await fs.copyFile(from, to);
}
for (const file of ['index.html', 'styles.css', 'app.js']) await fs.access(path.join(output, file));
console.log('Vercel-ready static output created in dist/.');