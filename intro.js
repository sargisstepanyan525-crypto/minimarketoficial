/* Заставка перед открытием сайта: видео играет, потом открывается сайт.
   Показывается один раз за визит (пока вкладка открыта). Есть кнопка «Пропустить».
   Если видео не загрузилось — сайт открывается сразу. */
(function () {
  var KEY = 'mm_intro_seen';
  // Чтобы показывать КАЖДЫЙ раз при открытии сайта, поставьте EVERY_TIME = true
  var EVERY_TIME = false;
  try { if (!EVERY_TIME && sessionStorage.getItem(KEY) === '1') return; } catch (e) {}
  if (location.search.indexOf('nointro') > -1) return;
  var lang = 'ka'; try { lang = localStorage.getItem('mm_lang') || 'ka'; } catch (e) {}
  var L = { ka: ['გამოტოვება', '🔊 ხმა'], en: ['Skip', '🔊 Sound'], ru: ['Пропустить', '🔊 Звук'], hy: ['Բաց թողնել', '🔊 Ձայն'], tr: ['Geç', '🔊 Ses'], zh: ['跳过', '🔊 声音'] };
  var t = L[lang] || L.en;

  var root = document.documentElement;
  var box = document.createElement('div');
  box.id = 'mm-intro';
  box.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#050816;display:flex;align-items:center;justify-content:center;transition:opacity .6s ease';
  var v = document.createElement('video');
  v.src = 'intro.mp4?v=1'; v.poster = 'intro-poster.jpg'; v.muted = true; v.autoplay = true; v.playsInline = true; v.preload = 'auto';
  v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
  v.style.cssText = 'width:100%;height:100%;object-fit:contain;background:#050816';
  box.appendChild(v);

  var skip = document.createElement('button');
  skip.type = 'button'; skip.textContent = t[0];
  skip.style.cssText = 'position:absolute;right:14px;bottom:calc(18px + env(safe-area-inset-bottom));padding:10px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.55);background:rgba(0,0,0,.45);color:#fff;font:600 15px system-ui,Arial,sans-serif;cursor:pointer';
  var snd = document.createElement('button');
  snd.type = 'button'; snd.textContent = t[1];
  snd.style.cssText = 'position:absolute;left:14px;bottom:calc(18px + env(safe-area-inset-bottom));padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.55);background:rgba(0,0,0,.45);color:#fff;font:600 15px system-ui,Arial,sans-serif;cursor:pointer';
  box.appendChild(snd); box.appendChild(skip);
  root.appendChild(box);
  root.style.overflow = 'hidden';

  var done = false;
  function finish() {
    if (done) return; done = true;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    box.style.opacity = '0';
    root.style.overflow = '';
    setTimeout(function () { try { box.remove(); } catch (e) {} }, 650);
  }
  skip.onclick = finish;
  snd.onclick = function () { v.muted = false; v.volume = 1; var p = v.play(); if (p && p.catch) p.catch(function () {}); snd.style.display = 'none'; };
  v.addEventListener('ended', finish);
  v.addEventListener('error', finish);
  // запасные выходы: видео не стартовало или зависло
  var p = v.play(); if (p && p.catch) p.catch(function () { setTimeout(function () { if (v.paused) finish(); }, 1200); });
  setTimeout(function () { if (v.readyState < 3 && v.currentTime === 0) finish(); }, 6000);
  setTimeout(finish, 12000);
})();
