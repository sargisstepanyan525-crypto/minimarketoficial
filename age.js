/* Проверка возраста 18+ для разделов «Алкоголь» и «Табак». Подтверждение действует, пока открыта вкладка. */
(function () {
  var KEY = 'mm_age_ok';
  window.mmAgeOk = function () { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return !!window.__mmAge; } };
  function tr(k) { var l = 'ka'; try { l = localStorage.getItem('mm_lang') || 'ka'; } catch (e) {} var d = (typeof translations !== 'undefined') ? translations : {}; return (d[l] && d[l][k]) || (d.en && d.en[k]) || ''; }
  window.mmAgeGate = function (onYes) {
    var box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:2147482000;background:rgba(5,8,22,.78);display:flex;align-items:center;justify-content:center;padding:18px';
    var c = document.createElement('div');
    c.style.cssText = 'background:#fff;color:#16202a;max-width:380px;width:100%;border-radius:20px;padding:24px 20px;text-align:center;font:16px/1.45 system-ui,Arial,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.5)';
    var txt = tr('age_text') || '18+ Alcohol and tobacco are sold only to persons over 18.';
    c.innerHTML = '<div style="font-size:44px;line-height:1">🔞</div><p style="margin:12px 0 18px"></p>';
    c.querySelector('p').textContent = txt;
    function btn(label, bg, fg, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.style.cssText = 'display:block;width:100%;margin-top:10px;padding:14px;border-radius:12px;border:0;font:700 16px system-ui,Arial,sans-serif;cursor:pointer;background:' + bg + ';color:' + fg; b.onclick = fn; c.appendChild(b); }
    btn(tr('age_yes') || 'I am 18 or older', '#0b8f5a', '#fff', function () { try { sessionStorage.setItem(KEY, '1'); } catch (e) { window.__mmAge = true; } box.remove(); if (onYes) onYes(); if (window.applyProductFilters) try { applyProductFilters(); } catch (e) {} });
    btn(tr('age_no') || 'I am under 18', '#eef1f4', '#16202a', function () { box.remove(); });
    box.appendChild(c); document.body.appendChild(box);
  };
})();
