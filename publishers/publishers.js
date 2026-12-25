// For Publishers page: EN/RU texts, game catalog, contact form.
(function () {
  // Email is assembled in JS to keep it away from simple scrapers.
  var MAIL = ['yurius.rich', 'gmail.com'].join('@');
  // Form backend: FormSubmit sends each form to MAIL. The first message asks the owner to confirm once by email.
  var FORM_URL = 'https://formsubmit.co/ajax/' + MAIL;

  var RU = {
    h1: 'Для <b>издателей</b>',
    tagline: 'CrazyBlox Games — инди-студия: делаем яркие казуальные 3D-игры в стиле Roblox для веба и мобильных. Берите наши готовые игры по лицензии или закажите у нас рескин, порт или новую игру.',
    cta1: 'Связаться<small>Займёт 1 минуту</small>',
    cta2: 'Смотреть игры<small>Играть в браузере</small>',
    n1: 'Все игры', n2: 'Что предлагаем', n3: 'Почему мы', n4: 'Игры', n5: 'Контакты',
    offer: 'Что мы предлагаем',
    o1h: 'Лицензия и издание', o1: 'Выпускайте наши игры под своим аккаунтом, с эксклюзивом на мобильные сторы или площадки, о которых договоримся.',
    o2h: 'Рескины и сезонные версии', o2: 'Новая тема, новые персонажи или праздничная версия любой игры из каталога — быстро.',
    o3h: 'Веб-порты с SDK', o3: 'HTML5-сборки для Playgama, GamePix, Яндекс Игр и CrazyGames: SDK площадки, реклама, пауза и звук по её правилам.',
    o4h: 'Разработка под заказ', o4: 'Казуальные 3D-игры по вашему ТЗ — от первого прототипа до сборки для стора.',
    why: 'Почему с нами удобно',
    w1h: 'Новый раннер за 2–3 недели', w1: 'Самый быстрый, Wall Smash Run, сделали за неделю: первый коммит 1 декабря, 8 декабря 2026 игра уже на Playgama. Модерацию прошла с первой подачи.',
    w2h: 'Готовый конвейер', w2: 'Подписанные Android-сборки, графика для сторов (иконки, скриншоты, промо) и тексты на английском и русском для каждой игры.',
    w3h: 'Ваш SDK — ваши правила', w3: 'В четырёх Android-сборках пока нет рекламного и аналитического SDK — встроим ваш и выполним требования вашего стора.',
    w4h: 'Игры уже на многих площадках', w4: 'Наши игры вышли на Playgama, Google Play, Яндекс Играх, itch.io и RuStore. Новые игры работают в портретной и альбомной ориентации.',
    avail: 'Игры для издания',
    lead: 'Пять новых казуальных 3D-игр на английском и русском. Поиграйте в браузере, а Android-сборки и подробности пришлём по запросу.',
    ch: 'Давайте работать вместе',
    c: 'Расскажите, какие игры вам интересны и где вы издаёте. Пришлём сборки, графику для сторов и характеристики.',
    cta4: 'Написать нам<small>Ответим за 1–2 дня</small>',
    cta3: 'Почта<small>Если удобнее письмом</small>',
    tg: 'Telegram<small>Новости студии</small>',
    priv: 'Политика конфиденциальности',
    fab: 'Написать нам',
    chatsub: 'Обычно отвечаем за 1–2 дня',
    hello: 'Привет! 👋 Расскажите немного о себе и о том, какие игры хотите издавать. Мы ответим на ваш email.',
    f_name: 'Ваше имя', f_company: 'Компания', f_email: 'Email для ответа', f_games: 'Интересуют игры', f_msg: 'Сообщение',
    f_send: 'Отправить', f_note: 'Мы ответим на указанный email.'
  };
  var T = {
    en: { play: 'Play in browser', ask: 'Ask for a build', web: 'Web', android: 'Android', langs: 'Languages', langsVal: 'English, Russian',
          live: 'Live on Playgama', soon: 'Coming soon to Playgama · web build on request', apk: 'Android build ready',
          sending: 'Sending…', ok: 'Thank you! Your message is sent. We will reply to {email} within 1–2 days.',
          need: 'Please fill in your name, a valid email and a message.',
          fail: 'Could not send the message. Please try again or email us at {mail}.', other: 'Other / custom game',
          shot: 'Screenshot {n} of {g}' },
    ru: { play: 'Играть в браузере', ask: 'Запросить сборку', web: 'Веб', android: 'Android', langs: 'Языки', langsVal: 'английский, русский',
          live: 'Уже на Playgama', soon: 'Скоро на Playgama · веб-сборка по запросу', apk: 'Android-сборка готова',
          sending: 'Отправляем…', ok: 'Спасибо! Сообщение отправлено. Ответим на {email} в течение 1–2 дней.',
          need: 'Заполните имя, корректный email и сообщение.',
          fail: 'Не получилось отправить. Попробуйте ещё раз или напишите на {mail}.', other: 'Другое / игра под заказ',
          shot: 'Скриншот {n}: {g}' }
  };
  var games = [
    { name: 'Wall Smash Run', genre: { en: ['Runner', 'Clicker', '3D'], ru: ['Раннер', 'Кликер', '3D'] },
      desc: { en: 'Runner with power gates and a gym clicker. Punch through walls of glass, brick and diamond.', ru: 'Раннер с воротами силы и кликером-качалкой. Пробивайте стены из стекла, кирпича и алмаза.' },
      banner: 'wallsmash-banner', shots: 'wallsmash', play: 'https://playgama.com/game/wall-smash-run' },
    { name: 'Paper Plane Rings', genre: { en: ['Flying', 'Arcade', '3D'], ru: ['Полёты', 'Аркада', '3D'] },
      desc: { en: 'One-tap flying game. Throw a paper plane and fly it through rings to set a distance record.', ru: 'Полёты в одно касание. Запустите бумажный самолётик и пролетайте через кольца, чтобы поставить рекорд дальности.' },
      banner: 'paperplane-banner', shots: 'paperplane', play: 'https://playgama.com/game/paper-plane-rings' },
    { name: 'Speed Gates Racing', genre: { en: ['Racing', 'Gate runner', '3D'], ru: ['Гонки', 'Раннер с воротами', '3D'] },
      desc: { en: 'Car racing combined with a gate runner. Choose speed or fuel gates, use nitro and beat three rivals.', ru: 'Автогонка с воротами-бонусами. Выбирайте ворота скорости или топлива, жмите нитро и обгоняйте трёх соперников.' },
      banner: 'gateracer-banner', shots: 'gateracer', play: 'https://playgama.com/game/speed-gates-racing' },
    { name: 'Egg Tsunami Escape', genre: { en: ['Runner', 'Pets', '3D'], ru: ['Раннер', 'Питомцы', '3D'] },
      desc: { en: 'Escape the tsunami! Save eggs, hatch pets and build up your base.', ru: 'Убегайте от цунами! Спасайте яйца, выводите питомцев и отстраивайте базу.' },
      banner: 'eggtsunami-banner', shots: 'eggtsunami', play: 'https://playgama.com/game/egg-tsunami-escape' },
    { name: 'Raft Runner', genre: { en: ['Runner', 'Gate runner', '3D'], ru: ['Раннер', 'Раннер с воротами', '3D'] },
      desc: { en: 'Gate runner on a raft. Grow your crew, avoid crocodiles and reach the camp before sunset.', ru: 'Раннер на плоту. Собирайте команду, уворачивайтесь от крокодилов и доплывите до лагеря до заката.' },
      banner: 'raftrunner-banner', shots: 'raftrunner', play: '' }
  ];

  var lang = 'en';
  try { lang = localStorage.getItem('cbx-lang') || ''; } catch (e) { lang = ''; }
  var q = /[?&]lang=(en|ru)/.exec(location.search);
  if (q) lang = q[1];
  if (lang !== 'en' && lang !== 'ru') lang = /^(ru|uk|be|kk)/i.test(navigator.language || '') ? 'ru' : 'en';

  function t(key, vars) { var s = T[lang][key]; Object.keys(vars || {}).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); }); return s; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  // Static texts: remember the English HTML once, swap to Russian on demand.
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  nodes.forEach(function (n) { n.__en = n.innerHTML; });

  var mailHref = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Publishing CrazyBlox games');
  document.querySelectorAll('a[data-mail]').forEach(function (a) { a.href = mailHref; });

  // Lightbox
  var lb = document.getElementById('lb');
  lb.addEventListener('click', function () { lb.classList.remove('open'); });

  // Catalog
  var box = document.getElementById('catalog');
  var mailIcon = '<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H9l-5 4z" fill="#2f9bff"/></svg></span>';
  var chipColors = ['var(--yellow)', 'var(--green)', 'var(--blue)'];
  function renderCatalog() {
    box.innerHTML = '';
    games.forEach(function (g) {
      var c = el('article', 'card');
      var cov = el(g.play ? 'a' : 'div', 'cover');
      if (g.play) { cov.href = g.play; cov.target = '_blank'; cov.rel = 'noopener'; cov.setAttribute('aria-label', t('play') + ': ' + g.name); }
      var img = el('img'); img.src = '../img/' + g.banner + '.webp'; img.alt = g.name; img.loading = 'lazy'; cov.appendChild(img);
      c.appendChild(cov);
      var b = el('div', 'body');
      var ch = el('div', 'chips');
      g.genre[lang].forEach(function (x, i) { var s = el('span', 'chip', x); s.style.setProperty('--c', chipColors[i]); ch.appendChild(s); });
      b.appendChild(ch);
      b.appendChild(el('h3', '', g.name));
      b.appendChild(el('p', 'desc', g.desc[lang]));
      var st = el('ul', 'status');
      [[t('web'), g.play ? t('live') : t('soon'), g.play ? 'var(--green)' : 'var(--orange)'], [t('android'), t('apk'), 'var(--green)'], [t('langs'), t('langsVal'), 'var(--blue)']].forEach(function (r) {
        var li = el('li'); var dot = el('i'); dot.style.setProperty('--c', r[2]); li.appendChild(dot);
        li.appendChild(el('span', '', r[0] + ':')); li.appendChild(el('em', '', r[1])); st.appendChild(li);
      });
      b.appendChild(st);
      var btns = el('div', 'stores');
      if (g.play) {
        var a = el('a', 'btn main'); a.href = g.play; a.target = '_blank'; a.rel = 'noopener';
        a.innerHTML = '<span class="ico"><img src="../img/store-playgama.webp" alt=""></span><span></span>';
        a.lastChild.textContent = t('play'); a.lastChild.appendChild(el('small', '', 'Playgama'));
        btns.appendChild(a);
      } else {
        var k = el('button', 'btn main'); k.type = 'button';
        k.innerHTML = mailIcon + '<span></span>'; k.lastChild.textContent = t('ask');
        k.addEventListener('click', function () { openChat(g.name); });
        btns.appendChild(k);
      }
      b.appendChild(btns);
      var sh = el('div', 'shots');
      [1, 2, 3].forEach(function (n) {
        var src = '../img/shots/' + g.shots + '-' + n + '.webp';
        var btn = el('button'); btn.type = 'button'; btn.setAttribute('aria-label', t('shot', { n: n, g: g.name }));
        var im = el('img'); im.src = src; im.alt = ''; im.loading = 'lazy'; btn.appendChild(im);
        btn.addEventListener('click', function () { document.getElementById('lb-img').src = src; lb.classList.add('open'); });
        sh.appendChild(btn);
      });
      b.appendChild(sh);
      c.appendChild(b);
      box.appendChild(c);
    });
  }

  // Contact form ("chat")
  var chat = document.getElementById('chat');
  var fab = document.querySelector('.fab');
  var form = document.getElementById('chat-form');
  var err = document.getElementById('chat-err');
  var ok = document.getElementById('chat-ok');
  var picks = document.getElementById('picks');
  var checked = {};
  function renderPicks() {
    Array.prototype.forEach.call(picks.querySelectorAll('input'), function (i) { checked[i.value] = i.checked; });
    picks.innerHTML = '';
    games.map(function (g) { return g.name; }).concat(['other']).forEach(function (name) {
      var l = el('label'); var i = el('input'); i.type = 'checkbox'; i.name = 'games'; i.value = name; i.checked = !!checked[name];
      l.appendChild(i); l.appendChild(el('span', '', name === 'other' ? t('other') : name)); picks.appendChild(l);
    });
  }
  function openChat(game) {
    chat.hidden = false; fab.hidden = true;
    if (game) { var i = picks.querySelector('input[value="' + game + '"]'); if (i) i.checked = true; }
    var first = form.hidden ? chat.querySelector('.chat-x') : form.elements.name;
    setTimeout(function () { first.focus(); }, 30);
  }
  function closeChat() { chat.hidden = true; fab.hidden = false; }
  document.querySelectorAll('[data-chat]').forEach(function (b) { b.addEventListener('click', function () { openChat(); }); });
  chat.querySelector('.chat-x').addEventListener('click', closeChat);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { lb.classList.remove('open'); closeChat(); } });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var email = f.email.value.trim();
    if (!f.name.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !f.message.value.trim()) {
      err.textContent = t('need'); err.hidden = false; return;
    }
    err.hidden = true;
    var chosen = Array.prototype.filter.call(picks.querySelectorAll('input'), function (i) { return i.checked; })
      .map(function (i) { return i.value === 'other' ? 'Other / custom' : i.value; });
    var send = form.querySelector('.send'); var label = send.textContent;
    send.disabled = true; send.textContent = t('sending');
    fetch(FORM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject: 'Publisher inquiry: ' + (f.company.value.trim() || f.name.value.trim()),
        _template: 'table', _captcha: 'false', _honey: f._honey ? f._honey.value : '',
        name: f.name.value.trim(), company: f.company.value.trim(), email: email,
        games: chosen.join(', ') || '-', message: f.message.value.trim(), page_language: lang
      })
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) === 'false') throw new Error(j.message || r.status); }); })
      .then(function () {
        form.hidden = true; ok.textContent = t('ok', { email: email }); ok.hidden = false;
      })
      .catch(function () {
        err.innerHTML = ''; err.appendChild(document.createTextNode(t('fail', { mail: '' })));
        var a = el('a', '', MAIL); a.href = mailHref; err.appendChild(a); err.hidden = false;
      })
      .then(function () { send.disabled = false; send.textContent = label; });
  });

  // Language switch
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('cbx-lang', l); } catch (e) { /* private mode */ }
    document.documentElement.lang = l;
    nodes.forEach(function (n) { n.innerHTML = l === 'ru' && RU[n.getAttribute('data-i18n')] ? RU[n.getAttribute('data-i18n')] : n.__en; });
    document.title = l === 'ru' ? 'Для издателей · CrazyBlox Games' : 'For Publishers · CrazyBlox Games';
    document.querySelectorAll('[data-lang]').forEach(function (b) { var on = b.getAttribute('data-lang') === l; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    renderCatalog(); renderPicks();
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  setLang(lang);
  if (location.hash === '#write') openChat();
})();
