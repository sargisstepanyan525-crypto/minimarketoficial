/* Живая Nare AI: моргает, двигает головой, говорит голосом на языке ответа. Бесплатно, всё в браузере. */
(function () {
  var panel = document.getElementById('faq-panel');
  if (!panel) return;
  var head = panel.querySelector('.faq-panel-header');
  var msgs = document.getElementById('faq-messages');
  var inputRow = panel.querySelector('.faq-input-row');
  var input = document.getElementById('faq-input');
  var sendBtn = document.getElementById('faq-send-btn');
  var synth = window.speechSynthesis;
  var soundOn = true;
  try { soundOn = localStorage.getItem('mm_nare_sound') !== '0'; } catch (e) {}

  var stage = document.createElement('div');
  stage.className = 'nare-stage';
  stage.innerHTML =
    '<div class="nare-face" id="nare-face">' +
      '<img src="nare.jpg" alt="Nare AI" draggable="false">' +
      '<i class="nare-lid l"></i><i class="nare-lid r"></i>' +
      '<i class="nare-pupil l"></i><i class="nare-pupil r"></i>' +
      '<i class="nare-mouth" id="nare-mouth"></i>' +
    '</div>' +
    '<div class="nare-status" id="nare-status"></div>';
  head.insertAdjacentElement('afterend', stage);
  var face = stage.querySelector('#nare-face');
  var mouth = stage.querySelector('#nare-mouth');
  var status = stage.querySelector('#nare-status');

  var snd = document.createElement('button');
  snd.type = 'button'; snd.className = 'nare-btn'; snd.title = 'Голос';
  var mic = document.createElement('button');
  mic.type = 'button'; mic.className = 'nare-btn'; mic.title = 'Говорить'; mic.textContent = '🎤';
  inputRow.insertBefore(snd, input);
  inputRow.insertBefore(mic, sendBtn);
  function paintSnd() { snd.textContent = soundOn ? '🔊' : '🔇'; }
  paintSnd();
  snd.addEventListener('click', function () {
    soundOn = !soundOn; paintSnd();
    try { localStorage.setItem('mm_nare_sound', soundOn ? '1' : '0'); } catch (e) {}
    if (!soundOn) stop();
  });

  /* ---- язык ---- */
  var MAP = { ka: 'ka-GE', ru: 'ru-RU', en: 'en-US', hy: 'hy-AM', az: 'az-AZ', tr: 'tr-TR', uk: 'uk-UA', de: 'de-DE', fr: 'fr-FR', es: 'es-ES' };
  function langOf(text) {
    if (/[Ⴀ-ჿ]/.test(text)) return 'ka-GE';
    if (/[԰-֏]/.test(text)) return 'hy-AM';
    if (/[Ѐ-ӿ]/.test(text)) return 'ru-RU';
    if (/[؀-ۿ]/.test(text)) return 'ar-SA';
    if (/[一-鿿]/.test(text)) return 'zh-CN';
    var l = (typeof currentLang !== 'undefined' && currentLang) || document.documentElement.lang || 'en';
    return MAP[l] || l;
  }
  function pickVoice(lang) {
    if (!synth) return null;
    var vs = synth.getVoices() || [], pre = lang.slice(0, 2).toLowerCase();
    var exact = vs.filter(function (v) { return v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase(); });
    var part = vs.filter(function (v) { return v.lang.toLowerCase().indexOf(pre) === 0; });
    var pool = exact.length ? exact : part;
    var fem = pool.filter(function (v) { return /female|woman|fem|nare|tamar|milena|alena|google/i.test(v.name); });
    return (fem[0] || pool[0]) || null;
  }
  if (synth) { synth.getVoices(); synth.onvoiceschanged = function () { synth.getVoices(); }; }

  /* ---- рот, глаза, голова ---- */
  var talking = false, mouthT = null, endT = null;
  function mouthStart() {
    talking = true; face.classList.add('talking'); status.textContent = '';
    clearInterval(mouthT);
    mouthT = setInterval(function () {
      var o = 0.25 + Math.random() * 0.75;
      mouth.style.transform = 'translate(-50%,-50%) scale(' + (0.8 + o * 0.4).toFixed(2) + ',' + o.toFixed(2) + ')';
    }, 110);
  }
  function mouthStop() {
    talking = false; face.classList.remove('talking');
    clearInterval(mouthT); clearTimeout(endT);
    mouth.style.transform = 'translate(-50%,-50%) scale(.8,.06)';
  }
  function stop() { try { synth && synth.cancel(); } catch (e) {} mouthStop(); }

  (function blink() {
    face.classList.add('blink');
    setTimeout(function () { face.classList.remove('blink'); }, 140);
    setTimeout(blink, 2200 + Math.random() * 3200);
  })();
  (function look() {
    var x = (Math.random() * 2 - 1) * 2.2, y = (Math.random() * 2 - 1) * 1.4;
    face.style.setProperty('--px', x.toFixed(1) + 'px');
    face.style.setProperty('--py', y.toFixed(1) + 'px');
    setTimeout(look, 1400 + Math.random() * 2200);
  })();

  function clean(t) {
    return String(t).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ').replace(/[*_#`>]/g, ' ').replace(/https?:\/\/\S+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function speak(text) {
    stop();
    var t = clean(text);
    if (!t) return;
    var lang = langOf(t);
    var v = soundOn && synth ? pickVoice(lang) : null;
    if (!v) {
      // голоса для этого языка нет на телефоне: Nare «говорит» без звука, пока читают текст
      mouthStart();
      endT = setTimeout(mouthStop, Math.min(12000, 600 + t.length * 55));
      if (soundOn && synth) status.textContent = '🔇 ' + lang;
      return;
    }
    var u = new SpeechSynthesisUtterance(t.slice(0, 600));
    u.voice = v; u.lang = v.lang; u.rate = 1; u.pitch = 1.08;
    u.onstart = mouthStart; u.onend = mouthStop; u.onerror = mouthStop;
    synth.speak(u);
  }

  /* ---- ответы бота озвучиваются ---- */
  var orig = window.faqAppend;
  window.faqAppend = function (text, sender) {
    orig.apply(this, arguments);
    if (sender === 'bot' && panel.classList.contains('open') !== false) {
      if (!/^\s*\.\.\.\s*$/.test(text)) speak(text);
    }
  };
  document.getElementById('faq-close-btn').addEventListener('click', stop);

  /* ---- микрофон ---- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { mic.style.display = 'none'; }
  else mic.addEventListener('click', function () {
    stop();
    var r = new SR();
    var l = (typeof currentLang !== 'undefined' && MAP[currentLang]) || 'ka-GE';
    r.lang = l; r.interimResults = false; r.maxAlternatives = 1;
    mic.classList.add('rec'); status.textContent = '🎤 …';
    r.onresult = function (e) {
      input.value = e.results[0][0].transcript;
      sendBtn.click();
    };
    r.onend = function () { mic.classList.remove('rec'); if (!talking) status.textContent = ''; };
    r.onerror = function () { mic.classList.remove('rec'); status.textContent = ''; };
    try { r.start(); } catch (e) { mic.classList.remove('rec'); }
  });
})();
