export default {
  slug: 'jednoduche-a-zlozene-urocenie',
  title: 'Jednoduché a zložené úročenie: výpočet úrokov v percentách',
  seoTitle: 'Jednoduché a zložené úročenie: výpočet úrokov',
  description:
    'Ako vypočítať úrok z vkladu alebo úveru. Vzorce pre jednoduché a zložené úročenie, vplyv frekvencie pripisovania, pravidlo 72 a daň z úrokov.',
  category: 'Financie',
  icon: '∑',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Úroková sadzba sa uvádza v percentách za rok, no výsledná suma závisí aj od toho, ako často sa úroky pripisujú a či sa úročia aj predtým pripísané úroky. Rozdiel medzi jednoduchým a zloženým úročením je pri dlhšom čase veľký.',
  body: `
<h2>Základné pojmy</h2>
<ul>
  <li><strong>Istina (K₀)</strong> je počiatočná suma, ktorú vložíte alebo si požičiate.</li>
  <li><strong>Úroková sadzba (i)</strong> je zvyčajne ročná, označuje sa „p. a.“ (per annum). Do vzorcov ju dosadzujeme ako desatinné číslo: 3 % = 0,03.</li>
  <li><strong>Doba (n)</strong> je počet rokov.</li>
  <li><strong>Frekvencia pripisovania (m)</strong> hovorí, koľkokrát za rok sa úroky pripíšu: ročne m = 1, štvrťročne m = 4, mesačne m = 12.</li>
</ul>

<h2>Jednoduché úročenie</h2>
<p>Pri jednoduchom úročení sa úrok počíta vždy len z pôvodnej istiny. Pripísané úroky sa ďalej neúročia.</p>
<div class="formula">
  <p><span class="f">úrok = K₀ × i × n</span></p>
  <p><span class="f">K = K₀ × (1 + i × n)</span></p>
</div>
<div class="example">
  <strong>Príklad</strong>
  <p>Vklad 5 000 € pri sadzbe 3 % p. a. na 10 rokov. Úrok = 5 000 × 0,03 × 10 = 1 500 €. Konečná suma = <strong>6 500 €</strong>.</p>
</div>
<p>Jednoduché úročenie sa používa najmä pri krátkodobých produktoch kratších ako rok. Ak napríklad termínovaný vklad trvá 6 mesiacov, úrok je K₀ × i × 6/12.</p>

<h2>Zložené úročenie</h2>
<p>Pri zloženom úročení sa pripísané úroky pridajú k istine a v ďalšom období sa úročia aj ony. Hovorí sa tomu aj „úrok z úrokov“.</p>
<div class="formula">
  <p><span class="f">K = K₀ × (1 + i)<sup>n</sup></span> (pripisovanie raz ročne)</p>
  <p><span class="f">K = K₀ × (1 + i/m)<sup>m × n</sup></span> (pripisovanie m-krát ročne)</p>
</div>
<div class="example">
  <strong>Príklad</strong>
  <p>Ten istý vklad 5 000 € pri 3 % p. a. na 10 rokov s ročným pripisovaním: 5 000 × 1,03<sup>10</sup> ≈ <strong>6 719,58 €</strong>. To je o 219,58 € viac ako pri jednoduchom úročení.</p>
</div>
{{calc:interest}}

<h2>Vplyv času</h2>
<p>Rozdiel medzi oboma spôsobmi rastie s dĺžkou obdobia. Pri vklade 1 000 € a sadzbe 5 % p. a.:</p>
<div class="table-wrap">
<table>
  <caption>Vklad 1 000 € pri 5 % p. a., bez daní a poplatkov</caption>
  <thead><tr><th>Roky</th><th>Jednoduché úročenie</th><th>Zložené úročenie (ročne)</th></tr></thead>
  <tbody>
    <tr><td>10</td><td>1 500,00 €</td><td>1 628,89 €</td></tr>
    <tr><td>20</td><td>2 000,00 €</td><td>2 653,30 €</td></tr>
    <tr><td>30</td><td>2 500,00 €</td><td>4 321,94 €</td></tr>
  </tbody>
</table>
</div>

<h2>Vplyv frekvencie pripisovania</h2>
<p>Čím častejšie sa úroky pripisujú, tým rýchlejšie sa začnú úročiť. Pri 5 000 € a 3 % p. a. na 10 rokov vyjde:</p>
<ul>
  <li>pripisovanie ročne: 6 719,58 €,</li>
  <li>štvrťročne: 6 741,74 €,</li>
  <li>mesačne: 6 746,77 €.</li>
</ul>
<p>Rozdiel je malý, ale pri vyšších sumách a sadzbách sa oplatí porovnávať. Preto banky uvádzajú aj ročnú percentuálnu mieru výnosu alebo pri úveroch ročnú percentuálnu mieru nákladov (RPMN), ktorá zahŕňa aj poplatky.</p>

<h2>Pravidlo 72</h2>
<p>Na rýchly odhad, za koľko rokov sa suma pri zloženom úročení zdvojnásobí, vydeľte číslo 72 ročnou sadzbou v percentách:</p>
<ul>
  <li>pri 3 % p. a.: 72 / 3 = približne 24 rokov (presne 23,4),</li>
  <li>pri 6 % p. a.: 72 / 6 = približne 12 rokov (presne 11,9).</li>
</ul>
<p>Pravidlo je odhad a najlepšie funguje pri sadzbách zhruba od 2 % do 12 %.</p>

<h2>Daň z úrokov</h2>
<p>Úroky z vkladov v slovenských bankách sú zdaňované zrážkovou daňou, ktorú strhne banka pred pripísaním úroku. V roku 2026 je jej sadzba 19 %. Ak je sadzba vkladu 3 % p. a., po zdanení dostanete približne 3 × 0,81 = 2,43 % p. a. Pri vklade 5 000 € na 10 rokov to znamená približne 6 357 € namiesto 6 720 €. Presné pravidlá a výnimky uvádza Finančná správa.</p>

<h2>Úroky z úveru</h2>
<p>Rovnaké vzorce platia aj pri dlhu, ak ho nesplácate. Pri úveroch splácaných anuitou (rovnakou mesačnou splátkou) sa však úrok počíta každý mesiac zo zostávajúcej istiny, preto celková zaplatená suma nezodpovedá jednoduchému vzorcu. Pri porovnávaní úverov sledujte RPMN a celkovú sumu, ktorú zaplatíte.</p>
<div class="note"><p>Výpočty na tejto stránke sú orientačné a nezohľadňujú poplatky, infláciu ani zmeny sadzieb. Nie sú finančným poradenstvom.</p></div>
`,
  faq: [
    ['Čo znamená skratka p. a.?', 'Per annum, teda ročne. Sadzba 3 % p. a. je 3 % za rok.'],
    ['Ako vypočítam mesačný úrok z ročnej sadzby?', 'Pri jednoduchom prepočte vydeľte ročnú sadzbu dvanástimi: 3 % p. a. zodpovedá 0,25 % mesačne. Úrok za mesiac z 10 000 € je teda 25 € pred zdanením.'],
    ['Je pri sporení lepšie zložené úročenie?', 'Áno, pri rovnakej sadzbe vám zložené úročenie prinesie viac, pretože úročí aj pripísané úroky. Rozdiel rastie s dĺžkou sporenia.'],
  ],
  sources: [
    ['Finančný kompas: Zložené úročenie', 'https://www.financnykompas.sk/clanok/zlozene-urocenie'],
    ['Tatra banka, Bankový slovník: Jednoduché úročenie', 'https://www.tatrabanka.sk/sk/pomoc-podpora/bankovy-slovnik/jednoduche-urocenie/'],
    ['Finančná správa SR: Daň vyberaná zrážkou (§ 43 zákona o dani z príjmov)', 'https://podpora.financnasprava.sk/856318-Da%C5%88-vyberan%C3%A1-zr%C3%A1%C5%BEkou--43-z%C3%A1kona-o-dani-z-pr%C3%ADjmov--'],
    ['PickTheBank: Deposit interest tax in Slovakia 2026', 'https://pickthebank.eu/blog/deposit-interest-tax-slovakia-2026/'],
  ],
  related: ['postupne-percentualne-zmeny', 'percenta-vs-percentualne-body', 'ako-vypocitat-percenta'],
};
