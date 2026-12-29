// Лента игр сайта студии (/feed). Тексты — ../games.js, порядок — ../order.js. Одновременно живёт одна игра: ушёл с карточки — она выгружена.
(() => {
  const Q = new URLSearchParams(location.search), $ = (s, r = document) => r.querySelector(s);
  const ru = /^ru/i.test(Q.get('lang') || navigator.language), tr = (a, b) => (ru ? a : b);
  const wall = $('#wall'), feed = $('#feed'), posts = $('#posts'), hint = $('#hint');
  document.documentElement.lang = ru ? 'ru' : 'en';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const icon = (cls, label, d) => { const b = el('button', cls); b.setAttribute('aria-label', label); b.title = label; b.innerHTML = `<svg viewBox="0 0 24 24">${d}</svg>`; return b; };

  const all = new Map(window.CRAZYBLOX.games.map((g) => [g.id, g]));
  // order.js сайта: { home, feed } или общий список на обе страницы; игры, которых в нём нет, — в конец
  const O = window.CRAZYBLOX_ORDER || [], order = Array.isArray(O) ? O : O.feed || O.home || [], listed = new Set(order.map((o) => o.id));
  const API = String(window.CRAZYBLOX_API || '').replace(/\/$/, '');
  const cards = [...order.filter((o) => o.show !== false).map((o) => all.get(o.id)), ...window.CRAZYBLOX.games.filter((g) => !listed.has(g.id))].filter((g) => g?.feed).map((g) => {
    const f = g.feed, r = (ru && f.ru) || {}, c = { id: g.id, dir: f.dir, color: f.color, own: !!f.ownMusic, quiet: !!f.quiet, store: !!f.store, links: g.links || [], name: r.name || g.name, started: false, ready: false, want: false };
    c.el = el('article', 'post wait'); c.el.id = g.id;
    const head = el('div', 'head'), logo = el('img'), who = el('div'); logo.src = 'logo.webp'; logo.alt = ''; logo.draggable = false; who.append(el('b', '', c.name), el('span', '', r.genre || g.genre.join(' · '))); head.append(logo, who);
    c.win = el('div', 'win'); c.video = el('video'); Object.assign(c.video, { muted: true, loop: true, playsInline: true, preload: 'none' }); c.video.setAttribute('playsinline', '');
    c.play = el('button', 'play'); c.label = el('i'); c.play.append(c.label); c.play.onclick = () => (c.store ? open(c.links[0].url, '_blank', 'noopener') : start(c)); c.win.append(c.video, c.play);
    const acts = el('div', 'acts'), stopB = icon('stop solid', tr('Пауза', 'Pause'), '<path d="M8.500 6.500v11M15.500 6.500v11"/>'), share = icon('share solid', tr('Поделиться', 'Share'), '<path d="M13.500 5.500 20.500 12l-7 6.500V15c-4.500 0-7.500 1.200-9.500 4 .5-5.500 3.500-9.300 9.500-10z"/>'), next = icon('next', tr('Следующая игра', 'Next game'), '<path d="m6 9.500 6 6 6-6"/>');
    stopB.onclick = () => stop(); share.onclick = () => shareGame(c); next.onclick = () => go(1); if (API) {
      const like = icon('like solid', tr('Нравится', 'Like'), '<path d="M12 19.500 4.800 12.300a4.600 4.600 0 0 1 7.200-5.700 4.600 4.600 0 0 1 7.200 5.700z"/>'), say = icon('say', tr('Комментарии', 'Comments'), '<path d="M12 4.500c4.700 0 8.500 3.200 8.500 7.200s-3.800 7.200-8.500 7.200c-.9 0-1.800-.1-2.600-.4L5 20l.9-3.500a6.700 6.700 0 0 1-2.400-4.800c0-4 3.800-7.200 8.500-7.200z"/>'); c.likeN = el('span'); c.sayN = el('span'); like.append(c.likeN); say.append(c.sayN); c.like = like;
      like.onclick = () => social.like(c); say.onclick = () => social.open(c); acts.append(like, say);
    }
    acts.append(share, next, stopB);
    if (g.sale && (g.sale.price || (g.sale.example && window.CRAZYBLOX_DRAFT))) { const buy = icon('buy', tr('Купить игру', 'Get this game'), '<circle cx="12" cy="12" r="10.500" fill="#8a4b00" stroke="none"/><circle cx="12" cy="11.300" r="9.700" fill="#ffd60a" stroke="#ff9f1c" stroke-width="1.600"/><path d="M14.700 8.700c-.5-1-1.500-1.500-2.700-1.500-1.600 0-2.800.800-2.800 2.100 0 2.900 5.700 1.300 5.700 4.200 0 1.300-1.200 2.100-2.900 2.100-1.300 0-2.400-.6-2.900-1.600M12 5.500v11.600" stroke="#8a4b00" stroke-width="1.900"/>'); buy.onclick = () => shop(c, g.sale); acts.append(buy); }
    acts.append(el('span', 'gap'));
    for (const l of c.links) acts.append(store(l));
    const text = el('p', 'text'); text.style.margin = '0'; text.append(el('b', '', c.name + ' '), r.short || f.short);
    c.el.append(head, c.win, acts, text); posts.append(c.el); label(c); return c;
  });
  function store(l) { const a = el('a', '', l.label); a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; a.draggable = false; return a; }
  function label(c) { c.el.classList.toggle('wait', !c.ready && !c.store); c.label.textContent = c.store ? tr('Играть', 'Play') : !c.ready ? tr('Загрузка', 'Loading') : c.started ? tr('Продолжить', 'Continue') : tr('Играть', 'Play'); }

  // ---------- карточки ----------
  let cur = null, playing = null, timer = 0;
  const send = (c, type, o = {}) => c.frame?.contentWindow?.postMessage({ src: 'game-feed', type, ...o }, location.origin);
  // лента по кругу: за последней игрой снова первая. Место карточки — номер страницы pos, он растёт и убывает без края
  const N = cards.length, loop = N > 4, mod = (v) => ((v % N) + N) % N, near = (v) => (loop ? cards[mod(v)] : cards[v]); let pos = 0;
  // обложки и видео — только у соседних карточек: игр много
  function media(c, v) { if (!c) return; if (!c.video.poster) c.video.poster = `video/${c.dir}/cover.jpg`; if (v && !c.video.src) { c.video.preload = 'auto'; c.video.src = `video/${c.dir}/trailer.mp4`; } }
  function select(c) {
    if (cur === c) return; if (playing) stop();
    const old = cur, i = cards.indexOf(c); cur = c; wall.style.setProperty('--tint', c.color || '#2f6bff'); media(c, true); for (const d of [-2, -1, 1, 2]) media(near(i + d), false);
    if (old) { old.video.pause(); setTimeout(() => { if (cur !== old) unload(old); }, 380); }
    c.video.play().catch(() => {}); clearTimeout(timer);
    // сначала показываем видео, игру грузим следом
    timer = setTimeout(() => { load(c); media(near(i + 1), true); }, c.video.readyState > 2 ? 500 : 900);
    const u = new URL(location.href); u.searchParams.delete('game'); u.pathname = `/feed/${c.id}/`; history.replaceState(null, '', u); // у каждой игры свой адрес со своей обложкой в мессенджерах
    if (!loop) { $('#up').disabled = !i; $('#down').disabled = i === cards.length - 1; }
  }
  function load(c) {
    if (c.frame || cur !== c || c.store) return;
    c.frame = el('iframe'); c.frame.title = c.name; c.frame.allow = 'autoplay; fullscreen'; c.frame.src = `games/${c.dir}/index.html?lang=${ru ? 'ru' : 'en'}`; c.win.insertBefore(c.frame, c.play);
  }
  function unload(c) { c.frame?.remove(); c.frame = null; $('.end', c.win)?.remove(); c.ready = c.started = c.want = false; label(c); }
  function start(c) {
    if (cur !== c) { page(cards.indexOf(c)); return; }
    endHint(); audio.unlock(); if (!c.ready) { c.want = true; clearTimeout(timer); load(c); return; }
    $('.end', c.win)?.remove(); playing = c; c.want = false; c.el.classList.add('on'); c.video.pause(); audio.on(!c.own, c.quiet); send(c, c.started ? 'resume' : 'play'); c.started = true; lounge.sync(); c.frame.focus({ preventScroll: true }); label(c);
  }
  function stop() { const c = playing; if (!c) return; playing = null; send(c, 'pause'); audio.off(); lounge.sync(); c.el.classList.remove('on'); if (cur === c && !document.hidden) c.video.play().catch(() => {}); label(c); }
  function over(c, m) {
    stop(); c.video.pause(); c.started = false; label(c);
    const e = el('div', 'end'), again = el('button', 'again', tr('Ещё раз', 'Play again')), next = el('button', '', tr('Дальше', 'Next game'));
    e.append(el('h2', '', m.title || (m.win ? tr('Победа!', 'You win!') : tr('Конец', 'Game over')))); if (m.score > 0 && !m.title) e.append(el('p', '', tr('Счёт: ', 'Score: ') + m.score));
    again.onclick = () => start(c); next.onclick = () => go(1); e.append(again); for (const l of c.links) e.append(store(l)); if (loop || c !== cards.at(-1)) e.append(next); c.win.append(e);
  }
  addEventListener('message', (e) => {
    const m = e.data, c = cur; if (e.origin !== location.origin || !m || m.src !== 'game-feed' || !c?.frame || e.source !== c.frame.contentWindow) return;
    if (m.type === 'hello') send(c, 'init', { lang: ru ? 'ru' : 'en', best: 0, data: {}, sfx: true, music: true });
    else if (m.type === 'ready') { c.ready = true; c.own ||= !!m.own; label(c); if (c.want) start(c); }
    else if (m.type === 'sfx' && playing === c) audio.sfx(m);
    else if (m.type === 'over' && playing === c) over(c, m);
    else if (m.type === 'pause' && playing === c) stop();
  });
  document.addEventListener('visibilitychange', () => { lounge.sync(); if (document.hidden) { stop(); cur?.video.pause(); } else if (cur && !playing && view === 'feed') cur.video.play().catch(() => {}); });

  // ---------- листание как в TikTok: тянешь пальцем или мышью, отпустил — лента сама доводится ----------
  const H = () => near(mod(pos)).el.offsetHeight, yOf = (v) => -v * H(), put = (y, anim) => { posts.style.transition = anim ? 'transform .34s cubic-bezier(.2,.8,.2,1)' : 'none'; posts.style.transform = `translate3d(0,${y}px,0)`; };
  // на странице стоят только соседние карточки, остальные спрятаны
  function place() { const at = new Map(); for (let v = pos - 2; v <= pos + 2; v++) if (near(v)) at.set(near(v), v); for (const c of cards) c.el.hidden = !at.has(c); const h = H(); for (const [c, v] of at) c.el.style.top = `${v * h}px`; }
  function turn(v, anim = true) { if (!loop) v = Math.max(0, Math.min(N - 1, v)); pos = v; place(); put(yOf(v), anim); select(near(v)); }
  function page(i, anim = true) { let d = i - mod(pos); if (loop && Math.abs(d) > N / 2) d -= Math.sign(d) * N; turn(pos + d, anim && Math.abs(d) < 3); }
  const go = (d) => { endHint(); turn(pos + d); };
  let drag = null, dragged = false;
  feed.addEventListener('pointerdown', (e) => {
    if (drag || (e.pointerType === 'mouse' && e.button)) return; dragged = false;
    drag = { id: e.pointerId, y0: e.clientY, x0: e.clientX, base: new DOMMatrix(getComputedStyle(posts).transform).m42, on: false, pts: [[e.timeStamp, e.clientY]] };
  });
  feed.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return; if (e.pointerType === 'mouse' && !e.buttons) { drop(e); return; }
    let dy = e.clientY - drag.y0; if (!drag.on) { if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(e.clientX - drag.x0)) return; drag.on = dragged = true; drag.y0 = e.clientY; dy = 0; feed.setPointerCapture(e.pointerId); feed.classList.add('drag'); if (playing) stop(); }
    drag.pts.push([e.timeStamp, e.clientY]); while (drag.pts.length > 2 && e.timeStamp - drag.pts[0][0] > 90) drag.pts.shift();
    let y = drag.base + dy; if (!loop) { const lo = yOf(N - 1); if (y > 0) y *= 0.3; else if (y < lo) y = lo + (y - lo) * 0.3; } put(y, false); drag.dy = dy;
  });
  function drop(e) {
    if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; feed.classList.remove('drag'); if (!d.on) return;
    const [t, y] = d.pts[0], v = e.type === 'pointercancel' ? 0 : (e.clientY - y) / Math.max(16, e.timeStamp - t), dy = d.dy || 0; // v — px/мс
    // быстрый короткий рывок или восьмая часть окна — следующая карточка, иначе назад
    const step = Math.abs(v) > 0.25 ? (Math.sign(v) === Math.sign(dy) ? -Math.sign(v) : 0) : Math.abs(dy) > innerHeight / 8 ? -Math.sign(dy) : 0; turn(pos + step);
  }
  for (const n of ['pointerup', 'pointercancel']) feed.addEventListener(n, drop);
  feed.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true); // потянул за кнопку — это не нажатие
  // колесо и тачпад: один жест — одна карточка
  let wAt = 0, wLast = 0, wAbs = 0;
  addEventListener('wheel', (e) => { if (dlg.open || $('#talk').open || view === 'grid') return; e.preventDefault(); const n = e.timeStamp, a = Math.abs(e.deltaY), fresh = n - wLast > 160 || a > wAbs * 1.6; wLast = n; wAbs = a; if (a > 3 && fresh && n - wAt > 420) { wAt = n; go(Math.sign(e.deltaY)); } }, { passive: false });
  addEventListener('resize', () => { if (cur) { place(); put(yOf(pos), false); } }); feed.addEventListener('scroll', () => { feed.scrollTop = 0; });
  // ---------- вкладки: лента и плитка (3 колонки) ----------
  const grid = $('#grid'), tabs = { feed: $('#tabFeed'), grid: $('#tabGrid') }; let view = 'feed';
  tabs.feed.ariaLabel = tabs.feed.title = tr('Лента', 'Feed'); tabs.grid.ariaLabel = tabs.grid.title = tr('Все игры', 'All games');
  function show(v, c) {
    view = v; endHint(); if (v === 'grid') { stop(); clearTimeout(timer); cur?.video.pause(); if (!grid.firstChild) fill(); }
    grid.hidden = v !== 'grid'; feed.style.visibility = $('#nav').style.visibility = v === 'grid' ? 'hidden' : ''; for (const k in tabs) tabs[k].setAttribute('aria-pressed', k === v);
    const u = new URL(location.href); if (v === 'grid') u.searchParams.set('view', 'grid'); else u.searchParams.delete('view'); history.replaceState(null, '', u);
    if (v === 'grid') { for (const t of grid.children) t.classList.toggle('here', t.dataset.id === cur?.id); $('.here', grid)?.scrollIntoView({ block: 'nearest' }); return; }
    if (c && c !== cur) page(cards.indexOf(c), false); else if (cur) { cur.video.play().catch(() => {}); if (!cur.frame) timer = setTimeout(() => load(cur), 500); }
  }
  function fill() { for (const c of cards) { const b = el('button'), i = el('img'); b.dataset.id = c.id; i.src = `video/${c.dir}/cover.jpg`; i.loading = 'lazy'; i.alt = ''; b.append(i, el('span', '', c.name)); b.onclick = () => show('feed', c); grid.append(b); } }
  tabs.feed.onclick = () => show('feed'); tabs.grid.onclick = () => show('grid'); tabs.feed.setAttribute('aria-pressed', true);

  $('#up').onclick = () => go(-1); $('#down').onclick = () => go(1); $('#up').ariaLabel = tr('Предыдущая игра', 'Previous game'); $('#down').ariaLabel = tr('Следующая игра', 'Next game');
  addEventListener('keydown', (e) => { const d = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key]; if (d && !playing && !dlg.open && !$('#talk').open && view === 'feed') { e.preventDefault(); go(d); } });

  // ---------- поделиться ----------
  let toastT = 0; const toast = (s) => { const t = $('#toast'); t.textContent = s; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2500); };
  async function shareGame(c) {
    const url = `${location.origin}/feed/${c.id}/`;
    if (navigator.share) { try { await navigator.share({ title: c.name, url }); } catch { /* закрыли окно */ } return; }
    try { await navigator.clipboard.writeText(url); toast(tr('Ссылка скопирована', 'Link copied')); return; } catch { /* нет https */ }
    const t = el('textarea'); t.value = url; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); toast(ok ? tr('Ссылка скопирована', 'Link copied') : url);
  }

  // ---------- «Купить игру»: тексты — _studio/tasks/1042-feed-buy-window.md ----------
  const REQUEST = ''; // куда уходит заявка; пусто, пока адрес не утвердил владелец
  const dlg = $('#shop');
  function shop(c, s) {
    stop(); cur?.video.pause(); dlg.textContent = ''; const box = el('form'); box.method = 'dialog';
    const x = icon('x', tr('Закрыть', 'Close'), '<path d="m6 6 12 12M18 6 6 18"/>'); x.value = 'x'; box.append(x);
    if (!s.price) box.append(el('span', 'tag', tr('Пример', 'Example')));
    box.append(el('h2', '', c.name), el('p', '', tr('Вся игра с исходниками. Можно переделать и выпустить как свою.', 'The full game with source code. Change it and release it as your own.')));
    const opt = (v, name, price, what) => { const l = el('label', 'opt'), r = el('input'), d = el('div'); r.type = 'radio'; r.name = 'v'; r.value = v; r.checked = v === 'asis'; const h = el('b', '', name); h.append(el('em', '', price)); d.append(h, el('span', '', what)); l.append(r, d); box.append(l); };
    opt('asis', tr('Как есть', 'As is'), s.price || tr('Цена не утверждена', 'Price not set'), tr('Исходники, графика и звуки игры, инструкция для ИИ-агента, лицензия', 'Source code, game art and sounds, a guide for your AI agent, license'));
    opt('custom', tr('С доработкой', 'Customized'), tr('По смете', 'By quote'), tr('Меняем тему, героя, уровни или добавляем рекламу под вашу задачу', 'We change the theme, hero or levels, or add ads, for your project'));
    const send = el('button', 'send', tr('Заявка', 'Request')); send.value = 'ok'; send.onclick = (e) => { e.preventDefault(); if (REQUEST) { open(`${REQUEST}?text=${encodeURIComponent(`${c.name}: ${new FormData(box).get('v')}`)}`, '_blank', 'noopener'); return; } toast(tr('Черновик: заявка никуда не ушла', 'Draft: the request was not sent')); };
    box.append(send, el('p', 'small', tr('Ответим и пришлём ссылку на оплату. Такую же игру могут купить и другие. Перепродавать исходники нельзя.', 'We’ll reply with a payment link. Others can buy the same game. Reselling the source code is not allowed.')));
    const own = el('a', '', tr('Новая игра с нуля', 'A new game from scratch')); own.href = 'https://crazybloxgames.github.io/custom/' + (ru ? '?lang=ru' : ''); own.target = '_blank'; own.rel = 'noopener'; box.append(own);
    dlg.append(box); dlg.showModal();
  }
  dlg.onclose = () => { if (cur && !playing && !document.hidden) cur.video.play().catch(() => {}); };
  dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };

  // ---------- подсказка: палец и край следующей игры ----------
  let hintT = 0;
  function endHint() { clearTimeout(hintT); hint.hidden = true; posts.classList.remove('peek'); }
  function showHint() { if (playing || dlg.open || $('#talk').open || view === 'grid' || N < 2 || (!loop && cur === cards.at(-1))) return; const h = Q.get('hint') || 'both'; hint.hidden = h === 'peek'; if (h !== 'finger') posts.classList.add('peek'); // ?hint=peek|finger — сравнить варианты
     hintT = setTimeout(endHint, 3050); }
  for (const n of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(n, endHint, { passive: true, capture: true });

  // ---------- звук игр-срезов: они просят звук сообщением sfx; у больших игр звук свой ----------
  const audio = (() => {
    const SETS = { bonk: 3, coin: 3, pickup: 3, star: 3, tap: 3, whoosh: 3, bubble: 8, crack_a: 4, crack_b: 4 }, buf = new Map(); let ctx = null, mus = null, music = null;
    const get = (n) => { if (!buf.has(n)) buf.set(n, fetch(`sfx/${n}.${/^(bubble|film|crack)/.test(n) ? 'wav' : 'mp3'}`).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).catch(() => null)); return buf.get(n); };
    return {
      unlock() { if (!ctx) { ctx = new AudioContext(); mus = ctx.createGain(); mus.gain.value = 0.3; mus.connect(ctx.destination); void ctx.suspend(); } },
      async on(slice, quiet) { if (!slice) return; mus.gain.value = quiet ? 0.03 : 0.3; void ctx.resume(); if (music) return; music = ctx.createBufferSource(); const b = await get('music_1'); if (!b) return; music.buffer = b; music.loop = true; music.connect(mus); music.start(); },
      off() { void ctx?.suspend(); },
      async sfx(m) {
        const n = String(m.name), b = await get(SETS[n] ? `${n}${/^crack/.test(n) ? '' : '_'}${1 + Math.floor(Math.random() * SETS[n])}` : n); if (!b || !playing) return;
        const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = m.rate || 1; g.gain.value = Math.min(1.5, m.vol ?? 1) * 0.9; s.connect(g).connect(ctx.destination); s.start(m.delay ? ctx.currentTime + m.delay : 0);
      },
      state: () => ctx?.state || 'none',
    };
  })();

  // ---------- лайки и комментарии: сервер feed-comments, входа нет. Комментарий видят все после проверки, автор — сразу ----------
  const social = (() => {
    if (!API) return null; const box = $('#talk'), list = $('.list', box), form = $('form', box), note = $('p', form), get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* не сохранится */ } };
    let uid = get('feed-uid', ''), liked = new Set(get('feed-likes', [])), nums = {}, at = null; if (!/^[a-f0-9]{32}$/.test(uid)) { uid = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join(''); put('feed-uid', uid); }
    const post = async (p, b) => { const r = await fetch(API + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid, ...b }) }); return r.json(); }, short = (n) => (n > 999 ? `${(n / 1000).toFixed(1).replace('.0', '')}K` : n || '');
    const draw = (c) => { const n = nums[c.id] || { c: 0, l: 0 }; c.likeN.textContent = short(n.l); c.sayN.textContent = short(n.c); c.like.classList.toggle('on', liked.has(c.id)); c.like.setAttribute('aria-pressed', liked.has(c.id)); };
    const load = () => fetch(`${API}/counts`).then((r) => r.json()).then((j) => { if (!j.error) nums = j; for (const c of cards) draw(c); }).catch(() => {}); for (const c of cards) draw(c); void load();
    async function like(c) { const on = !liked.has(c.id), n = (nums[c.id] ||= { c: 0, l: 0 }); if (on) liked.add(c.id); else liked.delete(c.id); n.l = Math.max(0, n.l + (on ? 1 : -1)); draw(c); put('feed-likes', [...liked]); try { const r = await post('/like', { game: c.id, on }); if ('likes' in r) { n.l = r.likes; draw(c); } } catch { /* счётчик обновится при следующем входе */ } }
    const ago = (t) => { const m = Math.max(0, Math.round((Date.now() - t) / 6e4)); return m < 1 ? tr('сейчас', 'now') : m < 60 ? tr(`${m} мин`, `${m}m`) : m < 1440 ? tr(`${Math.floor(m / 60)} ч`, `${Math.floor(m / 60)}h`) : tr(`${Math.floor(m / 1440)} дн`, `${Math.floor(m / 1440)}d`); };
    const HUE = ['#ff6b81', '#ffa94d', '#ffd43b', '#51cf66', '#38d9c9', '#4dabf7', '#9775fa', '#f783ac'], any = (a) => a[Math.floor(Math.random() * a.length)];
    function row(x) {
      const r = el('article', x.owner ? 'team' : ''), ava = x.owner ? el('img', 'ava') : el('i', 'ava', [...x.name][0].toUpperCase()), d = el('div'), h = el('div', 'by'); if (x.owner) { ava.src = 'logo.webp'; ava.alt = ''; } else ava.style.background = HUE[[...x.name].reduce((s, ch) => s + ch.codePointAt(0), 0) % HUE.length];
      h.append(el('b', '', x.name), el('time', '', ago(x.at))); d.append(h, el('p', '', x.text)); if (x.wait) d.append(el('small', '', tr('Видно только тебе, пока не проверим', 'Only you can see this until we check it')));
      if (x.mine) { const b = el('button', 'del', tr('Удалить', 'Delete')); b.onclick = async () => { b.disabled = true; try { await post('/delete', { id: x.id }); await fill(); void load(); } catch { b.disabled = false; } }; d.append(b); } r.append(ava, d); return r;
    }
    async function fill() {
      const c = at; try { const j = await post('/list', { game: c.id }); if (at !== c) return; if (!j.items) throw 0; const top = j.items.filter((x) => !x.parent), out = []; for (const t of top) { out.push(row(t)); for (const a of j.items.filter((x) => x.parent === t.id).reverse()) out.push(row(a)); }
        list.replaceChildren(...(out.length ? out : [el('p', 'none', tr('Пока никто не написал. Будь первым!', 'No comments yet. Be the first!'))]));
      } catch { if (at === c) list.replaceChildren(el('p', 'none', tr('Не получилось загрузить. Попробуй позже.', 'Could not load. Try again later.'))); }
    }
    const grow = () => { const t = form.text; t.style.height = 'auto'; t.style.height = `${Math.min(110, t.scrollHeight)}px`; $('.send', form).disabled = !t.value.trim(); };
    function open(c) { if (playing) stop(); endHint(); at = c; $('header b', box).textContent = c.name; note.textContent = tr('Не пиши телефон, адрес и настоящую фамилию.', 'Do not share your phone, address or full name.'); note.className = ''; form.name.value = get('feed-name', '') || `${any(tr(['Быстрый', 'Ловкий', 'Весёлый', 'Хитрый', 'Сонный'], ['Speedy', 'Lucky', 'Happy', 'Sneaky', 'Sleepy']))} ${any(tr(['Кот', 'Блок', 'Енот', 'Пингвин', 'Лис'], ['Cat', 'Block', 'Raccoon', 'Penguin', 'Fox']))} ${10 + Math.floor(Math.random() * 90)}`; list.replaceChildren(el('p', 'none', '…')); grow(); box.showModal(); list.focus({ preventScroll: true }); void fill(); }
    const WHY = { rude: tr('Без грубостей, пожалуйста.', 'Please keep it friendly.'), link: tr('Ссылки в комментариях нельзя.', 'Links are not allowed.'), contact: tr('Телефоны, почту и ники писать нельзя.', 'No phones, emails or usernames.'), often: tr('Слишком часто. Попробуй через 10 минут.', 'Too many. Try again in 10 minutes.'), twice: tr('Ты это уже писал.', 'You already wrote that.'), name: tr('Выбери другое имя.', 'Pick another name.'), spam: tr('Похоже на спам, напиши иначе.', 'Looks like spam, try other words.'), long: tr('Слишком длинно.', 'Too long.'), empty: tr('Напиши имя и текст.', 'Add a name and a message.') };
    form.onsubmit = async (e) => {
      e.preventDefault(); const b = $('.send', form); if (b.disabled) return; b.disabled = true; const c = at; let bad = ''; try { const r = await post('/add', { game: c.id, name: form.name.value, text: form.text.value, site: form.site.value }); if (!r.ok) bad = WHY[r.error] || tr('Не отправилось. Попробуй ещё раз.', 'Not sent. Try again.'); } catch { bad = tr('Нет связи. Попробуй ещё раз.', 'No connection. Try again.'); }
      if (bad) { note.textContent = bad; note.className = 'bad'; b.disabled = false; return; } put('feed-name', form.name.value.trim()); form.text.value = ''; grow(); note.className = 'ok'; note.textContent = tr('Отправлено. Покажем всем после проверки.', 'Sent. Everyone will see it after a check.'); await fill(); list.scrollTop = 0;
    };
    form.text.oninput = grow; form.text.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey && !matchMedia('(pointer:coarse)').matches) { e.preventDefault(); form.requestSubmit(); } };
    form.name.placeholder = form.name.ariaLabel = tr('Имя', 'Name'); form.text.placeholder = form.text.ariaLabel = tr('Комментарий', 'Comment'); $('a', form).textContent = tr('Что мы храним', 'What we store'); $('.send', form).ariaLabel = tr('Отправить', 'Send'); $('.x', box).ariaLabel = tr('Закрыть', 'Close'); $('.x', box).onclick = () => box.close(); box.onclick = (e) => { if (e.target === box) box.close(); }; box.onclose = () => { at = null; };
    return { like, open };
  })();

  // ---------- музыка страницы: играет, пока листаешь; в игре молчит. Браузер разрешает звук только после первого нажатия ----------
  const lounge = (() => {
    const T = [['velvet', 'Velvet Midnight'], ['after-hours', 'After Hours'], ['lofi', tr('Лоу-фай', 'Lo-fi')], ['tindly', 'Tindly'], ['lounge', tr('Лаунж', 'Lounge')], ['evening', tr('Вечер', 'Evening')]];
    const bar = $('#bar'), title = $('#track em'), pp = $('#pp'), a = new Audio(); a.preload = 'none'; let n = 0, on = true, ctx = null, gain = null, t = 0, armed = false;
    try { const v = JSON.parse(localStorage.getItem('feed-music')); if (v && typeof v === 'object') { n = Math.max(0, T.findIndex((x) => x[0] === v.track)); on = v.on !== false; } } catch { /* хранилище закрыто */ }
    const want = () => on && armed && !playing && !document.hidden, save = () => { try { localStorage.setItem('feed-music', JSON.stringify({ track: T[n][0], on })); } catch { /* не сохранится */ } };
    function draw() { title.textContent = T[n][1]; bar.classList.toggle('playing', want()); pp.ariaLabel = pp.title = want() ? tr('Выключить музыку', 'Pause music') : tr('Включить музыку', 'Play music'); }
    function sync() {
      $('#wall').classList.toggle('still', !!playing); draw(); clearTimeout(t); if (!ctx) return; const go = want(), now = ctx.currentTime; gain.gain.cancelScheduledValues(now); gain.gain.setTargetAtTime(go ? 0.55 : 0, now, go ? 0.5 : 0.08);
      if (go) { const src = `music/${T[n][0]}.mp3`; if (a.getAttribute('src') !== src) a.src = src; void ctx.resume(); a.play().catch((e) => { if (e.name === 'NotAllowedError') { armed = false; draw(); } }); } else if (document.hidden) a.pause(); else t = setTimeout(() => { if (!want()) a.pause(); }, 400);
    }
    // iPhone не даёт менять громкость у <audio>, поэтому звук идёт через Web Audio
    function arm() { if (!ctx) { ctx = new AudioContext(); gain = ctx.createGain(); gain.gain.value = 0; ctx.createMediaElementSource(a).connect(gain).connect(ctx.destination); } armed = true; }
    const wake = (e) => { if (on && !playing && !armed && !(e.target.closest && e.target.closest('#player'))) { arm(); sync(); } };
    for (const e of ['pointerup', 'touchend', 'keydown', 'click']) addEventListener(e, wake, { passive: true });
    function step(d) { n = (n + d + T.length) % T.length; on = true; save(); arm(); sync(); if (getComputedStyle($('#track')).display === 'none') toast(T[n][1]); }
    pp.onclick = () => { on = !want(); save(); arm(); if (on && playing) stop(); sync(); };
    $('#prev').onclick = () => { if (playing) stop(); step(-1); }; $('#nextT').onclick = () => { if (playing) stop(); step(1); }; $('#prev').ariaLabel = $('#prev').title = tr('Предыдущий трек', 'Previous track'); $('#nextT').ariaLabel = $('#nextT').title = tr('Следующий трек', 'Next track'); $('#home').ariaLabel = tr('На сайт CrazyBlox', 'CrazyBlox site');
    a.onended = () => { n = (n + 1) % T.length; save(); sync(); }; draw();
    return { sync, state: () => `${a.paused ? 'stop' : 'play'}:${T[n][0]}:${gain ? gain.gain.value.toFixed(2) : 0}:${a.currentTime.toFixed(1)}` };
  })();

  const first = cards.find((c) => c.id === Q.get('game')) || cards[0]; page(cards.indexOf(first), false); if (Q.get('view') === 'grid') show('grid'); hintT = setTimeout(showHint, 2500);
  window.__site = { cards, go, start: () => start(cur), stop, page, audio: audio.state, music: lounge.state, get cur() { return cur.id; }, get playing() { return playing?.id || null; } }; // для проверки
})();
