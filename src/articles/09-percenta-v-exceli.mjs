export default {
  slug: 'percenta-v-exceli',
  title: 'Ako počítať percentá v Exceli a Google Tabuľkách',
  description:
    'Vzorce na percentá v Exceli a Google Tabuľkách: podiel z celku, percentuálna zmena, pripočítanie a odpočítanie percent, DPH a formát buniek.',
  category: 'Nástroje',
  icon: 'fx',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Tabuľkový procesor vypočíta percentá za vás, ak mu dáte správny vzorec a bunke správny formát. Tu sú vzorce, ktoré pokryjú väčšinu bežných úloh v Exceli aj v Google Tabuľkách.',
  body: `
<h2>Ako tabuľka chápe percentá</h2>
<p>Excel aj Google Tabuľky ukladajú percentá ako desatinné čísla. Ak do bunky napíšete <code>15%</code>, uloží sa hodnota 0,15 a zobrazí sa ako 15 %. Percentuálny formát teda iba mení zobrazenie: hodnotu vynásobí stovkou a pridá znak %.</p>
<ul>
  <li><strong>Excel:</strong> na karte Domov kliknite v skupine Číslo na tlačidlo <code>%</code> (Štýl percent). Počet desatinných miest upravíte tlačidlami vedľa neho.</li>
  <li><strong>Google Tabuľky:</strong> v ponuke Formát zvoľte Číslo a potom Percentá, alebo použite tlačidlo <code>%</code> na paneli nástrojov.</li>
</ul>
<div class="note"><p>V slovenskom nastavení sa ako desatinný oddeľovač používa čiarka a ako oddeľovač argumentov funkcií bodkočiarka. Vzorce nižšie používajú iba základné operácie, takže fungujú v každom jazykovom nastavení.</p></div>

<h2>Podiel z celku</h2>
<p>V bunke A2 je časť, v B2 celok. Do C2 zadajte:</p>
<div class="formula"><p><code>=A2/B2</code></p></div>
<p>a bunku naformátujte ako percentá. Napríklad 42 / 50 sa zobrazí ako 84 %. Rovnaký príklad uvádza aj pomocník Microsoftu.</p>
<p>Ak majú všetky riadky rovnaký celok (napríklad súčet v bunke B10), použite absolútny odkaz so znakom dolára, aby sa pri kopírovaní vzorca nemenil:</p>
<div class="formula"><p><code>=B2/$B$10</code></p></div>

<h2>Percentuálna zmena</h2>
<p>Pôvodná hodnota je v A2, nová v B2:</p>
<div class="formula"><p><code>=(B2-A2)/A2</code></p></div>
<p>Pri formáte percent sa nárast zobrazí kladne a pokles záporne. Napríklad z 2 342 na 2 500 je to 6,75 %. Ak môže byť pôvodná hodnota nulová, ošetrite chybu delenia nulou funkciou IFERROR (v slovenskom Exceli môže mať funkcia lokalizovaný názov).</p>

<h2>Pripočítanie a odpočítanie percent</h2>
<p>Hodnota je v A2, percento v B2 (napríklad 8 %):</p>
<div class="formula">
  <p>zvýšenie: <code>=A2*(1+B2)</code></p>
  <p>zníženie: <code>=A2*(1-B2)</code></p>
</div>
<p>Ak percento v B2 nie je vo formáte percent, ale ako obyčajné číslo 8, použite <code>=A2*(1+B2/100)</code>.</p>

<h2>Koľko je X % z čísla</h2>
<div class="formula"><p><code>=A2*B2</code></p></div>
<p>kde A2 je základ a B2 percento vo formáte percent. Bez percentuálneho formátu: <code>=A2*B2/100</code>.</p>

<h2>DPH v tabuľke</h2>
<p>Sadzbu DPH (napríklad 23 %) si dajte do samostatnej bunky, napríklad F1, a odkazujte na ňu absolútne. Pri zmene sadzby tak upravíte jedinú bunku.</p>
<div class="table-wrap">
<table>
  <caption>Vzorce pre DPH (sadzba v bunke F1, suma v A2)</caption>
  <thead><tr><th>Úloha</th><th>Vzorec</th></tr></thead>
  <tbody>
    <tr><td>DPH zo sumy bez DPH</td><td><code>=A2*$F$1</code></td></tr>
    <tr><td>Cena s DPH</td><td><code>=A2*(1+$F$1)</code></td></tr>
    <tr><td>Základ zo sumy s DPH</td><td><code>=A2/(1+$F$1)</code></td></tr>
    <tr><td>DPH zo sumy s DPH</td><td><code>=A2-A2/(1+$F$1)</code></td></tr>
  </tbody>
</table>
</div>
<p>Vysvetlenie výpočtu nájdete v článku <a href="/clanky/vypocet-dph/">Výpočet DPH na Slovensku</a>.</p>

<h2>Časté problémy</h2>
<ul>
  <li><strong>Zobrazuje sa 1500 % namiesto 15 %.</strong> Do bunky ste zadali 15 a potom ju naformátovali ako percentá. Zadajte 15 % alebo 0,15.</li>
  <li><strong>Výsledok sa nezmenil po zmene čísla.</strong> Skontrolujte, či máte zapnutý automatický výpočet a či bunka neobsahuje text.</li>
  <li><strong>Pri kopírovaní vzorca sa posúva celok.</strong> Použite absolútny odkaz ($B$10).</li>
  <li><strong>Vzorec sa zobrazuje ako text.</strong> Bunka má formát Text. Zmeňte formát na Všeobecný a vzorec zadajte znova.</li>
</ul>
`,
  faq: [
    ['Ako v Exceli vypočítam, koľko percent je jedno číslo z druhého?', 'Vydeľte časť celkom, napríklad =A2/B2, a bunku naformátujte ako percentá.'],
    ['Ako zaokrúhlim percentá v tabuľke?', 'Najjednoduchšie je upraviť počet zobrazených desatinných miest. Ak potrebujete zaokrúhlenú hodnotu aj na ďalší výpočet, použite funkciu na zaokrúhľovanie (v anglickom Exceli ROUND).'],
    ['Fungujú tieto vzorce aj v LibreOffice Calc?', 'Áno. Základné operácie s percentami sú rovnaké vo všetkých bežných tabuľkových procesoroch.'],
  ],
  sources: [
    ['Microsoft Support: Calculate percentages', 'https://support.microsoft.com/en-us/excel/calculate-percentages'],
    ['Microsoft Support: Format numbers as percentages in Excel', 'https://support.microsoft.com/excel/format-numbers-as-percentages-in-excel'],
    ['Google Docs Editors Help: Format numbers in a spreadsheet', 'https://support.google.com/docs/answer/56470?hl=en'],
  ],
  related: ['kolko-percent-je-cislo-z-cisla', 'vypocet-dph', 'percentualny-narast-a-pokles'],
};
