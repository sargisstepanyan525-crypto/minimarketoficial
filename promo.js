/* Подписка на акции и новинки: номер телефона + подтверждение в Telegram */
(function () {
    var TX = {
        ka: { bank: 'რეკვიზიტები', btn: 'აქციები WhatsApp-ში', title: 'მიიღეთ შეტყობინებები აქციებზე', sub: 'დატოვეთ ნომერი — WhatsApp-ით გამოგიგზავნით აქციებს და ახალ პროდუქტებს.', name: 'სახელი (არასავალდებულო)', phone: 'მობილური (5XX XXX XXX)', consent: 'ვეთანხმები აქციების და სიახლეების მიღებას. ნებისმიერ დროს შემიძლია გავაუქმო (/stop).', go: 'გამოწერა', bad: 'შეიყვანეთ სწორი ნომერი (9 ციფრი, იწყება 5-ით)', need: 'მონიშნეთ თანხმობა', fail: 'ვერ მოხერხდა, სცადეთ მოგვიანებით', done: 'რეგისტრაცია დადასტურებულია', done2: 'თქვენი ნომერი დარეგისტრირებულია. აქციები და ახალი პროდუქტები ქვეყნდება ჩვენს WhatsApp არხზე დღეში 3-ჯერ — გამოიწერეთ ღილაკით.', open: 'გახსნა Telegram-ში', already: 'თქვენ უკვე გამოწერილი ხართ ✅', close: 'დახურვა', sale: 'აქცია' },
        ru: { bank: 'Реквизиты', btn: 'Акции в WhatsApp', title: 'Уведомления об акциях', sub: 'Оставьте номер — мы будем присылать акции и новые товары в WhatsApp.', name: 'Имя (не обязательно)', phone: 'Мобильный (5XX XXX XXX)', consent: 'Согласен получать акции и новости магазина. Можно отписаться в любой момент (/stop).', go: 'Подписаться', bad: 'Введите верный номер (9 цифр, начинается с 5)', need: 'Поставьте галочку согласия', fail: 'Не получилось, попробуйте позже', done: 'Регистрация подтверждена', done2: 'Ваш номер зарегистрирован. Акции и новые товары публикуются в нашем канале WhatsApp 3 раза в день — подпишитесь кнопкой ниже.', open: 'Открыть Telegram', already: 'Вы уже подписаны ✅', close: 'Закрыть', sale: 'Акция' },
        en: { bank: 'Bank details', btn: 'Deals on WhatsApp', title: 'Get deal notifications', sub: 'Leave your number — we will send deals and new products on WhatsApp.', name: 'Name (optional)', phone: 'Mobile (5XX XXX XXX)', consent: 'I agree to receive store deals and news. I can unsubscribe anytime (/stop).', go: 'Subscribe', bad: 'Enter a valid number (9 digits, starts with 5)', need: 'Please tick the consent box', fail: 'Failed, try again later', done: 'Registration confirmed', done2: 'Your number is registered. Deals and new products are posted in our WhatsApp channel 3 times a day — follow it with the button below.', open: 'Open Telegram', already: 'You are already subscribed ✅', close: 'Close', sale: 'Sale' },
        hy: { bank: 'Բանկային տվյալներ', btn: 'Ակցիաներ WhatsApp-ում', title: 'Ծանուցումներ ակցիաների մասին', sub: 'Թողեք համարը՝ ակցիաներն ու նոր ապրանքները կուղարկենք WhatsApp-ով։', name: 'Անուն (ըստ ցանկության)', phone: 'Բջջային (5XX XXX XXX)', consent: 'Համաձայն եմ ստանալ ակցիաներ և նորություններ։ Կարող եմ ցանկացած պահի հրաժարվել (/stop)։', go: 'Բաժանորդագրվել', bad: 'Մուտքագրեք ճիշտ համար (9 թվանշան, սկսվում է 5-ով)', need: 'Նշեք համաձայնությունը', fail: 'Չստացվեց, փորձեք ավելի ուշ', done: 'Գրանցումը հաստատված է', done2: 'Ձեր համարը գրանցված է։ Ակցիաներն ու նոր ապրանքները հրապարակվում են մեր WhatsApp ալիքում օրը 3 անգամ՝ բաժանորդագրվեք կոճակով։', open: 'Բացել Telegram-ում', already: 'Դուք արդեն բաժանորդագրված եք ✅', close: 'Փակել', sale: 'Ակցիա' },
        tr: { bank: 'Banka bilgileri', btn: "WhatsApp'ta kampanyalar", title: 'Kampanya bildirimleri', sub: 'Numaranızı bırakın — kampanya ve yeni ürünleri WhatsApp\'tan göndereceğiz.', name: 'İsim (isteğe bağlı)', phone: 'Cep (5XX XXX XXX)', consent: 'Kampanya ve haberleri almayı kabul ediyorum. İstediğim zaman ayrılabilirim (/stop).', go: 'Abone ol', bad: 'Geçerli bir numara girin (9 hane, 5 ile başlar)', need: 'Onay kutusunu işaretleyin', fail: 'Başarısız, sonra deneyin', done: 'Kayıt onaylandı', done2: 'Numaranız kaydedildi. Kampanyalar ve yeni ürünler günde 3 kez WhatsApp kanalımızda paylaşılır — aşağıdaki düğmeyle takip edin.', open: "Telegram'ı aç", already: 'Zaten abonesiniz ✅', close: 'Kapat', sale: 'İndirim' },
        zh: { bank: '银行信息', btn: 'WhatsApp 优惠通知', title: '优惠通知', sub: '留下手机号，我们将通过 WhatsApp 发送优惠和新品。', name: '姓名（可选）', phone: '手机号 (5XX XXX XXX)', consent: '我同意接收店铺优惠和新闻，可随时退订 (/stop)。', go: '订阅', bad: '请输入有效号码（9位，以5开头）', need: '请勾选同意', fail: '失败，请稍后再试', done: '注册已确认', done2: '您的号码已注册。优惠和新品每天3次发布在我们的 WhatsApp 频道，请点击下方按钮关注。', open: '打开 Telegram', already: '您已订阅 ✅', close: '关闭', sale: '特价' }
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
        go.style.cssText = 'width:100%;padding:12px;border:0;border-radius:12px;background:#f5b82e;color:#2a1a00;font-weight:800;font-size:16px;margin-top:6px';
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
            fetch(api + '/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: d, name: nm.value, lang: lang(), consent: true, vid: (window.mmVid ? window.mmVid() : '') }) })
                .then(function (r) { return r.json(); })
                .then(function (j) {
                    go.disabled = false;
                    if (!j.ok) { er.textContent = j.error === 'phone' ? t.bad : t.fail; return; }
                    try { localStorage.setItem('mm_sub', '1'); } catch (e) { }
                    [nm, ph, lb, er, go].forEach(function (x) { x.remove(); });
                    h.textContent = '✅ ' + t.done; p.textContent = t.done2;
                    function btn(href, text, bg) {
                        var a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = text;
                        a.style.cssText = 'display:block;text-align:center;text-decoration:none;padding:13px;border-radius:12px;background:' + bg + ';color:#fff;font-weight:800;font-size:16px;margin-top:10px';
                        box.insertBefore(a, cl);
                    }
                    if (j.wa_channel) btn(j.wa_channel, '💬 WhatsApp', '#25d366');
                    if (j.tg_link) btn(j.tg_link, '✈️ Telegram', '#229ED9');
                })
                .catch(function () { go.disabled = false; er.textContent = t.fail; });
        };
    }
    var BANKS = [['TBC BANK', 'GE49TB7564245064300048'], ['BANK OF GEORGIA', 'GE30BG0000000605352438'], ['LIBERTY BANK', 'GE46LB0711133103178000']];
    function openBank() {
        close();
        var t = L();
        overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:14px';
        var box = document.createElement('div');
        box.style.cssText = 'background:#141d36;color:#eef3ff;border-radius:16px;padding:18px;max-width:380px;width:100%;max-height:92vh;overflow:auto;font-family:inherit';
        overlay.appendChild(box);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
        var h = document.createElement('div'); h.textContent = '💳 ' + t.bank; h.style.cssText = 'font-weight:800;font-size:18px;margin-bottom:8px'; box.appendChild(h);
        BANKS.forEach(function (b) {
            var d = document.createElement('div'); d.style.cssText = 'background:#0e1730;border-radius:12px;padding:10px 12px;margin-top:8px';
            var n = document.createElement('div'); n.textContent = b[0]; n.style.cssText = 'font-size:13px;color:#93a3c7';
            var i = document.createElement('div'); i.textContent = b[1]; i.style.cssText = 'font-weight:800;font-size:16px;letter-spacing:.5px;word-break:break-all';
            var c = document.createElement('button'); c.type = 'button'; c.textContent = '📋 copy';
            c.style.cssText = 'margin-top:6px;padding:6px 12px;border:0;border-radius:8px;background:#f5b82e;color:#2a1a00;font-weight:700';
            c.onclick = function () { try { navigator.clipboard.writeText(b[1]); c.textContent = '✅'; } catch (e) { } };
            d.appendChild(n); d.appendChild(i); d.appendChild(c); box.appendChild(d);
        });
        var cl = document.createElement('button'); cl.type = 'button'; cl.textContent = t.close; cl.onclick = close;
        cl.style.cssText = 'width:100%;padding:10px;border:0;border-radius:12px;background:#1f2c52;color:#eef3ff;margin-top:12px'; box.appendChild(cl);
        document.body.appendChild(overlay);
    }
    var LT = {
        ka: ['ქულები','თქვენი ქულები','შეიყვანეთ ნომერი და ნახეთ ქულები','ნახვა','ქულა','ვიზიტი','ყოველ %s ₾ შენაძენზე — 1 ქულა. %s ქულა = %s ₾ ფასდაკლება მაღაზიაში.','ჯერ არ გაქვთ ქულები'],
        ru: ['Мои очки','Ваши очки','Введите номер и узнайте свои очки','Показать','очков','визитов','За каждые %s ₾ покупок — 1 очко. %s очков = скидка %s ₾ в магазине.','Очков пока нет'],
        en: ['My points','Your points','Enter your number to see your points','Show','points','visits','Every %s ₾ spent = 1 point. %s points = %s ₾ discount in store.','No points yet'],
        hy: ['Իմ միավորները','Ձեր միավորները','Մուտքագրեք համարը՝ տեսնելու միավորները','Ցույց տալ','միավոր','այց','Յուրաքանչյուր %s ₾ գնման համար՝ 1 միավոր։ %s միավոր = %s ₾ զեղչ խանութում։','Դեռ միավոր չկա'],
        tr: ['Puanlarım','Puanlarınız','Puanlarınızı görmek için numaranızı girin','Göster','puan','ziyaret','Her %s ₾ alışverişe 1 puan. %s puan = mağazada %s ₾ indirim.','Henüz puan yok'],
        zh: ['我的积分','您的积分','输入手机号查看积分','查看','积分','次到店','每消费 %s ₾ 得 1 分。%s 分 = 到店减 %s ₾。','暂无积分']
    };
    function LL() { var l = (typeof currentLang !== 'undefined' && currentLang) || 'ka'; return LT[l] || LT.en; }
    function openLoy() {
        close();
        var t = L(), x = LL(), api = (typeof MM_API !== 'undefined' && MM_API) || '';
        overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:14px';
        var box = document.createElement('div');
        box.style.cssText = 'background:#141d36;color:#eef3ff;border-radius:16px;padding:18px;max-width:380px;width:100%;max-height:92vh;overflow:auto;font-family:inherit';
        overlay.appendChild(box);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
        var h = document.createElement('div'); h.textContent = '⭐ ' + x[1]; h.style.cssText = 'font-weight:800;font-size:18px'; box.appendChild(h);
        var p = document.createElement('div'); p.textContent = x[2]; p.style.cssText = 'color:#93a3c7;font-size:14px;margin-top:6px'; box.appendChild(p);
        var ph = field(document.createElement('input')); ph.placeholder = t.phone; ph.type = 'tel'; ph.inputMode = 'tel'; box.appendChild(ph);
        try { var lo = JSON.parse(localStorage.getItem('mm_last_order') || 'null'); if (lo && lo.phone) ph.value = lo.phone; } catch (e) { }
        var out = document.createElement('div'); out.style.cssText = 'margin-top:12px;font-size:15px'; box.appendChild(out);
        var go = document.createElement('button'); go.type = 'button'; go.textContent = x[3];
        go.style.cssText = 'width:100%;padding:12px;border:0;border-radius:12px;background:#fbbf24;color:#231a00;font-weight:800;font-size:16px;margin-top:10px'; box.appendChild(go);
        var cl = document.createElement('button'); cl.type = 'button'; cl.textContent = t.close; cl.onclick = close;
        cl.style.cssText = 'width:100%;padding:10px;border:0;border-radius:12px;background:#1f2c52;color:#eef3ff;margin-top:8px'; box.appendChild(cl);
        document.body.appendChild(overlay);
        go.onclick = function () {
            var d = ph.value.replace(/\D/g, ''); if (d.indexOf('995') === 0 && d.length === 12) d = d.slice(3);
            if (!/^5\d{8}$/.test(d)) { out.textContent = t.bad; return; }
            go.disabled = true;
            fetch(api + '/api/loyalty', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: d }) })
                .then(function (r) { return r.json(); })
                .then(function (j) {
                    go.disabled = false;
                    if (!j.ok) { out.textContent = t.fail; return; }
                    var rule = x[6].replace('%s', j.per).replace('%s', j.reward_points).replace('%s', j.reward_value);
                    out.innerHTML = '';
                    var big = document.createElement('div'); big.style.cssText = 'font-size:34px;font-weight:800;color:#fbbf24';
                    big.textContent = j.points ? ('⭐ ' + j.points + ' ' + x[4]) : x[7]; out.appendChild(big);
                    var vs = document.createElement('div'); vs.style.cssText = 'color:#93a3c7;font-size:14px'; vs.textContent = j.visits + ' ' + x[5]; out.appendChild(vs);
                    var ru = document.createElement('div'); ru.style.cssText = 'color:#93a3c7;font-size:13px;margin-top:8px'; ru.textContent = rule; out.appendChild(ru);
                })
                .catch(function () { go.disabled = false; out.textContent = t.fail; });
        };
    }
    window.mmOpenSubscribe = open;
    function addLink() {
        var hp = document.querySelector('.header-phones'); if (!hp || document.getElementById('sub-link')) return;
        var d = document.createElement('span'); d.className = 'phone-divider'; d.textContent = '|';
        var a = document.createElement('a'); a.id = 'sub-link'; a.href = '#'; a.className = 'phone-link version-switch';
        a.onclick = function (e) { e.preventDefault(); open(); };
        hp.appendChild(d); hp.appendChild(a);
        var d2 = document.createElement('span'); d2.className = 'phone-divider'; d2.textContent = '|';
        var a2 = document.createElement('a'); a2.id = 'bank-link'; a2.href = '#'; a2.className = 'phone-link version-switch';
        a2.onclick = function (e) { e.preventDefault(); openBank(); };
        hp.appendChild(d2); hp.appendChild(a2);
        var d3 = document.createElement('span'); d3.className = 'phone-divider'; d3.textContent = '|';
        var a3 = document.createElement('a'); a3.id = 'loy-link'; a3.href = '#'; a3.className = 'phone-link version-switch';
        a3.onclick = function (e) { e.preventDefault(); openLoy(); };
        hp.appendChild(d3); hp.appendChild(a3);
        var d4 = document.createElement('span'); d4.className = 'phone-divider'; d4.textContent = '|';
        var a4 = document.createElement('a'); a4.id = 'tt-link'; a4.href = 'https://www.tiktok.com/@minimarketakhaltsikhe'; a4.target = '_blank'; a4.rel = 'noopener'; a4.className = 'phone-link version-switch'; a4.textContent = '🎵 TikTok';
        hp.appendChild(d4); hp.appendChild(a4); refresh();
    }
    function refresh() { var a = document.getElementById('sub-link'); if (a) a.textContent = '🔔 ' + L().btn; var b = document.getElementById('bank-link'); if (b) b.textContent = '💳 ' + L().bank; var c = document.getElementById('loy-link'); if (c) c.textContent = '⭐ ' + LL()[0]; }
    /* Летом (апрель-октябрь) магазин работает до 18:00, зимой до 17:00: в тексте сайта стоит зимнее время, летом подменяем */
    function summerHours() {
        var m = new Date().getMonth() + 1; if (m < 4 || m > 10) return;
        var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, re = /(10:00\s*(?:[-–—]|to|-დან|-ից|-dan|до|至)\s*)17:00/g;
        while ((n = w.nextNode())) { if (n.nodeValue.indexOf('17:00') > -1) n.nodeValue = n.nodeValue.replace(re, '$118:00'); }
    }
    setInterval(summerHours, 1500);
    document.addEventListener('DOMContentLoaded', addLink);
    if (document.readyState !== 'loading') addLink();
    setInterval(refresh, 1500);
})();
