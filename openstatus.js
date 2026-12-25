/* MINI MARKET — «Сейчас открыто / закрыто» (учитывает график из админки) */
(function () {
  'use strict';
  var L = (function () { try { return localStorage.getItem('mm_lang') || 'ru'; } catch (e) { return 'ru'; } })();
  var T = {
    ka: { open: 'ღიაა', until: 'სანამ', closed: 'დაკეტილია', opens: 'გაიხსნება', today: 'დღეს', tom: 'ხვალ' },
    en: { open: 'Open now', until: 'until', closed: 'Closed', opens: 'opens', today: 'today at', tom: 'tomorrow at' },
    ru: { open: 'Открыто', until: 'до', closed: 'Закрыто', opens: 'откроемся', today: 'сегодня в', tom: 'завтра в' },
    hy: { open: 'Բաց է', until: 'մինչև', closed: 'Փակ է', opens: 'կբացվի', today: 'այսօր', tom: 'վաղը' },
    tr: { open: 'Açık', until: 'saat', closed: 'Kapalı', opens: 'açılış', today: 'bugün', tom: 'yarın' },
    zh: { open: '营业中', until: '至', closed: '已打烊', opens: '开门', today: '今天', tom: '明天' }
  };
  var t = T[L] || T.ru, OPEN_H = 10;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function sched() { try { var c = JSON.parse(localStorage.getItem('mm_sched') || 'null'); return c && c.s || {}; } catch (e) { return {}; } }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function isOffDay(d, s) { return (s.closed || []).some(function (c) { return c.d === ymd(d); }); }
  window.mmOpenStatus = function () {
    var now = new Date(), s = sched(), working = typeof window.isWorkingHours === 'function' ? window.isWorkingHours() : (now.getHours() >= OPEN_H && now.getHours() < 18);
    var close = typeof window.mmCloseHour === 'function' ? window.mmCloseHour() : 18;
    if (working) return { open: true, text: t.open + ' · ' + t.until + ' ' + close + ':00' };
    var offToday = isOffDay(now, s) || s.closed_today;
    if (!offToday && now.getHours() < OPEN_H) return { open: false, text: t.closed + ' · ' + t.opens + ' ' + t.today + ' ' + OPEN_H + ':00' };
    var d = new Date(now.getTime() + 864e5), n = 0;
    while (isOffDay(d, s) && n++ < 14) d = new Date(d.getTime() + 864e5);
    var when = n === 0 ? t.tom + ' ' + OPEN_H + ':00' : pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + ' ' + OPEN_H + ':00';
    return { open: false, text: t.closed + ' · ' + t.opens + ' ' + when };
  };
  var css = document.createElement('style');
  css.textContent = '#mm-open{display:inline-flex;align-items:center;gap:6px;margin:4px 0 0;padding:3px 10px;border-radius:999px;font:800 12px system-ui,Arial,sans-serif;color:#fff;white-space:nowrap}' +
    '#mm-open i{width:9px;height:9px;border-radius:50%;background:#fff;display:inline-block;animation:mmop 1.6s infinite}@keyframes mmop{50%{opacity:.3}}' +
    '#mm-open.fx{position:fixed;top:8px;left:8px;z-index:9300;box-shadow:0 3px 10px rgba(0,0,0,.3)}';
  document.head.appendChild(css);
  var el;
  function paint() {
    var s = window.mmOpenStatus();
    el.style.background = s.open ? '#16a34a' : '#dc2626';
    el.innerHTML = '<i></i>' + s.text;
    document.dispatchEvent(new CustomEvent('mm-status', { detail: s }));
  }
  function go() {
    el = document.createElement('div'); el.id = 'mm-open';
    var host = document.querySelector('.brand-tagline');
    if (host && host.parentNode) host.parentNode.insertBefore(el, host.nextSibling); else { el.className = 'fx'; document.body.appendChild(el); }
    paint(); setInterval(paint, 30000); setTimeout(paint, 3000); setTimeout(paint, 8000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
