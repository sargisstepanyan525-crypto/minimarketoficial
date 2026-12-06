/*
  MINI MARKET - automatic holiday themes.

  The site picks a festive look from today's date (visitor's local time):
  colours, a greeting banner in the visitor's language, a logo badge and
  gently falling decorations. Outside holiday periods nothing changes.

  Test without waiting for the date:
    ?holiday=newyear   force a holiday (ids are listed in HOLIDAYS below)
    ?date=2027-03-08   pretend today is this date
    ?holiday=none      switch the holiday look off
*/
(function () {
    'use strict';

    var LANGS = ['ka', 'en', 'ru', 'hy', 'tr', 'zh'];

    // 2027 is the Year of the Goat (Chinese zodiac): mention it in the New Year greeting.
    var GOAT_YEAR = 2027;
    var GOAT_TEXT = { ka: ' — თხის წელი', en: ' — Year of the Goat', ru: ' — год Козы', hy: ' — Այծի տարի', tr: ' — Keçi yılı', zh: ' — 羊年' };

    // from/to = [month, day], inclusive. theme -> data-holiday value in holidays.css
    // fx = decoration characters, dir = 'fall' | 'rise' | 'none'
    var HOLIDAYS = [
        { id: 'newyear', theme: 'newyear', from: [12, 1], to: [1, 2], emoji: '🎄', art: true, fx: ['❄', '❅', '❄', '✦', '🎁', '🐐'], dir: 'fall',
          text: { ka: 'გილოცავთ ახალ {y} წელს!', en: 'Happy New Year {y}!', ru: 'С Новым {y} годом!', hy: 'Շնորհավոր Նոր {y} տարի!', tr: 'Yeni yılınız kutlu olsun {y}!', zh: '{y}新年快乐！' } },
        { id: 'christmas', theme: 'christmas', from: [1, 3], to: [1, 8], emoji: '⭐', fx: ['❄', '❅', '✦'], dir: 'fall',
          text: { ka: 'გილოცავთ შობას!', en: 'Merry Christmas!', ru: 'С Рождеством!', hy: 'Շնորհավոր Սուրբ Ծնունդ!', tr: 'Noeliniz kutlu olsun!', zh: '圣诞快乐！' } },
        { id: 'epiphany', theme: 'azure', from: [1, 18], to: [1, 19], emoji: '💧', fx: ['✦', '❅', '•'], dir: 'fall',
          text: { ka: 'გილოცავთ ნათლისღებას!', en: 'Happy Epiphany!', ru: 'С Крещением!', hy: 'Շնորհավոր Աստվածահայտնություն!', tr: 'Epifani kutlu olsun!', zh: '主显节快乐！' } },
        { id: 'valentine', theme: 'valentine', from: [2, 12], to: [2, 14], emoji: '💝', fx: ['❤', '♥', '💗', '❤'], dir: 'rise',
          text: { ka: 'გილოცავთ სიყვარულის დღეს!', en: "Happy Valentine's Day!", ru: 'С Днём святого Валентина!', hy: 'Շնորհավոր Սուրբ Վալենտինի օրը!', tr: 'Sevgililer Günü kutlu olsun!', zh: '情人节快乐！' } },
        { id: 'womens', theme: 'spring', from: [3, 1], to: [3, 8], emoji: '🌷', fx: ['🌸', '🌷', '✿', '❀'], dir: 'fall',
          text: { ka: 'გილოცავთ დედის დღეს და 8 მარტს!', en: "Happy Mother's Day & Women's Day!", ru: 'С 8 Марта!', hy: 'Շնորհավոր Մարտի 8-ը!', tr: 'Dünya Kadınlar Günü kutlu olsun!', zh: '妇女节快乐！' } },
        { id: 'unity', theme: 'georgia', from: [4, 8], to: [4, 9], emoji: '✚', fx: ['✚', '✦'], dir: 'fall',
          text: { ka: '9 აპრილი — ეროვნული ერთიანობის დღე', en: 'National Unity Day — April 9', ru: 'День национального единства — 9 апреля', hy: 'Ազգային միասնության օր — ապրիլի 9', tr: 'Ulusal Birlik Günü — 9 Nisan', zh: '国家团结日 — 4月9日' } },
        { id: 'easter', theme: 'easter', easter: [-6, 1], emoji: '🥚', fx: ['🥚', '🌼', '✿', '🐣'], dir: 'fall',
          text: { ka: 'ქრისტე აღსდგა! გილოცავთ აღდგომას!', en: 'Happy Orthodox Easter!', ru: 'Христос Воскресе! С Пасхой!', hy: 'Շնորհավոր Զատիկ!', tr: 'Paskalya Bayramınız kutlu olsun!', zh: '复活节快乐！' } },
        { id: 'victory', theme: 'victory', from: [5, 8], to: [5, 9], emoji: '🕊️', fx: [], dir: 'none',
          text: { ka: 'გილოცავთ გამარჯვების დღეს!', en: 'Happy Victory Day!', ru: 'С Днём Победы!', hy: 'Շնորհավոր Հաղթանակի օրը!', tr: 'Zafer Günü kutlu olsun!', zh: '胜利日快乐！' } },
        { id: 'independence', theme: 'georgia', from: [5, 25], to: [5, 26], emoji: '🇬🇪', fx: ['✚', '✦', '✚'], dir: 'fall',
          text: { ka: 'გილოცავთ დამოუკიდებლობის დღეს!', en: 'Happy Independence Day!', ru: 'С Днём независимости!', hy: 'Շնորհավոր Անկախության օրը!', tr: 'Bağımsızlık Günü kutlu olsun!', zh: '独立日快乐！' } },
        { id: 'mariamoba', theme: 'azure', from: [8, 27], to: [8, 28], emoji: '🕊️', fx: ['✦', '❅', '•'], dir: 'fall',
          text: { ka: 'გილოცავთ მარიამობას!', en: 'Happy Mariamoba!', ru: 'С праздником Успения Богородицы!', hy: 'Շնորհավոր Աստվածածնի Վերափոխումը!', tr: 'Meryem Ana Yortusu kutlu olsun!', zh: '圣母安息节快乐！' } },
        { id: 'svetitskhovloba', theme: 'vine', from: [10, 13], to: [10, 14], emoji: '🍇', fx: ['🍇', '🍃', '✦'], dir: 'fall',
          text: { ka: 'გილოცავთ სვეტიცხოვლობას!', en: 'Happy Svetitskhovloba!', ru: 'С праздником Светицховели!', hy: 'Շնորհավոր Սվետիցխովելոբա!', tr: 'Svetitskhoveloba kutlu olsun!', zh: '斯维特茨霍韦利节快乐！' } },
        { id: 'giorgoba', theme: 'georgia', from: [11, 22], to: [11, 23], emoji: '✚', fx: ['✚', '✦'], dir: 'fall',
          text: { ka: 'გილოცავთ გიორგობას!', en: "Happy St. George's Day!", ru: 'С Днём святого Георгия!', hy: 'Շնորհավոր Սուրբ Գևորգի օրը!', tr: 'Aziz George Günü kutlu olsun!', zh: '圣乔治节快乐！' } }
    ];

    // Orthodox Easter (Julian computus, +13 days for 1900-2099), returned as a local Date.
    function orthodoxEaster(year) {
        var a = year % 4, b = year % 7, c = year % 19;
        var d = (19 * c + 15) % 30;
        var e = (2 * a + 4 * b - d + 34) % 7;
        var month = Math.floor((d + e + 114) / 31);
        var day = ((d + e + 114) % 31) + 1;
        return new Date(year, month - 1, day + 13);
    }

    // All holiday periods that could touch `year` (a period may start in the previous year).
    function periods(year) {
        var out = [];
        HOLIDAYS.forEach(function (h) {
            var start, end;
            if (h.easter) {
                var e = orthodoxEaster(year);
                start = new Date(year, e.getMonth(), e.getDate() + h.easter[0]);
                end = new Date(year, e.getMonth(), e.getDate() + h.easter[1], 23, 59, 59);
            } else {
                var wraps = h.to[0] < h.from[0];
                start = new Date(year, h.from[0] - 1, h.from[1]);
                end = new Date(year + (wraps ? 1 : 0), h.to[0] - 1, h.to[1], 23, 59, 59);
            }
            out.push({ h: h, start: start, end: end });
        });
        return out;
    }

    function find(date) {
        var y = date.getFullYear();
        var list = periods(y - 1).concat(periods(y));
        for (var i = 0; i < list.length; i++) {
            if (date >= list[i].start && date <= list[i].end) return list[i].h;
        }
        return null;
    }

    function byId(id) {
        for (var i = 0; i < HOLIDAYS.length; i++) if (HOLIDAYS[i].id === id) return HOLIDAYS[i];
        return null;
    }

    var api = { find: find, byId: byId, easter: orthodoxEaster, list: HOLIDAYS };
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    if (typeof document === 'undefined') return;
    window.MMHolidays = api;

    // ---------- page part ----------
    var root = document.documentElement;
    var params = new URLSearchParams(location.search);
    var today = new Date();
    var forcedDate = params.get('date');
    if (forcedDate && /^\d{4}-\d{2}-\d{2}$/.test(forcedDate)) {
        var p = forcedDate.split('-');
        today = new Date(+p[0], +p[1] - 1, +p[2], 12);
    }

    var holiday;
    var forced = params.get('holiday');
    if (forced === 'none') holiday = null;
    else if (forced) holiday = byId(forced);
    else holiday = find(today);
    if (!holiday) return;

    // the year being celebrated: in December it is next year
    var nyYear = today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear();

    function currentLang() {
        var l = null;
        try { l = localStorage.getItem('mm_lang'); } catch (e) {}
        if (!l) l = root.lang;
        return LANGS.indexOf(l) > -1 ? l : 'ka';
    }

    function build() {
        root.setAttribute('data-holiday', holiday.theme);
        root.setAttribute('data-holiday-id', holiday.id);
        root.style.setProperty('--h-emoji', '"' + holiday.emoji + '"');

        // greeting banner
        var closedKey = 'mm_holiday_closed_' + holiday.id;
        var closed = false;
        try { closed = sessionStorage.getItem(closedKey) === '1'; } catch (e) {}
        if (!closed) {
            var bar = document.createElement('div');
            bar.className = 'holiday-banner';
            bar.setAttribute('role', 'status');
            bar.innerHTML = '<span class="hb-emoji" aria-hidden="true"></span><span class="hb-text"></span>' +
                '<span class="hb-emoji" aria-hidden="true"></span>' +
                '<button type="button" class="hb-close" aria-label="Close">&times;</button>';
            var emojis = bar.querySelectorAll('.hb-emoji');
            emojis[0].textContent = holiday.emoji;
            emojis[1].textContent = holiday.emoji;
            var textEl = bar.querySelector('.hb-text');
            var setText = function () {
                var lang = currentLang();
                var t = (holiday.text[lang] || holiday.text.en).replace('{y}', nyYear);
                if (holiday.id === 'newyear' && nyYear === GOAT_YEAR) t += GOAT_TEXT[lang] || GOAT_TEXT.en;
                textEl.textContent = t;
            };
            setText();
            new MutationObserver(setText).observe(root, { attributes: true, attributeFilter: ['lang'] });
            bar.querySelector('.hb-close').addEventListener('click', function () {
                bar.remove();
                try { sessionStorage.setItem(closedKey, '1'); } catch (e) {}
            });
            document.body.insertBefore(bar, document.body.firstChild);
        }

        // big festive picture in the hero block (New Year: tree, goat, year)
        var hero = document.querySelector('.hero-section');
        if (holiday.art && hero) {
            var art = document.createElement('div');
            art.className = 'holiday-hero-art';
            art.setAttribute('aria-hidden', 'true');
            art.innerHTML = '<span class="ha-tree">🎄</span>' +
                (nyYear === GOAT_YEAR ? '<span class="ha-goat">🐐</span>' : '<span class="ha-goat">🎁</span>') +
                '<span class="ha-year">' + nyYear + '</span>';
            hero.appendChild(art);
        }

        // falling / rising decorations
        if (holiday.dir !== 'none' && holiday.fx.length &&
            !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            var fx = document.createElement('div');
            fx.className = 'holiday-fx fx-' + holiday.dir;
            fx.setAttribute('aria-hidden', 'true');
            var small = window.innerWidth < 640;
            var count = small ? 12 : 26;
            for (var i = 0; i < count; i++) {
                var s = document.createElement('span');
                s.textContent = holiday.fx[Math.floor(Math.random() * holiday.fx.length)];
                s.style.left = (Math.random() * 100).toFixed(1) + '%';
                s.style.fontSize = (12 + Math.random() * 16).toFixed(0) + 'px';
                s.style.animationDuration = (9 + Math.random() * 11).toFixed(1) + 's';
                s.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
                s.style.setProperty('--dx', ((Math.random() - 0.5) * 140).toFixed(0) + 'px');
                s.style.opacity = (0.45 + Math.random() * 0.5).toFixed(2);
                fx.appendChild(s);
            }
            document.body.appendChild(fx);
        }
    }

    if (document.body) build();
    else document.addEventListener('DOMContentLoaded', build);
})();
