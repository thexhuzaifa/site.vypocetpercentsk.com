export default {
  slug: 'vypocet-dph',
  title: 'Výpočet DPH na Slovensku: cena s DPH a bez DPH (23 %, 19 %, 5 %)',
  seoTitle: 'Výpočet DPH 2026: cena s DPH a bez DPH',
  description:
    'Ako pripočítať DPH k cene a ako vypočítať základ a daň zo sumy s DPH. Aktuálne sadzby DPH na Slovensku, vzorce, tabuľka koeficientov a príklady.',
  category: 'Dane',
  icon: '€',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Daň z pridanej hodnoty je percento, ktoré sa pripočítava k cene tovaru alebo služby. Ukážeme, ako ju pripočítať, ako ju zo sumy „vytiahnuť“ a prečo nestačí jednoducho odpočítať 23 %.',
  body: `
<h2>Aktuálne sadzby DPH na Slovensku</h2>
<p>Od 1. januára 2025 platia na Slovensku tri sadzby DPH. Ústredný portál verejnej správy slovensko.sk ich uvádza takto:</p>
<div class="table-wrap">
<table>
  <caption>Sadzby DPH (stav k 29. decembru 2026)</caption>
  <thead><tr><th>Sadzba</th><th>Výška</th><th>Na čo sa vzťahuje (zjednodušene)</th></tr></thead>
  <tbody>
    <tr><td>Základná</td><td>23 %</td><td>väčšina tovarov a služieb</td></tr>
    <tr><td>Prvá znížená</td><td>19 %</td><td>vybrané potraviny a nealkoholické nápoje, elektrina, reštauračné služby pri podávaní nápojov</td></tr>
    <tr><td>Druhá znížená</td><td>5 %</td><td>vybrané základné potraviny, lieky a zdravotnícke pomôcky, knihy a tlač, ubytovanie, reštauračné služby pri podávaní jedla a ďalšie</td></tr>
  </tbody>
</table>
</div>
<p>Do konca roka 2024 bola základná sadzba 20 % a znížené sadzby 10 % a 5 %. Od 1. januára 2026 sa niektoré výrobky so zvýšeným obsahom cukru a soli (napríklad cukrovinky, zmrzlina či sladené nápoje) presunuli z 19 % do základnej sadzby 23 %. Podľa dostupných informácií sa od 1. januára 2027 výška sadzieb nemení.</p>
<div class="note">
  <p>Presné zaradenie tovaru do sadzby určuje zákon č. 222/2004 Z. z. o dani z pridanej hodnoty a jeho prílohy č. 7 a 7a. Pri pochybnostiach sa obráťte na Finančnú správu alebo daňového poradcu.</p>
</div>

<h2>Ako pripočítať DPH (z ceny bez DPH na cenu s DPH)</h2>
<p>DPH sa počíta zo základu dane, teda z ceny bez DPH:</p>
<div class="formula">
  <p><span class="f">DPH = základ × sadzba / 100</span></p>
  <p><span class="f">cena s DPH = základ × (1 + sadzba / 100)</span></p>
</div>
<div class="example">
  <strong>Príklad: sadzba 23 %</strong>
  <p>Služba stojí 250 € bez DPH. DPH = 250 × 0,23 = 57,50 €. Cena s DPH = 250 × 1,23 = <strong>307,50 €</strong>.</p>
</div>
{{calc:dph}}

<h2>Ako vypočítať DPH zo sumy s DPH</h2>
<p>Toto je najčastejšia chyba: ak má tovar cenu 123 € s DPH 23 %, DPH nie je 23 % zo 123 € (28,29 €). DPH sa totiž počítala zo základu, ktorý nepoznáme. Správny postup je deliť, nie odčítať percentá:</p>
<div class="formula">
  <p><span class="f">základ = cena s DPH / (1 + sadzba / 100)</span></p>
  <p><span class="f">DPH = cena s DPH × sadzba / (100 + sadzba)</span></p>
</div>
<div class="example">
  <strong>Príklad: 123 € s DPH 23 %</strong>
  <p>Základ = 123 / 1,23 = 100 €. DPH = 123 × 23 / 123 = <strong>23 €</strong>.</p>
</div>
<div class="example">
  <strong>Príklad: nákup potravín za 47,60 € s DPH 19 %</strong>
  <p>Základ = 47,60 / 1,19 = 40,00 €. DPH = 7,60 €.</p>
</div>

<h2>Tabuľka koeficientov</h2>
<div class="table-wrap">
<table>
  <caption>Koeficienty na rýchly výpočet (zaokrúhlené na 4 desatinné miesta)</caption>
  <thead><tr><th>Sadzba</th><th>Bez DPH → s DPH (násobiť)</th><th>S DPH → bez DPH (deliť)</th><th>Podiel DPH v cene s DPH</th></tr></thead>
  <tbody>
    <tr><td>23 %</td><td>× 1,23</td><td>÷ 1,23</td><td>18,6992 %</td></tr>
    <tr><td>19 %</td><td>× 1,19</td><td>÷ 1,19</td><td>15,9664 %</td></tr>
    <tr><td>5 %</td><td>× 1,05</td><td>÷ 1,05</td><td>4,7619 %</td></tr>
  </tbody>
</table>
</div>
<p>Posledný stĺpec hovorí, akú časť zaplatenej ceny tvorí daň. Pri sadzbe 23 % je to 23 / 123, teda približne 18,7 %. Pri sadzbe 5 % iba 5 / 105, teda približne 4,76 %.</p>

<h2>Zaokrúhľovanie</h2>
<p>Daň sa na faktúrach uvádza v eurách s presnosťou na dve desatinné miesta. Pri viacerých položkách môže súčet DPH vypočítaný po položkách vyjsť o cent inak ako DPH vypočítaná zo súčtu. Ako postupovať pri zaokrúhľovaní na doklade, upravuje zákon o DPH a súvisiace usmernenia Finančnej správy. Naša kalkulačka zaokrúhľuje až konečný výsledok.</p>

<h2>Kedy sa DPH týka bežného človeka</h2>
<ul>
  <li><strong>Pri nákupoch</strong> je DPH už zahrnutá v cene. Ceny pre spotrebiteľov sa uvádzajú s DPH.</li>
  <li><strong>Pri faktúrach</strong> od živnostníkov a firiem, ktorí sú platiteľmi DPH, vidíte základ, sadzbu a sumu dane zvlášť.</li>
  <li><strong>Ak nie ste platiteľ DPH</strong>, nepripočítavate ju na svoje faktúry. Kedy vzniká povinnosť registrácie, určuje zákon o DPH.</li>
</ul>
`,
  faq: [
    ['Koľko je DPH zo 100 € s DPH pri sadzbe 23 %?', 'DPH = 100 × 23 / 123 ≈ 18,70 €. Základ bez DPH je 81,30 €.'],
    ['Prečo nemôžem od ceny s DPH jednoducho odpočítať 23 %?', 'Pretože 23 % sa počíta zo základu bez DPH, nie z ceny s DPH. 123 € mínus 23 % je 94,71 €, ale správny základ je 100 €.'],
    ['Aká je základná sadzba DPH na Slovensku?', 'Od 1. januára 2025 je základná sadzba DPH 23 %. Znížené sadzby sú 19 % a 5 %.'],
  ],
  sources: [
    ['slovensko.sk: Daň z pridanej hodnoty (sadzby DPH)', 'https://www.slovensko.sk/sk/agendy/agenda/_dan-z-pridanej-hodnoty1'],
    ['Slov-Lex: Zákon č. 222/2004 Z. z. o dani z pridanej hodnoty (znenie od 1. 1. 2026)', 'https://static.slov-lex.sk/pdf/SK/ZZ/2004/222/ZZ_2004_222_20260101.pdf'],
    ['Podnikajte.sk: Sadzby DPH v roku 2027 (16. 12. 2026)', 'https://www.podnikajte.sk/dan-z-pridanej-hodnoty/sadzby-dph-v-roku-2027'],
    ['Podnikajte.sk: Sadzby DPH od 1. 1. 2026', 'https://www.podnikajte.sk/dan-z-pridanej-hodnoty/sadzby-dph-od-1-1-2026'],
    ['Podnikajte.sk: Sadzby DPH v roku 2025 na Slovensku', 'https://www.podnikajte.sk/dan-z-pridanej-hodnoty/sadzby-dph-2025'],
  ],
  related: ['vypocet-zlavy', 'spatny-vypocet-percent', 'ako-vypocitat-percenta'],
};
