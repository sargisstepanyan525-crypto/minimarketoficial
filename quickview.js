/* MINI MARKET — быстрый просмотр товара: тап по фото/названию открывает большое окно */
(function () {
  'use strict';
  var L = (function () { try { return localStorage.getItem('mm_lang') || 'ru'; } catch (e) { return 'ru'; } })();
  var T = {
    ka: { add: 'კალათაში', share: 'გაზიარება', close: 'დახურვა', out: 'ამოიწურა', soon: 'მალე', copied: 'ბმული დაკოპირდა' },
    en: { add: 'Add to cart', share: 'Share', close: 'Close', out: 'Sold out', soon: 'Coming soon', copied: 'Link copied' },
    ru: { add: 'В корзину', share: 'Поделиться', close: 'Закрыть', out: 'Нет в наличии', soon: 'Скоро', copied: 'Ссылка скопирована' },
    hy: { add: 'Զամբյուղ', share: 'Կիսվել', close: 'Փակել', out: 'Սպառված է', soon: 'Շուտով', copied: 'Հղումը պատճենվեց' },
    tr: { add: 'Sepete ekle', share: 'Paylaş', close: 'Kapat', out: 'Tükendi', soon: 'Yakında', copied: 'Bağlantı kopyalandı' },
    zh: { add: '加入购物车', share: '分享', close: '关闭', out: '售罄', soon: '即将上市', copied: '链接已复制' }
  };
  var t = T[L] || T.ru, qty = 1, cur = null, ov;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = document.createElement('style');
  css.textContent =
    '#mm-qv{position:fixed;inset:0;z-index:9800;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;animation:mmqf .2s}' +
    '@keyframes mmqf{from{opacity:0}}@keyframes mmqu{from{transform:translateY(40px)}}' +
    '#mm-qv .box{width:100%;max-width:480px;max-height:92vh;overflow:auto;background:#fff;color:#111;border-radius:22px 22px 0 0;padding:16px 16px 20px;animation:mmqu .25s;font-family:system-ui,Arial,sans-serif;position:relative}' +
    '@media(min-width:600px){#mm-qv{align-items:center}#mm-qv .box{border-radius:22px}}' +
    '#mm-qv .x{position:absolute;top:10px;right:12px;width:34px;height:34px;border-radius:50%;border:0;background:#eef2f1;font-size:20px;cursor:pointer}' +
    '#mm-qv img{display:block;width:100%;max-height:300px;object-fit:contain;margin:6px 0 10px}' +
    '#mm-qv h3{margin:0 0 6px;font-size:19px;line-height:1.25;padding-right:34px}' +
    '#mm-qv .pr{font-size:24px;font-weight:800;color:#0b8f5a;margin:6px 0 10px}#mm-qv .pr s{font-size:15px;color:#888;font-weight:600;margin-right:6px}' +
    '#mm-qv .row{display:flex;gap:10px;align-items:center;margin-top:12px}' +
    '#mm-qv .st{display:flex;align-items:center;border:2px solid #dbe5e1;border-radius:12px}#mm-qv .st button{width:40px;height:44px;border:0;background:none;font-size:22px;cursor:pointer}#mm-qv .st span{min-width:28px;text-align:center;font-weight:800}' +
    '#mm-qv .go{flex:1;height:48px;border:0;border-radius:12px;background:#0b8f5a;color:#fff;font:800 16px system-ui;cursor:pointer}#mm-qv .go:disabled{background:#aab5b1}' +
    '#mm-qv .sh{width:100%;margin-top:10px;height:40px;border-radius:12px;border:2px solid #dbe5e1;background:#fff;font:700 14px system-ui;cursor:pointer}' +
    '#mm-qv .comp{font-size:14px;color:#444;margin:6px 0}' +
    '.product-img-wrapper,.product-title{cursor:pointer}';
  document.head.appendChild(css);

  function close() { if (ov) { ov.remove(); ov = null; document.body.style.overflow = ''; } }
  function open(it, card) {
    close(); cur = it; qty = 1;
    var name = (card.querySelector('.product-title') || {}).textContent || it.name;
    var comp = card.querySelector('[class*="comp"]');
    var price = Number(it.price) || 0, dis = it.soldout || it.soon;
    ov = document.createElement('div'); ov.id = 'mm-qv';
    ov.innerHTML = '<div class="box" role="dialog" aria-modal="true"><button class="x" type="button" aria-label="' + t.close + '">×</button>' +
      '<img src="' + esc(it.imageUrl) + '" alt="' + esc(name) + '" onerror="this.style.display=\'none\'">' +
      '<h3>' + esc(name) + '</h3>' +
      (comp ? '<div class="comp">' + comp.innerHTML + '</div>' : '') +
      (price ? '<div class="pr">' + (it.oldPrice ? '<s>' + Number(it.oldPrice).toFixed(2) + '</s>' : '') + price.toFixed(2) + ' ₾</div>' : '') +
      '<div class="row">' + (dis ? '' : '<div class="st"><button type="button" data-d="-1">−</button><span id="mm-qv-n">1</span><button type="button" data-d="1">+</button></div>') +
      '<button class="go" type="button"' + (dis ? ' disabled' : '') + '>' + (it.soldout ? t.out : it.soon ? '⏳ ' + t.soon : '🛒 ' + t.add) + '</button></div>' +
      '<button class="sh" type="button">🔗 ' + t.share + '</button></div>';
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.className === 'x') close(); });
    [].forEach.call(ov.querySelectorAll('.st button'), function (b) {
      b.onclick = function () { qty = Math.max(1, Math.min(it.stock > 0 ? it.stock : 99, qty + +b.getAttribute('data-d'))); document.getElementById('mm-qv-n').textContent = qty; };
    });
    ov.querySelector('.go').onclick = function () {
      if (typeof addToCart === 'function') addToCart(it.name, it.price, qty);
      if (typeof showToast === 'function') showToast(name + ' ✓', 'success');
      close();
    };
    ov.querySelector('.sh').onclick = function () {
      var txt = name + (price ? ' — ' + price.toFixed(2) + ' ₾' : '') + ' · MINI MARKET', url = location.origin + location.pathname;
      if (navigator.share) navigator.share({ title: name, text: txt, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(txt + ' ' + url).then(function () { if (typeof showToast === 'function') showToast(t.copied, 'success'); });
    };
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('.product-img-wrapper,.product-title');
    if (!el) return;
    var card = el.closest('.product-card'); if (!card) return;
    var list = document.getElementById('product-list'); if (!list) return;
    var i = [].indexOf.call(list.children, card), it = (window.__rendered || [])[i];
    if (it) open(it, card);
  });
})();
