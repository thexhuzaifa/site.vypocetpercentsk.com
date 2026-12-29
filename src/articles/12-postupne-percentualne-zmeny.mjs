export default {
  slug: 'postupne-percentualne-zmeny',
  title: 'Postupné percentuálne zmeny a priemerná ročná zmena (CAGR)',
  seoTitle: 'Postupné percentuálne zmeny a CAGR',
  description:
    'Prečo +10 % a −10 % nie je nula, ako spojiť viac percentuálnych zmien za sebou a ako vypočítať priemerné ročné tempo rastu (CAGR).',
  category: 'Zmeny v %',
  icon: '×',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Ceny, mzdy aj investície sa menia postupne, rok po roku. Percentuálne zmeny za sebou sa však nesčítavajú, ale násobia. Tu je postup, ako ich správne spojiť a ako z nich získať priemerné ročné tempo.',
  body: `
<h2>Zmeny sa násobia, nie sčítavajú</h2>
<p>Každú percentuálnu zmenu prepíšte na koeficient (násobiteľ):</p>
<ul>
  <li>nárast o p % → koeficient 1 + p/100 (napríklad +10 % → 1,10),</li>
  <li>pokles o p % → koeficient 1 − p/100 (napríklad −10 % → 0,90).</li>
</ul>
<p>Celkovú zmenu dostanete vynásobením všetkých koeficientov:</p>
<div class="formula">
  <p><span class="f">celkový koeficient = k₁ × k₂ × … × kₙ</span></p>
  <p><span class="f">celková zmena v % = (celkový koeficient − 1) × 100</span></p>
</div>

<h2>Prečo +10 % a −10 % nie je nula</h2>
<div class="example">
  <strong>Príklad</strong>
  <p>Akcia stojí 100 €. Prvý deň stúpne o 10 % na 110 €, druhý deň klesne o 10 %. Pokles sa počíta zo 110 €, teda o 11 €. Konečná cena je <strong>99 €</strong>.</p>
  <p>Koeficientmi: 1,10 × 0,90 = 0,99, teda celková zmena −1 %.</p>
</div>
<p>Čím sú zmeny väčšie, tým je rozdiel výraznejší. Po náraste o 50 % a poklese o 50 % zostane zo 100 € iba 75 €. Po poklese o 50 % treba nárast o 100 %, aby ste sa vrátili na pôvodnú hodnotu.</p>
<div class="table-wrap">
<table>
  <caption>Aký nárast treba na vyrovnanie poklesu</caption>
  <thead><tr><th>Pokles</th><th>Potrebný nárast na návrat</th></tr></thead>
  <tbody>
    <tr><td>−10 %</td><td>+11,1 %</td></tr>
    <tr><td>−20 %</td><td>+25 %</td></tr>
    <tr><td>−25 %</td><td>+33,3 %</td></tr>
    <tr><td>−33,3 %</td><td>+50 %</td></tr>
    <tr><td>−50 %</td><td>+100 %</td></tr>
    <tr><td>−75 %</td><td>+300 %</td></tr>
  </tbody>
</table>
</div>

<h2>Opakovaný rast</h2>
<p>Ak hodnota rastie o 10 % tri roky po sebe, celkový rast nie je 30 %, ale 1,1 × 1,1 × 1,1 = 1,331, teda <strong>33,1 %</strong>. Tento efekt je základom zloženého úročenia, o ktorom píšeme v článku <a href="/clanky/jednoduche-a-zlozene-urocenie/">Jednoduché a zložené úročenie</a>.</p>
<p>Opačne pri poklese: päť rokov po sebe −10 % nie je −50 %, ale 0,9<sup>5</sup> ≈ 0,5905, teda pokles o približne <strong>40,95 %</strong>.</p>

<h2>Rôzne zmeny za sebou</h2>
<div class="example">
  <strong>Príklad s cenami</strong>
  <p>Ceny stúpli v prvom roku o 5 %, v druhom o 3 % a v treťom o 8 %. O koľko stúpli spolu?</p>
  <p>1,05 × 1,03 × 1,08 = 1,16802, teda o <strong>16,80 %</strong>, nie o 16 %.</p>
</div>

<h2>Priemerná ročná zmena (CAGR)</h2>
<p>Ak poznáte iba počiatočnú a konečnú hodnotu, priemerné ročné tempo zmeny vypočítate ako geometrický priemer. V angličtine sa označuje CAGR (compound annual growth rate):</p>
<div class="formula">
  <p><span class="f">CAGR = (konečná / počiatočná)<sup>1/n</sup> − 1</span></p>
</div>
<p>kde n je počet rokov. Výsledok vynásobte stovkou, aby ste dostali percentá.</p>
<div class="example">
  <strong>Príklad</strong>
  <p>Hodnota sporenia stúpla za 5 rokov z 10 000 € na 14 000 €. Celkový rast je 40 %.</p>
  <p>CAGR = (14 000 / 10 000)<sup>1/5</sup> − 1 = 1,4<sup>0,2</sup> − 1 ≈ 0,0696, teda <strong>6,96 % ročne</strong>.</p>
  <p>Jednoduchý priemer 40 % / 5 = 8 % by bol nadhodnotený: 10 000 × 1,08<sup>5</sup> ≈ 14 693 €, nie 14 000 €.</p>
</div>
{{calc:cagr}}
<p>Pri troch rokoch s rastom 5 %, 3 % a 8 % je priemerná ročná zmena 1,16802<sup>1/3</sup> − 1 ≈ 5,31 %. Aritmetický priemer (5,33 %) je tu podobný, no pri väčších výkyvoch sa oba priemery výrazne líšia.</p>

<h2>Kde sa to používa</h2>
<ul>
  <li><strong>Inflácia:</strong> kumulovaná inflácia za viac rokov je súčin ročných koeficientov.</li>
  <li><strong>Investície:</strong> výnosy fondov sa porovnávajú cez priemerný ročný výnos, nie súčet ročných výnosov.</li>
  <li><strong>Firmy a štatistika:</strong> priemerné tempo rastu tržieb, obyvateľstva či HDP.</li>
  <li><strong>Mzdy:</strong> či rast mzdy za niekoľko rokov dobehol rast cien.</li>
</ul>
<div class="note"><p>Pri hodnotení investícií pamätajte, že minulé výnosy nezaručujú budúce. Priemerné tempo nehovorí nič o výkyvoch počas obdobia.</p></div>
`,
  faq: [
    ['Ak cena klesne o 20 % a potom stúpne o 20 %, aká bude?', 'O 4 % nižšia ako pôvodne, pretože 0,8 × 1,2 = 0,96.'],
    ['Záleží na poradí zmien?', 'Nie. Násobenie je zameniteľné, takže +10 % a potom −10 % vyjde rovnako ako −10 % a potom +10 %.'],
    ['Aký je rozdiel medzi CAGR a priemerným rastom?', 'CAGR je geometrický priemer a zohľadňuje, že sa zmeny násobia. Aritmetický priemer ročných zmien ho zvyčajne nadhodnocuje.'],
  ],
  sources: [
    ['Eurostat: Glossary – Percentage change', 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_change'],
    ['Investopedia: Compound Annual Growth Rate (CAGR)', 'https://www.investopedia.com/terms/c/cagr.asp'],
    ['Finančný kompas: Zložené úročenie', 'https://www.financnykompas.sk/clanok/zlozene-urocenie'],
  ],
  related: ['percentualny-narast-a-pokles', 'jednoduche-a-zlozene-urocenie', 'spatny-vypocet-percent'],
};
