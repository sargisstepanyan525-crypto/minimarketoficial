/* Новогодняя игра «Лови подарки»: 30 секунд, коины, рейтинг, призы от магазина. */
(function () {
  var API = 'https://sgmarket-api.duckdns.org';
  var T = {
    ka: { btn: '🎄 თამაში', title: '🎁 დაიჭირე საჩუქრები', how: 'გადაადგილეთ კალათა თითით. 🎁 +1, ⭐ +3, 🪨 −2. გაქვთ 30 წამი!', go: 'დაწყება', score: 'ქულა', coins: 'კოინები', total: 'სულ', today: 'დღევანდელი ჯილდო უკვე მიღებულია — მაინც შეგიძლიათ ითამაშოთ გასართობად', add: 'მიიღეთ', again: 'კიდევ ერთხელ', next: 'შემდეგ პრიზამდე', claim: '🎁 პრიზის აღება', code: 'კოდი — აჩვენეთ მაღაზიაში', top: '🏆 რეიტინგი', nick: 'თქვენი სახელი რეიტინგისთვის', end: 'თამაში გრძელდება', close: 'დახურვა', fail: 'კავშირი ვერ დამყარდა', prize: 'პრიზები', me: 'თქვენ' },
    en: { btn: '🎄 Game', title: '🎁 Catch the gifts', how: 'Drag the basket with your finger. 🎁 +1, ⭐ +3, 🪨 −2. You have 30 seconds!', go: 'Start', score: 'Score', coins: 'Coins', total: 'Total', today: 'Today’s reward is already collected — you can still play for fun', add: 'You earned', again: 'Play again', next: 'to next prize', claim: '🎁 Claim prize', code: 'Code — show it in the store', top: '🏆 Leaderboard', nick: 'Your name for the leaderboard', end: 'Game runs until', close: 'Close', fail: 'No connection', prize: 'Prizes', me: 'You' },
    ru: { btn: '🎄 Игра', title: '🎁 Лови подарки', how: 'Двигайте корзину пальцем. 🎁 +1, ⭐ +3, 🪨 −2. У вас 30 секунд!', go: 'Начать', score: 'Очки', coins: 'Коины', total: 'Всего', today: 'Награда за сегодня уже получена — можно играть для удовольствия', add: 'Вы получили', again: 'Ещё раз', next: 'до следующего приза', claim: '🎁 Забрать приз', code: 'Код — покажите в магазине', top: '🏆 Рейтинг', nick: 'Ваше имя для рейтинга', end: 'Игра идёт до', close: 'Закрыть', fail: 'Нет связи', prize: 'Призы', me: 'Вы' },
    hy: { btn: '🎄 Խաղ', title: '🎁 Բռնիր նվերները', how: 'Շարժեք զամբյուղը մատով։ 🎁 +1, ⭐ +3, 🪨 −2։ Ունեք 30 վայրկյան։', go: 'Սկսել', score: 'Միավոր', coins: 'Մետաղադրամներ', total: 'Ընդամենը', today: 'Այսօրվա պարգևն արդեն ստացված է', add: 'Դուք ստացաք', again: 'Կրկին', next: 'մինչև հաջորդ նվերը', claim: '🎁 Վերցնել նվերը', code: 'Կոդ՝ ցույց տվեք խանութում', top: '🏆 Վարկանիշ', nick: 'Ձեր անունը վարկանիշի համար', end: 'Խաղը տևում է մինչև', close: 'Փակել', fail: 'Կապ չկա', prize: 'Նվերներ', me: 'Դուք' },
    tr: { btn: '🎄 Oyun', title: '🎁 Hediyeleri yakala', how: 'Sepeti parmağınızla hareket ettirin. 🎁 +1, ⭐ +3, 🪨 −2. 30 saniyeniz var!', go: 'Başla', score: 'Puan', coins: 'Jeton', total: 'Toplam', today: 'Bugünkü ödül zaten alındı — eğlence için oynayabilirsiniz', add: 'Kazandınız', again: 'Tekrar', next: 'sonraki ödüle', claim: '🎁 Ödülü al', code: 'Kod — mağazada gösterin', top: '🏆 Sıralama', nick: 'Sıralama için adınız', end: 'Oyun şu tarihe kadar', close: 'Kapat', fail: 'Bağlantı yok', prize: 'Ödüller', me: 'Siz' },
    zh: { btn: '🎄 游戏', title: '🎁 接礼物', how: '用手指移动篮子。🎁 +1，⭐ +3，🪨 −2。共30秒！', go: '开始', score: '得分', coins: '金币', total: '总计', today: '今天的奖励已领取，仍可继续玩', add: '获得', again: '再玩一次', next: '距下一个奖品', claim: '🎁 领取奖品', code: '兑换码，请到店出示', top: '🏆 排行榜', nick: '排行榜昵称', end: '活动截止', close: '关闭', fail: '网络错误', prize: '奖品', me: '你' }
  };
  function lang() { var l = 'ka'; try { l = localStorage.getItem('mm_lang') || 'ka'; } catch (e) {} return T[l] ? l : 'en'; }
  function tx() { return T[lang()]; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid() { var v = ls('mm_vid'); if (!v || !/^[a-z0-9]{8,32}$/.test(v)) { v = (Math.random().toString(36).slice(2, 10) + Date.now().toString(36)).slice(0, 20); ls('mm_vid', v); } return v; }
  function post(path, body) { return fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }
  function getState() { return fetch(API + '/api/game/state?vid=' + encodeURIComponent(vid())).then(function (r) { return r.json(); }); }

  var ST = null, modal, box, fab, raf = 0;
  window.__mmg = { score: 0 };

  function close() { cancelAnimationFrame(raf); if (modal) { modal.remove(); modal = null; } }
  function open() {
    close();
    modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;z-index:2147481000;background:rgba(5,8,22,.8);display:flex;align-items:center;justify-content:center;padding:10px';
    box = document.createElement('div');
    box.style.cssText = 'background:linear-gradient(180deg,#0e2a52,#143d6b);color:#fff;width:100%;max-width:400px;max-height:96vh;overflow:auto;border-radius:20px;padding:14px;font:15px/1.4 system-ui,Arial,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.55)';
    modal.appendChild(box); document.body.appendChild(modal);
    getState().then(function (s) { ST = s; intro(); }).catch(function () { box.innerHTML = '<p>' + tx().fail + '</p>'; addClose(); });
  }
  function head(title) {
    box.innerHTML = '<div style="display:flex;align-items:center"><b style="font-size:19px;flex:1">' + title + '</b><button id="g-x" type="button" style="border:0;background:none;color:#fff;font-size:26px;cursor:pointer">×</button></div>';
    box.querySelector('#g-x').onclick = close;
  }
  function addClose() { var b = document.createElement('button'); b.textContent = '×'; b.style.cssText = 'float:right;border:0;background:none;color:#fff;font-size:26px'; b.onclick = close; box.prepend(b); }
  function btn(label, bg, fn) { var b = document.createElement('button'); b.type = 'button'; b.innerHTML = label; b.style.cssText = 'display:block;width:100%;margin-top:10px;padding:14px;border-radius:12px;border:0;background:' + bg + ';color:#fff;font:700 16px system-ui,Arial,sans-serif;cursor:pointer'; b.onclick = fn; box.appendChild(b); return b; }

  function prizesHtml() {
    var t = tx(), h = '<div style="margin-top:12px"><b>' + t.prize + '</b>';
    var total = ST.total;
    (ST.prizes || []).forEach(function (p) {
      var ok = total >= p.need, code = ST.claimed && ST.claimed[p.need];
      h += '<div style="margin-top:8px;background:rgba(255,255,255,.1);border-radius:12px;padding:10px"><div style="display:flex;gap:8px"><span style="flex:1">' + esc(p.text) + '</span><b>' + p.need + ' 🪙</b></div>' +
        '<div style="height:6px;border-radius:3px;background:rgba(255,255,255,.2);margin-top:6px"><div style="height:6px;border-radius:3px;background:#ffd23f;width:' + Math.min(100, Math.round(total / p.need * 100)) + '%"></div></div>' +
        (code ? '<div style="margin-top:8px;text-align:center"><div style="font-size:12px;opacity:.85">' + t.code + '</div><div style="font-size:30px;font-weight:900;letter-spacing:5px;color:#ffd23f">' + esc(code) + '</div></div>'
          : ok ? '<button type="button" data-need="' + p.need + '" class="g-claim" style="margin-top:8px;width:100%;padding:10px;border-radius:10px;border:0;background:#ffd23f;color:#3b2f00;font:800 15px system-ui;cursor:pointer">' + t.claim + '</button>'
          : '<div style="font-size:12px;opacity:.8;margin-top:4px">' + (p.need - total) + ' 🪙 ' + t.next + '</div>') + '</div>';
    });
    return h + '</div>';
  }
  function topHtml() {
    var t = tx(), h = '<div style="margin-top:14px"><b>' + t.top + '</b>';
    (ST.top || []).slice(0, 5).forEach(function (r, i) { h += '<div style="display:flex;padding:4px 0;' + (r.me ? 'color:#ffd23f;font-weight:700' : '') + '"><span style="flex:1">' + (i + 1) + '. ' + esc(r.nick) + (r.me ? ' (' + t.me + ')' : '') + '</span><b>' + r.coins + ' 🪙</b></div>'; });
    return h + '</div>';
  }
  function wireClaims() {
    [].forEach.call(box.querySelectorAll('.g-claim'), function (b) {
      b.onclick = function () { post('/api/game/claim', { vid: vid(), need: +b.getAttribute('data-need') }).then(function (j) { if (j.ok) { ST = j; intro(); } }); };
    });
  }
  function intro(result) {
    var t = tx();
    head(t.title);
    var h = '<p style="margin:8px 0">' + t.how + '</p><div style="font-size:15px">' + t.total + ': <b style="color:#ffd23f;font-size:20px">' + ST.total + ' 🪙</b></div>';
    if (result) h += '<div style="margin:10px 0;padding:10px;border-radius:12px;background:rgba(255,255,255,.12)">' + t.score + ': <b>' + result.score + '</b>' + (result.coins_added ? ' · ' + t.add + ' <b style="color:#ffd23f">+' + result.coins_added + ' 🪙</b>' : '') + (result.first ? '' : '<div style="font-size:12px;opacity:.85;margin-top:4px">' + t.today + '</div>') + '</div>';
    else if (ST.rewarded_today) h += '<div style="font-size:12px;opacity:.85;margin-top:6px">' + t.today + '</div>';
    h += '<div style="font-size:12px;opacity:.75;margin-top:6px">' + t.end + ' ' + esc(ST.end) + '</div>';
    box.insertAdjacentHTML('beforeend', h);
    var inp = document.createElement('input'); inp.placeholder = t.nick; inp.maxLength = 14; inp.value = ls('mm_nick') || ST.nick || '';
    inp.style.cssText = 'width:100%;box-sizing:border-box;margin-top:10px;padding:11px 12px;border-radius:10px;border:0;font:inherit;color:#16202a';
    box.appendChild(inp);
    btn(result ? t.again : t.go, '#0b8f5a', function () { ls('mm_nick', inp.value.trim()); play(inp.value.trim()); });
    box.insertAdjacentHTML('beforeend', prizesHtml() + topHtml());
    wireClaims();
  }

  function play(nick) {
    var t = tx();
    post('/api/game/start', { vid: vid() }).then(function (s) {
      if (!s.ok) { box.insertAdjacentHTML('beforeend', '<p>' + t.fail + '</p>'); return; }
      run(s, nick);
    }).catch(function () { box.insertAdjacentHTML('beforeend', '<p>' + t.fail + '</p>'); });
  }
  function run(s, nick) {
    var t = tx();
    box.innerHTML = '<div style="display:flex;font-weight:800;font-size:17px"><span id="g-sc" style="flex:1">' + t.score + ': 0</span><span id="g-tm">30</span></div>';
    var W = Math.min(box.clientWidth - 28, 372), H = Math.round(Math.min(W * 1.25, window.innerHeight * 0.68));
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    cv.style.cssText = 'display:block;margin:8px auto 0;border-radius:14px;touch-action:none;background:linear-gradient(180deg,#0a1b3d,#1b4a7a 70%,#dfeaf5 71%,#fff)';
    box.appendChild(cv);
    var c = cv.getContext('2d'), bx = W / 2, bw = 66, items = [], score = 0, start = performance.now(), last = start, spawn = 0, over = false;
    var snow = []; for (var i = 0; i < 30; i++) snow.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2, v: 20 + Math.random() * 30 });
    window.__mmg.score = 0;
    function mv(e) { var r = cv.getBoundingClientRect(); var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; bx = Math.max(bw / 2, Math.min(W - bw / 2, x * (W / r.width))); e.preventDefault && e.preventDefault(); }
    cv.addEventListener('pointermove', mv); cv.addEventListener('pointerdown', mv); cv.addEventListener('touchmove', mv, { passive: false });
    function onKey(e) { if (e.key === 'ArrowLeft') bx = Math.max(bw / 2, bx - 28); if (e.key === 'ArrowRight') bx = Math.min(W - bw / 2, bx + 28); }
    document.addEventListener('keydown', onKey);
    function frame(now) {
      if (!modal) { document.removeEventListener('keydown', onKey); return; }
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var el = (now - start) / 1000, left = Math.max(0, 30 - el);
      spawn -= dt;
      if (spawn <= 0 && left > 0.6) {
        var r = Math.random(), kind = r < 0.62 ? 'gift' : r < 0.78 ? 'star' : 'coal';
        items.push({ k: kind, x: 20 + Math.random() * (W - 40), y: -20, v: 110 + el * 5 + Math.random() * 60 });
        spawn = Math.max(0.28, 0.55 - el * 0.01);
      }
      c.clearRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,255,255,.85)';
      snow.forEach(function (f) { f.y += f.v * dt; if (f.y > H) { f.y = -4; f.x = Math.random() * W; } c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.3); c.fill(); });
      c.font = '30px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      var by = H - 34;
      items = items.filter(function (it) {
        it.y += it.v * dt;
        if (it.y > by - 18 && it.y < by + 12 && Math.abs(it.x - bx) < bw / 2 + 6) {
          score = Math.max(0, score + (it.k === 'gift' ? 1 : it.k === 'star' ? 3 : -2)); window.__mmg.score = score;
          document.getElementById('g-sc').textContent = t.score + ': ' + score; return false;
        }
        c.fillText(it.k === 'gift' ? '🎁' : it.k === 'star' ? '⭐' : '🪨', it.x, it.y);
        return it.y < H + 30;
      });
      c.font = '44px serif'; c.fillText('🧺', bx, by);
      var tm = document.getElementById('g-tm'); if (tm) tm.textContent = Math.ceil(left);
      if (left <= 0 && !over) { over = true; document.removeEventListener('keydown', onKey); finish(s, nick); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }
  function finish(s, nick) {
    var t = tx(), sc = window.__mmg.score;
    box.insertAdjacentHTML('beforeend', '<p style="text-align:center;margin-top:10px">…</p>');
    post('/api/game/finish', { vid: vid(), ts: s.ts, sig: s.sig, score: sc, nick: nick }).then(function (j) {
      if (j.ok) { ST = j; intro(j); } else { box.innerHTML = '<p>' + t.fail + '</p>'; addClose(); }
    }).catch(function () { box.innerHTML = '<p>' + t.fail + '</p>'; addClose(); });
  }

  function init() {
    getState().then(function (s) {
      ST = s; if (!s.active) return;
      fab = document.createElement('button'); fab.type = 'button'; fab.id = 'mm-game-fab'; fab.innerHTML = tx().btn + (s.total ? ' · ' + s.total + ' 🪙' : '');
      fab.style.cssText = 'position:fixed;left:12px;bottom:84px;z-index:9500;padding:10px 14px;border-radius:999px;border:2px solid #fff;background:linear-gradient(135deg,#d92d20,#f59e0b);color:#fff;font:800 14px system-ui,Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer';
      fab.onclick = open; document.body.appendChild(fab);
    }).catch(function () {});
  }
  window.mmOpenGame = open;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
