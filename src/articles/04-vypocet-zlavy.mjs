export default {
  slug: 'vypocet-zlavy',
  title: 'Výpočet zľavy: cena po zľave a koľko ušetríte',
  description:
    'Ako vypočítať cenu po zľave, hodnotu zľavy v eurách, dvojitú zľavu a akcie typu 2 + 1 zadarmo. Príklady a rýchle triky na nákupy.',
  category: 'Nakupovanie',
  icon: '−',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Výpredaje, Black Friday aj akciové letáky lákajú veľkými číslami. S pár jednoduchými výpočtami rýchlo zistíte, koľko naozaj zaplatíte a ktorá ponuka je výhodnejšia.',
  body: `
<h2>Cena po zľave</h2>
<p>Zľava v percentách sa počíta z pôvodnej ceny. Cenu po zľave dostanete tak, že pôvodnú cenu vynásobíte podielom, ktorý zaplatíte:</p>
<div class="formula">
  <p><span class="f">cena po zľave = pôvodná cena × (1 − zľava/100)</span></p>
  <p><span class="f">ušetríte = pôvodná cena × zľava/100</span></p>
</div>
<div class="example">
  <strong>Príklad</strong>
  <p>Bunda stojí 89,90 € a je zľavnená o 30 %.</p>
  <p>Zaplatíte 70 % ceny: 89,90 × 0,70 = <strong>62,93 €</strong>. Ušetríte 89,90 × 0,30 = 26,97 €.</p>
</div>
{{calc:discount}}

<h2>Rýchly odhad v obchode</h2>
<ul>
  <li><strong>10 %</strong> – posuňte desatinnú čiarku: z 74 € je to 7,40 €.</li>
  <li><strong>20 %</strong> – dvakrát 10 %: z 74 € je to 14,80 €.</li>
  <li><strong>25 %</strong> – štvrtina: zo 120 € je to 30 €.</li>
  <li><strong>30 %</strong> – trikrát 10 %: zo 74 € je to 22,20 €.</li>
  <li><strong>50 %</strong> – polovica.</li>
</ul>

<h2>Dve zľavy po sebe nie sú súčet</h2>
<p>Ak je tovar zľavnený o 20 % a pri pokladni dostanete ešte 10 % navyše, celková zľava nie je 30 %. Druhá zľava sa počíta už zo zníženej ceny:</p>
<div class="example">
  <strong>Príklad</strong>
  <p>Pôvodná cena 200 €. Po prvej zľave 20 %: 200 × 0,8 = 160 €. Po druhej zľave 10 %: 160 × 0,9 = <strong>144 €</strong>.</p>
  <p>Celková zľava je 56 € z 200 €, teda <strong>28 %</strong>, nie 30 %.</p>
</div>
<p>Všeobecne: celkový podiel, ktorý zaplatíte, je súčin (1 − z₁) × (1 − z₂). Pri 20 % a 10 % je to 0,8 × 0,9 = 0,72, teda zaplatíte 72 % a zľava je 28 %. Na poradí zliav nezáleží.</p>

<h2>Akcie typu „2 + 1 zadarmo“ a „druhý kus za polovicu“</h2>
<p>Takéto akcie prepočítajte na zľavu na jeden kus:</p>
<div class="table-wrap">
<table>
  <caption>Skutočná zľava pri bežných akciách</caption>
  <thead><tr><th>Akcia</th><th>Zaplatíte</th><th>Zľava na kus</th></tr></thead>
  <tbody>
    <tr><td>2 + 1 zadarmo</td><td>2 z 3 kusov</td><td>33,3 %</td></tr>
    <tr><td>1 + 1 zadarmo</td><td>1 z 2 kusov</td><td>50 %</td></tr>
    <tr><td>3 za cenu 2</td><td>2 z 3 kusov</td><td>33,3 %</td></tr>
    <tr><td>Druhý kus za polovicu</td><td>1,5 z 2 kusov</td><td>25 %</td></tr>
    <tr><td>Tretí kus zadarmo pri kúpe 3</td><td>2 z 3 kusov</td><td>33,3 %</td></tr>
  </tbody>
</table>
</div>
<p>Zľava na kus má zmysel iba vtedy, ak tovar naozaj spotrebujete. Kúpa troch kusov namiesto jedného zvyčajne znamená vyšší výdavok, nie úsporu.</p>

<h2>Ako zistiť, o koľko percent je tovar zľavnený</h2>
<p>Ak vidíte len pôvodnú a novú cenu, použite vzorec na percentuálnu zmenu:</p>
<div class="formula">
  <p><span class="f">zľava v % = (pôvodná − nová) / pôvodná × 100</span></p>
</div>
<p>Napríklad z 149 € na 119 €: 30 / 149 × 100 ≈ 20,1 %.</p>

<h2>Aká bola cena pred zľavou</h2>
<p>Ak poznáte cenu po zľave a percento, pôvodnú cenu nezískate pripočítaním percent. Cenu po zľave treba vydeliť podielom, ktorý ste zaplatili. Napríklad 67,20 € po zľave 20 % je 67,20 / 0,8 = 84 €. Postup vysvetľujeme v článku <a href="/clanky/spatny-vypocet-percent/">Spätný výpočet percent</a>.</p>

<h2>Na čo si dať pozor</h2>
<ul>
  <li><strong>Z akej ceny je zľava?</strong> Podľa pravidiel EÚ musí predajca pri oznámení zľavy uviesť predchádzajúcu cenu, teda najnižšiu cenu, za ktorú tovar predával počas obdobia aspoň 30 dní pred zľavou. Súdny dvor EÚ v rozsudku C-330/23 (september 2024) potvrdil, že aj samotné percento zľavy sa musí počítať z tejto ceny. Smernica dovoľuje štátom určiť výnimky, napríklad pre rýchlo sa kaziaci tovar.</li>
  <li><strong>Doprava a poplatky.</strong> Pri nákupe cez internet pripočítajte poštovné, inak porovnávate neporovnateľné.</li>
  <li><strong>Cena za jednotku.</strong> Pri potravinách a drogérii porovnávajte cenu za kilogram alebo liter.</li>
</ul>
`,
  faq: [
    ['Je výhodnejšia zľava 25 % alebo 20 % + 5 %?', 'Zľava 25 %. Postupné zľavy 20 % a 5 % dávajú spolu 0,8 × 0,95 = 0,76, teda zľavu 24 %.'],
    ['Počíta sa zľava z ceny s DPH alebo bez DPH?', 'V obchodoch pre spotrebiteľov sa uvádza a počíta z konečnej ceny s DPH. Keďže DPH je percento zo základu, zľava v percentách vyjde rovnako z ceny s DPH aj bez nej.'],
    ['Ako vypočítam zľavu, ak poznám len sumu v eurách?', 'Sumu zľavy vydeľte pôvodnou cenou a vynásobte stovkou. Zľava 15 € z ceny 60 € je 15 / 60 × 100 = 25 %.'],
  ],
  sources: [
    ['EUR-Lex: Summary – Price indications on consumer products (smernica 98/6/ES)', 'https://eur-lex.europa.eu/EN/legal-content/summary/price-indications-on-consumer-products.html'],
    ['Súdny dvor EÚ: tlačové komuniké č. 152/24 k veci C-330/23 Aldi Süd', 'https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152sk.pdf'],
    ['Microsoft Support: Calculate percentages (zníženie o percento)', 'https://support.microsoft.com/en-us/excel/calculate-percentages'],
  ],
  related: ['spatny-vypocet-percent', 'percentualny-narast-a-pokles', 'vypocet-dph'],
};
