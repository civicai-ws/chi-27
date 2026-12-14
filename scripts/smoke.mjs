// Checks that each page was built and that its internal links resolve.
import { access, readFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const pages = [
  'index.html',
  'call/index.html',
  'program/index.html',
  'organizers/index.html',
  '404.html',
];
let failed = false;

for (const page of pages) {
  const html = await readFile(new URL(page, dist), 'utf-8');
  for (const [, path] of html.matchAll(
    /(?:href|src)="\/civic-ai-chi-27-workshop\/([^"#?]*)"/g
  )) {
    const file = path === '' || path.endsWith('/') ? `${path}index.html` : path;
    await access(new URL(file, dist)).catch(() => {
      console.error(`FAIL ${page} links to missing ${file}`);
      failed = true;
    });
  }
  console.log(`checked ${page}`);
}

if (failed) process.exit(1);
