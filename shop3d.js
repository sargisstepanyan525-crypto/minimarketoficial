/* MINI MARKET — 3D-магазин (чистый CSS 3D, без библиотек): ходи по магазину, смотри полки, клади товары в корзину */
(function () {
  'use strict';
  var L = (function () { try { return localStorage.getItem('mm_lang') || 'ru'; } catch (e) { return 'ru'; } })();
  var T = {
    ka: { btn: '🏬 3D მაღაზია', title: '3D მაღაზია', hint: 'გადაათრიეთ თითი — მიიხედეთ, ისრებით — იარეთ', st: ['🚪 შესასვლელი', '🥤 სასმელები', '🥫 პროდუქტები', '🍬 ტკბილეული და სახლი'], more: '🔄 სხვა პროდუქტები', photos: '📷 ფოტოები', shop: '🏬 3D', add: '🛒 კალათაში', out: 'ამოიწურა', soon: 'მალე', cart: 'კალათა', close: 'დახურვა', fr: 'სასმელები', gr: 'პროდუქტები', sw: 'ტკბილეული · სახლი', desk: 'სალარო', real: 'ჩვენი მაღაზია ახალციხეში' },
    en: { btn: '🏬 3D store', title: '3D store', hint: 'Drag to look around, use arrows to walk', st: ['🚪 Entrance', '🥤 Drinks', '🥫 Groceries', '🍬 Sweets & home'], more: '🔄 More products', photos: '📷 Photos', shop: '🏬 3D', add: '🛒 Add to cart', out: 'Sold out', soon: 'Coming soon', cart: 'Cart', close: 'Close', fr: 'DRINKS', gr: 'GROCERIES', sw: 'SWEETS · HOME', desk: 'CHECKOUT', real: 'Our real store in Akhaltsikhe' },
    ru: { btn: '🏬 3D магазин', title: '3D магазин', hint: 'Тяните пальцем — осматривайтесь, стрелками — ходите', st: ['🚪 Вход', '🥤 Напитки', '🥫 Продукты', '🍬 Сладости и дом'], more: '🔄 Ещё товары', photos: '📷 Фото', shop: '🏬 3D', add: '🛒 В корзину', out: 'Нет в наличии', soon: 'Скоро', cart: 'Корзина', close: 'Закрыть', fr: 'НАПИТКИ', gr: 'ПРОДУКТЫ', sw: 'СЛАДОСТИ · ДОМ', desk: 'КАССА', real: 'Наш настоящий магазин в Ахалцихе' },
    hy: { btn: '🏬 3D խանութ', title: '3D խանութ', hint: 'Քաշեք՝ նայելու համար, սլաքներով՝ քայլելու', st: ['🚪 Մուտք', '🥤 Ըմպելիքներ', '🥫 Մթերք', '🍬 Քաղցրավենիք'], more: '🔄 Այլ ապրանքներ', photos: '📷 Լուսանկարներ', shop: '🏬 3D', add: '🛒 Զամբյուղ', out: 'Սպառված է', soon: 'Շուտով', cart: 'Զամբյուղ', close: 'Փակել', fr: 'ԸՄՊԵԼԻՔՆԵՐ', gr: 'ՄԹԵՐՔ', sw: 'ՔԱՂՑՐԱՎԵՆԻՔ', desk: 'ԴՐԱՄԱՐԿՂ', real: 'Մեր խանութը Ախալցխայում' },
    tr: { btn: '🏬 3D mağaza', title: '3D mağaza', hint: 'Bakmak için sürükle, yürümek için oklar', st: ['🚪 Giriş', '🥤 İçecekler', '🥫 Gıda', '🍬 Tatlı & ev'], more: '🔄 Daha fazla', photos: '📷 Fotoğraflar', shop: '🏬 3D', add: '🛒 Sepete ekle', out: 'Tükendi', soon: 'Yakında', cart: 'Sepet', close: 'Kapat', fr: 'İÇECEKLER', gr: 'GIDA', sw: 'TATLI · EV', desk: 'KASA', real: 'Ahıska’daki mağazamız' },
    zh: { btn: '🏬 3D商店', title: '3D商店', hint: '拖动查看，箭头行走', st: ['🚪 入口', '🥤 饮料', '🥫 食品', '🍬 糖果日用'], more: '🔄 更多商品', photos: '📷 照片', shop: '🏬 3D', add: '🛒 加入购物车', out: '售罄', soon: '即将上市', cart: '购物车', close: '关闭', fr: '饮料', gr: '食品', sw: '糖果·日用', desk: '收银', real: '我们在阿哈尔齐赫的实体店' }
  };
  var NR = {
    ka: { hi: 'გამარჯობა! მე ნარე ვარ 👋 დაგეხმარებით არჩევანში', tap: 'დამიკავშირდით' },
    en: { hi: 'Hi! I’m Nare 👋 Ask me anything', tap: 'Tap to chat' },
    ru: { hi: 'Привет! Я Наре 👋 Помогу выбрать', tap: 'Нажми — поговорим' },
    hy: { hi: 'Բարև։ Ես Նարեն եմ 👋 Կօգնեմ ընտրել', tap: 'Սեղմեք՝ խոսելու համար' },
    tr: { hi: 'Merhaba! Ben Nare 👋 Seçmene yardım ederim', tap: 'Konuşmak için dokun' },
    zh: { hi: '你好！我是Nare 👋 我来帮你挑选', tap: '点我聊天' }
  };
  var t = T[L] || T.ru, nr = NR[L] || NR.ru;
  /* реальные размеры из кадастрового плана: 4.05 × 2.40 м (10 м²); масштаб 1 м = 330 px */
  var HX = 668, HZ = 396, WALLH = 825, FLOOR = 528, CEIL = -297;
  var ov, cam, st = { x: 0, z: 540, yaw: 0, pitch: 0 }, page = 0, items = { w: [], n: [], e: [] }, qty = 1, dragMoved = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = document.createElement('style');
  css.textContent =
    '#mm-3dbtn{position:fixed;left:12px;bottom:184px;z-index:9500;padding:10px 14px;border-radius:999px;border:2px solid #fff;background:linear-gradient(135deg,#0f766e,#22c55e);color:#fff;font:800 14px system-ui,Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer}' +
    '#mm3{position:fixed;inset:0;z-index:9700;background:#111;color:#fff;font-family:system-ui,Arial,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none}' +
    '#mm3 .top{position:absolute;top:0;left:0;right:0;z-index:5;display:flex;gap:8px;align-items:center;padding:8px 10px;background:linear-gradient(#000c,#0000)}' +
    '#mm3 .top b{flex:1;font-size:16px}#mm3 button{font-family:inherit}' +
    '#mm3 .ib{height:38px;min-width:38px;padding:0 12px;border:0;border-radius:19px;background:#ffffff26;color:#fff;font-weight:800;font-size:14px;cursor:pointer;backdrop-filter:blur(6px)}' +
    '#mm3 .stage{position:absolute;inset:0;perspective:400px;perspective-origin:50% 50%;touch-action:none;cursor:grab;overflow:hidden}' +
    '#mm3 .cam,#mm3 .cam *{transform-style:preserve-3d}' +
    '#mm3 .cam{position:absolute;left:50%;top:50%;width:0;height:0}' +
    '#mm3 .pl{position:absolute;left:0;top:0;transform-origin:0 0;backface-visibility:visible}' +
    '#mm3 .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,#0000 55%,#000a 100%);z-index:2}' +
    '#mm3 .wall{background:repeating-linear-gradient(90deg,#9aa3a8 0 14px,#868f95 14px 17px),#8a9298}' +
    '#mm3 .lights{position:absolute;left:0;top:14px;width:100%;height:14px;background:radial-gradient(circle,#ffe9a8 0 3px,#0000 4px) 0 0/46px 14px;animation:mm3b 2.2s steps(2) infinite;filter:drop-shadow(0 0 4px #ffd54a)}' +
    '@keyframes mm3b{50%{opacity:.35}}' +
    '#mm3 .plank{background:linear-gradient(#f4f1ea,#d9d3c6);box-shadow:0 6px 0 #b8b0a0}#mm3 .plankt{background:repeating-linear-gradient(90deg,#efe9dc 0 40px,#e2dccd 40px 42px)}' +
    '#mm3 .post{background:linear-gradient(90deg,#f8f6f1,#d8d2c4)}' +
    '#mm3 .tile{position:absolute;width:100px;height:124px;background:#fff;color:#111;border-radius:9px;padding:5px;box-sizing:border-box;cursor:pointer;box-shadow:0 4px 10px #0006;text-align:center;overflow:hidden}' +
    '#mm3 .tile img{width:100%;height:66px;object-fit:contain;display:block;pointer-events:none}' +
    '#mm3 .tile .nm{font-size:10.5px;line-height:1.15;height:25px;overflow:hidden;margin-top:2px;font-weight:600}' +
    '#mm3 .tile .pr{position:absolute;left:5px;right:5px;bottom:4px;background:#0b8f5a;color:#fff;border-radius:7px;font:800 12px/18px system-ui}' +
    '#mm3 .tile.na{filter:grayscale(1);opacity:.75}' +
    '#mm3 .fridge{background:linear-gradient(135deg,#0c1a24ee,#16313fdd);border:6px solid #1c1c1c;border-radius:10px;box-shadow:inset 0 0 40px #5fd0ff44,0 0 30px #5fd0ff22}' +
    '#mm3 .sign{position:absolute;text-align:center;font:900 46px/1 system-ui;letter-spacing:4px;color:#fff;text-shadow:0 0 10px currentColor,0 0 22px currentColor}' +
    '#mm3 .floor{background:repeating-linear-gradient(90deg,#b98a5a 0 60px,#a97a4b 60px 63px),#b98a5a;background-blend-mode:multiply}' +
    '#mm3 .ceil{background:repeating-linear-gradient(90deg,#f7f5ef 0 50px,#e4e0d4 50px 52px)}' +
    '#mm3 .nav{position:absolute;left:0;right:0;bottom:0;z-index:5;padding:8px 10px 12px;background:linear-gradient(#0000,#000d);display:flex;flex-direction:column;gap:8px;align-items:center}' +
    '#mm3 .chips{display:flex;gap:6px;overflow-x:auto;max-width:100%;padding:2px}#mm3 .chips button{white-space:nowrap}' +
    '#mm3 .pad{display:flex;gap:8px;align-items:center}#mm3 .pad .ib{width:46px;height:46px;font-size:20px;padding:0}' +
    '#mm3 .hint{font-size:12px;opacity:.8}' +
    '#mm3 .md{position:absolute;inset:0;z-index:8;background:#000a;display:flex;align-items:flex-end;justify-content:center}' +
    '#mm3 .md .box{width:100%;max-width:440px;background:#fff;color:#111;border-radius:22px 22px 0 0;padding:16px;position:relative}' +
    '#mm3 .md .box img{width:100%;max-height:220px;object-fit:contain}#mm3 .md h3{margin:6px 30px 4px 0;font-size:18px}' +
    '#mm3 .md .pp{font:800 24px system-ui;color:#0b8f5a;margin:4px 0 8px}#mm3 .md .row{display:flex;gap:10px;align-items:center}' +
    '#mm3 .md .q{display:flex;align-items:center;border:2px solid #dbe5e1;border-radius:12px}#mm3 .md .q button{width:40px;height:44px;border:0;background:none;font-size:22px;cursor:pointer}#mm3 .md .q span{min-width:26px;text-align:center;font-weight:800}' +
    '#mm3 .md .go{flex:1;height:48px;border:0;border-radius:12px;background:#0b8f5a;color:#fff;font:800 16px system-ui;cursor:pointer}#mm3 .md .go:disabled{background:#aab5b1}' +
    '#mm3 .md .x{position:absolute;top:8px;right:10px;width:34px;height:34px;border:0;border-radius:50%;background:#eef2f1;font-size:20px;cursor:pointer}' +
    '#mm3 .ph{position:absolute;inset:0;z-index:7;background:#111;padding:56px 0 20px;overflow-y:auto}#mm3 .ph p{text-align:center;margin:6px 0;font-weight:700}' +
    '#mm3 .ph .sc{overflow-x:auto;white-space:nowrap;margin-bottom:12px}#mm3 .ph .sc img{height:62vh;max-height:420px;display:inline-block}' +
    '#mm-3dbtn.hide{display:none}';
  document.head.appendChild(css);

  /* ---------- 3D-примитивы ---------- */
  function plane(w, h, tr, cls, html, style) {
    return '<div class="pl ' + (cls || '') + '" style="width:' + w + 'px;height:' + h + 'px;transform:' + tr + ';' + (style || '') + '">' + (html || '') + '</div>';
  }
  function box(w, h, d, cx, cy, cz, cls, topCls) {
    function f(tr, fw, fh, c) { return '<div class="pl ' + c + '" style="left:' + (-fw / 2) + 'px;top:' + (-fh / 2) + 'px;width:' + fw + 'px;height:' + fh + 'px;transform-origin:50% 50%;transform:' + tr + '"></div>'; }
    return '<div style="position:absolute;left:0;top:0;transform:translate3d(' + cx + 'px,' + cy + 'px,' + cz + 'px)">' +
      f('translateZ(' + d / 2 + 'px)', w, h, cls) + f('rotateY(180deg) translateZ(' + d / 2 + 'px)', w, h, cls) +
      f('rotateY(-90deg) translateZ(' + w / 2 + 'px)', d, h, cls) + f('rotateY(90deg) translateZ(' + w / 2 + 'px)', d, h, cls) +
      f('rotateX(90deg) translateZ(' + h / 2 + 'px)', w, d, topCls || cls) + '</div>';
  }
  function status() { return window.mmOpenStatus ? window.mmOpenStatus() : { open: true, text: '' }; }

  /* ---------- Товары по стенам ---------- */
  function collect() {
    var all = (typeof allProducts !== 'undefined' ? allProducts : []).filter(function (p) { return p && p.name && Number(p.price) > 0 && !p.hidden; });
    var rs = ['alcohol', 'tobacco'];
    items = { w: [], n: [], e: [] };
    all.forEach(function (p) {
      var c = 'pantry'; try { c = categorize(p.name); } catch (e) { }
      if (rs.indexOf(c) >= 0) return;
      if (c === 'drinks') items.w.push(p); else if (c === 'sweets' || c === 'household') items.e.push(p); else items.n.push(p);
    });
    // если одна из стен пустая — добираем из остальных
    ['w', 'n', 'e'].forEach(function (k) { if (items[k].length < 6) { var mine = items[k], pool = all.filter(function (p) { return mine.indexOf(p) < 0 && !restricted(p.name); }); items[k] = mine.concat(pool.slice(0, 24)); } });
  }
  function restricted(n) { var c = 'pantry'; try { c = categorize(n); } catch (e) { } return c === 'alcohol' || c === 'tobacco'; }
  function tiles(list, cols, rows, x0, y0, pageNo) {
    var per = cols * rows, start = (pageNo * per) % Math.max(list.length, 1), h = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var p = list.length ? list[(start + r * cols + c) % list.length] : null; if (!p || list.length < per && r * cols + c >= list.length) continue;
      var nm = typeof getProductDisplayName === 'function' ? getProductDisplayName(p.name) : p.name;
      h += '<div class="tile' + (p.soldout || p.soon ? ' na' : '') + '" data-n="' + esc(p.name) + '" style="left:' + (x0 + c * 110) + 'px;top:' + (y0 + r * 150) + 'px;transform:translateZ(34px)">' +
        '<img loading="lazy" src="' + esc(p.imageUrl || '') + '" alt="" onerror="this.style.opacity=.15">' + '<div class="nm">' + esc(nm) + '</div><div class="pr">' + Number(p.price).toFixed(2) + ' ₾</div></div>';
    }
    return h;
  }
  function shelves(cols, rows, x0, y0, wpx) {
    var h = '';
    for (var r = 0; r < rows; r++) {
      var y = y0 + r * 150 + 128;
      h += '<div class="pl plank" style="left:' + (x0 - 16) + 'px;top:' + y + 'px;width:' + (wpx + 32) + 'px;height:12px;transform:translateZ(0)"></div>';
      h += '<div class="pl plankt" style="left:' + (x0 - 16) + 'px;top:' + y + 'px;width:' + (wpx + 32) + 'px;height:74px;transform:rotateX(90deg)"></div>';
    }
    h += '<div class="pl post" style="left:' + (x0 - 28) + 'px;top:' + (y0 - 30) + 'px;width:14px;height:' + (rows * 150 + 40) + 'px"></div><div class="pl post" style="left:' + (x0 + wpx + 14) + 'px;top:' + (y0 - 30) + 'px;width:14px;height:' + (rows * 150 + 40) + 'px"></div>';
    return h;
  }
  var WALLS = {
    n: 'translate3d(' + -HX + 'px,' + CEIL + 'px,' + -HZ + 'px)',
    s: 'translate3d(' + HX + 'px,' + CEIL + 'px,' + HZ + 'px) rotateY(180deg)',
    w: 'translate3d(' + -HX + 'px,' + CEIL + 'px,' + HZ + 'px) rotateY(90deg)',
    e: 'translate3d(' + HX + 'px,' + CEIL + 'px,' + -HZ + 'px) rotateY(-90deg)'
  };
  function build() {
    var WL = HX * 2, WS = HZ * 2, s = status(), H = '', col = s.open ? '#4ade80' : '#f87171';
    H += plane(WL, WS, 'translate3d(' + -HX + 'px,' + FLOOR + 'px,' + -HZ + 'px) rotateX(90deg)', 'floor');
    H += plane(WL, WS, 'translate3d(' + -HX + 'px,' + CEIL + 'px,' + HZ + 'px) rotateX(-90deg)', 'ceil');
    // запад (короткая стена): холодильник
    H += plane(WS, WALLH, WALLS.w, 'wall', '<div class="lights"></div><div class="sign" style="left:0;width:100%;top:50px;color:#7dd3fc;font-size:38px">' + t.fr + '</div>' +
      '<div class="pl fridge" style="left:34px;top:110px;width:724px;height:690px;transform:translateZ(6px)"></div>' +
      '<div style="position:absolute;left:60px;top:130px;transform:translateZ(8px);transform-style:preserve-3d">' + tiles(items.w, 6, 4, 0, 0, page) + shelves(6, 4, 0, 0, 650).replace(/translateZ\(0\)/g, 'translateZ(8px)') + '</div>');
    // север (длинная стена): продукты
    H += plane(WL, WALLH, WALLS.n, 'wall', '<div class="lights"></div><div class="sign" style="left:0;width:100%;top:50px;color:#fde68a;font-size:38px">' + t.gr + '</div>' +
      '<div style="position:absolute;left:0;top:130px;transform-style:preserve-3d">' + shelves(11, 4, 63, 0, 1200) + tiles(items.n, 11, 4, 63, 0, page) + '</div>');
    // восток (короткая стена): сладости и дом
    H += plane(WS, WALLH, WALLS.e, 'wall', '<div class="lights"></div><div class="sign" style="left:0;width:100%;top:50px;color:#f9a8d4;font-size:34px">' + t.sw + '</div>' +
      '<div style="position:absolute;left:0;top:130px;transform-style:preserve-3d">' + shelves(6, 4, 66, 0, 650) + tiles(items.e, 6, 4, 66, 0, page) + '</div>');
    // юг (длинная стена): дверь и вывеска
    H += plane(WL, WALLH, WALLS.s, 'wall', '<div class="lights"></div>' +
      '<div class="pl" style="left:120px;top:260px;width:620px;height:420px;background:linear-gradient(135deg,#e8f6ffcc,#9fd0ee99);border:12px solid #f2f2f2;box-sizing:border-box;box-shadow:0 0 40px #fff8;transform:translateZ(3px)"></div>' +
      '<div class="pl" style="left:900px;top:200px;width:300px;height:625px;background:linear-gradient(90deg,#3b2a1c,#2a1d13);border:8px solid #1a120b;box-sizing:border-box;transform:translateZ(3px)"></div>' +
      '<div class="pl" style="left:1150px;top:520px;width:10px;height:60px;background:#bbb;border-radius:4px;transform:translateZ(6px)"></div>' +
      '<div class="sign" style="left:318px;width:700px;top:90px;font-size:60px;color:' + col + '" id="mm3sign">' + (s.open ? '● OPEN' : '● CLOSED') + '</div>' +
      '<div class="sign" style="left:218px;width:900px;top:150px;font-size:20px;letter-spacing:1px;color:#fff">' + esc(t.real) + ' · 4.05 × 2.40 m</div>');
    // стол кассы с весами (высота стола ~0.9 м)
    H += '<div style="position:absolute;left:0;top:0;transform-style:preserve-3d">' + box(240, 290, 130, 120, FLOOR - 145, -60, 'tbl', 'tbl') + box(90, 50, 70, 90, FLOOR - 290 - 25, -60, 'sc') + box(60, 8, 50, 90, FLOOR - 290 - 54, -56, 'sc2') +
      '</div>';
    var nare = '<div class="nw" id="mm3n" style="transform:translate3d(160px,' + FLOOR + 'px,-230px)"><div class="nf" id="mm3nf"><div class="nleg l"></div><div class="nleg r"></div><div class="narm l"></div><div class="nbody"></div><div class="narm r"></div>' +
      '<div class="nhead"><img src="nare.jpg" alt="Nare"></div><div class="nbub">' + nr.hi + '<small>' + nr.tap + '</small></div></div></div>';
    H += nare;
    cam.innerHTML = '<div id="mm3w" style="position:absolute;left:0;top:0;transform-style:preserve-3d">' + H + '</div>';
  }
  var nareCss = document.createElement('style');
  nareCss.textContent = '#mm3 .nw{position:absolute;left:0;top:0;transform-style:preserve-3d;cursor:pointer}#mm3 .nw *{transform-style:preserve-3d}' +
    '#mm3 .nf{position:absolute;left:0;top:0;transform-style:preserve-3d}' +
    '#mm3 .np{position:absolute;background:#0b8f5a;border-radius:10px}' +
    '#mm3 .nhead{position:absolute;left:-75px;top:-540px;width:150px;height:150px;border-radius:50%;border:6px solid #fff;overflow:hidden;background:#0b8f5a;box-shadow:0 8px 20px #0007;animation:nhd 3.2s ease-in-out infinite}#mm3 .nhead img{width:100%;height:100%;object-fit:cover;pointer-events:none}' +
    '@keyframes nhd{50%{transform:translateY(-6px) rotate(2deg)}}' +
    '#mm3 .nbody{position:absolute;left:-60px;top:-390px;width:120px;height:200px;background:linear-gradient(#fff 0 22%,#0b8f5a 22%);border-radius:26px 26px 12px 12px;box-shadow:0 6px 16px #0006}' +
    '#mm3 .nbody:after{content:"MM";position:absolute;left:0;right:0;top:70px;text-align:center;color:#fde68a;font:900 24px system-ui}' +
    '#mm3 .narm{position:absolute;top:-380px;width:30px;height:150px;background:#fff;border-radius:15px;transform-origin:50% 12px;box-shadow:0 3px 8px #0005}#mm3 .narm.l{left:-92px;animation:nar1 2.4s ease-in-out infinite}#mm3 .narm.r{left:62px;animation:nar2 2.4s ease-in-out infinite}' +
    '@keyframes nar1{50%{transform:rotate(8deg)}}@keyframes nar2{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(-120deg)}}' +
    '#mm3 .nleg{position:absolute;top:-200px;width:44px;height:200px;background:#1f2937;border-radius:14px 14px 6px 6px}#mm3 .nleg.l{left:-50px}#mm3 .nleg.r{left:6px}' +
    '#mm3 .nbub{position:absolute;left:-120px;top:-690px;width:240px;background:#fff;color:#111;border-radius:16px;padding:10px 12px;font:700 15px/1.25 system-ui;text-align:center;box-shadow:0 8px 22px #0006;animation:nbb 4s ease-in-out infinite}' +
    '#mm3 .nbub small{display:block;color:#0b8f5a;font-size:12px;margin-top:3px}#mm3 .nbub:after{content:"";position:absolute;left:50%;bottom:-10px;margin-left:-10px;border:10px solid transparent;border-top-color:#fff;border-bottom:0}' +
    '@keyframes nbb{50%{transform:translateY(-8px)}}';
  document.head.appendChild(nareCss);
  var extra = document.createElement('style');
  extra.textContent = '#mm3 .tbl{background:repeating-linear-gradient(45deg,#7a5a3a 0 10px,#8a6a48 10px 20px);border:2px solid #d9c9a8;box-sizing:border-box}#mm3 .sc{background:#ff8a1c}#mm3 .sc2{background:#222}';
  document.head.appendChild(extra);

  /* ---------- Камера ---------- */
  function apply(anim) {
    cam.style.transition = anim ? 'transform .9s cubic-bezier(.4,.1,.2,1)' : 'none';
    var nf = document.getElementById('mm3nf'); if (nf) nf.style.transform = 'rotateY(' + (-st.yaw) + 'deg)';
    cam.style.transform = 'translateZ(400px) rotateX(' + st.pitch + 'deg) rotateY(' + st.yaw + 'deg) translate3d(' + -st.x + 'px,0,' + -st.z + 'px)';
  }
  function clampPos() { st.x = Math.max(-HX + 60, Math.min(HX - 60, st.x)); st.z = Math.max(-HZ + 60, Math.min(HZ - 60, st.z)); st.pitch = Math.max(-28, Math.min(28, st.pitch)); }
  function go(x, z, yaw) {
    var d = ((yaw - st.yaw + 540) % 360) - 180; st.x = x; st.z = z; st.yaw = st.yaw + d; st.pitch = 0; apply(true);
  }
  function walk(dir) { var r = st.yaw * Math.PI / 180; st.x += Math.sin(r) * 90 * dir; st.z -= Math.cos(r) * 90 * dir; clampPos(); apply(true); }
  function turn(d) { st.yaw += d; apply(true); }

  /* ---------- Окно товара ---------- */
  function modal(name) {
    var p = (typeof allProducts !== 'undefined' ? allProducts : []).find(function (x) { return x.name === name; }); if (!p) return;
    qty = 1; var dis = p.soldout || p.soon, nm = typeof getProductDisplayName === 'function' ? getProductDisplayName(p.name) : p.name;
    var m = document.createElement('div'); m.className = 'md';
    m.innerHTML = '<div class="box"><button class="x" type="button">×</button><img src="' + esc(p.imageUrl || '') + '" alt="" onerror="this.style.display=\'none\'"><h3>' + esc(nm) + '</h3><div class="pp">' + Number(p.price).toFixed(2) + ' ₾</div>' +
      '<div class="row">' + (dis ? '' : '<div class="q"><button type="button" data-d="-1">−</button><span>1</span><button type="button" data-d="1">+</button></div>') +
      '<button class="go" type="button"' + (dis ? ' disabled' : '') + '>' + (p.soldout ? t.out : p.soon ? '⏳ ' + t.soon : t.add) + '</button></div></div>';
    ov.appendChild(m);
    m.onclick = function (e) { if (e.target === m || e.target.className === 'x') m.remove(); };
    [].forEach.call(m.querySelectorAll('.q button'), function (b) { b.onclick = function () { qty = Math.max(1, Math.min(p.stock > 0 ? p.stock : 99, qty + +b.getAttribute('data-d'))); m.querySelector('.q span').textContent = qty; }; });
    m.querySelector('.go').onclick = function () { if (typeof addToCart === 'function') addToCart(p.name, p.price, qty); m.remove(); cartBadge(); };
  }
  function cartBadge() { var b = document.getElementById('mm3c'); if (!b) return; var n = 0; try { n = cart.reduce(function (a, i) { return a + (i.qty || 0); }, 0); } catch (e) { } b.textContent = '🛒 ' + n; }

  /* ---------- Оверлей ---------- */
  function open() {
    if (ov) return;
    collect();
    ov = document.createElement('div'); ov.id = 'mm3';
    ov.innerHTML = '<div class="stage"><div class="cam"></div></div><div class="vig"></div>' +
      '<div class="top"><button class="ib" type="button" id="mm3x" aria-label="' + t.close + '">✕</button><b>' + t.title + '</b><button class="ib" type="button" id="mm3p">' + t.photos + '</button><button class="ib" type="button" id="mm3c">🛒 0</button></div>' +
      '<div class="nav"><div class="hint">' + t.hint + '</div><div class="chips">' + t.st.map(function (s, i) { return '<button class="ib" type="button" data-s="' + i + '">' + s + '</button>'; }).join('') + '<button class="ib" type="button" id="mm3m">' + t.more + '</button></div>' +
      '<div class="pad"><button class="ib" type="button" data-t="-30">◀</button><button class="ib" type="button" data-w="1">▲</button><button class="ib" type="button" data-w="-1">▼</button><button class="ib" type="button" data-t="30">▶</button></div></div>';
    document.body.appendChild(ov); document.body.style.overflow = 'hidden'; document.body.classList.add('mm3-open');
    cam = ov.querySelector('.cam'); st = { x: 0, z: 320, yaw: 0, pitch: 0 };
    build(); apply(false); cartBadge();
    document.addEventListener('mm-status', onStatus);
    // по входе — лёгкий «подход» к полке
    setTimeout(function () { go(0, 300, 0); }, 250);
    ov.querySelector('#mm3x').onclick = close;
    ov.querySelector('#mm3c').onclick = function () { close(); if (typeof openCheckoutModal === 'function') openCheckoutModal(); };
    ov.querySelector('#mm3m').onclick = function () { page++; build(); };
    ov.querySelector('#mm3p').onclick = photos;
    var spots = [[0, 300, 180], [-120, 0, -90], [0, 320, 0], [120, 0, 90]];
    [].forEach.call(ov.querySelectorAll('[data-s]'), function (b) { b.onclick = function () { var s = spots[+b.getAttribute('data-s')]; go(s[0], s[1], s[2]); }; });
    [].forEach.call(ov.querySelectorAll('[data-t]'), function (b) { b.onclick = function () { turn(+b.getAttribute('data-t')); }; });
    [].forEach.call(ov.querySelectorAll('[data-w]'), function (b) { b.onclick = function () { walk(+b.getAttribute('data-w')); }; });
    // обзор мышью/пальцем
    var stage = ov.querySelector('.stage'), d0 = null;
    stage.addEventListener('pointerdown', function (e) { d0 = { x: e.clientX, y: e.clientY }; dragMoved = false; });
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('keydown', onKey);
    function onMove(e) {
      if (!d0) return; var dx = e.clientX - d0.x, dy = e.clientY - d0.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) dragMoved = true;
      if (dragMoved) { st.yaw -= dx * .28; st.pitch += dy * .16; d0 = { x: e.clientX, y: e.clientY }; clampPos(); apply(false); }
    }
    function onUp() { d0 = null; }
    function onKey(e) { if (e.key === 'ArrowUp' || e.key === 'w') walk(1); else if (e.key === 'ArrowDown' || e.key === 's') walk(-1); else if (e.key === 'ArrowLeft' || e.key === 'a') turn(-30); else if (e.key === 'ArrowRight' || e.key === 'd') turn(30); else if (e.key === 'Escape') close(); }
    ov._off = function () { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('keydown', onKey); };
    stage.addEventListener('click', function (e) { if (dragMoved) return; if (e.target.closest && e.target.closest('#mm3n')) { var ff = document.getElementById('faq-fab'); if (ff && !document.querySelector('.faq-panel.open')) ff.click(); return; } var tl = e.target.closest && e.target.closest('.tile'); if (tl) modal(tl.getAttribute('data-n')); });
    var b = document.getElementById('mm-3dbtn'); if (b) b.classList.add('hide');
  }
  function onStatus() { var s = status(), el = document.getElementById('mm3sign'); if (el) { el.style.color = s.open ? '#4ade80' : '#f87171'; el.textContent = s.open ? '● OPEN' : '● CLOSED'; } }
  function photos() {
    var ex = ov.querySelector('.ph'); if (ex) { ex.remove(); return; }
    var d = document.createElement('div'); d.className = 'ph';
    d.innerHTML = '<p>' + t.real + '</p><div class="sc"><img src="store1.jpg" alt=""></div><div class="sc"><img src="store2.jpg" alt=""></div><p style="opacity:.6;font-size:12px">←→</p>';
    ov.appendChild(d);
    ov.querySelector('.top').style.zIndex = 9; // кнопка «Фото» закрывает
  }
  function close() { if (!ov) return; ov._off && ov._off(); document.removeEventListener('mm-status', onStatus); ov.remove(); ov = null; document.body.style.overflow = ''; document.body.classList.remove('mm3-open'); var b = document.getElementById('mm-3dbtn'); if (b) b.classList.remove('hide'); }

  window.mmShop3d = { open: open };
  function init() {
    var b = document.createElement('button'); b.id = 'mm-3dbtn'; b.type = 'button'; b.textContent = t.btn; b.onclick = open; document.body.appendChild(b);
    if (/[?&]shop3d\b/.test(location.search)) setTimeout(open, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
