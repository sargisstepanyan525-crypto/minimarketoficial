/* MINI MARKET — аккуратное меню «🎁» вместо кучи плавающих кнопок; прячется, когда открыт чат с Наре */
(function () {
  'use strict';
  var L = (function () { try { return localStorage.getItem('mm_lang') || 'ru'; } catch (e) { return 'ru'; } })();
  var TT = { ka: 'სიახლეები', en: 'Fun', ru: 'Развлечения', hy: 'Զվարճանք', tr: 'Eğlence', zh: '娱乐' };
  var IDS = ['mm-3dbtn', 'mm-wheel-fab', 'mm-game-fab'];
  var css = document.createElement('style');
  css.textContent =
    '#mm-dial{position:fixed;left:12px;bottom:84px;z-index:9500;display:flex;flex-direction:column-reverse;align-items:flex-start;gap:8px}' +
    '#mm-dial .tg{width:54px;height:54px;border-radius:50%;border:3px solid #fff;background:linear-gradient(135deg,#e5484d,#f59e0b);color:#fff;font-size:26px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);padding:0;position:relative;transition:transform .2s}' +
    '#mm-dial.on .tg{transform:rotate(45deg)}#mm-dial .tg i{position:absolute;top:-2px;right:-2px;width:16px;height:16px;border-radius:50%;background:#2563eb;border:2px solid #fff;display:none}#mm-dial.has .tg i{display:block}' +
    '#mm-dial .ls{display:none;flex-direction:column;gap:8px;align-items:flex-start}#mm-dial.on .ls{display:flex;animation:mmdl .18s}@keyframes mmdl{from{opacity:0;transform:translateY(8px)}}' +
    '#mm-dial .ls>*{position:static!important;left:auto!important;bottom:auto!important;animation:none!important;margin:0!important}' +
    'body:has(.faq-panel.open) #mm-dial,body:has(.faq-panel.open) #mm-snow-btn,body:has(.faq-panel.open) #mm-up,body:has(.faq-panel.open) #mm-snow,body:has(.faq-panel.open) #mm-3dbtn,body:has(.faq-panel.open) #mm-wheel-fab,body:has(.faq-panel.open) #mm-game-fab{display:none!important}' +
    'body.mm3-open #mm-dial,body.mm3-open #mm-snow-btn,body.mm3-open #mm-up{display:none!important}' +
    'body.mm3-open .faq-panel{z-index:9850!important}body.mm3-open .faq-fab{z-index:9840!important}';
  document.head.appendChild(css);
  function go() {
    var d = document.createElement('div'); d.id = 'mm-dial';
    d.innerHTML = '<button class="tg" type="button" aria-label="' + (TT[L] || TT.ru) + '">🎁<i></i></button><div class="ls"></div>';
    document.body.appendChild(d);
    var ls = d.querySelector('.ls');
    d.querySelector('.tg').onclick = function () { d.classList.toggle('on'); };
    function adopt() { IDS.forEach(function (id) { var el = document.getElementById(id); if (el && el.parentNode !== ls) { ls.appendChild(el); } }); d.classList.toggle('has', !!document.querySelector('#mm-wheel-fab span')); }
    adopt(); new MutationObserver(adopt).observe(document.body, { childList: true });
    ls.addEventListener('click', function () { setTimeout(function () { d.classList.remove('on'); }, 150); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
