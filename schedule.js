/* График: выходные дни и «сегодня до N часов» — из админ-панели. Работает и в новой, и в старой версии. */
(function () {
  var API = 'https://sgmarket-api.duckdns.org';
  var L = {
    ka: { closed: '⛔ დღეს მაღაზია არ მუშაობს', until: '⏰ დღეს მაღაზია მუშაობს მხოლოდ {t}-მდე', next: 'შეკვეთა მაინც შეგიძლიათ — მზად იქნება უახლოეს სამუშაო დღეს.', off: 'დასვენების დღეები: ' },
    en: { closed: '⛔ The store is closed today', until: '⏰ Today the store is open only until {t}', next: 'You can still order — it will be ready on the next working day.', off: 'Days off: ' },
    ru: { closed: '⛔ Сегодня магазин не работает', until: '⏰ Сегодня магазин работает только до {t}', next: 'Заказ можно оформить — он будет готов в ближайший рабочий день.', off: 'Выходные дни: ' },
    hy: { closed: '⛔ Այսօր խանութը չի աշխատում', until: '⏰ Այսօր խանութը աշխատում է միայն մինչև {t}', next: 'Կարող եք պատվիրել — այն պատրաստ կլինի հաջորդ աշխատանքային օրը։', off: 'Հանգստյան օրեր՝ ' },
    tr: { closed: '⛔ Mağaza bugün kapalı', until: '⏰ Mağaza bugün sadece {t} saatine kadar açık', next: 'Yine de sipariş verebilirsiniz — bir sonraki iş gününde hazır olur.', off: 'Tatil günleri: ' },
    zh: { closed: '⛔ 今天商店休息', until: '⏰ 今天商店只营业到 {t}', next: '您仍可下单，订单将在下一个工作日备好。', off: '休息日：' }
  };
  function lang() { var l = 'ka'; try { l = localStorage.getItem('mm_lang') || document.documentElement.lang || 'ka'; } catch (e) {} return L[l] ? l : 'en'; }
  function fmt(d) { var p = d.split('-'); return p[2] + '.' + p[1]; }

  function paint(s) {
    var old = document.getElementById('mm-sched-bar'); if (old) old.remove();
    var closedToday = !!s.closed_today, until = s.until || '';
    // Подправляем логику «рабочее время» — заказ при закрытом магазине идёт на ближайший рабочий день.
    var origClose = window.mmCloseHour;
    if (closedToday) { window.isWorkingHours = function () { return false; }; }
    else if (until) {
      var h = parseInt(until, 10);
      window.mmCloseHour = function () { return h; };
    }
    var future = (s.closed || []).filter(function (c) { return c.d !== s.today; });
    if (!closedToday && !until && !future.length) return;
    var t = L[lang()];
    var msg = closedToday ? t.closed : (until ? t.until.replace('{t}', until) : '');
    var why = closedToday ? '' : '';
    var bar = document.createElement('div');
    bar.id = 'mm-sched-bar';
    bar.style.cssText = 'position:relative;z-index:9990;text-align:center;font:700 14px/1.4 system-ui,Arial,sans-serif;padding:10px 14px;color:#fff;background:' + ((closedToday || until) ? '#c62828' : '#b45309');
    var html = '';
    if (msg) {
      var note = '';
      (s.closed || []).forEach(function (c) { if (c.d === s.today && c.note) note = c.note; });
      if (!closedToday && s.note) note = s.note;
      html += '<div>' + msg + (note ? ' — ' + escapeHtml(note) : '') + '</div>';
      if (closedToday) html += '<div style="font-weight:500;font-size:13px;opacity:.95">' + t.next + '</div>';
    }
    if (future.length) {
      html += '<div style="font-weight:500;font-size:13px;opacity:.95">' + t.off + future.slice(0, 5).map(function (c) { return fmt(c.d) + (c.note ? ' (' + escapeHtml(c.note) + ')' : ''); }).join(', ') + '</div>';
    }
    bar.innerHTML = html;
    document.body.insertBefore(bar, document.body.firstChild);
  }
  function escapeHtml(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function run() {
    var ctl = window.AbortController ? new AbortController() : null;
    var tm = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    fetch(API + '/api/schedule', ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json(); }).then(function (s) {
      clearTimeout(tm);
      try { localStorage.setItem('mm_sched', JSON.stringify({ s: s, t: Date.now() })); } catch (e) {}
      paint(s);
    }).catch(function () {
      // сервер недоступен — показываем последнее известное, если оно за сегодня
      try {
        var c = JSON.parse(localStorage.getItem('mm_sched') || 'null');
        if (c && c.s && Date.now() - c.t < 6 * 3600 * 1000) paint(c.s);
      } catch (e) {}
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
