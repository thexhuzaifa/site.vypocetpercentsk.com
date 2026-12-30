// Shared site configuration, helpers and page layout.
import { readFileSync } from 'node:fs';

// Google tag supplied by the site owner, inserted verbatim in every <head>.
const HEAD_TAG = readFileSync(new URL('./ads/gtm-head.html', import.meta.url), 'utf8').trim();

export const SITE = {
  name: 'Výpočet percent',
  shortName: 'VýpočetPercent',
  url: 'https://site.vypocetpercentsk.com',
  lang: 'sk',
  locale: 'sk_SK',
  description:
    'Bezplatné percentuálne kalkulačky a zrozumiteľné návody: ako vypočítať percentá, zľavu, DPH, percentuálnu zmenu, úroky a ďalšie výpočty s príkladmi.',
  email: 'kontakt@vypocetpercentsk.com',
  author: 'Redakcia Výpočet percent',
  // Date of the last content review, shown in the footer.
  reviewed: '2026-12-30',
};

export function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const MONTHS = [
  'januára', 'februára', 'marca', 'apríla', 'mája', 'júna',
  'júla', 'augusta', 'septembra', 'októbra', 'novembra', 'decembra',
];

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d}. ${MONTHS[m - 1]} ${y}`;
}

export function readingMinutes(html) {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 200));
}

const NAV = [
  { href: '/', label: 'Kalkulačky' },
  { href: '/clanky/', label: 'Články' },
  { href: '/kalkulacka-dph/', label: 'Kalkulačka DPH' },
  { href: '/o-nas/', label: 'O nás' },
];

const LOGO = `<svg class="logo-mark" viewBox="0 0 40 40" width="36" height="36" aria-hidden="true" focusable="false">
  <rect width="40" height="40" rx="10" fill="currentColor"/>
  <circle cx="13" cy="13" r="4.5" fill="none" stroke="#fff" stroke-width="3"/>
  <circle cx="27" cy="27" r="4.5" fill="none" stroke="#fff" stroke-width="3"/>
  <path d="M28 9 12 31" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>
</svg>`;

function header(current) {
  const links = NAV.map((n) => {
    const active = current === n.href ? ' aria-current="page"' : '';
    return `<li><a href="${n.href}"${active}>${n.label}</a></li>`;
  }).join('');
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${SITE.name}, úvodná stránka">${LOGO}<span>Výpočet<b>percent</b></span></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
      <span class="menu-icon" aria-hidden="true"></span><span class="visually-hidden">Menu</span>
    </button>
    <nav id="site-nav" class="site-nav" aria-label="Hlavná navigácia"><ul>${links}</ul></nav>
  </div>
</header>`;
}

function footer() {
  const year = SITE.reviewed.slice(0, 4);
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <a class="brand brand-footer" href="/">${LOGO}<span>Výpočet<b>percent</b></span></a>
      <p class="muted">Kalkulačky a návody na počítanie percent v slovenčine. Výsledky slúžia na orientáciu; pri daniach a zmluvách sa riaďte platnými predpismi a dokladmi.</p>
    </div>
    <div>
      <h2 class="footer-title">Obsah</h2>
      <ul>
        <li><a href="/">Percentuálne kalkulačky</a></li>
        <li><a href="/clanky/">Všetky články</a></li>
        <li><a href="/kalkulacka-dph/">Kalkulačka DPH</a></li>
        <li><a href="/mapa-stranky/">Mapa stránky</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-title">O stránke</h2>
      <ul>
        <li><a href="/o-nas/">O nás</a></li>
        <li><a href="/redakcne-zasady/">Redakčné zásady</a></li>
        <li><a href="/kontakt/">Kontakt</a></li>
        <li><a href="/ochrana-osobnych-udajov/">Ochrana osobných údajov</a></li>
        <li><a href="/podmienky-pouzivania/">Podmienky používania</a></li>
      </ul>
    </div>
  </div>
  <div class="container footer-bottom">
    <p>© ${year} ${SITE.shortName}. Obsah naposledy skontrolovaný ${formatDate(SITE.reviewed)}.</p>
  </div>
</footer>`;
}

/**
 * Full HTML document.
 * @param {object} o
 * @param {string} o.path   URL path beginning and ending with "/" (or "/404.html")
 * @param {string} o.title  Page title (without site name)
 * @param {string} o.description
 * @param {string} o.body   Inner HTML of <main>
 * @param {string} [o.nav]  Path of nav item to mark as current
 * @param {object[]} [o.jsonld]
 * @param {string} [o.type] og:type
 * @param {boolean} [o.noindex]
 */
export function layout(o) {
  const canonical = SITE.url + o.path;
  const fullTitle = o.path === '/' ? `${o.title}` : `${o.title} | ${SITE.name}`;
  const jsonld = (o.jsonld || [])
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`)
    .join('\n');
  return `<!doctype html>
<html lang="${SITE.lang}">
<head>
<meta charset="utf-8">
${HEAD_TAG}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(o.description)}">
${o.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#1e40af" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b1220" media="(prefers-color-scheme: dark)">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:type" content="${o.type || 'website'}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="/assets/style.css?v=${o.assetVersion || '1'}">
${jsonld}
</head>
<body>
<a class="skip-link" href="#obsah">Preskočiť na obsah</a>
${header(o.nav)}
<main id="obsah">
${o.body}
</main>
${footer()}
<script src="/assets/app.js?v=${o.assetVersion || '1'}" defer></script>
</body>
</html>
`;
}

export function breadcrumbs(items) {
  // items: [{name, path}] — last item is the current page
  const html = `<nav class="breadcrumbs" aria-label="Omrvinková navigácia"><ol>${items
    .map((it, i) =>
      i === items.length - 1
        ? `<li aria-current="page">${esc(it.name)}</li>`
        : `<li><a href="${it.path}">${esc(it.name)}</a></li>`,
    )
    .join('')}</ol></nav>`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: SITE.url + it.path,
    })),
  };
  return { html, ld };
}
