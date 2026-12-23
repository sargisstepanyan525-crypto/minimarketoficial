/* MINI MARKET — красивые штрихи: отсчёт до Нового года, снег, "наверх", плавное появление карточек */
(function () {
  'use strict';
  var L = (function () { try { return localStorage.getItem('mm_lang') || 'ru'; } catch (e) { return 'ru'; } })();
  var T = {
    ka: { to: 'ახალ წლამდე', d: 'დ', h: 'სთ', m: 'წთ', s: 'წმ', ny: '🎉 გილოცავთ ახალ წელს! გისურვებთ ბედნიერებას!', snow: 'თოვლი', up: 'ზემოთ' },
    en: { to: 'Until New Year', d: 'd', h: 'h', m: 'm', s: 's', ny: '🎉 Happy New Year! Wishing you happiness!', snow: 'Snow', up: 'Up' },
    ru: { to: 'До Нового года', d: 'д', h: 'ч', m: 'м', s: 'с', ny: '🎉 С Новым годом! Желаем счастья и добра!', snow: 'Снег', up: 'Наверх' },
    hy: { to: 'Մինչև Ամանոր', d: 'օր', h: 'ժ', m: 'ր', s: 'վ', ny: '🎉 Շնորհավոր Ամանոր։', snow: 'Ձյուն', up: 'Վերև' },
    tr: { to: 'Yılbaşına', d: 'g', h: 's', m: 'dk', s: 'sn', ny: '🎉 Mutlu yıllar!', snow: 'Kar', up: 'Yukarı' },
    zh: { to: '距离新年', d: '天', h: '时', m: '分', s: '秒', ny: '🎉 新年快乐！', snow: '雪', up: '回顶部' }
  };
  var t = T[L] || T.ru;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    '#mm-ny{position:relative;z-index:50;text-align:center;font:700 13px system-ui,Arial,sans-serif;color:#fff;padding:7px 10px;background:linear-gradient(90deg,#b3261e,#e5484d,#b3261e);background-size:200% 100%;animation:mmnys 8s linear infinite}' +
    '#mm-ny b{display:inline-block;min-width:22px;padding:1px 6px;margin:0 2px;border-radius:6px;background:rgba(0,0,0,.28);font-variant-numeric:tabular-nums}' +
    '@keyframes mmnys{to{background-position:200% 0}}' +
    '#mm-up,#mm-snow-btn{position:fixed;z-index:9400;width:42px;height:42px;border-radius:50%;border:2px solid #fff;color:#fff;font:700 18px system-ui;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;padding:0}' +
    '#mm-up{right:12px;bottom:84px;background:#0b8f5a;opacity:0;pointer-events:none;transform:translateY(10px);transition:.25s}' +
    '#mm-up.on{opacity:1;pointer-events:auto;transform:none}' +
    '#mm-snow-btn{right:12px;bottom:134px;background:#2563eb}' +
    '#mm-snow-btn.off{background:#64748b;opacity:.8}' +
    '#mm-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9000}' +
    '.product-card.mm-rv{opacity:0;transform:translateY(14px)}' +
    '.product-card.mm-rv.in{opacity:1;transform:none;transition:opacity .45s ease,transform .45s ease}' +
    '@media (prefers-reduced-motion:reduce){#mm-ny{animation:none}.product-card.mm-rv{opacity:1;transform:none}}';
  document.head.appendChild(css);

  /* ---- Отсчёт ---- */
  var bar = document.createElement('div'); bar.id = 'mm-ny';
  function tick() {
    var now = new Date(), y = now.getFullYear();
    var ny = new Date(y + 1, 0, 1);
    if (now.getMonth() === 0 && now.getDate() <= 7) { bar.textContent = t.ny; return; }
    if (now.getMonth() !== 11) { bar.style.display = 'none'; return; }
    bar.style.display = '';
    var s = Math.max(0, Math.floor((ny - now) / 1000));
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60;
    bar.innerHTML = '🎄 ' + t.to + ': <b>' + d + '</b>' + t.d + ' <b>' + h + '</b>' + t.h + ' <b>' + m + '</b>' + t.m + ' <b>' + ss + '</b>' + t.s;
  }
  function mountBar() { document.body.insertBefore(bar, document.body.firstChild); tick(); setInterval(tick, 1000); }

  /* ---- Снег ---- */
  var cv, cx, flakes = [], raf, snowOn = ls('mm_snow') !== '0' && !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
  function snowStart() {
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'mm-snow'; document.body.appendChild(cv); cx = cv.getContext('2d'); }
    function rs() { cv.width = innerWidth; cv.height = innerHeight; }
    rs(); addEventListener('resize', rs);
    var n = innerWidth < 600 ? 28 : 55;
    for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 2.4, v: 20 + Math.random() * 35, w: Math.random() * 6 });
    var last = performance.now();
    (function f(now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      cx.clearRect(0, 0, cv.width, cv.height); cx.fillStyle = 'rgba(255,255,255,.9)'; cx.shadowColor = 'rgba(0,60,120,.35)'; cx.shadowBlur = 3;
      flakes.forEach(function (p) { p.y += p.v * dt; p.w += dt; p.x += Math.sin(p.w) * 12 * dt; if (p.y > cv.height + 4) { p.y = -4; p.x = Math.random() * cv.width; } cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill(); });
      raf = requestAnimationFrame(f);
    })(last);
  }
  function snowStop() { cancelAnimationFrame(raf); if (cv) { cv.remove(); cv = null; } flakes = []; }
  function mountButtons() {
    var sb = document.createElement('button'); sb.id = 'mm-snow-btn'; sb.type = 'button'; sb.title = t.snow; sb.textContent = '❄';
    function paint() { sb.className = snowOn ? '' : 'off'; }
    sb.onclick = function () { snowOn = !snowOn; ls('mm_snow', snowOn ? '1' : '0'); paint(); snowOn ? snowStart() : snowStop(); };
    paint(); document.body.appendChild(sb);
    var up = document.createElement('button'); up.id = 'mm-up'; up.type = 'button'; up.title = t.up; up.textContent = '↑';
    up.onclick = function () { scrollTo({ top: 0, behavior: 'smooth' }); };
    document.body.appendChild(up);
    addEventListener('scroll', function () { up.classList.toggle('on', scrollY > 700); }, { passive: true });
    if (snowOn) snowStart();
  }

  /* ---- Плавное появление карточек ---- */
  function reveal() {
    if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -30px 0px' });
    function scan() { [].forEach.call(document.querySelectorAll('.product-card:not(.mm-rv)'), function (c) { c.classList.add('mm-rv'); io.observe(c); }); }
    scan();
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }

  function go() { mountBar(); mountButtons(); reveal(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
