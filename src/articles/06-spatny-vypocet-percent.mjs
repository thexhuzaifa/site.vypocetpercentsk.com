export default {
  slug: 'spatny-vypocet-percent',
  title: 'Spätný výpočet percent: aká bola pôvodná cena',
  description:
    'Ako zistiť pôvodnú hodnotu pred zľavou, zdražením alebo pripočítaním percent. Vzorec, riešené príklady a najčastejšia chyba pri spätnom výpočte.',
  category: 'Zmeny v %',
  icon: '↺',
  published: '2026-12-29',
  updated: '2026-12-29',
  lead:
    'Viete, koľko ste zaplatili po zľave, a chcete zistiť pôvodnú cenu? Alebo poznáte mzdu po zvýšení a hľadáte tú pôvodnú? Na spätný výpočet nestačí pripočítať alebo odpočítať rovnaké percento.',
  body: `
<h2>Prečo nestačí pripočítať percentá späť</h2>
<p>Tovar po zľave 20 % stojí 80 €. Mnohí by pripočítali 20 % a dostali 96 €. To je však chyba: zľava 20 % sa počítala z pôvodnej ceny, nie z 80 €. Ak by pôvodná cena bola 96 €, po zľave 20 % by stál 76,80 €, nie 80 €.</p>
<p>Správna úvaha: po zľave 20 % zostalo 80 % pôvodnej ceny. Ak 80 % je 80 €, potom 1 % je 1 € a 100 % je <strong>100 €</strong>.</p>

<h2>Vzorec</h2>
<div class="formula">
  <p><span class="f">pôvodná hodnota po znížení o p % = konečná / (1 − p/100)</span></p>
  <p><span class="f">pôvodná hodnota po zvýšení o p % = konečná / (1 + p/100)</span></p>
</div>
<p>Teda neodčítavate ani nepripočítavate, ale <strong>delíte</strong> tým istým koeficientom, ktorým sa pôvodne násobilo.</p>
{{calc:reverse}}

<h2>Riešené príklady</h2>
<div class="example">
  <strong>Cena pred zľavou</strong>
  <p>Topánky po zľave 35 % stoja 52 €. Aká bola pôvodná cena?</p>
  <p>Zaplatili ste 65 % ceny: 52 / 0,65 = <strong>80 €</strong>.</p>
</div>
<div class="example">
  <strong>Mzda pred zvýšením</strong>
  <p>Po zvýšení o 6 % je hrubá mzda 1 802 €. Aká bola predtým?</p>
  <p>1 802 / 1,06 = <strong>1 700 €</strong>.</p>
</div>
<div class="example">
  <strong>Cena bez DPH</strong>
  <p>Cena s DPH 23 % je 61,50 €. Aká je cena bez DPH?</p>
  <p>61,50 / 1,23 = <strong>50 €</strong>. Podrobnosti nájdete v článku <a href="/clanky/vypocet-dph/">Výpočet DPH na Slovensku</a>.</p>
</div>
<div class="example">
  <strong>Hodnota pred poklesom</strong>
  <p>Počet návštevníkov klesol o 12 % na 2 640. Koľko ich bolo pôvodne?</p>
  <p>2 640 / 0,88 = <strong>3 000</strong>.</p>
</div>

<h2>Spätný výpočet pri viacerých zmenách</h2>
<p>Ak sa hodnota menila viackrát, vydeľte konečnú hodnotu všetkými koeficientmi postupne (alebo ich súčinom).</p>
<div class="example">
  <strong>Príklad</strong>
  <p>Tovar najprv zdražel o 10 %, potom bol zľavnený o 25 % a teraz stojí 49,50 €. Aká bola pôvodná cena?</p>
  <p>Súčin koeficientov: 1,10 × 0,75 = 0,825. Pôvodná cena = 49,50 / 0,825 = <strong>60 €</strong>.</p>
</div>

<h2>Ako si výsledok overiť</h2>
<p>Pôvodnú hodnotu, ktorú ste vypočítali, dosaďte do „dopredného“ výpočtu. Ak 80 € zľavníte o 35 %, dostanete 80 × 0,65 = 52 €. Výsledok sedí, takže výpočet je správny. Takúto kontrolu odporúčame vždy, keď z výsledku niečo vyplýva, napríklad pri reklamácii alebo porovnávaní ponúk.</p>

<h2>Kde sa spätný výpočet hodí</h2>
<ul>
  <li>Overenie, či bola zľava v obchode naozaj taká, ako sa uvádza.</li>
  <li>Výpočet ceny bez DPH z bločku alebo faktúry.</li>
  <li>Zistenie pôvodnej mzdy, nájmu alebo ceny energií pred valorizáciou.</li>
  <li>Štatistika: aká bola hodnota pred zverejneným medziročným rastom.</li>
</ul>
`,
  faq: [
    ['Ako zistím pôvodnú cenu, ak poznám cenu po zľave 50 %?', 'Cenu po zľave vynásobte dvomi (alebo vydeľte číslom 0,5). Po zľave 50 % ste zaplatili polovicu pôvodnej ceny.'],
    ['Dá sa zistiť pôvodná cena pri zľave 100 %?', 'Nie. Po zľave 100 % je cena nula a z nuly sa pôvodná hodnota zistiť nedá.'],
    ['Prečo sa zľava 20 % nevyrovná pripočítaním 20 %?', 'Lebo základ je iný. 100 € po zľave 20 % je 80 €, no 20 % z 80 € je iba 16 €. Na návrat na 100 € treba k 80 € pripočítať 25 %.'],
  ],
  sources: [
    ['Microsoft Support: Calculate percentages (zvýšenie a zníženie o percento)', 'https://support.microsoft.com/en-us/excel/calculate-percentages'],
    ['Eurostat: Glossary – Percentage change', 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_change'],
  ],
  related: ['vypocet-zlavy', 'percentualny-narast-a-pokles', 'vypocet-dph'],
};
