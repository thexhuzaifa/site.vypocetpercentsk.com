export default {
  slug: 'percentualny-narast-a-pokles',
  title: 'Percentuálna zmena: ako vypočítať nárast a pokles v %',
  seoTitle: 'Percentuálna zmena: výpočet nárastu a poklesu',
  description:
    'Vzorec na percentuálny nárast a pokles, riešené príklady s cenami a mzdami, rozdiel medzi zmenou o % a na % a najčastejšie omyly.',
  category: 'Zmeny v %',
  icon: '↗',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'O koľko percent zdraželo pečivo, o koľko vám stúpla mzda alebo o koľko klesla spotreba energie? Percentuálna zmena porovnáva novú hodnotu s pôvodnou a vyjadrí rozdiel ako podiel z pôvodnej hodnoty.',
  body: `
<h2>Vzorec na percentuálnu zmenu</h2>
<div class="formula">
  <p><span class="f">zmena v % = (nová hodnota − pôvodná hodnota) / pôvodná hodnota × 100</span></p>
</div>
<p>Kladný výsledok znamená nárast, záporný pokles. Základom (100 %) je vždy <strong>pôvodná</strong> hodnota, teda tá, od ktorej zmenu meriate. Rovnakú definíciu používa aj Eurostat vo svojom glosári štatistických pojmov.</p>
{{calc:change}}

<h2>Príklady nárastu</h2>
<div class="example">
  <strong>Zvýšenie mzdy</strong>
  <p>Hrubá mzda stúpla z 1 520 € na 1 610 €.</p>
  <p>(1 610 − 1 520) / 1 520 × 100 = 90 / 1 520 × 100 ≈ <strong>5,92 %</strong>.</p>
</div>
<div class="example">
  <strong>Zdraženie</strong>
  <p>Cena bochníka chleba sa zmenila z 1,89 € na 2,09 €.</p>
  <p>0,20 / 1,89 × 100 ≈ <strong>10,58 %</strong>.</p>
</div>

<h2>Príklady poklesu</h2>
<div class="example">
  <strong>Nižšia spotreba</strong>
  <p>Ročná spotreba elektriny klesla z 3 200 kWh na 2 720 kWh.</p>
  <p>(2 720 − 3 200) / 3 200 × 100 = −480 / 3 200 × 100 = <strong>−15 %</strong>, teda pokles o 15 %.</p>
</div>
<p>Pokles nikdy nemôže byť väčší ako 100 %, ak hodnoty nie sú záporné. Pokles o 100 % znamená, že nová hodnota je nula. Nárast však môže byť ľubovoľne veľký: zo 40 na 100 je nárast o 150 %.</p>

<h2>Zmena „o“ percent a „na“ percent</h2>
<p>Tieto dve formulácie sa často zamieňajú, hoci znamenajú niečo iné:</p>
<ul>
  <li><strong>Zvýšenie o 20 %</strong>: nová hodnota je 120 % pôvodnej (100 → 120).</li>
  <li><strong>Zvýšenie na 120 %</strong>: to isté, iba inak povedané.</li>
  <li><strong>Zníženie o 20 %</strong>: nová hodnota je 80 % pôvodnej (100 → 80).</li>
  <li><strong>Zníženie na 20 %</strong>: nová hodnota je iba pätina pôvodnej (100 → 20), čo je pokles o 80 %.</li>
</ul>

<h2>Ako pripočítať alebo odpočítať percentá</h2>
<p>Ak poznáte pôvodnú hodnotu a percento zmeny, novú hodnotu dostanete jedným násobením:</p>
<div class="formula">
  <p><span class="f">po zvýšení o p %: hodnota × (1 + p/100)</span></p>
  <p><span class="f">po znížení o p %: hodnota × (1 − p/100)</span></p>
</div>
<p>Napríklad nájom 650 € zvýšený o 4 % je 650 × 1,04 = 676 €.</p>
{{calc:add-sub}}

<h2>Prečo nárast a pokles nie sú symetrické</h2>
<p>Ak cena stúpne zo 100 € na 125 €, je to nárast o 25 %. Ak potom klesne späť na 100 €, je to pokles iba o 20 %, pretože základom je už 125 €. Rovnaký rozdiel 25 € je z väčšieho základu menšie percento.</p>
<p>Preto ani nárast o 10 % a následný pokles o 10 % nevráti hodnotu na začiatok: 100 × 1,1 × 0,9 = 99. Podrobne to vysvetľujeme v článku <a href="/clanky/postupne-percentualne-zmeny/">Postupné percentuálne zmeny</a>.</p>

<h2>Percentuálna zmena pri sadzbách</h2>
<p>Ak sa mení hodnota, ktorá je sama v percentách (úroková sadzba, nezamestnanosť, DPH), rozlišujte zmenu v percentách a v percentuálnych bodoch. Rast úroku z 3 % na 4 % je rast o 1 percentuálny bod, ale o 33,3 %. Viac v článku <a href="/clanky/percenta-vs-percentualne-body/">Percentá a percentuálne body</a>.</p>
`,
  faq: [
    ['Môže byť percentuálny pokles väčší ako 100 %?', 'Pri kladných hodnotách nie. Pokles o 100 % znamená, že hodnota klesla na nulu. Pri hodnotách, ktoré môžu byť záporné (napríklad zisk), sa percentuálna zmena interpretuje opatrne alebo sa vôbec neuvádza.'],
    ['Ako vypočítam zmenu, ak je pôvodná hodnota nula?', 'Nedá sa to, pretože by ste delili nulou. V takom prípade uveďte len absolútny rozdiel, napríklad „z 0 na 12 kusov“.'],
    ['Aký je rozdiel medzi absolútnou a relatívnou zmenou?', 'Absolútna zmena je rozdiel v jednotkách (napríklad +90 €). Relatívna zmena je ten istý rozdiel vyjadrený v percentách z pôvodnej hodnoty (+5,92 %).'],
  ],
  sources: [
    ['Eurostat: Glossary – Percentage change', 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_change'],
    ['Microsoft Support: Calculate percentages (príklady percentuálnej zmeny)', 'https://support.microsoft.com/en-us/excel/calculate-percentages'],
  ],
  related: ['postupne-percentualne-zmeny', 'percenta-vs-percentualne-body', 'spatny-vypocet-percent'],
};
