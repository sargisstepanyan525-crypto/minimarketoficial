/* Подписка на акции и новинки: номер телефона + подтверждение в Telegram */
(function () {
    var TX = {
        ka: { btn: 'აქციები Telegram-ში', title: 'მიიღეთ შეტყობინებები აქციებზე', sub: 'დატოვეთ ნომერი და დააჭირეთ Telegram-ის ღილაკს — გამოგიგზავნით აქციებს და ახალ პროდუქტებს.', name: 'სახელი (არასავალდებულო)', phone: 'მობილური (5XX XXX XXX)', consent: 'ვეთანხმები აქციების და სიახლეების მიღებას. ნებისმიერ დროს შემიძლია გავაუქმო (/stop).', go: 'გამოწერა', bad: 'შეიყვანეთ სწორი ნომერი (9 ციფრი, იწყება 5-ით)', need: 'მონიშნეთ თანხმობა', fail: 'ვერ მოხერხდა, სცადეთ მოგვიანებით', done: 'თითქმის მზადაა!', done2: 'დააჭირეთ ღილაკს და Telegram-ში დააჭირეთ START — ამის შემდეგ მიიღებთ აქციებს.', open: 'გახსნა Telegram-ში', already: 'თქვენ უკვე გამოწერილი ხართ ✅', close: 'დახურვა', sale: 'აქცია' },
        ru: { btn: 'Акции в Telegram', title: 'Уведомления об акциях', sub: 'Оставьте номер и нажмите кнопку Telegram — мы пришлём акции и новые товары.', name: 'Имя (не обязательно)', phone: 'Мобильный (5XX XXX XXX)', consent: 'Согласен получать акции и новости магазина. Можно отписаться в любой момент (/stop).', go: 'Подписаться', bad: 'Введите верный номер (9 цифр, начинается с 5)', need: 'Поставьте галочку согласия', fail: 'Не получилось, попробуйте позже', done: 'Почти готово!', done2: 'Нажмите кнопку и в Telegram нажмите START — после этого вы будете получать акции.', open: 'Открыть Telegram', already: 'Вы уже подписаны ✅', close: 'Закрыть', sale: 'Акция' },
        en: { btn: 'Deals on Telegram', title: 'Get deal notifications', sub: 'Leave your number and tap the Telegram button — we will send deals and new products.', name: 'Name (optional)', phone: 'Mobile (5XX XXX XXX)', consent: 'I agree to receive store deals and news. I can unsubscribe anytime (/stop).', go: 'Subscribe', bad: 'Enter a valid number (9 digits, starts with 5)', need: 'Please tick the consent box', fail: 'Failed, try again later', done: 'Almost done!', done2: 'Tap the button and press START in Telegram — then you will receive deals.', open: 'Open Telegram', already: 'You are already subscribed ✅', close: 'Close', sale: 'Sale' },
        hy: { btn: 'Ակցիաներ Telegram-ում', title: 'Ծանուցումներ ակցիաների մասին', sub: 'Թողեք համարը և սեղմեք Telegram կոճակը՝ կստանաք ակցիաներ և նոր ապրանքներ։', name: 'Անուն (ըստ ցանկության)', phone: 'Բջջային (5XX XXX XXX)', consent: 'Համաձայն եմ ստանալ ակցիաներ և նորություններ։ Կարող եմ ցանկացած պահի հրաժարվել (/stop)։', go: 'Բաժանորդագրվել', bad: 'Մուտքագրեք ճիշտ համար (9 թվանշան, սկսվում է 5-ով)', need: 'Նշեք համաձայնությունը', fail: 'Չստացվեց, փորձեք ավելի ուշ', done: 'Գրեթե պատրաստ է!', done2: 'Սեղմեք կոճակը և Telegram-ում սեղմեք START։', open: 'Բացել Telegram-ում', already: 'Դուք արդեն բաժանորդագրված եք ✅', close: 'Փակել', sale: 'Ակցիա' },
        tr: { btn: "Telegram'da kampanyalar", title: 'Kampanya bildirimleri', sub: 'Numaranızı bırakın ve Telegram düğmesine basın — kampanya ve yeni ürünleri göndereceğiz.', name: 'İsim (isteğe bağlı)', phone: 'Cep (5XX XXX XXX)', consent: 'Kampanya ve haberleri almayı kabul ediyorum. İstediğim zaman ayrılabilirim (/stop).', go: 'Abone ol', bad: 'Geçerli bir numara girin (9 hane, 5 ile başlar)', need: 'Onay kutusunu işaretleyin', fail: 'Başarısız, sonra deneyin', done: 'Neredeyse bitti!', done2: "Düğmeye basın ve Telegram'da START'a basın.", open: "Telegram'ı aç", already: 'Zaten abonesiniz ✅', close: 'Kapat', sale: 'İndirim' },
        zh: { btn: 'Telegram 优惠通知', title: '优惠通知', sub: '留下手机号并点击 Telegram 按钮，我们会发送优惠和新品。', name: '姓名（可选）', phone: '手机号 (5XX XXX XXX)', consent: '我同意接收店铺优惠和新闻，可随时退订 (/stop)。', go: '订阅', bad: '请输入有效号码（9位，以5开头）', need: '请勾选同意', fail: '失败，请稍后再试', done: '快好了！', done2: '点击按钮并在 Telegram 中点 START，之后即可收到优惠。', open: '打开 Telegram', already: '您已订阅 ✅', close: '关闭', sale: '特价' }
    };
    function L() { var l = (typeof currentLang !== 'undefined' && currentLang) || 'ka'; return TX[l] ? TX[l] : TX.en; }
    function lang() { var l = (typeof currentLang !== 'undefined' && currentLang) || 'ka'; return /^(ka|ru|en)$/.test(l) ? l : 'en'; }
    var overlay;
    function close() { if (overlay) { overlay.remove(); overlay = null; } }
    function field(el, st) { el.style.cssText = 'width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid #334;background:#0e1730;color:#fff;font-size:16px;margin-top:8px;' + (st || ''); return el; }
    function open() {
        close();
        var t = L(), api = (typeof MM_API !== 'undefined' && MM_API) || '';
        overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:14px';
        var box = document.createElement('div');
        box.style.cssText = 'background:#141d36;color:#eef3ff;border-radius:16px;padding:18px;max-width:380px;width:100%;max-height:92vh;overflow:auto;font-family:inherit';
        overlay.appendChild(box);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
        var h = document.createElement('div'); h.textContent = '🔔 ' + t.title; h.style.cssText = 'font-weight:800;font-size:18px'; box.appendChild(h);
        var p = document.createElement('div'); p.textContent = t.sub; p.style.cssText = 'color:#93a3c7;font-size:14px;margin-top:6px'; box.appendChild(p);
        var nm = field(document.createElement('input')); nm.placeholder = t.name; nm.maxLength = 60; box.appendChild(nm);
        var ph = field(document.createElement('input')); ph.placeholder = t.phone; ph.type = 'tel'; ph.inputMode = 'tel'; ph.maxLength = 18; box.appendChild(ph);
        try { var lo = JSON.parse(localStorage.getItem('mm_last_order') || 'null'); if (lo && lo.phone) ph.value = lo.phone; } catch (e) { }
        var lb = document.createElement('label'); lb.style.cssText = 'display:flex;gap:8px;align-items:flex-start;font-size:13px;color:#93a3c7;margin-top:10px';
        var cb = document.createElement('input'); cb.type = 'checkbox'; cb.style.cssText = 'width:20px;height:20px;margin-top:2px;flex:none';
        var sp = document.createElement('span'); sp.textContent = t.consent; lb.appendChild(cb); lb.appendChild(sp); box.appendChild(lb);
        var er = document.createElement('div'); er.style.cssText = 'color:#fbbf24;font-size:14px;margin-top:8px;min-height:18px'; box.appendChild(er);
        var go = document.createElement('button'); go.type = 'button'; go.textContent = t.go;
        go.style.cssText = 'width:100%;padding:12px;border:0;border-radius:12px;background:#22d3ee;color:#04212a;font-weight:800;font-size:16px;margin-top:6px';
        box.appendChild(go);
        var cl = document.createElement('button'); cl.type = 'button'; cl.textContent = t.close; cl.onclick = close;
        cl.style.cssText = 'width:100%;padding:10px;border:0;border-radius:12px;background:#1f2c52;color:#eef3ff;margin-top:8px'; box.appendChild(cl);
        document.body.appendChild(overlay);
        go.onclick = function () {
            er.textContent = '';
            var d = ph.value.replace(/\D/g, ''); if (d.indexOf('995') === 0 && d.length === 12) d = d.slice(3);
            if (!/^5\d{8}$/.test(d)) { er.textContent = t.bad; return; }
            if (!cb.checked) { er.textContent = t.need; return; }
            go.disabled = true;
            fetch(api + '/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: d, name: nm.value, lang: lang(), consent: true }) })
                .then(function (r) { return r.json(); })
                .then(function (j) {
                    go.disabled = false;
                    if (!j.ok) { er.textContent = j.error === 'phone' ? t.bad : t.fail; return; }
                    try { localStorage.setItem('mm_sub', '1'); } catch (e) { }
                    [nm, ph, lb, er, go].forEach(function (x) { x.remove(); });
                    if (j.connected) { h.textContent = t.already; p.textContent = ''; return; }
                    h.textContent = '✅ ' + t.done; p.textContent = t.done2;
                    if (j.tg_link) {
                        var a = document.createElement('a'); a.href = j.tg_link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '✈️ ' + t.open;
                        a.style.cssText = 'display:block;text-align:center;text-decoration:none;padding:13px;border-radius:12px;background:#229ED9;color:#fff;font-weight:800;font-size:16px;margin-top:14px';
                        box.insertBefore(a, cl);
                    }
                })
                .catch(function () { go.disabled = false; er.textContent = t.fail; });
        };
    }
    window.mmOpenSubscribe = open;
    function addLink() {
        var hp = document.querySelector('.header-phones'); if (!hp || document.getElementById('sub-link')) return;
        var d = document.createElement('span'); d.className = 'phone-divider'; d.textContent = '|';
        var a = document.createElement('a'); a.id = 'sub-link'; a.href = '#'; a.className = 'phone-link version-switch';
        a.onclick = function (e) { e.preventDefault(); open(); };
        hp.appendChild(d); hp.appendChild(a); refresh();
    }
    function refresh() { var a = document.getElementById('sub-link'); if (a) a.textContent = '🔔 ' + L().btn; }
    document.addEventListener('DOMContentLoaded', addLink);
    if (document.readyState !== 'loading') addLink();
    setInterval(refresh, 1500);
})();
