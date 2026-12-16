/* Живая Nare AI v2: лицо на canvas (челюсть двигается по громкости голоса, моргание, дыхание, лёгкие движения головы),
   нейронный голос с сервера (грузинский, армянский, русский, английский и др.), запасной голос телефона,
   говорит и в чате, и при оформлении заказа. Бесплатно. */
(function () {
  var API = (typeof MM_API !== 'undefined' && MM_API) ? MM_API : '';
  var MAP = { ka: 'ka', ru: 'ru', en: 'en', hy: 'hy', az: 'az', tr: 'tr', uk: 'uk', de: 'de', fr: 'fr', es: 'es', zh: 'zh', ar: 'ar', it: 'it', pl: 'pl' };
  var BCP = { ka: 'ka-GE', ru: 'ru-RU', en: 'en-US', hy: 'hy-AM', az: 'az-AZ', tr: 'tr-TR', uk: 'uk-UA', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', zh: 'zh-CN', ar: 'ar-SA', it: 'it-IT', pl: 'pl-PL' };
  var soundOn = true;
  try { soundOn = localStorage.getItem('mm_nare_sound') !== '0'; } catch (e) {}

  /* ---------- общее состояние голоса ---------- */
  var S = { amp: 0, target: 0, talking: false, token: 0, audio: null, ctx: null, analyser: null, buf: null, src: null, fallbackTimer: null, cache: {} };
  var faces = []; window.nareFaces = faces;

  function langOf(text) {
    if (/[Ⴀ-ჿ]/.test(text)) return 'ka';
    if (/[԰-֏]/.test(text)) return 'hy';
    if (/[一-鿿]/.test(text)) return 'zh';
    if (/[؀-ۿ]/.test(text)) return 'ar';
    if (/[Ѐ-ӿ]/.test(text)) return /[іїєґ]/i.test(text) ? 'uk' : 'ru';
    var l = (typeof currentLang !== 'undefined' && currentLang) || document.documentElement.lang || 'en';
    return MAP[l] || 'en';
  }
  function clean(t) {
    return String(t).replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{2BFF}\u{FE0F}]/gu, ' ').replace(/[*_#`>|~]/g, ' ')
      .replace(/https?:\/\/\S+/g, ' ').replace(/\b[A-Z]{2}\d{2}[A-Z0-9]{10,}\b/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function chunks(t) {
    // первая порция короткая, чтобы Nare начала говорить как можно раньше
    var out = [], cur = '';
    var sents = t.match(/[^.!?。！？։,;]+[.!?。！？։,;]*\s*/g) || [t];
    sents.forEach(function (s) {
      var max = out.length === 0 ? 90 : 170;
      if ((cur + s).length > max && cur) { out.push(cur.trim()); cur = s; } else cur += s;
    });
    if (cur.trim()) out.push(cur.trim());
    return out.slice(0, 6);
  }

  function setTalking(v) {
    S.talking = v;
    faces.forEach(function (f) { f.wrap.classList.toggle('talking', v); });
    if (!v) { S.target = 0; }
  }
  function stop() {
    S.token++;
    clearInterval(S.fallbackTimer);
    try { if (S.audio) { S.audio.pause(); S.audio.src = ''; } } catch (e) {}
    S.audio = null;
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
    setTalking(false);
  }

  function audioCtx() {
    if (!S.ctx) {
      try {
        S.ctx = new (window.AudioContext || window.webkitAudioContext)();
        S.analyser = S.ctx.createAnalyser(); S.analyser.fftSize = 512; S.analyser.smoothingTimeConstant = 0.4;
        S.buf = new Uint8Array(S.analyser.fftSize);
        S.analyser.connect(S.ctx.destination);
      } catch (e) { S.ctx = null; }
    }
    return S.ctx;
  }

  function fetchTts(text, lang) {
    var key = lang + '|' + text;
    if (S.cache[key]) return S.cache[key];
    var p = fetch(API + '/api/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text, lang: lang }) })
      .then(function (r) { if (!r.ok) throw new Error('tts'); return r.blob(); })
      .then(function (b) { return URL.createObjectURL(b); });
    S.cache[key] = p;
    p.catch(function () { delete S.cache[key]; });
    return p;
  }

  function playUrl(url, token, direct) {
    return new Promise(function (resolve, reject) {
      var a = new Audio(); a.src = url; a.preload = 'auto';
      S.audio = a; S.analysed = false;
      var ctx = audioCtx();
      if (!direct && ctx && S.analyser) {
        // свой сервер: можно считать громкость и двигать рот точно по голосу
        try { var src = ctx.createMediaElementSource(a); src.connect(S.analyser); S.analysed = true; } catch (e) {}
        if (ctx.state !== 'running') ctx.resume();
      }
      a.onended = function () { resolve(); };
      a.onerror = function () { reject(new Error('audio')); };
      a.onplaying = function () { if (token === S.token) setTalking(true); };
      var pr = a.play();
      if (pr && pr.catch) pr.catch(reject);
    });
  }
  function googleUrl(part, lang) {
    return 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + encodeURIComponent(lang) + '&q=' + encodeURIComponent(part);
  }
  var NO_SERVER = { hy: 1 };   // у Microsoft нет армянского голоса
  var serverBad = {};

  function browserSpeak(text, lang, token) {
    var synth = window.speechSynthesis, vs = synth ? synth.getVoices() : [];
    var code = BCP[lang] || lang, pre = code.slice(0, 2).toLowerCase();
    var v = null;
    for (var i = 0; i < vs.length; i++) if (vs[i].lang.replace('_', '-').toLowerCase() === code.toLowerCase()) { v = vs[i]; break; }
    if (!v) for (var j = 0; j < vs.length; j++) if (vs[j].lang.toLowerCase().indexOf(pre) === 0) { v = vs[j]; break; }
    if (!synth || !v) {
      // голоса нет — только мимика, пока читают текст
      setTalking(true);
      S.fallbackTimer = setTimeout(function () { if (token === S.token) setTalking(false); }, Math.min(12000, 700 + text.length * 55));
      return;
    }
    var u = new SpeechSynthesisUtterance(text.slice(0, 600));
    u.voice = v; u.lang = v.lang; u.pitch = 1.05;
    u.onstart = function () { if (token === S.token) setTalking(true); };
    u.onend = u.onerror = function () { if (token === S.token) setTalking(false); };
    synth.speak(u);
  }

  var qtext = '';
  function speak(raw) {
    stop();
    var text = clean(raw);
    if (!text || !soundOn) return;
    var lang = langOf(text), token = S.token;
    var parts = chunks(text);
    qtext = text;
    (function next(i, mode) {
      if (token !== S.token || i >= parts.length) { if (token === S.token) setTalking(false); return; }
      var p = (mode === 'srv') ? fetchTts(parts[i], lang).then(function (u) { return playUrl(u, token, false); })
                               : playUrl(googleUrl(parts[i], lang), token, true);
      if (mode === 'srv' && parts[i + 1]) fetchTts(parts[i + 1], lang).catch(function () {});
      p.then(function () { next(i + 1, mode); })
       .catch(function () {
         if (token !== S.token) return;
         if (mode === 'srv') { serverBad[lang] = 1; next(i, 'g'); }
         else if (i === 0) browserSpeak(text, lang, token);
         else setTalking(false);
       });
    })(0, (NO_SERVER[lang] || serverBad[lang]) ? 'g' : 'srv');
  }
  window.nareSpeak = speak; window.nareStop = stop;

  /* ---------- лицо ---------- */
  var IMG = new Image(); IMG.src = 'nare.jpg';
  var W = 320, MX = 188, MY = 200;
  var jawMask = null, skinL = '#e3b997', skinR = '#e3b997';

  function prepare() {
    var m = document.createElement('canvas'); m.width = m.height = W;
    var c = m.getContext('2d');
    var g = c.createRadialGradient(MX, MY + 38, 6, MX, MY + 38, 62);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.7, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.save(); c.translate(MX, MY + 38); c.scale(1, .88); c.translate(-MX, -(MY + 38));
    c.fillStyle = g; c.fillRect(0, 0, W, W); c.restore();
    jawMask = m;
    try {
      var t = document.createElement('canvas'); t.width = t.height = W; var tc = t.getContext('2d'); tc.drawImage(IMG, 0, 0, W, W);
      function px(x, y) { var d = tc.getImageData(x, y, 4, 4).data; return 'rgb(' + d[0] + ',' + d[1] + ',' + d[2] + ')'; }
      skinL = px(150, 156); skinR = px(222, 156);
    } catch (e) {}
  }

  function Face(canvas, wrap) {
    this.c = canvas; this.wrap = wrap; this.x = canvas.getContext('2d');
    this.jaw = document.createElement('canvas'); this.jaw.width = this.jaw.height = W; this.jx = this.jaw.getContext('2d');
    canvas.width = canvas.height = 256;
    this.k = canvas.width / W;
    this.blink = 0; this.nextBlink = performance.now() + 1500; this.blinking = 0;
  }
  Face.prototype.draw = function (now, amp, breath) {
    var x = this.x, k = this.k;
    x.setTransform(k, 0, 0, k, 0, 0);
    x.clearRect(0, 0, W, W);
    // дыхание: лёгкое масштабирование
    var sc = 1 + breath * 0.012;
    x.save(); x.translate(W / 2, W * 0.55); x.scale(sc, sc); x.translate(-W / 2, -W * 0.55);
    x.drawImage(IMG, 0, 0, W, W);
    // рот открывается
    var d = amp * 12;
    if (d > 0.4 && jawMask) {
      // внутренность рта
      x.fillStyle = '#4a0f18'; x.beginPath(); x.ellipse(MX, MY + 1.5, 14 + amp * 5, d * 0.9 + 1, 0, 0, 6.3); x.fill();
      x.fillStyle = 'rgba(247,240,232,.95)'; x.beginPath(); x.ellipse(MX, MY - 0.5, 12 + amp * 2, Math.min(2.4, d * 0.35), 0, 0, Math.PI); x.fill();
      // нижняя часть лица смещается вниз
      var j = this.jx; j.clearRect(0, 0, W, W);
      j.save(); j.beginPath(); j.rect(0, MY + 1, W, W); j.clip(); j.drawImage(IMG, 0, 0, W, W); j.restore();
      j.globalCompositeOperation = 'destination-in'; j.drawImage(jawMask, 0, 0); j.globalCompositeOperation = 'source-over';
      x.drawImage(this.jaw, 0, d);
    }
    // моргание: веки цвета кожи
    if (this.blinking > 0) {
      var p = this.blinking, lid = Math.sin(Math.min(1, p) * Math.PI);
      [[155, 131, skinL], [219, 131, skinR]].forEach(function (e) {
        x.fillStyle = e[2]; x.beginPath(); x.ellipse(e[0], e[1] - 12 + lid * 12, 23, lid * 12 + 0.5, 0, 0, Math.PI * 2); x.fill();
        x.strokeStyle = 'rgba(40,20,20,' + (0.55 * lid) + ')'; x.lineWidth = 1.6; x.beginPath(); x.ellipse(e[0], e[1] - 12 + lid * 12, 22, lid * 12 + 0.5, 0, 0.15, Math.PI - 0.15); x.stroke();
      });
    }
    x.restore();
  };

  function makeFace(host, big) {
    var wrap = document.createElement('div');
    wrap.className = 'nare-stage' + (big ? '' : ' mini');
    wrap.innerHTML = '<div class="nare-face"><canvas class="nare-cv"></canvas></div><div class="nare-status"></div>';
    host(wrap);
    var cv = wrap.querySelector('canvas');
    var f = new Face(cv, wrap); f.stageEl = wrap; f.status = wrap.querySelector('.nare-status');
    faces.push(f);
    return f;
  }

  var raf = 0, last = 0, t0 = performance.now();
  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (now - last < 33) return;
    last = now;
    // амплитуда
    if (S.talking && S.audio && S.analysed && S.analyser && S.ctx && S.ctx.state === 'running') {
      S.analyser.getByteTimeDomainData(S.buf);
      var sum = 0; for (var i = 0; i < S.buf.length; i++) { var v = (S.buf[i] - 128) / 128; sum += v * v; }
      S.target = Math.min(1, Math.sqrt(sum / S.buf.length) * 5.2);
    } else if (S.talking) {
      S.target = 0.25 + 0.55 * Math.abs(Math.sin(now / 95) * Math.sin(now / 230 + 1));
    } else S.target = 0;
    S.amp += (S.target - S.amp) * 0.45;
    var breath = Math.sin((now - t0) / 1500);
    faces.forEach(function (f) {
      if (!f.c.offsetParent) return;
      if (!f.blinking && now > f.nextBlink) { f.blinking = 0.001; f.nextBlink = now + 2300 + Math.random() * 3600; if (Math.random() < .18) f.nextBlink = now + 380; }
      if (f.blinking) { f.blinking += 0.22; if (f.blinking >= 1) f.blinking = 0; }
      f.draw(now, S.amp, breath);
      // движения головы
      var sway = Math.sin((now - t0) / 2300) * 1.1 + (S.talking ? Math.sin(now / 420) * 1.3 * (0.4 + S.amp) : 0);
      var bob = Math.sin((now - t0) / 1900) * 1.6 + (S.talking ? Math.sin(now / 310) * 1.4 * S.amp : 0);
      if (S.thinking && !S.talking) { sway = -3.2 + Math.sin(now / 650) * 1.2; bob = Math.sin(now / 480) * 1.4; }
      f.c.style.transform = 'rotate(' + sway.toFixed(2) + 'deg) translateY(' + bob.toFixed(2) + 'px)';
    });
    // если окно закрыли — замолчать
    if (S.talking && !faces.some(function (f) { return f.c.offsetParent; })) stop();
  }

  /* ---------- встраивание ---------- */
  function init() {
    prepare();
    var panel = document.getElementById('faq-panel');
    if (panel) {
      var head = panel.querySelector('.faq-panel-header');
      var f1 = makeFace(function (w) { head.insertAdjacentElement('afterend', w); }, true);
      var inputRow = panel.querySelector('.faq-input-row'), input = document.getElementById('faq-input'), sendBtn = document.getElementById('faq-send-btn');
      addControls(inputRow, input, sendBtn, f1);
      var close = document.getElementById('faq-close-btn'); if (close) close.addEventListener('click', stop);
      var orig = window.faqAppend;
      if (typeof orig === 'function') window.faqAppend = function (text, sender) {
        orig.apply(this, arguments);
        if (sender === 'bot' && !/^\s*\.{2,}\s*$/.test(text)) speak(text);
      };
    }
    var col = document.querySelector('.ai-chat-column');
    if (col) {
      var f2 = makeFace(function (w) { col.insertBefore(w, col.firstChild); }, false);
      var row = document.getElementById('ai-input-wrapper'), inp = document.getElementById('ai-user-input'), sb = document.getElementById('ai-send-btn');
      addControls(row, inp, sb, f2);
      var o2 = window.appendAIMessage;
      if (typeof o2 === 'function') window.appendAIMessage = function (text, sender) {
        o2.apply(this, arguments);
        if (sender === 'bot') speak(text);
      };
    }
    ['faq-messages', 'ai-messages-box'].forEach(function (id) {
      var box = document.getElementById(id);
      if (!box) return;
      new MutationObserver(function () {
        var th = !!box.querySelector('.typing-bubble');
        if (th === !!S['th_' + id]) return;
        S['th_' + id] = th;
        S.thinking = !!(S['th_faq-messages'] || S['th_ai-messages-box']);
        faces.forEach(function (f) { f.wrap.classList.toggle('thinking', S.thinking); f.status.textContent = S.thinking ? '…' : ''; });
        if (S.thinking) stop();
      }).observe(box, { childList: true });
    });
    raf = requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
  }

  function addControls(row, input, sendBtn, face) {
    if (!row || !input) return;
    var snd = document.createElement('button'); snd.type = 'button'; snd.className = 'nare-btn'; snd.title = 'Голос';
    var mic = document.createElement('button'); mic.type = 'button'; mic.className = 'nare-btn'; mic.title = 'Говорить'; mic.textContent = '🎤';
    row.insertBefore(snd, input); row.insertBefore(mic, sendBtn);
    function paint() { snd.textContent = soundOn ? '🔊' : '🔇'; }
    paint();
    snd.addEventListener('click', function () {
      soundOn = !soundOn; try { localStorage.setItem('mm_nare_sound', soundOn ? '1' : '0'); } catch (e) {}
      document.querySelectorAll('.nare-btn:not(.rec)').forEach(function (b) { if (b.title === 'Голос') b.textContent = soundOn ? '🔊' : '🔇'; });
      if (!soundOn) stop();
    });
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { mic.style.display = 'none'; return; }
    mic.addEventListener('click', function () {
      stop();
      var r = new SR();
      var l = (typeof currentLang !== 'undefined' && BCP[MAP[currentLang]]) || 'ka-GE';
      r.lang = l; r.interimResults = false; r.maxAlternatives = 1;
      mic.classList.add('rec'); face.status.textContent = '🎤 …';
      r.onresult = function (e) { input.value = e.results[0][0].transcript; if (sendBtn) sendBtn.click(); };
      r.onend = function () { mic.classList.remove('rec'); face.status.textContent = ''; };
      r.onerror = function () { mic.classList.remove('rec'); face.status.textContent = ''; };
      try { r.start(); } catch (e) { mic.classList.remove('rec'); }
    });
  }

  function boot() { if (IMG.complete) init(); else IMG.onload = init; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
