/* Анонимная статистика посещений сайта (без cookies, без отправки личных данных) */
(function () {
    try {
        if (location.search.indexOf('nostat') > -1) localStorage.setItem('mm_nostat', '1');
        if (location.search.indexOf('stat=on') > -1) localStorage.removeItem('mm_nostat');
        var vid = localStorage.getItem('mm_vid');
        if (!vid) { vid = (Math.random().toString(36).slice(2, 10) + Date.now().toString(36)).slice(0, 20); localStorage.setItem('mm_vid', vid); }
        window.mmVid = function () { return vid; };
        if (localStorage.getItem('mm_nostat') === '1') return;
        var api = (typeof MM_API !== 'undefined' && MM_API) || 'https://sgmarket-api.duckdns.org';
        var ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { }
        if (ref === location.hostname) ref = '';
        var lang = ''; try { lang = localStorage.getItem('mm_lang') || document.documentElement.lang || ''; } catch (e) { }
        fetch(api + '/api/hit', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify({ vid: vid, path: location.pathname.slice(0, 60), ref: ref, lang: lang, w: window.innerWidth || 0 }) }).catch(function () { });
    } catch (e) { }
})();
