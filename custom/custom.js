// Витрина «Игры под заказ»: цены, сроки, игры и услуги, тексты EN/RU.
// Поменять цену или срок: строки PRICE ниже. price: null = «Цена по запросу».
(function () {
  var ROOT = '../';                 // корень сайта
  var FOLIO = ROOT + 'portfolio/';  // ролики и кадры 100 Miles лежат в репозитории portfolio
  var MAIL = ['yurius.bkk', 'gmail.com'].join('@');
  var TG = 'https://t.me/yurius_dev';

  var PRICE = {
    adventure: { price: '$1,500–2,500', en: '1–2 months', ru: '1–2 месяца' },
    party:     { price: '$1,000–1,500', en: '1 month',    ru: '1 месяц' },
    runner:    { price: '$400–700', en: '2–3 weeks',  ru: '2–3 недели' },
    chat:      { price: '$600–900', en: '1 month',    ru: '1 месяц' },
    casual:    { price: '$400–700', en: '2–3 weeks',  ru: '2–3 недели' },
    obby:      { price: '$700–1,000', en: '1 month',  ru: '1 месяц' }
  };

  // Услуги: цены выбраны 25.12.2026. price: null = «Цена по запросу».
  var SERVICES = [
    { price: '$50', en: ['Closed test on Google Play', 'New personal developer accounts must run a test with at least 12 people for 14 days in a row. We run the whole test and apply for production access.'],
      ru: ['Закрытый тест в Google Play', 'Новым личным аккаунтам нужен тест: не меньше 12 человек 14 дней подряд. Проведём его полностью и подадим заявку на выпуск.'] },
    { price: '$120', en: ['Store page and ASO', 'We upload the game, fill in the forms, research keywords and write the title and descriptions in English and Russian.'],
      ru: ['Страница и ASO', 'Выложим игру, заполним анкеты, соберём ключевые слова и напишем название и описания на русском и английском.'] },
    { price: '$80', en: ['Store graphics', 'Icon, screenshots and a banner for the store page, in one style with the game.'],
      ru: ['Графика для страницы', 'Иконка, скриншоты и баннер для страницы игры, в одном стиле с самой игрой.'] },
    { price: '$80', en: ['Promo video', 'A video of up to 30 seconds with your gameplay, for the store page, social media and ads.'],
      ru: ['Промо-ролик', 'Ролик до 30 секунд с геймплеем: для страницы игры, соцсетей и рекламы.'] }
  ];
  // Весь выпуск: четыре услуги сразу; вместе с заказом игры дешевле.
  var BUNDLE = { all: '$280', withGame: '$200' };

  var STEPS = {
    en: ['Closed test and production application', 'Store page and ASO', 'Icon, screenshots and banner', 'Promo video up to 30 seconds'],
    ru: ['Закрытый тест и заявка на выпуск', 'Страница и ASO', 'Иконка, скриншоты и баннер', 'Промо-ролик до 30 секунд']
  };

  function shots(name) { return [1, 2, 3].map(function (n) { return ROOT + 'img/shots/' + name + '-' + n + '.webp'; }); }
  function pg(slug) { return ['Playgama', 'https://playgama.com/game/' + slug]; }
  function gp(id) { return ['Google Play', 'https://play.google.com/store/apps/details?id=' + id]; }
  var miles = FOLIO + '100-miles/img/';

  var GROUPS = [
    { id: 'adventure', big: true, color: 'var(--orange)', cover: miles + 'zone-forest.webp', en: '3D adventure', ru: '3D-приключение', games: [
      { name: '100 Miles', state: { en: 'In development', ru: 'В разработке' }, poster: miles + 'hero.webp', video: FOLIO + 'video/100-miles.mp4',
        shots: [miles + 'zone-forest.webp', miles + 'zone-snow.webp', miles + 'gp-shop-en.webp', miles + 'lore-9-giant.webp'],
        links: [['demo', FOLIO + '100-miles/play/']],
        en: ['Raft survival. By day you row a hundred miles downriver and race to reach camp before sunset. By night you stay close to the fire, because something walks beyond its light.', ['Day and night', 'Five river zones', 'AI crew', 'Trader and raft upgrades', 'Story cutscenes', 'Phone and desktop']],
        ru: ['Выживание на плоту. Днём гребёшь сто миль вниз по реке и успеваешь к лагерю до заката. Ночью держишься у костра: за кругом света кто-то ходит.', ['День и ночь', 'Пять зон реки', 'Команда ботов', 'Торговец и улучшения плота', 'Сюжетные сцены', 'Телефон и ПК']] }
    ] },
    { id: 'party', big: true, color: 'var(--yellow)', cover: ROOT + 'img/ballblox-banner.webp', pos: '66%', en: 'Party game', ru: 'Игра для вечеринки', games: [
      { name: 'BallBlox Party', pos: '0%', poster: ROOT + 'img/ballblox-banner.webp', video: FOLIO + 'assets/ballblox.mp4', shots: shots('ballblox'),
        links: [pg('ballblox-party-soccer-paint-keyboard-lava-race-hot-potato'), gp('com.crazyblox.ballbloxparty')],
        en: ['Four party games on a blocky island. Balance on a giant ball, push your rivals and win the round.', ['Ball soccer', 'Hot potato', 'Lava race', 'Paint the floor', 'Matches against bots', '3D island hub']],
        ru: ['Четыре игры на острове из блоков. Держишь равновесие на огромном шаре, толкаешь соперников и выигрываешь раунд.', ['Футбол на шарах', 'Горячая картошка', 'Гонка над лавой', 'Закраска пола', 'Матчи с ботами', '3D-остров']] }
    ] },
    { id: 'runner', color: 'var(--red)', cover: ROOT + 'img/wallsmash-banner.webp', pos: '78%', en: 'Runner', ru: 'Раннер', manyEn: 'Runners', manyRu: 'Раннеры', games: [
      { name: 'Wall Smash Run', poster: ROOT + 'img/wallsmash-banner.webp', video: FOLIO + 'assets/v-wall-smash-run.mp4', shots: shots('wallsmash'), links: [pg('wall-smash-run')],
        en: ['Pick the right gates, build up strength and smash through walls that get tougher and tougher.', ['Power gates', 'Breakable walls', 'Strength upgrades']],
        ru: ['Выбираешь ворота, копишь силу и пробиваешь стены, которые становятся всё крепче.', ['Ворота силы', 'Разрушаемые стены', 'Прокачка силы']] },
      { name: 'Egg Tsunami Escape', poster: ROOT + 'img/eggtsunami-banner.webp', video: FOLIO + 'video/egg-tsunami.mp4', shots: shots('eggtsunami'), links: [pg('egg-tsunami-escape')],
        en: ['A giant wave is chasing you. Grab the eggs, pick the right gates and reach the bunker in time.', ['Egg rarity', 'Pets to hatch', 'Base to build up']],
        ru: ['За тобой несётся огромная волна. Хватаешь яйца, выбираешь ворота и успеваешь в бункер.', ['Редкость яиц', 'Питомцы', 'Своя база']] },
      { name: 'Santa Sled Rush', poster: ROOT + 'img/santasled-banner.webp', shots: shots('santasled'), links: [pg('raft-runner')],
        en: ['Drive a sleigh full of gifts downhill and deliver it to the village without losing the load.', ['30 levels', 'Three villages', 'Sleigh workshop']],
        ru: ['Ведёшь сани с подарками с горы и довозишь их до деревни, не растеряв груз.', ['30 уровней', 'Три деревни', 'Мастерская саней']] },
      { name: 'Speed Gates Racing', poster: ROOT + 'img/gateracer-banner.webp', video: FOLIO + 'video/speed-gates.mp4', shots: shots('gateracer'), links: [pg('speed-gates-racing')],
        en: ['Runner gates in a car race. Choose speed or fuel, hit nitro and beat three rivals.', ['Three rival racers', 'Nitro', 'Fuel and speed gates']],
        ru: ['Раннер с воротами в виде гонки. Берёшь скорость или топливо, жмёшь нитро и обгоняешь троих соперников.', ['Три соперника', 'Нитро', 'Ворота скорости и топлива']] },
      { name: 'Raft Runner', state: { en: 'Coming soon', ru: 'Скоро' }, poster: ROOT + 'img/raftrunner-banner.webp', video: FOLIO + 'video/raft-runner.mp4', shots: shots('raftrunner'), links: [],
        en: ['Grow your crew on a raft, dodge crocodiles and reach camp before sunset.', ['50 levels', 'Crew gates', 'Race against sunset']],
        ru: ['Собираешь команду на плоту, уходишь от крокодилов и успеваешь к лагерю до заката.', ['50 уровней', 'Ворота команды', 'Гонка с закатом']] }
    ] },
    { id: 'chat', color: 'var(--purple)', cover: ROOT + 'img/swipecrush-banner.webp', en: 'Chat game', ru: 'Чат-игра', manyEn: 'Chat games', manyRu: 'Чат-игры', games: [
      { name: 'Swipe & Crush', poster: ROOT + 'img/swipecrush-banner.webp', video: FOLIO + 'video/swipe-crush.mp4', shots: shots('swipecrush'), links: [pg('swipe--crush-love-dating-chat-sim')],
        en: ['Swipe, match and text. Pick your replies, raise affinity and unlock new story routes.', ['15 characters', 'Affinity', 'Branching stories']],
        ru: ['Свайпы, совпадения и переписка. Выбираешь ответы, повышаешь симпатию и открываешь новые истории.', ['15 персонажей', 'Шкала симпатии', 'Развилки сюжета']] },
      { name: 'Tindly', poster: ROOT + 'img/tindly-banner.webp', shots: [], links: [pg('tindly-swipe--chat'), gp('com.textingstory.chatnovel')],
        en: ['A story-driven dating sim: swipe profiles and steer branching chats.', ['20 characters', 'Profile swipes', 'Branching chats']],
        ru: ['Сюжетный симулятор знакомств: листаешь анкеты и ведёшь переписку с развилками.', ['20 персонажей', 'Свайпы анкет', 'Переписка с развилками']] },
      { name: 'New Chat', poster: ROOT + 'img/new-chat.webp', shots: [], links: [pg('new-chat-chat-with-your-favorite-girlfriends')],
        en: ['A romance told in messages: choose replies, unlock photos and reach your own ending.', ['Reply choices', 'Photo gallery', 'Different endings']],
        ru: ['Роман в переписке: выбираешь ответы, открываешь фото и приходишь к своей концовке.', ['Выбор ответов', 'Галерея фото', 'Разные концовки']] }
    ] },
    { id: 'casual', color: 'var(--blue)', noLadder: true, manyEn: 'Puzzle, action and flying', manyRu: 'Головоломка, экшен и полёты', games: [
      { name: 'Minecart: Gem Sort', poster: ROOT + 'img/minecart-banner.webp', video: FOLIO + 'video/minecart.mp4', shots: shots('minecart'), links: [pg('minecart-gem-sort-puzzle'), gp('games.minecart.gemsortpuzzle')],
        en: ['Send mine carts along the rails and sort the gems by color.', ['Color sorting', 'Logic levels', 'Gold mine setting']],
        ru: ['Отправляешь вагонетки по рельсам и сортируешь самоцветы по цветам.', ['Сортировка по цветам', 'Логические уровни', 'Золотая шахта']] },
      { name: 'Obby Prison Escape', price: 'obby', poster: ROOT + 'img/prisonescape-banner.webp', video: FOLIO + 'video/obby-prison.mp4', shots: shots('prisonescape'), links: [pg('prison-escape-push-the-guards'), gp('com.memetok.push.fall.dudes')],
        en: ['Break out of prison and push the guards off the platforms with a foam stick.', ['Ragdoll physics', '40 levels', 'Weapons, skins and pets']],
        ru: ['Сбегаешь из тюрьмы и сталкиваешь охрану с платформ мягкой палкой.', ['Физика рэгдолл', '40 уровней', 'Оружие, скины и питомцы']] },
      { name: 'Paper Plane Rings', poster: ROOT + 'img/paperplane-banner.webp', video: FOLIO + 'video/paper-plane-rings.mp4', shots: shots('paperplane'), links: [pg('paper-plane-rings')],
        en: ['Throw a paper plane once, then steer it through rings to stretch the flight to a new record.', ['Throw meter', 'Rings and boosts', 'Distance records']],
        ru: ['Один бросок бумажного самолётика, дальше ведёшь его через кольца до нового рекорда.', ['Сила броска', 'Кольца и ускорения', 'Рекорды дальности']] }
    ] }
  ];

  var T = {
    en: { like: 'Estimated budget for a similar game', ask: 'Price on request', askNote: 'Depends on story and content', play: 'Play in browser', store: 'Android', demo: 'Play the demo', demoNote: 'First 3 camps',
          order: 'I want one like this', orderNote: 'Message on Telegram', video: 'Video', pause: 'Pause', msg: 'Hi! I would like a game similar to {g}.', shot: 'Screenshot {n} of {g}', site: 'Games made to order · CrazyBlox Games' },
    ru: { like: 'Примерный бюджет похожей игры', ask: 'Цена по запросу', askNote: 'Зависит от сюжета и объёма', play: 'Играть в браузере', store: 'Android', demo: 'Играть в демо', demoNote: 'Первые 3 лагеря',
          order: 'Хочу похожую', orderNote: 'Написать в Telegram', video: 'Ролик', pause: 'Пауза', msg: 'Здравствуйте! Хочу игру, похожую на {g}.', shot: 'Скриншот {n}: {g}', site: 'Игры под заказ · CrazyBlox Games' }
  };
  var RU = {
    h1: 'Игры <b>под заказ</b>',
    tagline: 'Поиграйте в наши игры и сразу посмотрите, сколько стоит похожая и за какой срок мы её сделаем.',
    fine: 'Это примерный бюджет на похожую игру: итог зависит от числа уровней, графики и площадок. Точную цену и срок назовём после короткого описания задачи, до начала работы.',
    s_title: 'Выпуск и продвижение',
    tk_h: 'Игра под ключ в Google Play', tk: 'Сделаем игру и подготовим её выпуск. Например, игра уровня 100 Miles вместе с выпуском стоит от $1,700.',
    b_game: 'к цене игры, если заказать вместе', b_all: 'весь выпуск отдельно, для вашей игры',
    s_note: 'Любую услугу можно заказать и отдельно. Решение о выпуске принимает Google: мы готовим всё и подаём заявку, но одобрение обещать не можем.',
    c_h: 'Расскажите о своей игре', c: 'Пришлите идею, одну-две похожие игры, площадку и бюджет. Ответим, что войдёт в игру, сколько она стоит и когда будет готова.',
    f1: 'Все игры', f2: 'Для издателей', f3: 'Портфолио', f4: 'Политика конфиденциальности'
  };

  var lang = '';
  try { lang = localStorage.getItem('cbx-lang') || ''; } catch (e) { lang = ''; }
  var q = /[?&]lang=(en|ru)/.exec(location.search);
  if (q) lang = q[1];
  if (lang !== 'en' && lang !== 'ru') lang = /^(ru|uk|be|kk)/i.test(navigator.language || '') ? 'ru' : 'en';

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function add(parent) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]); return parent; }
  function btn(url, title, note, icon, main) {
    var a = el('a', 'btn' + (main ? ' main' : '')); a.href = url; a.target = '_blank'; a.rel = 'noopener';
    var i = el('span', 'ico'); i.innerHTML = icon; var s = el('span', '', title);
    return add(a, i, add(s, el('small', '', note)));
  }
  var svg = function (b) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + b + '</svg>'; };
  var ICON = {
    Playgama: '<img src="' + ROOT + 'img/store-playgama.webp" alt="">',
    'Google Play': svg('<path fill="#00c8ff" d="M4 3v18l9-9z"/><path fill="#00e676" d="M4 3l12 7-3 2z"/><path fill="#ff3d47" d="M4 21l12-7-3-2z"/><path fill="#ffd400" d="M16 10l5 2-5 2-3-2z"/>'),
    demo: svg('<path fill="#2ed573" d="M6 3l14 9-14 9z"/>'),
    tg: svg('<circle cx="12" cy="12" r="11" fill="#29a9eb"/><path d="M18 7L5.5 12l4 1.3 1.4 4 2.1-2.7 3.4 2.7z" fill="#fff"/>')
  };

  function cover(g) {
    var t = T[lang], box = el('div', 'cover');
    var img = el('img'); img.src = g.poster; img.alt = g.name; img.loading = 'lazy'; if (g.pos) img.style.objectPosition = g.pos + ' 50%'; // какая часть картинки видна
    if (g.state) box.appendChild(el('span', 'state', g.state[lang]));
    box.appendChild(img);
    if (!g.video) return box;
    var v = null, b = el('button', 'pp'); b.type = 'button';
    function label(on) { b.className = 'pp' + (on ? ' on' : ''); b.textContent = ''; add(b, el('i'), document.createTextNode(on ? t.pause : t.video)); b.setAttribute('aria-label', (on ? t.pause : t.video) + ': ' + g.name); }
    label(false);
    b.addEventListener('click', function () {
      if (!v) {
        v = el('video'); v.muted = true; v.loop = true; v.playsInline = true; v.poster = g.poster; v.src = g.video;
        v.addEventListener('play', function () { label(true); }); v.addEventListener('pause', function () { label(false); });
        box.replaceChild(v, img);
      }
      if (v.paused) { document.querySelectorAll('video').forEach(function (o) { if (o !== v) o.pause(); }); var p = v.play(); if (p) p.catch(function () { label(false); }); }
      else v.pause();
    });
    return add(box, b);
  }

  function deal(p, big) {
    var t = T[lang], d = el('div', 'deal' + (p.price ? '' : ' ask'));
    if (!p.price) return add(d, el('b', '', t.ask), el('small', '', t.askNote));
    return add(d, el('small', '', t.like), el('b', '', p.price), el('span', '', p[lang]));
  }

  function card(g, group) {
    var t = T[lang], c = el('article', 'card'), b = el('div', 'body');
    add(b, el('h3', '', g.name), el('p', 'desc', g[lang][0]));
    var has = el('ul', 'has'); g[lang][1].forEach(function (x) { has.appendChild(el('li', '', x)); });
    add(b, has, deal(PRICE[g.price || group.id]));
    var s = el('div', 'stores');
    s.appendChild(btn(TG + '?text=' + encodeURIComponent(t.msg.replace('{g}', g.name)), t.order, t.orderNote, ICON.tg, true));
    g.links.forEach(function (l) {
      s.appendChild(l[0] === 'demo' ? btn(l[1], t.demo, t.demoNote, ICON.demo) : btn(l[1], l[0], l[0] === 'Playgama' ? t.play : t.store, ICON[l[0]]));
    });
    if (g.shots.length) {
      var sh = el('div', 'shots');
      g.shots.forEach(function (src, n) {
        var name = t.shot.replace('{n}', n + 1).replace('{g}', g.name), k = el('button'); k.type = 'button'; k.setAttribute('aria-label', name);
        var im = el('img'); im.src = src; im.alt = ''; im.loading = 'lazy'; k.appendChild(im);
        k.addEventListener('click', function () { $('lb-img').src = src; $('lb-img').alt = name; $('lb').classList.add('open'); });
        sh.appendChild(k);
      });
      b.appendChild(sh);
    }
    b.appendChild(s);
    return add(c, cover(g), b);
  }

  // English static texts are in the HTML; keep them for switching back.
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  nodes.forEach(function (n) { n.__en = n.innerHTML; });

  function render() {
    var t = T[lang];
    document.documentElement.lang = lang; document.title = t.site;
    nodes.forEach(function (n) { n.innerHTML = lang === 'ru' ? RU[n.getAttribute('data-i18n')] : n.__en; });
    document.querySelectorAll('[data-lang]').forEach(function (b) { var on = b.getAttribute('data-lang') === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });

    var lad = $('ladder'), box = $('groups'); lad.textContent = ''; box.textContent = '';
    GROUPS.forEach(function (gr) {
      var p = PRICE[gr.id], title = lang === 'ru' ? (gr.manyRu || gr.ru) : (gr.manyEn || gr.en);
      if (!gr.noLadder) {
        var a = el('a'); a.href = '#' + gr.id; var im = el('img'); im.src = gr.cover; im.alt = ''; if (gr.pos) im.style.objectPosition = gr.pos + ' 50%';
        lad.appendChild(add(a, im, el('span', '', gr[lang]), el('b', p.price ? '' : 'ask', p.price || t.ask), p.price ? el('em', '', p[lang]) : null));
      }
      var sec = el('section'); sec.id = gr.id;
      var h = el('h2', 'sec-title', title); h.style.setProperty('--c', gr.color);
      var list = el('div', gr.big ? 'top' : 'g n' + gr.games.length);
      gr.games.forEach(function (g) { list.appendChild(card(g, gr)); });
      box.appendChild(add(sec, h, list));
    });

    $('b-game').textContent = '+' + BUNDLE.withGame; $('b-all').textContent = BUNDLE.all;
    $('steps').textContent = ''; STEPS[lang].forEach(function (s) { $('steps').appendChild(el('li', '', s)); });
    $('services-list').textContent = '';
    SERVICES.forEach(function (s) { $('services-list').appendChild(add(el('div', 'tile'), el('h3', '', s[lang][0]), el('p', '', s[lang][1]), el('strong', '', s.price || t.ask))); });
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.getAttribute('data-lang'); try { localStorage.setItem('cbx-lang', lang); } catch (e) { /* без сохранения */ } render(); });
  });
  $('mail').href = 'mailto:' + MAIL; $('mail-text').textContent = MAIL;
  $('lb').addEventListener('click', function () { $('lb').classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('lb').classList.remove('open'); });
  render();
})();
