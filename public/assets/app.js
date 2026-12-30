/* Výpočet percent: menu and calculators. No dependencies. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  // ---- Mobile menu ---------------------------------------------------------
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        toggle.focus();
      }
    });
  }

  // ---- Number helpers ------------------------------------------------------
  function parse(v) {
    if (v == null) return NaN;
    var s = String(v).trim().replace(/[\s\u00a0€%‰]/g, '');
    if (s === '') return NaN;
    // "1.234,5" -> "1234.5" ; "1234,5" -> "1234.5" ; "1234.5" stays
    if (s.indexOf(',') !== -1) s = s.replace(/\./g, '').replace(',', '.');
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  function fmt(n, max) {
    if (!isFinite(n)) return '–';
    var digits = max == null ? 4 : max;
    var r = Math.round(n * Math.pow(10, digits)) / Math.pow(10, digits);
    if (Object.is(r, -0)) r = 0;
    return new Intl.NumberFormat('sk-SK', { maximumFractionDigits: digits }).format(r);
  }

  function money(n) {
    if (!isFinite(n)) return '–';
    return new Intl.NumberFormat('sk-SK', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
      Math.round(n * 100) / 100
    ) + ' €';
  }

  function result(main, detail) {
    return '<span class="result-main">' + main + '</span>' + (detail ? '<span class="result-detail">' + detail + '</span>' : '');
  }

  var ERR_ZERO = '<span class="result-error">Základ nemôže byť nula.</span>';

  // ---- Calculators ---------------------------------------------------------
  var calcs = {
    'pct-of': function (v) {
      if (isNaN(v.p) || isNaN(v.b)) return null;
      var r = (v.p / 100) * v.b;
      return result(fmt(v.p) + ' % z ' + fmt(v.b) + ' = <strong>' + fmt(r) + '</strong>',
        'Postup: ' + fmt(v.p) + ' : 100 × ' + fmt(v.b) + ' = ' + fmt(r));
    },
    'what-pct': function (v) {
      if (isNaN(v.a) || isNaN(v.b)) return null;
      if (v.b === 0) return ERR_ZERO;
      var r = (v.a / v.b) * 100;
      return result(fmt(v.a) + ' je <strong>' + fmt(r) + ' %</strong> z ' + fmt(v.b),
        'Postup: ' + fmt(v.a) + ' : ' + fmt(v.b) + ' × 100 = ' + fmt(r) + ' %');
    },
    change: function (v) {
      if (isNaN(v.a) || isNaN(v.b)) return null;
      if (v.a === 0) return '<span class="result-error">Z nuly sa percentuálna zmena vypočítať nedá.</span>';
      var r = ((v.b - v.a) / Math.abs(v.a)) * 100;
      var word = r > 0 ? 'nárast' : r < 0 ? 'pokles' : 'bez zmeny';
      return result('<strong>' + (r > 0 ? '+' : '') + fmt(r, 2) + ' %</strong> (' + word + ')',
        'Rozdiel: ' + fmt(v.b - v.a) + '. Postup: (' + fmt(v.b) + ' − ' + fmt(v.a) + ') : ' + fmt(Math.abs(v.a)) + ' × 100');
    },
    'add-sub': function (v, f) {
      if (isNaN(v.b) || isNaN(v.p)) return null;
      var up = f.op.value === 'up';
      var k = up ? 1 + v.p / 100 : 1 - v.p / 100;
      var r = v.b * k;
      return result(fmt(v.b) + (up ? ' + ' : ' − ') + fmt(v.p) + ' % = <strong>' + fmt(r) + '</strong>',
        'Rozdiel: ' + fmt(Math.abs(r - v.b)) + '. Postup: ' + fmt(v.b) + ' × ' + fmt(k, 6));
    },
    discount: function (v) {
      if (isNaN(v.price) || isNaN(v.p)) return null;
      var after = v.price * (1 - v.p / 100);
      var detail = 'Ušetríte ' + money(v.price - after);
      if (!isNaN(v.p2) && v.p2 !== 0) {
        after = after * (1 - v.p2 / 100);
        var total = (1 - after / v.price) * 100;
        detail = 'Ušetríte ' + money(v.price - after) + '. Dve zľavy ' + fmt(v.p) + ' % a ' + fmt(v.p2) +
          ' % spolu dávajú ' + fmt(total, 2) + ' %, nie ' + fmt(v.p + v.p2) + ' %.';
      }
      return result('Cena po zľave: <strong>' + money(after) + '</strong>', detail);
    },
    dph: function (v, f) {
      if (isNaN(v.amount)) return null;
      var rate = parse(f.rate.value);
      var net, vat, gross;
      if (f.dir.value === 'net') {
        net = v.amount; vat = net * rate / 100; gross = net + vat;
      } else {
        gross = v.amount; vat = gross * rate / (100 + rate); net = gross - vat;
      }
      return '<dl class="result-table">' +
        '<div><dt>Základ dane (bez DPH)</dt><dd>' + money(net) + '</dd></div>' +
        '<div><dt>DPH ' + fmt(rate) + ' %</dt><dd>' + money(vat) + '</dd></div>' +
        '<div class="total"><dt>Cena s DPH</dt><dd>' + money(gross) + '</dd></div>' +
        '</dl>';
    },
    reverse: function (v, f) {
      if (isNaN(v.final) || isNaN(v.p)) return null;
      var up = f.op.value === 'up';
      var k = up ? 1 + v.p / 100 : 1 - v.p / 100;
      if (k === 0) return '<span class="result-error">Pri zľave 100 % sa pôvodná cena zistiť nedá.</span>';
      var r = v.final / k;
      return result('Pôvodná hodnota: <strong>' + fmt(r, 2) + '</strong>',
        'Postup: ' + fmt(v.final) + ' : ' + fmt(k, 6) + ' = ' + fmt(r, 2));
    },
    pp: function (v) {
      if (isNaN(v.a) || isNaN(v.b)) return null;
      var pb = v.b - v.a;
      var rel = v.a !== 0 ? ((v.b - v.a) / Math.abs(v.a)) * 100 : NaN;
      var a = Math.abs(Math.round(pb * 100) / 100);
      var unit = a % 1 !== 0 ? 'percentuálneho bodu' : a === 1 ? 'percentuálny bod' : (a >= 2 && a <= 4) ? 'percentuálne body' : 'percentuálnych bodov';
      return result('Rozdiel: <strong>' + (pb > 0 ? '+' : '') + fmt(pb, 2) + ' ' + unit + '</strong>',
        isFinite(rel) ? 'Relatívne je to zmena o ' + (rel > 0 ? '+' : '') + fmt(rel, 2) + ' %.' : '');
    },
    interest: function (v, f) {
      if (isNaN(v.p0) || isNaN(v.r) || isNaN(v.n)) return null;
      var m = parse(f.m.value);
      var simple = v.p0 * (1 + (v.r / 100) * v.n);
      var comp = v.p0 * Math.pow(1 + v.r / 100 / m, m * v.n);
      return '<dl class="result-table">' +
        '<div><dt>Jednoduché úročenie</dt><dd>' + money(simple) + '</dd></div>' +
        '<div class="total"><dt>Zložené úročenie</dt><dd>' + money(comp) + '</dd></div>' +
        '<div><dt>Úroky pri zloženom úročení</dt><dd>' + money(comp - v.p0) + '</dd></div>' +
        '</dl><span class="result-detail">Bez dane z úrokov a bez poplatkov.</span>';
    },
    cagr: function (v) {
      if (isNaN(v.a) || isNaN(v.b) || isNaN(v.n)) return null;
      if (v.a <= 0 || v.b <= 0 || v.n <= 0) return '<span class="result-error">Hodnoty aj počet rokov musia byť väčšie ako nula.</span>';
      var r = (Math.pow(v.b / v.a, 1 / v.n) - 1) * 100;
      var total = (v.b / v.a - 1) * 100;
      return result('Priemerne <strong>' + (r > 0 ? '+' : '') + fmt(r, 2) + ' % ročne</strong>',
        'Celková zmena za celé obdobie: ' + (total > 0 ? '+' : '') + fmt(total, 2) + ' %.');
    },
    pregnancy: function (v, f) {
      if (isNaN(v.h) || isNaN(v.w0) || v.h <= 0 || v.w0 <= 0) return null;
      if (v.h < 100 || v.h > 230) return '<span class="result-error">Zadajte výšku v centimetroch, napríklad 165.</span>';
      var bmi = v.w0 / Math.pow(v.h / 100, 2);
      var cat = bmi < 18.5 ? 0 : bmi < 25 ? 1 : bmi < 30 ? 2 : 3;
      var names = ['podváha', 'normálna hmotnosť', 'nadváha', 'obezita'];
      var single = [[12.5, 18], [11.5, 16], [7, 11.5], [5, 9]];
      var rates = [[0.44, 0.58], [0.35, 0.5], [0.23, 0.33], [0.17, 0.27]];
      var twins = [null, [17, 25], [14, 23], [11, 19]];
      var isTwins = f.n.value === '2';
      var total = isTwins ? twins[cat] : single[cat];
      var rows = '<div><dt>BMI pred otehotnením</dt><dd>' + fmt(bmi, 1) + ' (' + names[cat] + ')</dd></div>';
      if (!total) {
        rows += '<div class="total"><dt>Odporúčaný celkový prírastok</dt><dd>neurčený</dd></div>';
        return '<dl class="result-table">' + rows + '</dl><span class="result-detail">Pre dvojčatá pri podváhe IOM odporúčanie neurčil. Cieľ si dohodnite s lekárom.</span>';
      }
      rows += '<div class="total"><dt>Odporúčaný celkový prírastok</dt><dd>' + fmt(total[0], 1) + ' – ' + fmt(total[1], 1) + ' kg</dd></div>';
      if (!isTwins) {
        var r = rates[cat];
        rows += '<div><dt>Týždenne v 2. a 3. trimestri</dt><dd>' + fmt(r[0], 2) + ' – ' + fmt(r[1], 2) + ' kg</dd></div>';
        var wk = Math.round(v.wk);
        if (!isNaN(v.wk) && wk >= 1 && wk <= 42) {
          var lo, hi;
          if (wk <= 13) { lo = 0.5; hi = 2; }
          else { lo = Math.min(0.5 + (wk - 13) * r[0], total[1]); hi = Math.min(2 + (wk - 13) * r[1], total[1]); }
          rows += '<div><dt>' + (wk <= 13 ? 'Spolu za 1. trimester' : 'Orientačne do ' + wk + '. týždňa') + '</dt><dd>' + fmt(lo, 1) + ' – ' + fmt(hi, 1) + ' kg</dd></div>';
        }
      }
      if (!isNaN(v.w)) {
        var gain = v.w - v.w0;
        rows += '<div><dt>Doteraz ste pribrali</dt><dd>' + fmt(gain, 1) + ' kg (' + fmt(gain / v.w0 * 100, 1) + ' %)</dd></div>';
      }
      return '<dl class="result-table">' + rows + '</dl><span class="result-detail">Orientačné hodnoty podľa IOM (2009). Váš cieľ si dohodnite s lekárom alebo pôrodnou asistentkou.</span>';
    },
    convert: function (v, f) {
      if (isNaN(v.v)) return null;
      var dec = f.unit.value === 'pct' ? v.v / 100 : f.unit.value === 'pm' ? v.v / 1000 : v.v;
      return '<dl class="result-table">' +
        '<div><dt>Desatinné číslo</dt><dd>' + fmt(dec, 6) + '</dd></div>' +
        '<div><dt>Percentá</dt><dd>' + fmt(dec * 100, 4) + ' %</dd></div>' +
        '<div><dt>Promile</dt><dd>' + fmt(dec * 1000, 3) + ' ‰</dd></div>' +
        '</dl>';
    }
  };

  function run(section) {
    var type = section.getAttribute('data-calc');
    var form = section.querySelector('form');
    var out = section.querySelector('.calc-result');
    if (!calcs[type] || !form || !out) return;
    var values = {};
    Array.prototype.forEach.call(form.querySelectorAll('input'), function (i) {
      values[i.name] = parse(i.value);
    });
    var html = calcs[type](values, form.elements);
    out.innerHTML = html || '<span class="placeholder">Zadajte čísla a výsledok sa zobrazí hneď.</span>';
  }

  Array.prototype.forEach.call(document.querySelectorAll('.calc'), function (section) {
    var form = section.querySelector('form');
    form.addEventListener('input', function () { run(section); });
    form.addEventListener('change', function () { run(section); });
    run(section);
  });
})();
