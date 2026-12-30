// HTML for the interactive calculators. The logic lives in src/assets/app.js
// and finds each calculator by its data-calc attribute.

let uid = 0;
function field(label, name, { value = '', suffix = '', hint = '' } = {}) {
  uid += 1;
  const id = `f${uid}-${name}`;
  return `<div class="field">
    <label for="${id}">${label}</label>
    <div class="input-wrap${suffix ? ' has-suffix' : ''}">
      <input id="${id}" name="${name}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="${value}"${hint ? ` placeholder="${hint}"` : ''}>
      ${suffix ? `<span class="suffix" aria-hidden="true">${suffix}</span>` : ''}
    </div>
  </div>`;
}

function select(label, name, options) {
  uid += 1;
  const id = `f${uid}-${name}`;
  return `<div class="field">
    <label for="${id}">${label}</label>
    <div class="input-wrap select-wrap">
      <select id="${id}" name="${name}">${options
        .map(([v, t, sel]) => `<option value="${v}"${sel ? ' selected' : ''}>${t}</option>`)
        .join('')}</select>
    </div>
  </div>`;
}

function shell(type, title, intro, fields, headingLevel = 'h3') {
  return `<section class="calc" data-calc="${type}">
  <${headingLevel} class="calc-title">${title}</${headingLevel}>
  ${intro ? `<p class="calc-intro">${intro}</p>` : ''}
  <form class="calc-form" novalidate onsubmit="return false">
    <div class="fields">${fields}</div>
    <output class="calc-result" aria-live="polite"><span class="placeholder">Zadajte čísla a výsledok sa zobrazí hneď.</span></output>
  </form>
</section>`;
}

export const calculators = {
  'pct-of': (h) =>
    shell(
      'pct-of',
      'Koľko je X % z čísla',
      'Napríklad 15 % z 240.',
      field('Percento', 'p', { value: '15', suffix: '%' }) + field('Z čísla (základ)', 'b', { value: '240' }),
      h,
    ),
  'what-pct': (h) =>
    shell(
      'what-pct',
      'Koľko percent je číslo z čísla',
      'Napríklad koľko percent je 36 z 240.',
      field('Časť', 'a', { value: '36' }) + field('Celok (základ)', 'b', { value: '240' }),
      h,
    ),
  change: (h) =>
    shell(
      'change',
      'Percentuálna zmena',
      'O koľko percent sa hodnota zvýšila alebo znížila.',
      field('Pôvodná hodnota', 'a', { value: '80' }) + field('Nová hodnota', 'b', { value: '100' }),
      h,
    ),
  'add-sub': (h) =>
    shell(
      'add-sub',
      'Zvýšiť alebo znížiť o X %',
      'Pripočítanie alebo odpočítanie percent od čísla.',
      field('Číslo', 'b', { value: '1200' }) +
        field('Percento', 'p', { value: '8', suffix: '%' }) +
        select('Operácia', 'op', [
          ['up', 'Zvýšiť o percento', true],
          ['down', 'Znížiť o percento'],
        ]),
      h,
    ),
  discount: (h) =>
    shell(
      'discount',
      'Kalkulačka zľavy',
      'Cena po zľave a koľko ušetríte.',
      field('Pôvodná cena', 'price', { value: '89,90', suffix: '€' }) +
        field('Zľava', 'p', { value: '30', suffix: '%' }) +
        field('Druhá zľava (nepovinné)', 'p2', { value: '', suffix: '%', hint: 'napr. 10' }),
      h,
    ),
  dph: (h) =>
    shell(
      'dph',
      'Kalkulačka DPH',
      'Sadzby DPH na Slovensku: 23 %, 19 % a 5 %.',
      field('Suma', 'amount', { value: '100', suffix: '€' }) +
        select('Sadzba DPH', 'rate', [
          ['23', '23 % (základná)', true],
          ['19', '19 % (znížená)'],
          ['5', '5 % (znížená)'],
        ]) +
        select('Zadaná suma je', 'dir', [
          ['net', 'bez DPH (pripočítať DPH)', true],
          ['gross', 's DPH (vypočítať základ)'],
        ]),
      h,
    ),
  reverse: (h) =>
    shell(
      'reverse',
      'Spätný výpočet pôvodnej hodnoty',
      'Zistite cenu pred zľavou alebo pred zdražením.',
      field('Konečná hodnota', 'final', { value: '67,20' }) +
        field('Percento', 'p', { value: '20', suffix: '%' }) +
        select('Konečná hodnota je po', 'op', [
          ['down', 'znížení (zľave)', true],
          ['up', 'zvýšení (zdražení)'],
        ]),
      h,
    ),
  pp: (h) =>
    shell(
      'pp',
      'Percentá vs. percentuálne body',
      'Porovnanie dvoch percentuálnych hodnôt, napríklad sadzieb.',
      field('Pôvodná sadzba', 'a', { value: '4', suffix: '%' }) + field('Nová sadzba', 'b', { value: '5', suffix: '%' }),
      h,
    ),
  interest: (h) =>
    shell(
      'interest',
      'Kalkulačka úrokov',
      'Jednoduché aj zložené úročenie bez daní a poplatkov.',
      field('Vklad', 'p0', { value: '5000', suffix: '€' }) +
        field('Ročná úroková sadzba', 'r', { value: '3', suffix: '%' }) +
        field('Počet rokov', 'n', { value: '10' }) +
        select('Pripisovanie úrokov', 'm', [
          ['1', 'raz ročne', true],
          ['4', 'štvrťročne'],
          ['12', 'mesačne'],
        ]),
      h,
    ),
  cagr: (h) =>
    shell(
      'cagr',
      'Priemerná ročná zmena (CAGR)',
      'Priemerné tempo rastu alebo poklesu za viac rokov.',
      field('Počiatočná hodnota', 'a', { value: '10000' }) +
        field('Konečná hodnota', 'b', { value: '14000' }) +
        field('Počet rokov', 'n', { value: '5' }),
      h,
    ),
  pregnancy: (h) =>
    shell(
      'pregnancy',
      'Kalkulačka prírastku hmotnosti v tehotenstve',
      'Orientačný výpočet podľa odporúčaní IOM (2009). Nenahrádza lekára.',
      field('Výška', 'h', { value: '165', suffix: 'cm' }) +
        field('Hmotnosť pred otehotnením', 'w0', { value: '60', suffix: 'kg' }) +
        field('Týždeň tehotenstva', 'wk', { value: '20' }) +
        field('Aktuálna hmotnosť (nepovinné)', 'w', { value: '', suffix: 'kg', hint: 'napr. 65' }) +
        select('Počet detí', 'n', [
          ['1', 'jedno dieťa', true],
          ['2', 'dvojčatá'],
        ]),
      h,
    ),
  convert: (h) =>
    shell(
      'convert',
      'Prevod: percentá, promile, desatinné číslo',
      'Zadajte hodnotu a zvoľte, v akej jednotke je.',
      field('Hodnota', 'v', { value: '2,5' }) +
        select('Jednotka', 'unit', [
          ['pct', 'percentá (%)', true],
          ['pm', 'promile (‰)'],
          ['dec', 'desatinné číslo'],
        ]),
      h,
    ),
};

export function calc(type, headingLevel) {
  const fn = calculators[type];
  if (!fn) throw new Error(`Unknown calculator: ${type}`);
  return fn(headingLevel);
}
