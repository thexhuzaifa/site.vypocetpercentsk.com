export default {
  slug: 'percenta-vs-percentualne-body',
  title: 'Percentá a percentuálne body: aký je rozdiel',
  description:
    'Kedy povedať „o 2 percentá“ a kedy „o 2 percentuálne body“. Jasné vysvetlenie s príkladmi z úrokov, volieb, DPH a štatistiky.',
  category: 'Štatistika',
  icon: 'p.b.',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Úroková sadzba stúpla z 3 % na 4 %. Stúpla o 1 % alebo o 33 %? Správna odpoveď je „o 1 percentuálny bod“ alebo „o 33,3 %“. Rozdiel medzi týmito pojmami je dôležitý v správach o ekonomike, voľbách aj pri hypotékach.',
  body: `
<h2>Krátka odpoveď</h2>
<ul>
  <li><strong>Percentuálny bod (p. b.)</strong> je rozdiel dvoch hodnôt, ktoré sú uvedené v percentách. Zo 4 % na 5 % je to rozdiel 1 percentuálny bod.</li>
  <li><strong>Percento (%)</strong> pri zmene vyjadruje relatívnu zmenu voči pôvodnej hodnote. Zo 4 % na 5 % je to nárast o 25 %, pretože 1 je štvrtina zo 4.</li>
</ul>
<p>Eurostat vo svojom glosári vysvetľuje percentuálny bod ako jednotku pre aritmetický rozdiel dvoch hodnôt uvedených v percentách.</p>
{{calc:pp}}

<h2>Príklad s úrokovou sadzbou</h2>
<div class="example">
  <strong>Hypotéka</strong>
  <p>Úroková sadzba stúpla z 3,5 % na 4,2 %.</p>
  <ul>
    <li>Rozdiel v percentuálnych bodoch: 4,2 − 3,5 = <strong>0,7 p. b.</strong></li>
    <li>Relatívna zmena: 0,7 / 3,5 × 100 = <strong>20 %</strong></li>
  </ul>
  <p>Obe tvrdenia sú pravdivé: „sadzba stúpla o 0,7 percentuálneho bodu“ aj „sadzba stúpla o 20 %“. Nesprávne je povedať „sadzba stúpla o 0,7 %“.</p>
</div>

<h2>Príklad z volieb a prieskumov</h2>
<p>Strana mala v prieskume 8 % a v ďalšom 10 %. Správne je napísať, že si polepšila o 2 percentuálne body. Ak by sme napísali „o 2 %“, znamenalo by to iba nárast z 8 % na 8,16 %. V relatívnom vyjadrení ide o nárast o 25 %.</p>

<h2>Príklad s DPH</h2>
<p>Základná sadzba DPH na Slovensku sa od 1. januára 2025 zvýšila z 20 % na 23 %. To je zvýšenie o 3 percentuálne body, relatívne o 15 %. Cena tovaru so základnou sadzbou sa pritom pri nezmenenom základe zvýšila iba o 2,5 % (zo 120 € na 123 € pri základe 100 €). Viac o DPH v článku <a href="/clanky/vypocet-dph/">Výpočet DPH na Slovensku</a>.</p>

<h2>Prehľad</h2>
<div class="table-wrap">
<table>
  <caption>Zmena sadzby vyjadrená dvoma spôsobmi</caption>
  <thead><tr><th>Pôvodne</th><th>Nové</th><th>Zmena v p. b.</th><th>Zmena v %</th></tr></thead>
  <tbody>
    <tr><td>2 %</td><td>3 %</td><td>+1 p. b.</td><td>+50 %</td></tr>
    <tr><td>4 %</td><td>5 %</td><td>+1 p. b.</td><td>+25 %</td></tr>
    <tr><td>10 %</td><td>8 %</td><td>−2 p. b.</td><td>−20 %</td></tr>
    <tr><td>20 %</td><td>23 %</td><td>+3 p. b.</td><td>+15 %</td></tr>
    <tr><td>50 %</td><td>51 %</td><td>+1 p. b.</td><td>+2 %</td></tr>
  </tbody>
</table>
</div>
<p>Rovnaká zmena o 1 percentuálny bod znamená veľmi rôznu relatívnu zmenu podľa toho, z akej úrovne vychádza.</p>

<h2>Prečo na rozdiele záleží</h2>
<ul>
  <li><strong>Médiá a politika:</strong> „nezamestnanosť klesla o 1 %“ môže znamenať pokles o 1 percentuálny bod aj o stotinu svojej hodnoty, čo sú úplne rozdielne správy.</li>
  <li><strong>Financie:</strong> pri úveroch a vkladoch sa zmena sadzby správne uvádza v percentuálnych bodoch. Banky často používajú aj bázické body (1 bázický bod = 0,01 percentuálneho bodu).</li>
  <li><strong>Marketing:</strong> relatívne percentá vyzerajú pôsobivejšie („o 50 % viac“), aj keď je rozdiel iba 1 percentuálny bod.</li>
</ul>

<h2>Ako to správne napísať</h2>
<ul>
  <li>„Miera inflácie klesla zo 4,5 % na 3,9 %, teda o 0,6 percentuálneho bodu.“</li>
  <li>„Úspešnosť stúpla zo 40 % na 50 %, čo je o 10 percentuálnych bodov, relatívne o štvrtinu.“</li>
  <li>Skratka sa píše „p. b.“ s medzerou. V tabuľkách je bežné aj „pb“.</li>
</ul>
`,
  faq: [
    ['Čo je bázický bod?', 'Bázický bod je stotina percentuálneho bodu, teda 0,01 p. b. Zvýšenie sadzby o 25 bázických bodov znamená zvýšenie o 0,25 percentuálneho bodu.'],
    ['Je chyba povedať „stúpla o 2 %“ namiesto „o 2 percentuálne body“?', 'Áno, ak ide o rozdiel dvoch percentuálnych hodnôt. „O 2 %“ znamená relatívnu zmenu, napríklad z 10 % na 10,2 %.'],
    ['Používajú sa percentuálne body aj pri iných veličinách?', 'Iba pri veličinách, ktoré sú samy vyjadrené v percentách: sadzby, podiely, miery, výsledky prieskumov.'],
  ],
  sources: [
    ['Eurostat: Glossary – Percentage point', 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_point'],
    ['Eurostat: Glossary – Percentage change', 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_change'],
    ['Podnikajte.sk: Sadzby DPH v roku 2025 na Slovensku', 'https://www.podnikajte.sk/dan-z-pridanej-hodnoty/sadzby-dph-2025'],
  ],
  related: ['percentualny-narast-a-pokles', 'vypocet-dph', 'jednoduche-a-zlozene-urocenie'],
};
