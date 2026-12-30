// Standard pages: DPH calculator, about, contact, policies, editorial, HTML sitemap, 404.
import { SITE, esc, formatDate, layout, breadcrumbs } from './site.mjs';
import { calc } from './calculators.mjs';

function simplePage({ path, title, description, crumbs, content, assetVersion, nav, extraLd = [] }) {
  const bc = breadcrumbs([{ name: 'Domov', path: '/' }, ...(crumbs || [{ name: title, path }])]);
  const body = `<div class="container">
${bc.html}
<article class="page prose">
${content}
</article>
</div>`;
  return {
    file: `${path.replace(/^\//, '')}index.html`,
    path,
    html: layout({ path, title, description, body, nav, assetVersion, jsonld: [bc.ld, ...extraLd] }),
  };
}

export function staticPages(articles, assetVersion) {
  const updated = formatDate(SITE.reviewed);
  const pages = [];

  // ---- DPH calculator ----------------------------------------------------
  pages.push(
    simplePage({
      path: '/kalkulacka-dph/',
      nav: '/kalkulacka-dph/',
      title: 'Kalkulačka DPH 2026: 23 %, 19 % a 5 %',
      description:
        'Online kalkulačka DPH pre Slovensko. Pripočítajte DPH k cene alebo vypočítajte základ a daň zo sumy s DPH pri sadzbách 23 %, 19 % a 5 %.',
      assetVersion,
      content: `<h1>Kalkulačka DPH</h1>
<p class="lead">Vypočítajte cenu s DPH alebo zistite základ dane a sumu DPH z ceny s DPH. Kalkulačka pracuje so sadzbami platnými na Slovensku: 23 %, 19 % a 5 %.</p>
${calc('dph', 'h2')}
<h2>Ako kalkulačka počíta</h2>
<ul>
  <li><strong>Suma bez DPH:</strong> DPH = suma × sadzba / 100 a cena s DPH = suma × (1 + sadzba / 100).</li>
  <li><strong>Suma s DPH:</strong> základ = suma / (1 + sadzba / 100) a DPH = suma × sadzba / (100 + sadzba).</li>
</ul>
<div class="table-wrap">
<table>
  <caption>Príklady pre sumu 100 €</caption>
  <thead><tr><th>Sadzba</th><th>100 € bez DPH → s DPH</th><th>100 € s DPH → základ</th><th>DPH v sume 100 € s DPH</th></tr></thead>
  <tbody>
    <tr><td>23 %</td><td>123,00 €</td><td>81,30 €</td><td>18,70 €</td></tr>
    <tr><td>19 %</td><td>119,00 €</td><td>84,03 €</td><td>15,97 €</td></tr>
    <tr><td>5 %</td><td>105,00 €</td><td>95,24 €</td><td>4,76 €</td></tr>
  </tbody>
</table>
</div>
<p>Sadzby sme naposledy overili ${updated} na portáli <a href="https://www.slovensko.sk/sk/agendy/agenda/_dan-z-pridanej-hodnoty1" rel="noopener" target="_blank">slovensko.sk</a>. Na ktoré tovary a služby sa jednotlivé sadzby vzťahujú a prečo nemožno od ceny s DPH jednoducho odpočítať 23 %, vysvetľujeme v článku <a href="/clanky/vypocet-dph/">Výpočet DPH na Slovensku</a>.</p>
<div class="note"><p>Kalkulačka slúži na orientačný výpočet. Pri vystavovaní faktúr a podávaní daňových priznaní sa riaďte zákonom o DPH a pokynmi Finančnej správy.</p></div>`,
    }),
  );

  // ---- About ---------------------------------------------------------------
  pages.push(
    simplePage({
      path: '/o-nas/',
      nav: '/o-nas/',
      title: 'O nás',
      description: 'Kto stojí za stránkou Výpočet percent, čo na nej nájdete a ako vznikajú naše návody a kalkulačky.',
      assetVersion,
      content: `<h1>O nás</h1>
<p class="lead">Výpočet percent je slovenská stránka s bezplatnými kalkulačkami a návodmi na počítanie percent. Chceme, aby ste každý výpočet nielen dostali, ale aj pochopili.</p>
<h2>Čo u nás nájdete</h2>
<ul>
  <li><strong>Kalkulačky</strong> na percentá z čísla, podiel v percentách, percentuálnu zmenu, zľavy, DPH, úroky a priemerné tempo rastu.</li>
  <li><strong>${articles.length} návodov</strong> so vzorcami, riešenými príkladmi a častými chybami.</li>
  <li><strong>Aktuálne údaje</strong> tam, kde sa menia, napríklad sadzby DPH, vždy s odkazom na zdroj.</li>
</ul>
<h2>Kto píše obsah</h2>
<p>Obsah pripravuje redakcia stránky. Každý príklad prepočítavame, vzorce overujeme v kalkulačkách na tejto stránke a údaje, ktoré závisia od zákonov alebo trhu, kontrolujeme v oficiálnych zdrojoch. Ako pracujeme, popisujú <a href="/redakcne-zasady/">redakčné zásady</a>.</p>
<h2>Pre koho je stránka</h2>
<p>Pre každého, kto potrebuje rýchlo a správne vypočítať percentá: pri nakupovaní, v domácom rozpočte, v škole, pri fakturácii alebo pri čítaní štatistík.</p>
<h2>Čo stránka nie je</h2>
<p>Nie sme daňoví ani finanční poradcovia. Návody vysvetľujú výpočty, no nenahrádzajú odbornú radu pri konkrétnom daňovom alebo finančnom rozhodnutí.</p>
<h2>Kontakt</h2>
<p>Máte otázku, návrh na nový článok alebo ste našli chybu? Napíšte nám, kontakt nájdete na stránke <a href="/kontakt/">Kontakt</a>.</p>`,
    }),
  );

  // ---- Contact -------------------------------------------------------------
  pages.push(
    simplePage({
      path: '/kontakt/',
      title: 'Kontakt',
      description: 'Kontaktujte redakciu stránky Výpočet percent: otázky, návrhy na články a hlásenie chýb.',
      assetVersion,
      content: `<h1>Kontakt</h1>
<p class="lead">Radi si prečítame vaše otázky, nápady aj upozornenia na chyby.</p>
<h2>E-mail</h2>
<p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
<p>Odpovedáme spravidla do niekoľkých pracovných dní.</p>
<h2>S čím vám pomôžeme</h2>
<ul>
  <li>Našli ste chybu vo výpočte, vzorci alebo v údaji? Pošlite nám odkaz na článok a popis chyby. Opravy robíme prednostne.</li>
  <li>Chýba vám kalkulačka alebo návod na konkrétny typ úlohy? Napíšte, čo potrebujete vypočítať.</li>
  <li>Otázky k ochrane osobných údajov nájdete na stránke <a href="/ochrana-osobnych-udajov/">Ochrana osobných údajov</a>.</li>
</ul>
<div class="note"><p>Neposkytujeme individuálne daňové, účtovné ani finančné poradenstvo. Pri konkrétnych prípadoch sa obráťte na Finančnú správu alebo odborníka.</p></div>`,
    }),
  );

  // ---- Privacy -------------------------------------------------------------
  pages.push(
    simplePage({
      path: '/ochrana-osobnych-udajov/',
      title: 'Ochrana osobných údajov a cookies',
      description:
        'Ako stránka Výpočet percent zaobchádza s osobnými údajmi, aké údaje spracúva hosting, aké cookies používa a aké máte práva podľa GDPR.',
      assetVersion,
      content: `<h1>Ochrana osobných údajov a cookies</h1>
<p class="muted">Platné od ${updated}.</p>
<p>Táto stránka vysvetľuje, aké údaje sa spracúvajú pri návšteve webu site.vypocetpercentsk.com, na aký účel a aké máte práva podľa nariadenia Európskeho parlamentu a Rady (EÚ) 2016/679 (GDPR) a zákona č. 18/2018 Z. z. o ochrane osobných údajov.</p>

<h2>Prevádzkovateľ</h2>
<p>Prevádzkovateľom webu je jeho vlastník. V otázkach ochrany osobných údajov nás kontaktujte e-mailom na <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>

<h2>Kalkulačky</h2>
<p>Všetky kalkulačky počítajú priamo vo vašom prehliadači. Čísla, ktoré zadáte, sa neodosielajú na server, neukladáme ich a nespájame s vašou osobou.</p>

<h2>Technické údaje pri návšteve</h2>
<p>Pri zobrazení stránky váš prehliadač odošle serveru bežné technické údaje (IP adresu, čas požiadavky, adresu stránky, typ prehliadača). Tieto údaje spracúva poskytovateľ hostingu v serverových záznamoch na účely bezpečnosti a prevádzky webu. Právnym základom je oprávnený záujem na bezpečnom fungovaní stránky. Záznamy sa uchovávajú iba nevyhnutný čas podľa nastavení poskytovateľa hostingu.</p>

<h2>E-mailová komunikácia</h2>
<p>Ak nám napíšete, spracúvame vašu e-mailovú adresu a obsah správy iba na to, aby sme vám mohli odpovedať. Správy uchovávame najviac 2 roky, pokiaľ si dlhšie uchovanie nevyžaduje vybavenie vašej žiadosti.</p>

<h2>Cookies a reklama</h2>
<p>Na stránkach s článkami zobrazujeme reklamu prostredníctvom služby Google Ad Manager spoločnosti Google. Google a jeho partneri môžu pri zobrazovaní reklám používať cookies a podobné technológie a spracúvať údaje o vašom zariadení a návštevách, napríklad na meranie reklám, obmedzenie počtu zobrazení a, ak s tým súhlasíte, na prispôsobenie reklám. Používateľom z Európskeho hospodárskeho priestoru, Spojeného kráľovstva a Švajčiarska sa prispôsobené reklamy zobrazujú iba so súhlasom. Viac informácií:</p>
<ul>
  <li><a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">Ako Google používa údaje z webov, ktoré používajú jeho služby</a></li>
  <li><a href="https://policies.google.com/technologies/ads" rel="noopener" target="_blank">Ako Google používa cookies v reklame</a></li>
  <li><a href="https://adssettings.google.com/" rel="noopener" target="_blank">Nastavenia reklám Google</a>, kde si môžete vypnúť prispôsobené reklamy</li>
</ul>
<h2>Analytika</h2>
<p>Na meranie návštevnosti používame službu Google Tag Manager a Google Analytics spoločnosti Google. Tieto nástroje môžu ukladať cookies a zbierať údaje o používaní stránky, napríklad navštívené stránky, približnú polohu podľa IP adresy, typ zariadenia a prehliadača. Údaje používame iba v súhrnnej podobe na zlepšovanie obsahu. Viac informácií nájdete v <a href="https://policies.google.com/privacy" rel="noopener" target="_blank">zásadách ochrany súkromia Google</a>. Meranie Google Analytics môžete vypnúť <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener" target="_blank">doplnkom prehliadača od Google</a>.</p>
<p>Cookies môžete kedykoľvek vymazať alebo zablokovať v nastaveniach prehliadača.</p>

<h2>Odkazy na iné weby</h2>
<p>Články obsahujú odkazy na zdroje, napríklad úrady a inštitúcie. Za spracúvanie údajov na týchto weboch zodpovedajú ich prevádzkovatelia.</p>

<h2>Vaše práva</h2>
<p>Máte právo na prístup k údajom, ich opravu, vymazanie, obmedzenie spracúvania, prenosnosť a právo namietať proti spracúvaniu. Ak je spracúvanie založené na súhlase, môžete ho kedykoľvek odvolať. Svoje práva uplatníte e-mailom na adrese uvedenej vyššie.</p>
<p>Ak sa domnievate, že spracúvanie vašich údajov porušuje predpisy, môžete podať návrh na <a href="https://dataprotection.gov.sk/" rel="noopener" target="_blank">Úrad na ochranu osobných údajov Slovenskej republiky</a>.</p>

<h2>Zmeny</h2>
<p>Tieto informácie môžeme aktualizovať, napríklad pri zavedení novej služby. Dátum poslednej zmeny je uvedený na začiatku stránky.</p>`,
    }),
  );

  // ---- Terms ---------------------------------------------------------------
  pages.push(
    simplePage({
      path: '/podmienky-pouzivania/',
      title: 'Podmienky používania',
      description: 'Podmienky používania webu Výpočet percent: charakter obsahu, zodpovednosť, autorské práva a odkazy.',
      assetVersion,
      content: `<h1>Podmienky používania</h1>
<p class="muted">Platné od ${updated}.</p>
<h2>Charakter obsahu</h2>
<p>Kalkulačky a články na webe site.vypocetpercentsk.com majú informatívny a vzdelávací charakter. Snažíme sa, aby boli presné a aktuálne, no nezaručujeme, že sú bez chýb a že sa hodia na každý konkrétny prípad.</p>
<h2>Zodpovednosť</h2>
<p>Výsledky kalkulačiek sú orientačné. Pri daňových, účtovných, právnych a finančných rozhodnutiach sa riaďte platnými predpismi, dokladmi a radou odborníka. Za škody vzniknuté použitím obsahu nezodpovedáme v rozsahu, v akom to dovoľujú právne predpisy.</p>
<h2>Autorské práva</h2>
<p>Texty, tabuľky a kalkulačky sú chránené autorským právom. Krátke citácie s uvedením zdroja a odkazom na pôvodný článok sú povolené. Kopírovanie celých článkov bez súhlasu nie je dovolené.</p>
<h2>Odkazy na iné weby</h2>
<p>Odkazy na externé stránky uvádzame ako zdroje informácií. Za ich obsah nezodpovedáme.</p>
<h2>Zmeny podmienok</h2>
<p>Podmienky môžeme priebežne upraviť. Aktuálne znenie je vždy na tejto stránke.</p>
<p>Otázky posielajte na stránku <a href="/kontakt/">Kontakt</a>.</p>`,
    }),
  );

  // ---- Editorial policy ----------------------------------------------------
  pages.push(
    simplePage({
      path: '/redakcne-zasady/',
      title: 'Redakčné zásady',
      description: 'Ako na stránke Výpočet percent vyberáme témy, overujeme údaje, uvádzame zdroje a opravujeme chyby.',
      assetVersion,
      content: `<h1>Redakčné zásady</h1>
<p class="lead">Návody o percentách majú zmysel iba vtedy, ak sú správne. Takto pracujeme.</p>
<h2>Prepočítané príklady</h2>
<p>Každý riešený príklad v článku prepočítavame. Vzorce overujeme aj v kalkulačkách na tejto stránke, takže čitateľ si výsledok môže sám skontrolovať.</p>
<h2>Overené údaje a zdroje</h2>
<p>Údaje, ktoré sa menia, napríklad sadzby DPH alebo zdanenie úrokov, overujeme v oficiálnych zdrojoch (slovensko.sk, Slov-Lex, Finančná správa, Eurostat, Súdny dvor EÚ) a v článku uvádzame zdroj aj dátum kontroly. Pri praktických návodoch na nástroje, napríklad Excel, odkazujeme na oficiálnu dokumentáciu výrobcu.</p>
<h2>Zrozumiteľnosť</h2>
<p>Píšeme po slovensky, krátkymi vetami a s príkladmi zo života: nákupy, mzdy, faktúry, škola. Odborné pojmy vysvetlíme pri prvom použití.</p>
<h2>Aktualizácie</h2>
<p>Pri zmene zákona alebo sadzby článok aktualizujeme a zmeníme dátum aktualizácie. Celý obsah pravidelne prechádzame. Posledná kontrola obsahu: ${updated}.</p>
<h2>Opravy chýb</h2>
<p>Ak nájdete chybu, napíšte nám cez stránku <a href="/kontakt/">Kontakt</a>. Overenú chybu opravíme bez zbytočného odkladu.</p>
<h2>Nezávislosť</h2>
<p>Obsah nie je platenou reklamou. Reklamy na stránke sú zreteľne označené slovom „Reklama“, sú oddelené od obsahu a neovplyvňujú, čo a ako píšeme.</p>`,
    }),
  );

  // ---- HTML sitemap --------------------------------------------------------
  pages.push(
    simplePage({
      path: '/mapa-stranky/',
      title: 'Mapa stránky',
      description: 'Prehľad všetkých stránok, kalkulačiek a článkov na webe Výpočet percent.',
      assetVersion,
      content: `<h1>Mapa stránky</h1>
<h2>Kalkulačky</h2>
<ul>
  <li><a href="/#kalkulacky">Percentuálne kalkulačky</a></li>
  <li><a href="/kalkulacka-dph/">Kalkulačka DPH</a></li>
</ul>
<h2>Články</h2>
<ul>${articles.map((a) => `<li><a href="/clanky/${a.slug}/">${esc(a.title)}</a></li>`).join('')}</ul>
<h2>O stránke</h2>
<ul>
  <li><a href="/o-nas/">O nás</a></li>
  <li><a href="/redakcne-zasady/">Redakčné zásady</a></li>
  <li><a href="/kontakt/">Kontakt</a></li>
  <li><a href="/ochrana-osobnych-udajov/">Ochrana osobných údajov a cookies</a></li>
  <li><a href="/podmienky-pouzivania/">Podmienky používania</a></li>
</ul>`,
    }),
  );

  // ---- 404 -----------------------------------------------------------------
  pages.push({
    file: '404.html',
    path: '/404.html',
    noindex: true,
    html: layout({
      path: '/404.html',
      title: 'Stránka sa nenašla',
      description: 'Hľadaná stránka neexistuje. Pokračujte na percentuálne kalkulačky alebo na zoznam článkov o výpočte percent.',
      noindex: true,
      assetVersion,
      body: `<div class="container notfound">
  <p class="big">404</p>
  <h1>Stránka sa nenašla</h1>
  <p class="lead">Adresa je nesprávna alebo stránka už neexistuje. Skúste niektorú z týchto možností:</p>
  <p><a class="btn" href="/">Kalkulačky</a> <a class="btn btn-ghost" href="/clanky/">Články</a></p>
</div>`,
    }),
  });

  return pages;
}
