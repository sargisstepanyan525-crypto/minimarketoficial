/* Чат клиента с владельцем. Клиент пишет из панели Nare, владелец отвечает в админке,
   ответ появляется на сайте и озвучивается Nare. Работает в новой и старой версии. */
(function () {
  var API = 'https://sgmarket-api.duckdns.org';
  var T = {
    ka: { btn: '✉️ მფლობელს მივწერო', on: 'მფლობელთან წერთ. პასუხი აქ გამოჩნდება.', ph: 'მიწერეთ მფლობელს…', sent: '✅ გაიგზავნა. პასუხი აქ გამოჩნდება — Nare წაგიკითხავთ. პირად მონაცემებს (ბარათი, პაროლი) ნუ მიწერთ.', off: 'Nare-თან დაბრუნება', fail: '⚠️ ვერ გაიგზავნა, სცადეთ მოგვიანებით.', reply: '👤 მაღაზიის მფლობელის პასუხი: ' },
    en: { btn: '✉️ Write to the owner', on: 'You are writing to the store owner. The reply will appear here.', ph: 'Write to the owner…', sent: '✅ Sent. The reply will appear here and Nare will read it out. Please do not send card numbers or passwords.', off: 'Back to Nare', fail: '⚠️ Could not send, please try later.', reply: '👤 Reply from the store owner: ' },
    ru: { btn: '✉️ Написать владельцу', on: 'Вы пишете владельцу магазина. Ответ появится здесь.', ph: 'Напишите владельцу…', sent: '✅ Отправлено. Ответ появится здесь, и Nare прочитает его вслух. Не пишите номера карт и пароли.', off: 'Вернуться к Nare', fail: '⚠️ Не удалось отправить, попробуйте позже.', reply: '👤 Ответ владельца магазина: ' },
    hy: { btn: '✉️ Գրել սեփականատիրոջը', on: 'Դուք գրում եք խանութի սեփականատիրոջը։ Պատասխանը կհայտնվի այստեղ։', ph: 'Գրեք սեփականատիրոջը…', sent: '✅ Ուղարկված է։ Պատասխանը կհայտնվի այստեղ, Nare-ն այն բարձրաձայն կկարդա։ Մի գրեք քարտի համար կամ գաղտնաբառ։', off: 'Վերադառնալ Nare-ին', fail: '⚠️ Չհաջողվեց ուղարկել, փորձեք ավելի ուշ։', reply: '👤 Խանութի սեփականատիրոջ պատասխանը՝ ' },
    tr: { btn: '✉️ Mağaza sahibine yaz', on: 'Mağaza sahibine yazıyorsunuz. Yanıt burada görünecek.', ph: 'Mağaza sahibine yazın…', sent: '✅ Gönderildi. Yanıt burada görünecek ve Nare sesli okuyacak. Kart numarası veya şifre yazmayın.', off: 'Nare’ye dön', fail: '⚠️ Gönderilemedi, lütfen sonra deneyin.', reply: '👤 Mağaza sahibinin yanıtı: ' },
    zh: { btn: '✉️ 给店主留言', on: '您正在给店主留言，回复会显示在这里。', ph: '给店主留言…', sent: '✅ 已发送。回复会显示在这里，Nare 会朗读出来。请勿发送银行卡号或密码。', off: '返回 Nare', fail: '⚠️ 发送失败，请稍后再试。', reply: '👤 店主的回复：' }
  };
  function lang() { var l = 'ka'; try { l = localStorage.getItem('mm_lang') || 'ka'; } catch (e) {} return T[l] ? l : 'en'; }
  function tx() { return T[lang()]; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }
  function vid() {
    var v = ls('mm_vid');
    if (!v || !/^[a-z0-9]{8,32}$/.test(v)) { v = (Math.random().toString(36).slice(2, 10) + Date.now().toString(36)).slice(0, 20); ls('mm_vid', v); }
    return v;
  }
  var owner = false, pending = [], panel, fab, input, sendBtn, box, toggle, badge;

  function raw(text, cls) {
    var d = document.createElement('div'); d.className = 'chat-bubble ' + cls; d.textContent = text;
    box.appendChild(d); box.scrollTop = box.scrollHeight; return d;
  }
  function setOwner(on) {
    owner = on;
    toggle.textContent = on ? tx().off : tx().btn;
    input.placeholder = on ? tx().ph : (input.getAttribute('data-ph') || input.placeholder);
    if (on) { if (!input.getAttribute('data-ph')) input.setAttribute('data-ph', input.placeholder); input.placeholder = tx().ph; raw(tx().on, 'bot'); input.focus(); }
  }
  function send() {
    var text = input.value.trim(); if (!text) return;
    input.value = '';
    raw(text, 'user');
    fetch(API + '/api/owner/msg', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ vid: vid(), text: text, lang: lang() }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok) { raw(tx().sent, 'bot'); ls('mm_oc', '1'); startPoll(); } else raw(tx().fail, 'bot');
      }).catch(function () { raw(tx().fail, 'bot'); });
  }
  function isOpen() { return panel.classList.contains('open'); }
  function deliver(m) {
    var text = tx().reply + m.text;
    if (typeof window.faqAppend === 'function') window.faqAppend(text, 'bot'); else raw(text, 'bot');
    var last = box.lastElementChild; if (last) last.style.borderLeft = '4px solid #0b8f5a';
  }
  function flush() {
    if (!pending.length) return;
    var list = pending.splice(0); badge.style.display = 'none';
    list.forEach(deliver);
  }
  var timer = null;
  function poll() {
    if (document.hidden || ls('mm_oc') !== '1') return;
    var after = parseInt(ls('mm_olast') || '0', 10) || 0;
    fetch(API + '/api/owner/inbox?vid=' + encodeURIComponent(vid()) + '&after=' + after)
      .then(function (r) { return r.json(); })
      .then(function (j) {
        (j.msgs || []).forEach(function (m) {
          ls('mm_olast', String(m.id));
          if (isOpen()) deliver(m); else { pending.push(m); badge.style.display = 'block'; }
        });
      }).catch(function () {});
  }
  function startPoll() { if (!timer) { timer = setInterval(poll, 12000); setTimeout(poll, 1500); } }

  function init() {
    panel = document.getElementById('faq-panel'); fab = document.getElementById('faq-fab');
    input = document.getElementById('faq-input'); sendBtn = document.getElementById('faq-send-btn'); box = document.getElementById('faq-messages');
    if (!panel || !fab || !input || !sendBtn || !box) return;
    var row = panel.querySelector('.faq-input-row'); if (!row) return;
    toggle = document.createElement('button'); toggle.type = 'button'; toggle.textContent = tx().btn;
    toggle.style.cssText = 'display:block;width:100%;padding:8px 12px;border:0;border-top:1px solid rgba(128,128,128,.25);background:transparent;color:inherit;font:600 13px system-ui,Arial,sans-serif;cursor:pointer;text-align:center';
    toggle.onclick = function () { setOwner(!owner); };
    row.parentNode.insertBefore(toggle, row);
    badge = document.createElement('span');
    badge.style.cssText = 'display:none;position:absolute;top:2px;right:2px;width:16px;height:16px;border-radius:50%;background:#d92d20;border:2px solid #fff;z-index:5';
    fab.style.position = fab.style.position || 'fixed'; fab.appendChild(badge);
    // перехватываем отправку, пока включён режим «владельцу»
    sendBtn.addEventListener('click', function (e) { if (!owner) return; e.stopImmediatePropagation(); e.preventDefault(); send(); }, true);
    input.addEventListener('keypress', function (e) { if (!owner || e.key !== 'Enter') return; e.stopImmediatePropagation(); e.preventDefault(); send(); }, true);
    fab.addEventListener('click', function () { setTimeout(function () { if (isOpen()) flush(); }, 700); });
    if (ls('mm_oc') === '1') startPoll();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) poll(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
