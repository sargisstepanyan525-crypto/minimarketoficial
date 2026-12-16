/* Автоперевод названий товаров на язык сайта (переводит сервер, результат запоминается) */
(function () {
  window.PRODUCT_NAME_TRANSLATIONS = window.PRODUCT_NAME_TRANSLATIONS || {};
  window.PRODUCT_INFO = window.PRODUCT_INFO || {};
  var busy = {}, ibusy = {};
  function load(lang) {
    if (!lang || lang === 'ka' || typeof MM_API === 'undefined' || !MM_API) return;
    var key = 'mm_names_' + lang;
    try {
      var c = JSON.parse(localStorage.getItem(key) || 'null');
      if (c) merge(c, lang, false);
    } catch (e) {}
    if (busy[lang]) return;
    busy[lang] = true;
    var tries = 0;
    (function go() {
      fetch(MM_API + '/api/names?lang=' + encodeURIComponent(lang))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d && d.names) {
            merge(d.names, lang, true);
            try { localStorage.setItem(key, JSON.stringify(d.names)); } catch (e) {}
          }
          if (d && d.pending > 0 && ++tries < 12) setTimeout(go, 7000);
          else busy[lang] = false;
        })
        .catch(function () { busy[lang] = false; });
    })();
  }

  function loadInfo(lang) {
    if (typeof MM_API === 'undefined' || !MM_API || ibusy[lang]) return;
    var key = 'mm_pinfo_' + lang;
    try { var c = JSON.parse(localStorage.getItem(key) || 'null'); if (c) setInfo(c); } catch (e) {}
    ibusy[lang] = true;
    var tries = 0;
    (function go() {
      fetch(MM_API + '/api/pinfo?lang=' + encodeURIComponent(lang))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d && d.origins) mergeOrigins(d.origins);
          if (d && d.items) { setInfo(d.items); try { localStorage.setItem(key, JSON.stringify(d.items)); } catch (e) {} }
          if (d && d.pending > 0 && ++tries < 12) setTimeout(go, 7000); else ibusy[lang] = false;
        })
        .catch(function () { ibusy[lang] = false; });
    })();
  }
  // Страны происхождения от сервера (по названию, принятые владельцем, из проверенного списка). Дополняют products-origin.js
  var LANGS6 = ['ka', 'en', 'ru', 'hy', 'tr', 'zh'];
  function flagOf(c) { return String.fromCodePoint(127397 + c.charCodeAt(0), 127397 + c.charCodeAt(1)); }
  function mergeOrigins(map) {
    if (typeof PRODUCT_ORIGIN === 'undefined' || typeof COUNTRY_INFO === 'undefined') return;
    var changed = false;
    for (var n in map) {
      var c = map[n];
      if (!/^[A-Z]{2}$/.test(c)) continue;
      if (!COUNTRY_INFO[c]) {
        var info = { flag: flagOf(c) };
        LANGS6.forEach(function (l) { try { info[l] = new Intl.DisplayNames([l], { type: 'region' }).of(c); } catch (e) {} });
        info.en = info.en || c;
        COUNTRY_INFO[c] = info;
      }
      if (PRODUCT_ORIGIN[n] !== c) { PRODUCT_ORIGIN[n] = c; changed = true; }
    }
    if (changed && typeof applyProductFilters === 'function' && typeof allProducts !== 'undefined' && allProducts && allProducts.length) { try { applyProductFilters(); } catch (e) {} }
  }
  function setInfo(items) {
    window.PRODUCT_INFO = items;
    if (typeof applyProductFilters === 'function' && typeof allProducts !== 'undefined' && allProducts && allProducts.length) { try { applyProductFilters(); } catch (e) {} }
  }
  function merge(map, lang, rerender) {
    var T = window.PRODUCT_NAME_TRANSLATIONS, changed = false;
    for (var n in map) {
      if (!map[n]) continue;
      (T[n] = T[n] || {});
      if (T[n][lang] !== map[n]) { T[n][lang] = map[n]; changed = true; }
    }
    if (changed && typeof applyProductFilters === 'function' && typeof allProducts !== 'undefined' && allProducts && allProducts.length) {
      try { applyProductFilters(); } catch (e) {}
    }
  }
  var orig = window.applyLanguage;
  if (typeof orig === 'function') {
    window.applyLanguage = function (lang) { var r = orig.apply(this, arguments); load(lang); loadInfo(lang); return r; };
  }
  var start = function () { var l = typeof currentLang !== 'undefined' ? currentLang : 'ka'; load(l); loadInfo(l); };
  if (document.readyState === 'complete') setTimeout(start, 800); else window.addEventListener('load', function () { setTimeout(start, 800); });
})();
