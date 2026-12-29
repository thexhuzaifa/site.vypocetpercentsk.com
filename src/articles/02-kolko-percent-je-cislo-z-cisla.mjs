export default {
  slug: 'kolko-percent-je-cislo-z-cisla',
  title: 'Koľko percent je číslo z čísla: postup a príklady',
  description:
    'Ako zistiť, koľko percent tvorí jedno číslo z druhého. Vzorec, zaokrúhľovanie, výsledky testov, podiely v rozpočte a časté chyby.',
  category: 'Základy',
  icon: '÷',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Chcete vedieť, akú časť platu tvorí nájom, koľko bodov ste získali v teste alebo aký podiel má jedna položka v rozpočte? Vždy ide o tú istú úlohu: koľko percent je jedno číslo z druhého.',
  body: `
<h2>Vzorec</h2>
<div class="formula">
  <p><span class="f">percentá = časť / celok × 100</span></p>
</div>
<p><strong>Celok</strong> (základ) je hodnota, ku ktorej sa vzťahujete, teda 100 %. <strong>Časť</strong> je hodnota, ktorej podiel hľadáte. Výsledok delenia je desatinné číslo, ktoré vynásobením stovkou prevediete na percentá.</p>
{{calc:what-pct}}

<h2>Riešené príklady</h2>
<div class="example">
  <strong>Výsledok testu</strong>
  <p>V teste ste získali 42 bodov zo 60. Koľko percent to je?</p>
  <p>42 / 60 = 0,7, teda 0,7 × 100 = <strong>70 %</strong>.</p>
</div>
<div class="example">
  <strong>Nájom a čistá mzda</strong>
  <p>Čistá mzda je 1 350 € a nájom s energiami 540 €. Akú časť príjmu tvorí bývanie?</p>
  <p>540 / 1 350 = 0,4, teda <strong>40 %</strong>.</p>
</div>
<div class="example">
  <strong>Časť väčšia ako celok</strong>
  <p>Plán predaja bol 800 kusov, predalo sa 1 000 kusov. Na koľko percent sa plán splnil?</p>
  <p>1 000 / 800 = 1,25, teda <strong>125 %</strong>. Plán bol prekročený o 25 %.</p>
</div>

<h2>Ako správne určiť celok</h2>
<p>Najviac chýb vzniká pri výbere toho, čo je 100 %. Pomáha otázka „percent z čoho?“. Celok je to, čo nasleduje po slove „z“:</p>
<ul>
  <li>„Koľko percent <em>z príjmu</em> tvorí nájom?“ – celok je príjem.</li>
  <li>„Koľko percent <em>zo všetkých žiakov</em> prospelo?“ – celok sú všetci žiaci.</li>
  <li>„O koľko percent je nová cena vyššia <em>ako pôvodná</em>?“ – celok je pôvodná cena. Toto je už úloha na <a href="/clanky/percentualny-narast-a-pokles/">percentuálnu zmenu</a>.</li>
</ul>
<div class="note">
  <p>Rovnaké dve čísla dajú rôzne percentá podľa toho, ktoré z nich je celok. 30 je 50 % zo 60, ale 60 je 200 % z 30.</p>
</div>

<h2>Zaokrúhľovanie</h2>
<p>Pri delení často vyjde dlhé desatinné číslo. Napríklad 7 z 9 je 0,7777…, teda 77,78 % po zaokrúhlení na dve desatinné miesta. Odporúčania:</p>
<ul>
  <li>Zaokrúhľujte až na konci výpočtu, nie medzivýsledky.</li>
  <li>V bežnom texte zvyčajne stačí jedno desatinné miesto (77,8 %).</li>
  <li>Ak sčítavate podiely viacerých položiek, po zaokrúhlení nemusí súčet vyjsť presne 100 %. Je to normálne, nie chyba.</li>
</ul>

<h2>Podiely v rozpočte</h2>
<p>Ak máte viac položiek, vypočítajte podiel každej z nich voči tomu istému celku.</p>
<div class="table-wrap">
<table>
  <caption>Príklad mesačného rozpočtu s príjmom 1 600 €</caption>
  <thead><tr><th>Položka</th><th>Suma</th><th>Podiel</th></tr></thead>
  <tbody>
    <tr><td>Bývanie</td><td>560 €</td><td>35 %</td></tr>
    <tr><td>Potraviny</td><td>320 €</td><td>20 %</td></tr>
    <tr><td>Doprava</td><td>160 €</td><td>10 %</td></tr>
    <tr><td>Sporenie</td><td>240 €</td><td>15 %</td></tr>
    <tr><td>Ostatné</td><td>320 €</td><td>20 %</td></tr>
    <tr><th>Spolu</th><th>1 600 €</th><th>100 %</th></tr>
  </tbody>
</table>
</div>
<p>V tabuľkovom procesore stačí vzorec <code>=B2/B$7</code> a formát bunky „percentá“. Viac v článku <a href="/clanky/percenta-v-exceli/">Percentá v Exceli a Google Tabuľkách</a>.</p>

<h2>Časté chyby</h2>
<ul>
  <li>Delenie v opačnom poradí (celok / časť).</li>
  <li>Zabudnuté násobenie stovkou: výsledok 0,7 nie je 0,7 %, ale 70 %.</li>
  <li>Porovnávanie percent z rôznych celkov. 30 % z malej skupiny môže byť menej ľudí ako 10 % z veľkej.</li>
</ul>
`,
  faq: [
    ['Koľko percent je 1 z 3?', '1 / 3 = 0,3333…, teda približne 33,33 %.'],
    ['Ako vypočítam percentá bez kalkulačky?', 'Skúste zlomok upraviť na menovateľa 100. Napríklad 13/20 = 65/100 = 65 %. Pomáha aj odhad: 19 z 40 je o niečo menej ako polovica, teda trochu menej ako 50 % (presne 47,5 %).'],
    ['Čo ak je celok nula?', 'Delenie nulou nie je definované, takže percentuálny podiel z nulového celku sa vypočítať nedá.'],
  ],
  sources: [
    ['Microsoft Support: Calculate percentages', 'https://support.microsoft.com/en-us/excel/calculate-percentages'],
    ['Eurostat: Glossary – Percentage change', 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_change'],
  ],
  related: ['ako-vypocitat-percenta', 'percentualny-narast-a-pokles', 'percenta-v-exceli'],
};
