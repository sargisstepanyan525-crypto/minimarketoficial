/* Личный кабинет клиента: регистрация, вход, история заказов, очки. Работает и в новой, и в старой версии. */
(function () {
  var API = 'https://sgmarket-api.duckdns.org';
  var T = {
    ka: { link: '👤 შესვლა', me: '👤 ჩემი კაბინეტი', login: 'შესვლა', reg: 'რეგისტრაცია', name: 'სახელი და გვარი', phone: 'ტელეფონი (5XX XXX XXX)', pw: 'პაროლი (მინ. 6 სიმბოლო)', pw1: 'პაროლი', consent: 'ვეთანხმები ჩემი სახელისა და ნომრის შენახვას შეკვეთების მოსახერხებლად', go1: 'შესვლა', go2: 'რეგისტრაცია', pts: 'ქულები', ord: 'ჩემი შეკვეთები', none: 'შეკვეთები ჯერ არ არის', out: 'გასვლა', del: 'ანგარიშის წაშლა', delq: 'შეიყვანეთ პაროლი ანგარიშის წასაშლელად:', chg: 'პაროლის შეცვლა', old: 'ძველი პაროლი', nw: 'ახალი პაროლი', ok: 'შენახულია', hello: 'გამარჯობა', visits: 'ვიზიტები', forgot: 'პაროლი დაგავიწყდათ? დაგვირეკეთ: +995 500 22 48 22', e: { name: 'შეიყვანეთ სახელი', phone: 'არასწორი ნომერი', password: 'პაროლი მინ. 6 სიმბოლო', consent: 'საჭიროა თანხმობა', exists: 'ეს ნომერი უკვე დარეგისტრირებულია — შედით', wrong: 'ნომერი ან პაროლი არასწორია', many: 'ბევრი მცდელობა, სცადეთ მოგვიანებით', net: 'კავშირი ვერ დამყარდა' }, track: 'სტატუსი' },
    en: { link: '👤 Sign in', me: '👤 My account', login: 'Sign in', reg: 'Register', name: 'Full name', phone: 'Phone (5XX XXX XXX)', pw: 'Password (min. 6 characters)', pw1: 'Password', consent: 'I agree to store my name and phone number for convenient ordering', go1: 'Sign in', go2: 'Create account', pts: 'Points', ord: 'My orders', none: 'No orders yet', out: 'Sign out', del: 'Delete account', delq: 'Enter your password to delete the account:', chg: 'Change password', old: 'Current password', nw: 'New password', ok: 'Saved', hello: 'Hello', visits: 'Visits', forgot: 'Forgot your password? Call us: +995 500 22 48 22', e: { name: 'Enter your name', phone: 'Invalid phone number', password: 'Password: at least 6 characters', consent: 'Consent is required', exists: 'This number is already registered — sign in', wrong: 'Wrong phone or password', many: 'Too many attempts, try later', net: 'Connection failed' }, track: 'Status' },
    ru: { link: '👤 Войти', me: '👤 Мой кабинет', login: 'Вход', reg: 'Регистрация', name: 'Имя и фамилия', phone: 'Телефон (5XX XXX XXX)', pw: 'Пароль (минимум 6 символов)', pw1: 'Пароль', consent: 'Согласен(на) на хранение имени и номера телефона для удобных заказов', go1: 'Войти', go2: 'Создать аккаунт', pts: 'Очки', ord: 'Мои заказы', none: 'Заказов пока нет', out: 'Выйти', del: 'Удалить аккаунт', delq: 'Введите пароль, чтобы удалить аккаунт:', chg: 'Сменить пароль', old: 'Текущий пароль', nw: 'Новый пароль', ok: 'Сохранено', hello: 'Здравствуйте', visits: 'Визитов', forgot: 'Забыли пароль? Позвоните нам: +995 500 22 48 22', e: { name: 'Введите имя', phone: 'Неверный номер телефона', password: 'Пароль: минимум 6 символов', consent: 'Нужно согласие', exists: 'Этот номер уже зарегистрирован — войдите', wrong: 'Неверный номер или пароль', many: 'Слишком много попыток, попробуйте позже', net: 'Нет связи с сервером' }, track: 'Статус' },
    hy: { link: '👤 Մուտք', me: '👤 Իմ էջը', login: 'Մուտք', reg: 'Գրանցում', name: 'Անուն Ազգանուն', phone: 'Հեռախոս (5XX XXX XXX)', pw: 'Գաղտնաբառ (նվազ. 6 նիշ)', pw1: 'Գաղտնաբառ', consent: 'Համաձայն եմ պահպանել իմ անունը և հեռախոսահամարը', go1: 'Մուտք', go2: 'Ստեղծել հաշիվ', pts: 'Միավորներ', ord: 'Իմ պատվերները', none: 'Պատվերներ դեռ չկան', out: 'Դուրս գալ', del: 'Ջնջել հաշիվը', delq: 'Մուտքագրեք գաղտնաբառը հաշիվը ջնջելու համար՝', chg: 'Փոխել գաղտնաբառը', old: 'Ընթացիկ գաղտնաբառ', nw: 'Նոր գաղտնաբառ', ok: 'Պահպանված է', hello: 'Բարև', visits: 'Այցեր', forgot: 'Մոռացե՞լ եք գաղտնաբառը։ Զանգահարեք՝ +995 500 22 48 22', e: { name: 'Մուտքագրեք անունը', phone: 'Սխալ համար', password: 'Գաղտնաբառ՝ նվազ. 6 նիշ', consent: 'Անհրաժեշտ է համաձայնություն', exists: 'Այս համարն արդեն գրանցված է', wrong: 'Սխալ համար կամ գաղտնաբառ', many: 'Չափազանց շատ փորձեր', net: 'Կապ չկա' }, track: 'Կարգավիճակ' },
    tr: { link: '👤 Giriş', me: '👤 Hesabım', login: 'Giriş', reg: 'Kayıt', name: 'Ad Soyad', phone: 'Telefon (5XX XXX XXX)', pw: 'Şifre (en az 6 karakter)', pw1: 'Şifre', consent: 'Adımın ve telefon numaramın kolay sipariş için saklanmasını kabul ediyorum', go1: 'Giriş yap', go2: 'Hesap oluştur', pts: 'Puan', ord: 'Siparişlerim', none: 'Henüz sipariş yok', out: 'Çıkış', del: 'Hesabı sil', delq: 'Hesabı silmek için şifrenizi girin:', chg: 'Şifre değiştir', old: 'Mevcut şifre', nw: 'Yeni şifre', ok: 'Kaydedildi', hello: 'Merhaba', visits: 'Ziyaret', forgot: 'Şifrenizi mi unuttunuz? Bizi arayın: +995 500 22 48 22', e: { name: 'Adınızı girin', phone: 'Geçersiz telefon', password: 'Şifre en az 6 karakter', consent: 'Onay gerekli', exists: 'Bu numara zaten kayıtlı — giriş yapın', wrong: 'Telefon veya şifre yanlış', many: 'Çok fazla deneme', net: 'Bağlantı yok' }, track: 'Durum' },
    zh: { link: '👤 登录', me: '👤 我的账户', login: '登录', reg: '注册', name: '姓名', phone: '手机号 (5XX XXX XXX)', pw: '密码（至少6位）', pw1: '密码', consent: '我同意保存我的姓名和手机号以便下单', go1: '登录', go2: '创建账户', pts: '积分', ord: '我的订单', none: '暂无订单', out: '退出', del: '删除账户', delq: '请输入密码以删除账户：', chg: '修改密码', old: '当前密码', nw: '新密码', ok: '已保存', hello: '您好', visits: '到店次数', forgot: '忘记密码？请致电：+995 500 22 48 22', e: { name: '请输入姓名', phone: '手机号无效', password: '密码至少6位', consent: '需要同意', exists: '该号码已注册，请登录', wrong: '手机号或密码错误', many: '尝试次数过多', net: '网络错误' }, track: '状态' }
  };
  function lang() { var l = 'ka'; try { l = localStorage.getItem('mm_lang') || 'ka'; } catch (e) {} return T[l] ? l : 'en'; }
  function tx() { return T[lang()]; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // ВРЕМЕННО ВЫКЛЮЧЕНО: Chrome пометил адрес сайта как «поддельный», пока форма с паролем лучше не показывать.
  // Верните true, когда Google снимет пометку.
  var ENABLED = false;
  var ACC = null, link = null;

  function api(path, body, auth) {
    var h = { 'Content-Type': 'application/json' }; var tk = ls('mm_utok'); if (tk && auth !== false) h.Authorization = 'Bearer ' + tk;
    return fetch(API + path, { method: body ? 'POST' : 'GET', headers: h, body: body ? JSON.stringify(body) : undefined })
      .then(function (r) { return r.json().then(function (j) { j._status = r.status; return j; }); });
  }
  function setAcc(p) {
    ACC = p && p.ok ? p : null;
    if (link) link.textContent = ACC ? tx().me : tx().link;
    hookCheckout();
  }
  // Подстановка имени и телефона в оформлении заказа — шаги «имя» и «телефон» пропускаются
  function hookCheckout() {
    try {
      if (typeof steps === 'undefined') return;
      steps.forEach(function (s) {
        if (s.id === 'fullName') s.showIf = function () { if (ACC) { collectedData.fullName = ACC.name; return false; } return true; };
        if (s.id === 'mobile') s.showIf = function () { if (ACC) { collectedData.mobile = ACC.phone; return false; } return true; };
      });
    } catch (e) {}
  }
  function load() {
    if (!ls('mm_utok')) return setAcc(null);
    api('/api/user/me').then(function (j) { if (j._status === 401) { ls('mm_utok', null); setAcc(null); } else setAcc(j); }).catch(function () {});
  }

  var modal;
  function close() { if (modal) { modal.remove(); modal = null; } }
  function open(mode) {
    close();
    modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:0';
    modal.onclick = function (e) { if (e.target === modal) close(); };
    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;color:#16202a;width:100%;max-width:460px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:18px 18px 26px;font:15px/1.4 system-ui,Arial,sans-serif;box-shadow:0 -8px 30px rgba(0,0,0,.3)';
    modal.appendChild(box); document.body.appendChild(modal);
    if (ACC) {
      profile(box);
      // обновляем очки и заказы при каждом открытии кабинета
      api('/api/user/me').then(function (j) { if (j.ok && modal && modal.contains(box)) { setAcc(j); box.innerHTML = ''; profile(box); } }).catch(function () {});
    } else form(box, mode || 'login');
  }
  var IN = 'width:100%;box-sizing:border-box;padding:13px 14px;margin:6px 0;border:1.5px solid #cfd8e0;border-radius:12px;font:inherit;background:#fff;color:#16202a';
  var BTN = 'width:100%;padding:14px;margin-top:10px;border:0;border-radius:12px;background:#0b8f5a;color:#fff;font:700 16px system-ui,Arial,sans-serif;cursor:pointer';
  var BTN2 = 'padding:10px 14px;margin:6px 6px 0 0;border:1px solid #cfd8e0;border-radius:10px;background:#f1f4f7;color:#16202a;font:600 14px system-ui,Arial,sans-serif;cursor:pointer';
  function head(box, title) {
    box.innerHTML = '<div style="display:flex;align-items:center;margin-bottom:8px"><b style="font-size:19px;flex:1">' + title + '</b><button type="button" id="acc-x" style="border:0;background:none;font-size:26px;cursor:pointer;color:#5d6b78">×</button></div>';
    box.querySelector('#acc-x').onclick = close;
  }
  function form(box, mode) {
    var t = tx(), reg = mode === 'reg';
    head(box, reg ? t.reg : t.login);
    var tabs = document.createElement('div'); tabs.style.cssText = 'display:flex;gap:8px;margin-bottom:6px';
    [['login', t.login], ['reg', t.reg]].forEach(function (x) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = x[1];
      b.style.cssText = 'flex:1;padding:10px;border-radius:10px;border:1.5px solid #0b8f5a;font:700 14px system-ui;cursor:pointer;' + (x[0] === mode ? 'background:#0b8f5a;color:#fff' : 'background:#fff;color:#0b8f5a');
      b.onclick = function () { form(box, x[0]); }; tabs.appendChild(b);
    });
    box.appendChild(tabs);
    var f = document.createElement('div');
    f.innerHTML = (reg ? '<input id="a-name" placeholder="' + esc(t.name) + '" autocomplete="name" maxlength="60" style="' + IN + '">' : '') +
      '<input id="a-phone" type="tel" inputmode="tel" placeholder="' + esc(t.phone) + '" autocomplete="tel" style="' + IN + '">' +
      '<input id="a-pw" type="password" placeholder="' + esc(reg ? t.pw : t.pw1) + '" autocomplete="' + (reg ? 'new-password' : 'current-password') + '" maxlength="64" style="' + IN + '">' +
      (reg ? '<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;margin:8px 0;color:#5d6b78"><input id="a-c" type="checkbox" style="margin-top:3px"> <span>' + esc(t.consent) + '</span></label>' : '') +
      '<div id="a-err" style="color:#c62828;font-size:14px;min-height:20px"></div>' +
      '<button id="a-go" type="button" style="' + BTN + '">' + esc(reg ? t.go2 : t.go1) + '</button>' +
      (reg ? '' : '<p style="font-size:13px;color:#5d6b78;margin:12px 0 0">' + esc(t.forgot) + '</p>');
    box.appendChild(f);
    var err = f.querySelector('#a-err');
    function go() {
      err.textContent = '';
      var body = { phone: f.querySelector('#a-phone').value, password: f.querySelector('#a-pw').value };
      if (reg) { body.name = f.querySelector('#a-name').value.trim(); body.consent = f.querySelector('#a-c').checked; }
      var btn = f.querySelector('#a-go'); btn.disabled = true;
      api(reg ? '/api/user/register' : '/api/user/login', body, false).then(function (j) {
        btn.disabled = false;
        if (j.ok) { ls('mm_utok', j.token); setAcc(j); open(); }
        else err.textContent = t.e[j.error] || t.e.net;
      }).catch(function () { btn.disabled = false; err.textContent = t.e.net; });
    }
    f.querySelector('#a-go').onclick = go;
    f.addEventListener('keypress', function (e) { if (e.key === 'Enter') go(); });
  }
  function profile(box) {
    var t = tx();
    head(box, t.hello + ', ' + esc(ACC.name));
    var h = '<div style="display:flex;gap:10px;margin:6px 0 12px"><div style="flex:1;background:#e3f6ec;border-radius:12px;padding:10px;text-align:center"><div style="font-size:12px;color:#5d6b78">' + t.pts + '</div><div style="font-size:24px;font-weight:800;color:#087246">' + ACC.points + '</div></div>' +
      '<div style="flex:1;background:#f1f4f7;border-radius:12px;padding:10px;text-align:center"><div style="font-size:12px;color:#5d6b78">' + t.visits + '</div><div style="font-size:24px;font-weight:800">' + ACC.visits + '</div></div></div>' +
      '<div style="font-size:13px;color:#5d6b78;margin-bottom:6px">+995 ' + esc(ACC.phone) + ' · ' + ACC.reward_points + ' ' + t.pts.toLowerCase() + ' = ' + ACC.reward_value + ' ₾</div>' +
      '<b>' + t.ord + '</b>';
    if (!ACC.orders.length) h += '<p style="color:#5d6b78">' + t.none + '</p>';
    ACC.orders.forEach(function (o) {
      var d = new Date(o.created * 1000);
      h += '<div style="border-top:1px solid #e1e7ed;padding:8px 0"><div style="display:flex;gap:8px"><b>#' + o.id + '</b><span style="color:#5d6b78;font-size:13px;flex:1">' + d.toLocaleDateString() + '</span><b>' + Number(o.total).toFixed(2) + ' ₾</b></div>' +
        '<div style="font-size:13px;color:#5d6b78">' + esc(o.items) + '</div><div style="margin-top:3px"><span style="font-size:13px;font-weight:700">' + esc(o.status_text) + '</span> · <a href="track.html?id=' + o.id + '&phone=' + ACC.phone + '" style="color:#0b8f5a;font-size:13px">' + t.track + '</a></div></div>';
    });
    box.insertAdjacentHTML('beforeend', h);
    var a = document.createElement('div'); a.style.cssText = 'margin-top:14px;border-top:1px solid #e1e7ed;padding-top:10px';
    a.innerHTML = '<button type="button" id="a-chg" style="' + BTN2 + '">' + t.chg + '</button><button type="button" id="a-out" style="' + BTN2 + '">' + t.out + '</button><button type="button" id="a-del" style="' + BTN2 + ';color:#c62828">' + t.del + '</button><div id="a-pwbox"></div>';
    box.appendChild(a);
    a.querySelector('#a-out').onclick = function () { ls('mm_utok', null); setAcc(null); close(); };
    a.querySelector('#a-del').onclick = function () {
      var pw = prompt(t.delq); if (!pw) return;
      api('/api/user/delete', { password: pw }).then(function (j) { if (j.ok) { ls('mm_utok', null); setAcc(null); close(); } else alert(t.e[j.error] || t.e.net); });
    };
    a.querySelector('#a-chg').onclick = function () {
      var b = a.querySelector('#a-pwbox');
      b.innerHTML = '<input id="p-old" type="password" placeholder="' + esc(t.old) + '" style="' + IN + '"><input id="p-new" type="password" placeholder="' + esc(t.nw) + '" style="' + IN + '"><button type="button" id="p-go" style="' + BTN + '">' + t.chg + '</button><div id="p-m" style="min-height:20px;margin-top:6px;font-size:14px"></div>';
      b.querySelector('#p-go').onclick = function () {
        api('/api/user/password', { password: b.querySelector('#p-old').value, new: b.querySelector('#p-new').value }).then(function (j) {
          var m = b.querySelector('#p-m');
          if (j.ok) { ls('mm_utok', j.token); m.style.color = '#087246'; m.textContent = t.ok; } else { m.style.color = '#c62828'; m.textContent = t.e[j.error] || t.e.net; }
        });
      };
    };
  }

  function init() {
    if (!ENABLED) { ls('mm_utok', null); return; }
    // ссылка в верхней строке, рядом с остальными
    var phones = document.querySelector('.header-phones');
    link = document.createElement('a'); link.href = '#'; link.className = 'phone-link version-switch'; link.id = 'acc-link'; link.textContent = tx().link;
    link.onclick = function (e) { e.preventDefault(); open(); };
    if (phones) { var sep = document.createElement('span'); sep.className = 'phone-divider'; sep.textContent = '|'; phones.appendChild(sep); phones.appendChild(link); }
    else { link.style.cssText = 'position:fixed;top:8px;right:8px;z-index:9000;background:#fff;padding:6px 10px;border-radius:10px'; document.body.appendChild(link); }
    window.mmOpenAccount = open;
    hookCheckout(); load();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
