/* MINI MARKET — «Вау»-вход: ночная улица, светящийся магазин, дверь открывается, камера влетает внутрь (в 3D-магазин) */
(function () {
  'use strict';
  var KEY = 'mm_welcome_seen';
  try { if (sessionStorage.getItem(KEY) === '1') return; } catch (e) { }
  if (location.search.indexOf('nointro') > -1 && location.search.indexOf('welcome') < 0) return;
  var L = (function () { try { return localStorage.getItem('mm_lang') || 'ru'; } catch (e) { return 'ru'; } })();
  var T = {
    ka: { hi: 'მოგესალმებით!', sub: 'ახალციხე · ახალი წელი', enter: '🚪 მაღაზიაში შესვლა (3D)', cat: '🛒 ჩვეულებრივი კატალოგი', ny: 'ახალ წლამდე', d: 'დღე' },
    en: { hi: 'Welcome!', sub: 'Akhaltsikhe · New Year', enter: '🚪 Enter the store (3D)', cat: '🛒 Regular catalog', ny: 'Until New Year', d: 'days' },
    ru: { hi: 'Добро пожаловать!', sub: 'Ахалцихе · Новый год', enter: '🚪 Войти в магазин (3D)', cat: '🛒 Обычный каталог', ny: 'До Нового года', d: 'дн.' },
    hy: { hi: 'Բարի գալուստ!', sub: 'Ախալցխա · Ամանոր', enter: '🚪 Մտնել խանութ (3D)', cat: '🛒 Սովորական կատալոգ', ny: 'Մինչև Ամանոր', d: 'օր' },
    tr: { hi: 'Hoş geldiniz!', sub: 'Ahıska · Yılbaşı', enter: '🚪 Mağazaya gir (3D)', cat: '🛒 Normal katalog', ny: 'Yılbaşına', d: 'gün' },
    zh: { hi: '欢迎光临！', sub: '阿哈尔齐赫 · 新年', enter: '🚪 进入商店 (3D)', cat: '🛒 普通目录', ny: '距离新年', d: '天' }
  };
  var t = T[L] || T.ru, root, raf, busy = false;
  var css = document.createElement('style');
  css.textContent =
    '#mm-wl{position:fixed;inset:0;z-index:99999;overflow:hidden;background:linear-gradient(#050b1f,#12214d 55%,#1f3566);color:#fff;font-family:system-ui,Arial,sans-serif;transition:opacity .7s}' +
    '#mm-wl .stars{position:absolute;inset:0;background:radial-gradient(circle,#fff 0 1px,#0000 1.6px) 0 0/90px 70px,radial-gradient(circle,#cfe 0 1px,#0000 1.6px) 30px 40px/130px 110px;opacity:.7;animation:wlt 4s ease-in-out infinite alternate}' +
    '@keyframes wlt{to{opacity:.35}}' +
    '#mm-wl .moon{position:absolute;right:12%;top:7%;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fffbe6,#f3e9b8);box-shadow:0 0 40px #fff6c0aa}' +
    '#mm-wl .sn{position:absolute;inset:0;pointer-events:none}' +
    '#mm-wl .ground{position:absolute;left:-10%;right:-10%;bottom:0;height:36%;background:linear-gradient(#e9f1ff,#b9c8e6);border-radius:50% 50% 0 0/22px 22px 0 0;box-shadow:0 -20px 40px #fff3}' +
    '#mm-wl .world{position:absolute;left:50%;bottom:28%;width:min(92vw,440px);height:min(58vw,270px);transform:translateX(-50%);perspective:900px;transition:transform 1.6s cubic-bezier(.6,.05,.2,1),opacity .5s}' +
    '#mm-wl .tilt{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .15s ease-out}' +
    '#mm-wl .tilt>*{position:absolute}' +
    '#mm-wl .bld{left:0;right:0;bottom:0;top:22%;background:repeating-linear-gradient(90deg,#8d979d 0 9px,#79838a 9px 11px);border-radius:6px 6px 0 0;box-shadow:0 0 0 3px #3b444a,0 20px 40px #0008;transform:translateZ(0)}' +
    '#mm-wl .roof{left:-5%;right:-5%;top:14%;height:11%;background:linear-gradient(#fff,#dfe8f7);border-radius:14px 14px 4px 4px;box-shadow:0 6px 0 #aab8d4;transform:translateZ(30px)}' +
    '#mm-wl .lt{left:-3%;right:-3%;top:25%;height:12px;background:radial-gradient(circle,#ff5a5a 0 4px,#0000 5px) 0 0/28px 12px,radial-gradient(circle,#ffd54a 0 4px,#0000 5px) 14px 0/28px 12px;animation:wlb 1.4s steps(2) infinite;transform:translateZ(36px);filter:drop-shadow(0 0 5px #ffd54a)}' +
    '@keyframes wlb{50%{opacity:.35}}' +
    '#mm-wl .sign{left:8%;right:8%;top:1%;height:17%;display:flex;align-items:center;justify-content:center;font:900 clamp(18px,6.2vw,30px)/1 system-ui;letter-spacing:3px;color:#d1ffe6;background:#0a2a1d;border:3px solid #2fe38c;border-radius:10px;text-shadow:0 0 8px #2fe38c,0 0 20px #2fe38c;box-shadow:0 0 22px #2fe38c88;transform:translateZ(60px);animation:wlf 5s infinite}' +
    '@keyframes wlf{0%,92%,96%,100%{opacity:1}94%,98%{opacity:.55}}' +
    '#mm-wl .win{left:6%;top:42%;width:50%;height:44%;background:linear-gradient(135deg,#fff2b8,#ffc65a);border:6px solid #f4f4f4;border-radius:4px;box-shadow:0 0 40px #ffcf6acc,inset 0 0 22px #fff8;transform:translateZ(12px);overflow:hidden}' +
    '#mm-wl .win i{position:absolute;left:6%;right:6%;height:4px;background:#8a6a3a;box-shadow:0 0 0 1px #5d4524}' +
    '#mm-wl .win b{position:absolute;bottom:0;width:9%;border-radius:3px 3px 0 0}' +
    '#mm-wl .dw{left:62%;top:38%;width:30%;height:62%;transform:translateZ(14px);transform-origin:left center;transform-style:preserve-3d}' +
    '#mm-wl .light{left:62%;top:38%;width:30%;height:62%;background:radial-gradient(circle at 50% 60%,#fffbe0,#ffd36a 60%,#ff9d2e);box-shadow:0 0 60px #ffd36a;transform:translateZ(10px)}' +
    '#mm-wl .door{position:absolute;inset:0;background:linear-gradient(90deg,#3b2a1c,#2a1d13);border:5px solid #1a120b;box-sizing:border-box;transition:transform 1.1s cubic-bezier(.5,.1,.2,1);transform-origin:left center;border-radius:3px}' +
    '#mm-wl .door:after{content:"";position:absolute;right:10%;top:50%;width:8%;height:14%;background:#cbb98a;border-radius:3px}' +
    '#mm-wl .open{position:absolute;left:67%;top:28%;font:800 11px system-ui;padding:3px 8px;border-radius:6px;color:#fff;transform:translateZ(40px)}' +
    '#mm-wl .tree{position:absolute;bottom:20%;font-size:46px;filter:drop-shadow(0 0 10px #ffd54a)}' +
    '#mm-wl .ui{position:absolute;left:0;right:0;bottom:0;padding:14px 16px 22px;display:flex;flex-direction:column;align-items:center;gap:10px;background:linear-gradient(#0000,#050b1fcc 40%)}' +
    '#mm-wl h1{margin:0;font-size:clamp(22px,7vw,32px);text-shadow:0 0 14px #fff6}#mm-wl .sb{opacity:.85;font-size:14px;margin-top:-4px;text-align:center}' +
    '#mm-wl .bt{width:min(92vw,380px);height:54px;border:0;border-radius:16px;font:900 17px system-ui;cursor:pointer;color:#fff;background:linear-gradient(135deg,#16a34a,#22c55e);box-shadow:0 8px 24px #16a34a88;animation:wlp 2.2s ease-in-out infinite}' +
    '@keyframes wlp{50%{transform:scale(1.04)}}#mm-wl .bt.sec{height:42px;font-size:14px;background:#ffffff22;box-shadow:none;animation:none;backdrop-filter:blur(6px)}' +
    '#mm-wl.go .world{transform:translateX(-50%) scale(7) translateY(-12%);transform-origin:80% 60%}#mm-wl.go .ui,#mm-wl.go .moon{opacity:0;transition:opacity .4s}' +
    '#mm-wl.go .door{transform:rotateY(-105deg)}#mm-wl .flash{position:absolute;inset:0;background:#fff4c8;opacity:0;pointer-events:none;transition:opacity .6s ease-in}#mm-wl.go .flash{opacity:1;transition-delay:1.1s}' +
    '#mm-wl .sl{position:absolute;top:14%;left:-30%;font-size:40px;white-space:nowrap;animation:wls 14s linear infinite;filter:drop-shadow(0 0 8px #ffd54a);pointer-events:none}@keyframes wls{to{left:115%;top:6%}}' +
    '#mm-wl .walker{position:absolute;bottom:27%;left:-20%;font-size:34px;animation:wlw 16s linear 2s infinite;pointer-events:none}@keyframes wlw{to{left:110%}}' +
    '@media(prefers-reduced-motion:reduce){#mm-wl .bt,#mm-wl .lt,#mm-wl .sign,#mm-wl .stars{animation:none}}';
  document.head.appendChild(css);

  function snow(cv) {
    var c = cv.getContext('2d'), f = [], n = 70;
    function rs() { cv.width = innerWidth; cv.height = innerHeight; } rs();
    for (var i = 0; i < n; i++) f.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 2.6, v: 25 + Math.random() * 50, w: Math.random() * 6 });
    var last = performance.now();
    (function loop(now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now; c.clearRect(0, 0, cv.width, cv.height); c.fillStyle = 'rgba(255,255,255,.9)';
      f.forEach(function (p) { p.y += p.v * dt; p.w += dt; p.x += Math.sin(p.w) * 14 * dt; if (p.y > cv.height) { p.y = -4; p.x = Math.random() * cv.width; } c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); c.fill(); });
      raf = requestAnimationFrame(loop);
    })(last);
  }
  function shelvesHtml() {
    var h = '', cols = ['#e5484d', '#f5b700', '#2563eb', '#16a34a', '#ec4899', '#f97316'];
    [18, 46, 74].forEach(function (y) { h += '<i style="top:' + y + '%"></i>'; for (var k = 0; k < 7; k++) h += '<b style="left:' + (8 + k * 12.5) + '%;bottom:' + (100 - y - 1) + '%;height:' + (10 + (k * 7 % 9)) + '%;background:' + cols[(k + y) % 6] + '"></b>'; });
    return h;
  }
  function close(immediate) {
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { }
    if (!root) return; cancelAnimationFrame(raf); window.removeEventListener('pointermove', mv); window.removeEventListener('deviceorientation', gy);
    root.style.opacity = '0'; setTimeout(function () { try { root.remove(); } catch (e) { } root = null; document.documentElement.style.overflow = ''; }, immediate ? 0 : 700);
  }
  var tilt;
  function setTilt(x, y) { if (tilt) tilt.style.transform = 'rotateY(' + (x * 16) + 'deg) rotateX(' + (-y * 9) + 'deg)'; }
  function mv(e) { setTilt(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); }
  function gy(e) { if (e.gamma == null) return; setTilt(Math.max(-1, Math.min(1, e.gamma / 35)) / 2, Math.max(-1, Math.min(1, (e.beta - 50) / 40)) / 2); }

  function chime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; var c = new AC(), now = c.currentTime;
      [880, 1318.5, 1760, 1318.5, 1976, 2349].forEach(function (f, i) {
        var o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(c.destination);
        var t0 = now + i * 0.16; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.18, t0 + .01); g.gain.exponentialRampToValueAtTime(.001, t0 + 1.1); o.start(t0); o.stop(t0 + 1.2);
      });
    } catch (e) { }
  }
  function show() {
    var days = Math.max(0, Math.ceil((new Date(new Date().getFullYear() + 1, 0, 1) - new Date()) / 864e5));
    var st = window.mmOpenStatus ? window.mmOpenStatus() : null, nyLine = (new Date().getMonth() === 11 ? '🎄 ' + t.ny + ': ' + days + ' ' + t.d : t.sub);
    root = document.createElement('div'); root.id = 'mm-wl';
    root.innerHTML = '<div class="stars"></div><div class="moon"></div><canvas class="sn"></canvas><div class="sl">🦌🦌🛷🎅</div><div class="walker">🎅</div><div class="ground"></div>' +
      '<div class="tree" style="left:5%">🎄</div><div class="tree" style="right:4%;font-size:38px">🎁</div>' +
      '<div class="world"><div class="tilt"><div class="bld"></div><div class="roof"></div><div class="lt"></div><div class="sign">MINI MARKET</div>' +
      '<div class="win">' + shelvesHtml() + '</div><div class="light"></div><div class="dw"><div class="door"></div></div>' +
      '<div class="open" style="background:' + (st && !st.open ? '#dc2626' : '#16a34a') + '">' + (st && !st.open ? '● CLOSED' : '● OPEN') + '</div></div></div>' +
      '<div class="ui"><h1>' + t.hi + '</h1><div class="sb">' + nyLine + (st ? '<br>' + st.text : '') + '</div>' +
      '<button class="bt" type="button" id="wl-in">' + t.enter + '</button><button class="bt sec" type="button" id="wl-cat">' + t.cat + '</button></div><div class="flash"></div>';
    document.body.appendChild(root); document.documentElement.style.overflow = 'hidden';
    tilt = root.querySelector('.tilt'); snow(root.querySelector('.sn'));
    window.addEventListener('pointermove', mv); window.addEventListener('deviceorientation', gy);
    root.querySelector('#wl-cat').onclick = function () { close(); };
    root.querySelector('#wl-in').onclick = function () {
      chime(); if (busy) return; busy = true; setTilt(0, 0); root.classList.add('go');
      setTimeout(function () { try { sessionStorage.setItem(KEY, '1'); } catch (e) { } if (window.mmShop3d) window.mmShop3d.open(); setTimeout(function () { close(true); }, 80); }, 1900);
    };
  }
  function wait() { if (document.getElementById('mm-intro')) return setTimeout(wait, 400); show(); }
  function start() { setTimeout(wait, 300); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
