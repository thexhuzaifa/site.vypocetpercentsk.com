export default {
  slug: 'promile-a-prevody',
  title: 'Promile, percentá, zlomky a desatinné čísla: prevody',
  description:
    'Ako previesť percentá na desatinné číslo, zlomok a promile a naopak. Tabuľka bežných hodnôt, bázické body a príklady z praxe.',
  category: 'Základy',
  icon: '‰',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Percentá, promile, zlomky a desatinné čísla sú len rôzne zápisy toho istého podielu. Keď ich viete rýchlo prevádzať, ľahšie porovnáte ponuky, pochopíte štatistiky a vyhnete sa chybám vo výpočtoch.',
  body: `
<h2>Štyri zápisy jedného podielu</h2>
<p>Štvrtinu celku môžete zapísať ako zlomok 1/4, desatinné číslo 0,25, 25 % alebo 250 ‰. Všetky štyri zápisy znamenajú presne to isté.</p>
<ul>
  <li><strong>Percento (%)</strong> je stotina celku.</li>
  <li><strong>Promile (‰)</strong> je tisícina celku. 1 ‰ = 0,1 %.</li>
  <li><strong>Desatinné číslo</strong> je podiel, ktorý sa najčastejšie používa vo výpočtoch: 1 = celok.</li>
</ul>
{{calc:convert}}

<h2>Prevodné pravidlá</h2>
<div class="formula">
  <p><span class="f">percentá → desatinné číslo: vydeľte 100</span> (12 % = 0,12)</p>
  <p><span class="f">desatinné číslo → percentá: vynásobte 100</span> (0,075 = 7,5 %)</p>
  <p><span class="f">promile → percentá: vydeľte 10</span> (8 ‰ = 0,8 %)</p>
  <p><span class="f">percentá → promile: vynásobte 10</span> (2,5 % = 25 ‰)</p>
  <p><span class="f">zlomok → percentá: čitateľ / menovateľ × 100</span> (3/8 = 37,5 %)</p>
</div>
<p>Pri delení a násobení stovkou alebo tisícom stačí posunúť desatinnú čiarku o dve alebo tri miesta.</p>

<h2>Tabuľka bežných hodnôt</h2>
<div class="table-wrap">
<table>
  <caption>Zlomok, desatinné číslo, percentá a promile</caption>
  <thead><tr><th>Zlomok</th><th>Desatinné číslo</th><th>Percentá</th><th>Promile</th></tr></thead>
  <tbody>
    <tr><td>1/1000</td><td>0,001</td><td>0,1 %</td><td>1 ‰</td></tr>
    <tr><td>1/100</td><td>0,01</td><td>1 %</td><td>10 ‰</td></tr>
    <tr><td>1/20</td><td>0,05</td><td>5 %</td><td>50 ‰</td></tr>
    <tr><td>1/10</td><td>0,1</td><td>10 %</td><td>100 ‰</td></tr>
    <tr><td>1/8</td><td>0,125</td><td>12,5 %</td><td>125 ‰</td></tr>
    <tr><td>1/5</td><td>0,2</td><td>20 %</td><td>200 ‰</td></tr>
    <tr><td>1/4</td><td>0,25</td><td>25 %</td><td>250 ‰</td></tr>
    <tr><td>1/3</td><td>0,333…</td><td>33,33 %</td><td>333,3 ‰</td></tr>
    <tr><td>1/2</td><td>0,5</td><td>50 %</td><td>500 ‰</td></tr>
    <tr><td>2/3</td><td>0,666…</td><td>66,67 %</td><td>666,7 ‰</td></tr>
    <tr><td>3/4</td><td>0,75</td><td>75 %</td><td>750 ‰</td></tr>
    <tr><td>1</td><td>1</td><td>100 %</td><td>1 000 ‰</td></tr>
  </tbody>
</table>
</div>

<h2>Kde sa stretnete s promile</h2>
<ul>
  <li><strong>Alkohol v krvi</strong> sa na Slovensku bežne uvádza v promile. Hodnota 0,5 ‰ znamená 0,5 gramu alkoholu na 1 000 gramov krvi, teda 0,05 %. Údaj z dychovej skúšky je len orientačný.</li>
  <li><strong>Poplatky a sadzby</strong> sa niekedy uvádzajú v promile, napríklad poistné alebo poplatok z objemu obchodu. Poplatok 2 ‰ z 10 000 € je 20 €.</li>
  <li><strong>Demografia</strong> uvádza pôrodnosť či úmrtnosť často v promile, teda na 1 000 obyvateľov.</li>
</ul>

<h2>Bázické body</h2>
<p>Vo financiách sa malé zmeny sadzieb vyjadrujú v bázických bodoch (anglicky basis points, skratka bp). Jeden bázický bod je stotina percentuálneho bodu:</p>
<div class="formula"><p><span class="f">1 bázický bod = 0,01 percentuálneho bodu = 0,1 ‰</span></p></div>
<p>Ak centrálna banka zvýši sadzbu o 25 bázických bodov, sadzba stúpne napríklad z 2,00 % na 2,25 %. Rozdiel medzi percentom a percentuálnym bodom vysvetľujeme v samostatnom <a href="/clanky/percenta-vs-percentualne-body/">článku</a>.</p>

<h2>Percentá nad 100 a pod 1</h2>
<ul>
  <li><strong>Nad 100 %:</strong> 250 % = 2,5, teda dva a pol násobok celku. Ak hovoríme o raste o 250 %, nová hodnota je 3,5-násobok pôvodnej.</li>
  <li><strong>Pod 1 %:</strong> 0,3 % = 0,003 = 3 ‰. Pri takých malých hodnotách je promile často prehľadnejšie.</li>
</ul>

<h2>Sklon cesty v percentách</h2>
<p>Dopravná značka so sklonom 10 % znamená, že cesta na 100 metrov vodorovnej vzdialenosti stúpa alebo klesá o 10 metrov. Nejde o uhol 10 stupňov: sklon 10 % zodpovedá uhlu približne 5,7°. Sklon 100 % je uhol 45°.</p>
`,
  faq: [
    ['Koľko percent je 1 promile?', '1 ‰ = 0,1 %. Promile je desaťkrát menšia jednotka ako percento.'],
    ['Ako napíšem znak promile na klávesnici?', 'Vo Windows môžete použiť kombináciu Alt + 0137 na numerickej klávesnici. V mobile sa znak ‰ zvyčajne zobrazí po podržaní klávesu %.'],
    ['Ako previesť zlomok 5/8 na percentá?', '5 / 8 = 0,625, teda 62,5 %.'],
  ],
  sources: [
    ['Wikipedia: Per mille', 'https://en.wikipedia.org/wiki/Per_mille'],
    ['Wikipedia: Basis point', 'https://en.wikipedia.org/wiki/Basis_point'],
    ['Wikipedia: Grade (slope)', 'https://en.wikipedia.org/wiki/Grade_(slope)'],
  ],
  related: ['percenta-vs-percentualne-body', 'ako-vypocitat-percenta', 'kolko-percent-je-cislo-z-cisla'],
};
