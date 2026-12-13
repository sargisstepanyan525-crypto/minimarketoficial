/* Красное сообщение на сайте, если сервер магазина временно недоступен */
(function () {
    var API = (typeof MM_API !== 'undefined' && MM_API) || 'https://sgmarket-api.duckdns.org';
    var TX = {
        ka: ['⚠️ ტექნიკური შეფერხება. გთხოვთ, მოითმინოთ — მალე ყველაფერი აღდგება. შეკვეთა დროებით შეუძლებელია.', '📶 ინტერნეტი არ არის'],
        ru: ['⚠️ Технические неполадки. Пожалуйста, подождите — скоро всё заработает. Заказ временно недоступен.', '📶 Нет подключения к интернету'],
        en: ['⚠️ Technical problems. Please wait — everything will be back soon. Ordering is temporarily unavailable.', '📶 No internet connection'],
        hy: ['⚠️ Տեխնիկական խնդիրներ։ Խնդրում ենք սպասել — շուտով ամեն ինչ կվերականգնվի։ Պատվերը ժամանակավորապես անհասանելի է։', '📶 Ինտերնետ կապ չկա'],
        tr: ['⚠️ Teknik sorun. Lütfen bekleyin — kısa sürede düzelecek. Sipariş geçici olarak kullanılamıyor.', '📶 İnternet bağlantısı yok'],
        zh: ['⚠️ 技术故障，请稍候，很快恢复。暂时无法下单。', '📶 无网络连接']
    };
    var bar = null, fails = 0;
    function lang() { var l = 'ka'; try { l = (typeof currentLang !== 'undefined' && currentLang) || localStorage.getItem('mm_lang') || 'ka'; } catch (e) { } return TX[l] ? l : 'en'; }
    function show(offline) {
        if (!bar) {
            bar = document.createElement('div');
            bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99998;background:#d4202a;color:#fff;font-weight:700;font-size:14px;line-height:1.35;padding:10px 14px;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.4)';
            document.body.appendChild(bar);
        }
        bar.textContent = TX[lang()][offline ? 1 : 0] + (offline ? '' : '  ☎ +995 500 22 48 22');
    }
    function hide() { if (bar) { bar.remove(); bar = null; try { if (typeof loadOverrides === 'function') loadOverrides(); } catch (e) { } } }
    function check() {
        if (navigator.onLine === false) { show(true); return; }
        var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 6000);
        fetch(API + '/api/health?_=' + Date.now(), { signal: ctl.signal, cache: 'no-store' })
            .then(function (r) { clearTimeout(t); if (!r.ok) throw 0; fails = 0; hide(); })
            .catch(function () { clearTimeout(t); fails++; if (fails >= 2) show(false); });
    }
    window.addEventListener('online', check);
    window.addEventListener('offline', check);
    setTimeout(check, 3000);
    setInterval(check, 30000);
})();
