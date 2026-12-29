export default {
  slug: 'ako-vypocitat-percenta',
  title: 'Ako vypočítať percentá: vzorec, postup a príklady',
  description:
    'Naučte sa počítať percentá krok za krokom. Základný vzorec, tri typy úloh, počítanie spamäti a riešené príklady zo života.',
  category: 'Základy',
  icon: '%',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Percentá stretávate pri zľavách, mzdách, úrokoch aj v štatistikách. Keď pochopíte jeden jednoduchý vzťah medzi tromi číslami, vyriešite takmer každú percentuálnu úlohu.',
  body: `
<h2>Čo je percento</h2>
<p>Slovo <em>percento</em> pochádza z latinského <em>per centum</em>, teda „zo sto“. Jedno percento (1 %) je jedna stotina celku. Ak má celok hodnotu 100 %, potom:</p>
<ul>
  <li>1 % = 1/100 = 0,01,</li>
  <li>25 % = 25/100 = 0,25 (štvrtina),</li>
  <li>50 % = 50/100 = 0,5 (polovica),</li>
  <li>150 % = 1,5 (celok a ešte jeho polovica).</li>
</ul>
<p>Percento je teda iba iný zápis zlomku so stovkou v menovateli. Vďaka tomu sa dajú ľahko porovnávať podiely z rôzne veľkých celkov, napríklad úspešnosť dvoch tried s rôznym počtom žiakov.</p>

<h2>Tri pojmy, ktoré potrebujete</h2>
<p>Každá percentuálna úloha pracuje s trojicou čísel:</p>
<ul>
  <li><strong>Základ (z)</strong> je celok, teda 100 %. Napríklad pôvodná cena tovaru alebo celkový počet žiakov.</li>
  <li><strong>Počet percent (p)</strong> hovorí, akú časť zo základu hľadáme alebo poznáme, napríklad 20 %.</li>
  <li><strong>Percentová časť (č)</strong> je hodnota, ktorá týmto percentám zodpovedá, napríklad 20 % z 300 € je 60 €.</li>
</ul>
<div class="formula">
  <p><span class="f">č = z × p / 100</span></p>
  <p><span class="f">p = č / z × 100</span></p>
  <p><span class="f">z = č × 100 / p</span></p>
</div>
<p>Všetky tri vzorce sú len úpravou toho istého vzťahu. Stačí si zapamätať prvý a ostatné z neho odvodíte.</p>

<h2>Typ 1: Koľko je p % zo základu</h2>
<p>Toto je najčastejšia úloha. Percentá prepíšte na desatinné číslo (vydelíte ich stovkou) a vynásobte základom.</p>
<div class="example">
  <strong>Príklad</strong>
  <p>Koľko je 18 % z 2 450 €?</p>
  <p>18 % = 0,18, teda 0,18 × 2 450 = <strong>441 €</strong>.</p>
</div>
{{calc:pct-of}}

<h2>Typ 2: Koľko percent je časť zo základu</h2>
<p>Časť vydeľte základom a výsledok vynásobte stovkou.</p>
<div class="example">
  <strong>Príklad</strong>
  <p>Z 28 žiakov napísalo test na jednotku 7 žiakov. Koľko percent to je?</p>
  <p>7 / 28 = 0,25, teda 0,25 × 100 = <strong>25 %</strong>.</p>
</div>
<p>Podrobnejšie sa tejto úlohe venuje článok <a href="/clanky/kolko-percent-je-cislo-z-cisla/">Koľko percent je číslo z čísla</a>.</p>

<h2>Typ 3: Aký je základ, ak poznám časť a percentá</h2>
<p>Časť vydeľte počtom percent a vynásobte stovkou. Inak povedané, najprv zistíte, koľko je 1 %, a potom celých 100 %.</p>
<div class="example">
  <strong>Príklad</strong>
  <p>Záloha 30 % na kuchynskú linku bola 1 260 €. Koľko stojí celá linka?</p>
  <p>1 % = 1 260 / 30 = 42 €, teda 100 % = 42 × 100 = <strong>4 200 €</strong>.</p>
</div>

<h2>Postup cez 1 % (trojčlenka)</h2>
<p>Ak si nie ste istí vzorcom, použite úvahu cez jedno percento. Je pomalšia, ale takmer sa v nej nedá pomýliť:</p>
<ol>
  <li>Zapíšte si, čo zodpovedá 100 % (alebo inému známemu počtu percent).</li>
  <li>Vydeľte, aby ste dostali hodnotu 1 %.</li>
  <li>Vynásobte hľadaným počtom percent.</li>
</ol>
<p>Viac príkladov nájdete v článku <a href="/clanky/trojclenka-a-percenta/">Trojčlenka a percentá</a>.</p>

<h2>Počítanie percent spamäti</h2>
<p>Pri nakupovaní sa hodia jednoduché skratky:</p>
<div class="table-wrap">
<table>
  <caption>Rýchle odhady percent</caption>
  <thead><tr><th>Percentá</th><th>Ako na to</th><th>Príklad zo 360</th></tr></thead>
  <tbody>
    <tr><td>10 %</td><td>posuňte desatinnú čiarku o jedno miesto doľava</td><td>36</td></tr>
    <tr><td>5 %</td><td>polovica z 10 %</td><td>18</td></tr>
    <tr><td>1 %</td><td>posuňte čiarku o dve miesta doľava</td><td>3,6</td></tr>
    <tr><td>25 %</td><td>vydeľte štyrmi</td><td>90</td></tr>
    <tr><td>20 %</td><td>dvakrát 10 %</td><td>72</td></tr>
    <tr><td>15 %</td><td>10 % + 5 %</td><td>54</td></tr>
    <tr><td>50 %</td><td>vydeľte dvomi</td><td>180</td></tr>
  </tbody>
</table>
</div>
<p>Platí aj užitočná „otočka“: p % z čísla z je to isté ako z % z čísla p. Napríklad 8 % z 50 je rovnako ako 50 % z 8, teda 4.</p>

<h2>Najčastejšie chyby</h2>
<ul>
  <li><strong>Zlý základ.</strong> Pri zdražení a následnom zlacnení sa základ mení. O tom píšeme v článku <a href="/clanky/postupne-percentualne-zmeny/">Postupné percentuálne zmeny</a>.</li>
  <li><strong>Sčítanie zliav.</strong> Zľava 20 % a ďalších 10 % nie je 30 %. Pozrite si <a href="/clanky/vypocet-zlavy/">výpočet zľavy</a>.</li>
  <li><strong>Zámena percent a percentuálnych bodov.</strong> Rast sadzby zo 4 % na 5 % je rast o 1 percentuálny bod, ale o 25 %. Vysvetlenie nájdete v článku <a href="/clanky/percenta-vs-percentualne-body/">Percentá a percentuálne body</a>.</li>
  <li><strong>Zabudnuté delenie stovkou.</strong> 18 % z 2 450 nie je 18 × 2 450, ale 0,18 × 2 450.</li>
</ul>
`,
  faq: [
    ['Ako vypočítam 1 % z čísla?', 'Číslo vydeľte stovkou. Napríklad 1 % z 850 je 8,5.'],
    ['Môže byť viac ako 100 %?', 'Áno. Viac ako 100 % znamená viac ako celý základ. Napríklad 150 % z 40 je 60. Ak sa cena zvýši o 120 %, nová cena je 220 % pôvodnej.'],
    ['Ako zapísať percentá desatinným číslom?', 'Počet percent vydeľte stovkou: 7 % = 0,07, 12,5 % = 0,125, 100 % = 1.'],
  ],
  sources: [
    ['Eurostat: Glossary – Percentage change', 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_change'],
    ['Microsoft Support: Calculate percentages', 'https://support.microsoft.com/en-us/excel/calculate-percentages'],
  ],
  related: ['kolko-percent-je-cislo-z-cisla', 'trojclenka-a-percenta', 'percentualny-narast-a-pokles'],
};
