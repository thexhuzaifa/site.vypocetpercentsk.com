// Checks the built site in ./public: internal links, titles, descriptions,
// canonical, single h1, image alt and JSON-LD. Exits 1 on any problem.
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = 'https://site.vypocetpercentsk.com';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const problems = [];
let pages = 0, links = 0;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

async function exists(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  let p = path.join(ROOT, clean);
  if (clean.endsWith('/')) p = path.join(p, 'index.html');
  try { return (await stat(p)).isFile(); } catch { return false; }
}

const files = (await walk(ROOT)).filter((f) => f.endsWith('.html'));
const titles = new Map();
for (const f of files) {
  pages++;
  const rel = '/' + path.relative(ROOT, f).replace(/index\.html$/, '');
  const html = await readFile(f, 'utf8');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) problems.push(`${rel}: missing <title>`);
  else {
    if (title.length > 70) problems.push(`${rel}: title ${title.length} chars`);
    if (titles.has(title)) problems.push(`${rel}: duplicate title with ${titles.get(title)}`);
    titles.set(title, rel);
  }
  if (!desc || desc.length < 70 || desc.length > 170) problems.push(`${rel}: description length ${desc?.length}`);
  if (!rel.includes('404') && !html.includes(`<link rel="canonical" href="${BASE}${rel}">`)) problems.push(`${rel}: canonical`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${rel}: ${h1} h1`);
  for (const img of html.match(/<img [^>]*>/g) || []) if (!/ alt="[^"]+"/.test(img)) problems.push(`${rel}: img without alt`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(`${rel}: bad JSON-LD`); }
  }
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:)/.test(u)) continue;
    links++;
    if (u.startsWith('#')) { if (!ids.has(u.slice(1))) problems.push(`${rel}: missing anchor ${u}`); continue; }
    if (!u.startsWith('/')) { problems.push(`${rel}: relative link ${u}`); continue; }
    if (!(await exists(u))) problems.push(`${rel}: broken link ${u}`);
    if (u.includes('#') && u.split('#')[0] === '/') {
      const home = await readFile(path.join(ROOT, 'index.html'), 'utf8');
      if (!home.includes(`id="${u.split('#')[1]}"`)) problems.push(`${rel}: missing anchor ${u}`);
    }
  }
}
const sitemap = await readFile(path.join(ROOT, 'sitemap.xml'), 'utf8');
for (const m of sitemap.matchAll(new RegExp('<loc>' + BASE.replace(/\./g, '\\.') + '([^<]*)</loc>', 'g'))) {
  if (!(await exists(m[1]))) problems.push(`sitemap: ${m[1]} missing`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) in ${pages} pages.`);
  process.exit(1);
}
console.log(`Site check passed: ${pages} pages, ${links} internal links.`);
