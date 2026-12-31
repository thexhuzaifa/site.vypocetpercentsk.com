// Static site generator for vypocetpercentsk.com. Run: node build.mjs
// Output goes to ./public (ready to upload to any static host).

import { readdir, mkdir, writeFile, readFile, rm, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE, esc, slugify, formatDate, readingMinutes, layout, breadcrumbs } from './src/site.mjs';
import { calc } from './src/calculators.mjs';
import { staticPages } from './src/pages.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'public');
const ASSETS = path.join(ROOT, 'src', 'assets');

async function loadArticles() {
  const dir = path.join(ROOT, 'src', 'articles');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.mjs')).sort();
  const list = [];
  for (const f of files) {
    const mod = await import(pathToFileURL(path.join(dir, f)).href);
    list.push(mod.default);
  }
  return list;
}

async function write(rel, content) {
  const file = path.join(OUT, rel);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

function addHeadingIds(html) {
  const toc = [];
  const used = new Set();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    let id = slugify(inner);
    while (used.has(id)) id += '-2';
    used.add(id);
    toc.push({ id, text: inner.replace(/<[^>]+>/g, '') });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

function card(a) {
  return `<li><article class="card">
    <span class="badge">${esc(a.category)}</span>
    <h3><a href="/clanky/${a.slug}/">${esc(a.title)}</a></h3>
    <p>${esc(a.description)}</p>
    <p class="meta">${a.minutes} min čítania · aktualizované ${formatDate(a.updated)}</p>
  </article></li>`;
}

// Google Ad Manager tags supplied by the site owner, inserted verbatim (src/ads/*.html).
const ADS = {};
async function loadAds() {
  for (const name of ['before-post', 'before-article', 'after-paragraph-1']) {
    ADS[name] = await readFile(path.join(ROOT, 'src', 'ads', `${name}.html`), 'utf8');
  }
}
function adSlot(name) {
  return `<div class="ad-slot ad-${name}"><span class="ad-label">Reklama</span>\n${ADS[name]}\n</div>`;
}

function articlePage(a, all, assetVersion) {
  let withCalcs = a.body.replace(/\{\{calc:([a-z-]+)\}\}/g, (_, t) => calc(t, 'h3'));
  // After the first top-level paragraph of the article body.
  let placed = false;
  withCalcs = withCalcs.replace(/^<p>[\s\S]*?<\/p>/m, (m) => { placed = true; return `${m}\n${adSlot('after-paragraph-1')}`; });
  if (!placed) throw new Error(`No top-level paragraph in ${a.slug}`);
  const { html: body, toc } = addHeadingIds(withCalcs);
  const bc = breadcrumbs([
    { name: 'Domov', path: '/' },
    { name: 'Články', path: '/clanky/' },
    { name: a.title, path: `/clanky/${a.slug}/` },
  ]);
  const related = a.related.map((s) => all.find((x) => x.slug === s)).filter(Boolean);
  const others = all.filter((x) => x.slug !== a.slug && !a.related.includes(x.slug)).slice(0, 5);

  const faqHtml = a.faq.length
    ? `<h2 id="caste-otazky">Časté otázky</h2>
<div class="faq">${a.faq
        .map(([q, ans]) => `<details><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`)
        .join('')}</div>`
    : '';
  if (a.faq.length) toc.push({ id: 'caste-otazky', text: 'Časté otázky' });
  toc.push({ id: 'zdroje', text: 'Zdroje' });

  const sourcesHtml = `<h2 id="zdroje">Zdroje</h2>
<ul class="sources">${a.sources
    .map(([t, u]) => `<li><a href="${u}" rel="noopener" target="_blank">${esc(t)}</a></li>`)
    .join('')}</ul>
<p class="muted">Údaje sme skontrolovali ${formatDate(a.updated)}. Ak nájdete chybu, napíšte nám cez stránku <a href="/kontakt/">Kontakt</a>.</p>`;

  const html = `<div class="container">
${bc.html}
${adSlot('before-post')}
<div class="article-layout">
<article class="prose">
  <header class="article-header">
    <span class="badge">${esc(a.category)}</span>
    <h1>${esc(a.title)}</h1>
    <p class="article-meta">
      <span>Autor: <a href="/o-nas/">${esc(SITE.author)}</a></span>
      <span>Publikované <time datetime="${a.published}">${formatDate(a.published)}</time></span>
      ${a.updated !== a.published ? `<span>Aktualizované <time datetime="${a.updated}">${formatDate(a.updated)}</time></span>` : ''}
      <span>${a.minutes} min čítania</span>
    </p>
    <p class="lead">${esc(a.lead)}</p>
  </header>
  ${adSlot('before-article')}
  <details class="toc" open>
    <summary>Obsah článku</summary>
    <ol>${toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ol>
  </details>
  ${body}
  ${faqHtml}
  ${sourcesHtml}
  <div class="author-box">
    <div class="card-icon" aria-hidden="true">%</div>
    <p><strong>${esc(SITE.author)}</strong><br>Píšeme návody na počítanie percent v slovenčine. Každý príklad prepočítavame a údaje, ktoré sa menia, overujeme v oficiálnych zdrojoch. Viac v <a href="/redakcne-zasady/">redakčných zásadách</a>.</p>
  </div>
  ${related.length ? `<h2 id="suvisiace-clanky">Súvisiace články</h2><ul class="card-grid">${related.map(card).join('')}</ul>` : ''}
</article>
<aside class="article-aside" aria-label="Doplnkový obsah">
  <div class="aside-box">
    <h2>Rýchle kalkulačky</h2>
    <ul>
      <li><a href="/#kalkulacky">Percentá z čísla</a></li>
      <li><a href="/#kalkulacky">Percentuálna zmena</a></li>
      <li><a href="/#kalkulacky">Kalkulačka zľavy</a></li>
      <li><a href="/kalkulacka-dph/">Kalkulačka DPH</a></li>
      <li><a href="/clanky/prirastok-hmotnosti-v-tehotenstve/">Prírastok hmotnosti v tehotenstve</a></li>
    </ul>
  </div>
  <div class="aside-box">
    <h2>Ďalšie články</h2>
    <ul>${others.map((o) => `<li><a href="/clanky/${o.slug}/">${esc(o.title)}</a></li>`).join('')}</ul>
  </div>
</aside>
</div>
</div>`;

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.description,
      inLanguage: 'sk-SK',
      datePublished: a.published,
      dateModified: a.updated,
      image: `${SITE.url}/assets/og-image.png`,
      author: { '@type': 'Organization', name: SITE.author, url: `${SITE.url}/o-nas/` },
      publisher: {
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url,
        logo: { '@type': 'ImageObject', url: `${SITE.url}/assets/apple-touch-icon.png` },
      },
      mainEntityOfPage: `${SITE.url}/clanky/${a.slug}/`,
    },
    bc.ld,
  ];
  if (a.faq.length) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: a.faq.map(([q, ans]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: ans },
      })),
    });
  }

  return layout({
    path: `/clanky/${a.slug}/`,
    title: a.seoTitle || a.title,
    description: a.description,
    body: html,
    nav: '/clanky/',
    type: 'article',
    jsonld: ld,
    assetVersion,
  });
}

function homePage(articles, assetVersion) {
  const body = `<section class="hero">
  <div class="container">
    <span class="eyebrow">Kalkulačky a návody v slovenčine</span>
    <h1>Výpočet percent jednoducho a správne</h1>
    <p class="lead">Vypočítajte percentá z čísla, percentuálnu zmenu, zľavu aj DPH. Ku každej kalkulačke nájdete zrozumiteľný návod s riešenými príkladmi.</p>
    <ul class="chips">
      <li><a href="#kalkulacky">Kalkulačky</a></li>
      <li><a href="/kalkulacka-dph/">DPH 23 %, 19 %, 5 %</a></li>
      <li><a href="/clanky/vypocet-zlavy/">Výpočet zľavy</a></li>
      <li><a href="/clanky/percenta-vs-percentualne-body/">Percentuálny bod</a></li>
      <li><a href="/clanky/prirastok-hmotnosti-v-tehotenstve/">Prírastok v tehotenstve</a></li>
    </ul>
  </div>
</section>

<section class="section" id="kalkulacky" aria-labelledby="kalkulacky-nadpis">
  <div class="container">
    <div class="section-head">
      <h2 id="kalkulacky-nadpis">Percentuálne kalkulačky</h2>
      <p class="muted">Výsledok sa zobrazí hneď. Desatinné čísla môžete písať s čiarkou aj bodkou.</p>
    </div>
    <div class="calc-grid">
      ${calc('pct-of')}
      ${calc('what-pct')}
      ${calc('change')}
      ${calc('add-sub')}
      ${calc('discount')}
      ${calc('dph')}
    </div>
  </div>
</section>

<section class="section section-alt" aria-labelledby="clanky-nadpis">
  <div class="container">
    <div class="section-head">
      <h2 id="clanky-nadpis">Návody a články</h2>
      <a class="btn btn-ghost" href="/clanky/">Všetky články</a>
    </div>
    <ul class="card-grid">${articles.map(card).join('')}</ul>
  </div>
</section>

<section class="section" aria-labelledby="vzorec-nadpis">
  <div class="container page">
    <h2 id="vzorec-nadpis">Ako sa počítajú percentá</h2>
    <p>Percento je stotina celku. Každá úloha s percentami pracuje s tromi číslami: <strong>základom</strong> (celok, 100 %), <strong>počtom percent</strong> a <strong>percentovou časťou</strong>. Ak dve z nich poznáte, tretiu dopočítate:</p>
    <div class="formula">
      <p><span class="f">časť = základ × percentá / 100</span></p>
      <p><span class="f">percentá = časť / základ × 100</span></p>
      <p><span class="f">základ = časť × 100 / percentá</span></p>
    </div>
    <p>Podrobný postup s príkladmi nájdete v článku <a href="/clanky/ako-vypocitat-percenta/">Ako vypočítať percentá</a>. Ak riešite zmenu ceny alebo mzdy, pokračujte článkom <a href="/clanky/percentualny-narast-a-pokles/">Percentuálna zmena</a>.</p>
    <h2>Časté otázky</h2>
    <div class="faq">
      <details><summary>Ako vypočítam 20 % z ceny?</summary><p>Cenu vynásobte číslom 0,2. Napríklad 20 % zo 45 € je 9 €.</p></details>
      <details><summary>Ako vypočítam cenu bez DPH?</summary><p>Cenu s DPH vydeľte číslom 1,23 pri základnej sadzbe, 1,19 alebo 1,05 pri znížených sadzbách. Napríklad 61,50 € / 1,23 = 50 €.</p></details>
      <details><summary>Prečo zľava 20 % a ďalších 10 % nie je 30 %?</summary><p>Druhá zľava sa počíta už zo zníženej ceny. Spolu je to 0,8 × 0,9 = 0,72, teda zľava 28 %.</p></details>
      <details><summary>Ukladáte čísla, ktoré zadám do kalkulačky?</summary><p>Nie. Výpočty prebiehajú priamo vo vašom prehliadači a zadané čísla sa nikam neodosielajú.</p></details>
    </div>
  </div>
</section>`;

  return layout({
    path: '/',
    title: 'Výpočet percent – kalkulačky a návody na počítanie percent',
    description: SITE.description,
    body,
    nav: '/',
    assetVersion,
    jsonld: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE.name,
        url: SITE.url + '/',
        inLanguage: 'sk-SK',
        description: SITE.description,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url + '/',
        logo: `${SITE.url}/assets/apple-touch-icon.png`,
      },
    ],
  });
}

function articlesIndex(articles, assetVersion) {
  const bc = breadcrumbs([
    { name: 'Domov', path: '/' },
    { name: 'Články', path: '/clanky/' },
  ]);
  const categories = [...new Set(articles.map((a) => a.category))];
  const body = `<div class="container">
${bc.html}
<header class="page">
  <h1>Články o počítaní percent</h1>
  <p class="lead">${articles.length} návodov s vysvetlením, vzorcami a riešenými príkladmi. Od základov cez zľavy a DPH až po úroky a priemerné tempo rastu.</p>
</header>
${categories
  .map(
    (c) => `<section class="section" style="padding-top:1rem" aria-labelledby="kat-${slugify(c)}">
  <h2 id="kat-${slugify(c)}">${esc(c)}</h2>
  <ul class="card-grid">${articles.filter((a) => a.category === c).map(card).join('')}</ul>
</section>`,
  )
  .join('\n')}
</div>`;
  return layout({
    path: '/clanky/',
    title: 'Články a návody na počítanie percent',
    description:
      'Všetky návody na výpočet percent: percentá z čísla, percentuálna zmena, zľavy, DPH, úroky, percentuálne body, Excel a ďalšie.',
    body,
    nav: '/clanky/',
    assetVersion,
    jsonld: [
      bc.ld,
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: articles.map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE.url}/clanky/${a.slug}/`,
          name: a.title,
        })),
      },
    ],
  });
}

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(path.join(OUT, 'assets'), { recursive: true });

  const css = await readFile(path.join(ASSETS, 'style.css'));
  const js = await readFile(path.join(ASSETS, 'app.js'));
  const assetVersion = createHash('sha1').update(css).update(js).digest('hex').slice(0, 8);

  for (const f of ['style.css', 'app.js', 'og-image.png', 'apple-touch-icon.png']) {
    await copyFile(path.join(ASSETS, f), path.join(OUT, 'assets', f));
  }
  await copyFile(path.join(ASSETS, 'favicon.svg'), path.join(OUT, 'favicon.svg'));
  // Files served from the site root as-is (optional folder src/static).
  const STATIC = path.join(ROOT, 'src', 'static');
  const staticFiles = await readdir(STATIC).catch(() => []);
  for (const f of staticFiles) await copyFile(path.join(STATIC, f), path.join(OUT, f));

  await loadAds();
  const articles = await loadArticles();
  for (const a of articles) a.minutes = readingMinutes(a.body);

  await write('index.html', homePage(articles, assetVersion));
  await write('clanky/index.html', articlesIndex(articles, assetVersion));
  for (const a of articles) await write(`clanky/${a.slug}/index.html`, articlePage(a, articles, assetVersion));

  const pages = staticPages(articles, assetVersion);
  for (const p of pages) await write(p.file, p.html);

  // sitemap.xml — every indexable page
  const urls = [
    { loc: '/', lastmod: SITE.reviewed },
    { loc: '/clanky/', lastmod: SITE.reviewed },
    ...articles.map((a) => ({ loc: `/clanky/${a.slug}/`, lastmod: a.updated })),
    ...pages.filter((p) => !p.noindex).map((p) => ({ loc: p.path, lastmod: SITE.reviewed })),
  ];
  await write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.url}${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`,
  );
  await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

  console.log(`Built ${articles.length} articles, ${pages.length} other pages, ${urls.length} URLs in sitemap.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
