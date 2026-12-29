// Мини-движок для игр ленты v2 (#933): канвас 540×960, ввод, состояния, счёт, связь с лентой.
// Параметры URL: ?autoplay=1 (бот), ?capture=1 (кадры по __step для записи трейлера), ?lang=ru|en (вне ленты).
//
// Игра ↔ лента (postMessage). Playgama Bridge, звук, сейвы и реклама живут только в ленте.
//   игра → лента: hello · ready · sfx{name,rate,vol,delay} · vibe{ms} · over{score,best,newBest,win,title,time,coins,canRevive,next} · save{data} · back · pause · stat{…}
//   лента → игра: init{lang,best,data,skin} · play · pause · resume · restart · revive · lang{lang} · skin{skin} · debug{cmd}
(function () {
  'use strict';
  const W = 540, H = 960;
  const Q = new URLSearchParams(location.search);
  const AUTO = Q.get('autoplay') === '1';
  const CAPTURE = Q.get('capture') === '1';
  const EMBED = parent !== window && !CAPTURE;
  const C = {
    red: '#FF3B3B', orange: '#FF9F1C', yellow: '#FFD60A', green: '#2ED573', blue: '#2F9BFF',
    purple: '#8E5BFF', brick: '#B5654A', base: '#6BE33B', sky: '#7CC8FF', white: '#FFFFFF', dark: '#1D2440',
  };
  const BRIGHT = [C.red, C.orange, C.yellow, C.green, C.blue, C.purple];
  const LIB = new URL('lib/', document.currentScript.src).href;
  let lang = Q.get('lang') || (/^ru/i.test(navigator.language) ? 'ru' : 'en');
  const L = (ru, en) => (lang === 'ru' ? ru : en);
  const tr = (v) => (v && typeof v === 'object' ? (lang === 'ru' ? v.ru : v.en) : v);

  function shade(hex, k) {
    if (hex[0] !== '#') return hex;
    const n = parseInt(hex.slice(1), 16);
    const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = (v) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
    return '#' + ((1 << 24) | (f(r) << 16) | (f(g) << 8) | f(b)).toString(16).slice(1);
  }

  const css = document.createElement('style');
  css.textContent = `@font-face{font-family:Rubik;font-weight:300 900;src:url(${LIB}rubik-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:Rubik;font-weight:300 900;src:url(${LIB}rubik-latin.woff2) format('woff2')}
html,body{margin:0;height:100%;overflow:hidden;background:#0b0d1a;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
canvas{display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:none;outline:none}`;
  document.head.appendChild(css);
  const cv = document.createElement('canvas');
  cv.style.zIndex = '2';
  document.body.appendChild(cv);
  const g = cv.getContext('2d');
  let scale = 1, ox = 0, oy = 0;

  function resize() {
    if (CAPTURE) {
      cv.width = W; cv.height = H; scale = 1; ox = 0; oy = 0;
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
    } else {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(innerWidth * dpr)); cv.height = Math.max(1, Math.round(innerHeight * dpr));
      scale = Math.min(cv.width / W, cv.height / H);
      // по ширине — по центру, по высоте — прижато к низу: лишнее место уходит в небо сверху
      ox = (cv.width - W * scale) / 2; oy = cv.height - H * scale;
    }
    if (K.layer3d) K.layer3d.resize(CAPTURE ? W : innerWidth, CAPTURE ? H : innerHeight);
  }

  // ---------- ввод ----------
  // taps — нажатия за кадр; swipe — направление за кадр; dx — сдвиг пальца за кадр (вирт. px)
  const inp = { down: false, x: W / 2, y: H / 2, dx: 0, taps: [], left: false, right: false, up: false, dn: false, swipe: null, released: null };
  let ptStart = null, swiped = false, pid = null; // pid — главный палец; второй палец даёт только нажатие (кнопка «Прыжок»)
  function toV(e) {
    const r = cv.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width * cv.width, py = (e.clientY - r.top) / r.height * cv.height;
    return { x: (px - ox) / scale, y: (py - oy) / scale };
  }
  cv.addEventListener('pointerdown', (e) => {
    if (AUTO || paused) return;
    const p = toV(e);
    if (inp.down && pid !== null && e.pointerId !== pid) { inp.taps.push(p); return; }
    pid = e.pointerId; inp.down = true; inp.x = p.x; inp.y = p.y;
    ptStart = p; swiped = false;
    if (!onTap()) inp.taps.push(p);
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
  });
  addEventListener('pointermove', (e) => {
    if (AUTO || paused || (inp.down && pid !== null && e.pointerId !== pid)) return;
    const p = toV(e);
    if (inp.down) inp.dx += p.x - inp.x;
    if (inp.down || e.pointerType === 'mouse') { inp.x = p.x; inp.y = p.y; }
    if (!inp.down || !ptStart || swiped) return;
    const dx = p.x - ptStart.x, dy = p.y - ptStart.y;
    if (Math.hypot(dx, dy) > 32) { swiped = true; inp.swipe = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'); onSwipe(); }
  });
  const up = (e) => { if (pid !== null && e.pointerId !== pid) return; pid = null; if (inp.down) inp.released = { x: inp.x, y: inp.y, swiped }; inp.down = false; ptStart = null; };
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  addEventListener('contextmenu', (e) => e.preventDefault());
  const KEYMAP = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd', KeyA: 'l', KeyD: 'r', KeyW: 'u', KeyS: 'd' };
  addEventListener('keydown', (e) => {
    if (e.code === 'Escape' || e.code === 'KeyP') { post({ type: 'pause' }); return; }
    const d = KEYMAP[e.code];
    if (!d && e.code !== 'Space' && e.code !== 'Enter') return;
    e.preventDefault();
    if (AUTO || e.repeat || paused) return;
    if (d === 'l') inp.left = true;
    if (d === 'r') inp.right = true;
    if (d === 'u') inp.up = true;
    if (d === 'd') inp.dn = true;
    if (d) { inp.swipe = d; onSwipe(); }
    if (e.code === 'Space' || e.code === 'Enter') inp.jump = true;
    if (e.code === 'Space' || e.code === 'Enter' || d === 'u') { if (!onTap()) inp.taps.push({ x: inp.x, y: inp.y, key: true }); }
  });
  function clearKeys() { inp.left = inp.right = inp.up = inp.dn = inp.down = false; pid = null; }
  addEventListener('keyup', (e) => {
    const d = KEYMAP[e.code];
    if (d === 'l') inp.left = false;
    if (d === 'r') inp.right = false;
    if (d === 'u') inp.up = false;
    if (d === 'd') inp.dn = false;
  });
  addEventListener('blur', clearKeys);

  // ---------- связь с лентой ----------
  function post(m) { if (parent !== window) parent.postMessage(Object.assign({ src: 'game-feed' }, m), '*'); }
  let paused = false, onInit = null;
  addEventListener('message', (e) => {
    if (e.source !== parent) return;
    const m = e.data || {};
    if (m.type === 'init') {
      lang = m.lang || lang; K.best = Number(m.best) || 0; K.data = m.data || {}; if (m.skin) K.skin = m.skin;
      if (onInit) { onInit(); onInit = null; }
    }
    if (m.type === 'pause') { paused = true; clearKeys(); }
    if (m.type === 'resume') { paused = false; last = performance.now(); }
    if (m.type === 'play') { paused = false; last = performance.now(); if (K.state === 'title' || K.state === 'over') toWait(); }
    if (m.type === 'restart') { paused = false; last = performance.now(); if (K.game.waitTap) toWait(); else start(); }
    if (m.type === 'revive') { paused = false; last = performance.now(); revive(); }
    if (m.type === 'lang') { lang = m.lang; if (K.game && K.game.relang) K.game.relang(); }
    if (m.type === 'skin') { K.skin = m.skin; if (K.game && K.game.reskin) K.game.reskin(); }
    if (m.type === 'debug') {
      if (m.cmd === 'win' && K.state === 'play') { if (K.game.cheat) K.game.cheat(); else { K.score += 10; K.over({ win: true }); } }
      if (m.cmd === 'lose' && K.state === 'play') { K.score = Math.max(1, K.score); K.over(); }
    }
  });

  // ---------- картинки ----------
  const imgs = {};
  function icon(name) {
    if (!imgs[name]) { const i = new Image(); i.src = LIB + 'icons/' + name + '.svg'; imgs[name] = i; }
    return imgs[name];
  }

  // ---------- состояние ----------
  let freeze = 0, sfxAt = {}, revived = false;
  const K = {
    W, H, C, BRIGHT, g, shade, AUTO, CAPTURE, EMBED, inp, L, tr, LIB,
    get lang() { return lang; },
    get paused() { return paused; }, toV, // для игр со своим мультитачем (bubbles)
    skin: { id: 'base', head: '#FFD60A', shirt: '#2F9BFF', pants: '#1F4FB8', hat: '' },
    state: 'loading', score: 0, best: 0, data: {}, t: 0, stateT: 0, runT: 0, invul: 0, game: null, layer3d: null,
    rand: (a, b) => a + Math.random() * (b - a),
    irand: (a, b) => Math.floor(a + Math.random() * (b - a + 1)),
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    lerp: (a, b, k) => a + (b - a) * k,
    // звук играет лента: один AudioContext на всю страницу, замолкает вместе с ней
    sfx(name, o) {
      const now = K.t; if (now - (sfxAt[name] ?? -1) < (o && o.gap !== undefined ? o.gap : 0.045)) return; sfxAt[name] = now;
      post({ type: 'sfx', name, rate: o && o.rate, vol: o && o.vol, delay: o && o.delay });
    },
    vibe(ms) { post({ type: 'vibe', ms }); }, // вибрирует лента, если включено в паузе
    freeze(sec) { freeze = Math.max(freeze, sec); },
    save(patch) { Object.assign(K.data, patch); if (EMBED) post({ type: 'save', data: K.data }); else try { localStorage.setItem('gf_data_' + K.game.id, JSON.stringify(K.data)); } catch (_) {} },
    // o: {win, title:{ru,en}, next:true — «Дальше» вместо «Ещё раз»}
    over(o = {}) {
      if (K.state !== 'play') return;
      K.state = 'over'; K.stateT = 0; if (!o.win) K.shake(14);
      const newBest = K.game.lowBest ? K.score > 0 && (!K.best || K.score < K.best) : K.score > K.best; // lowBest — рекорд по времени, меньше лучше
      if (newBest) { K.best = K.score; if (!EMBED) try { localStorage.setItem('gf_best_' + K.game.id, K.best); } catch (_) {} }
      K.lastWin = !!o.win;
      if (!o.silent) K.sfx(o.win ? 'win' : 'lose', { vol: 0.8 });
      post({ type: 'over', score: K.score, best: K.best, newBest, win: !!o.win, title: tr(o.title) || '', next: !!o.next, time: K.runT, coins: o.coins || 0, canRevive: !o.win && !revived && !!K.game.revive });
    },
    // блок со студами
    block(x, y, w, h, col, studs = true, r = 6) {
      g.fillStyle = shade(col, -0.28);
      rr(x, y + 4, w, h - 4, r); g.fill();
      g.fillStyle = col;
      rr(x, y, w, h - 6, r); g.fill();
      g.fillStyle = shade(col, 0.22);
      rr(x + 3, y + 3, w - 6, Math.min(6, h / 4), 3); g.fill();
      if (studs && w >= 24 && h >= 20) {
        const n = Math.max(1, Math.floor(w / 28)), step = w / n, sr = Math.min(8, step * 0.26, h * 0.22);
        for (let i = 0; i < n; i++) {
          const cx = x + step * (i + 0.5), cy = y + Math.min(h * 0.45, 16);
          g.fillStyle = shade(col, -0.18); g.beginPath(); g.arc(cx, cy + 2, sr, 0, 7); g.fill();
          g.fillStyle = shade(col, 0.12); g.beginPath(); g.arc(cx, cy, sr, 0, 7); g.fill();
        }
      }
    },
    text(s, x, y, size, col = C.white, align = 'center', stroke = C.dark, maxW = 0) {
      s = String(s);
      g.font = '900 ' + size + 'px Rubik, Arial, sans-serif';
      if (maxW) { const w = g.measureText(s).width; if (w > maxW) { size *= maxW / w; g.font = '900 ' + size + 'px Rubik, Arial, sans-serif'; } }
      g.textAlign = align; g.textBaseline = 'middle';
      if (stroke) { g.lineJoin = 'round'; g.lineWidth = Math.max(3, size / 6); g.strokeStyle = stroke; g.strokeText(s, x, y); }
      g.fillStyle = col; g.fillText(s, x, y);
    },
    icon(name, x, y, size) { const i = icon(name); if (i.complete && i.naturalWidth) g.drawImage(i, x - size / 2, y - size / 2, size, size); },
    // кнопка на канвасе: рисует и возвращает true, если по ней нажали в этом кадре (звать из draw)
    btn(x, y, w, h, col, label, o = {}) {
      K.block(x, y, w, h, o.off ? '#5A6080' : col, false, 18);
      if (label) K.text(label, x + w / 2 + (o.icon ? 16 : 0), y + h / 2 - 2, o.size || 30, C.white, 'center', C.dark, w - 24 - (o.icon ? 36 : 0));
      if (o.icon) K.icon(o.icon, x + 34, y + h / 2 - 2, 38);
      btns.push({ x, y, w, h, id: o.id ?? label, off: o.off });
    },
    pressed: null,
    rr, shakeV: 0,
    shake(n) { K.shakeV = Math.max(K.shakeV, n); },
    parts: [],
    burst(x, y, col, n = 12, sp = 320) {
      if (K.parts.length > 260) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, v = sp * (0.4 + Math.random() * 0.8);
        K.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, life: 0.6 + Math.random() * 0.4, col, s: 6 + Math.random() * 8 });
      }
    },
    confetti() { for (let i = 0; i < 70; i++) K.parts.push({ x: K.rand(0, W), y: K.rand(-200, 100), vx: K.rand(-60, 60), vy: K.rand(100, 300), life: K.rand(1.2, 2.4), col: K.pick(BRIGHT), s: K.rand(8, 16) }); },
    floatText(s, x, y, col = C.yellow, size = 34) { K.parts.push({ x, y, vx: 0, vy: -120, life: 0.8, col, txt: s, s: size }); },
    // полоса прогресса уровня вверху
    bar(p, y = 128, col = C.green) {
      g.fillStyle = 'rgba(20,24,50,.55)'; rr(130, y, W - 260, 18, 9); g.fill();
      g.fillStyle = col; rr(133, y + 3, Math.max(12, (W - 266) * K.clamp(p, 0, 1)), 12, 6); g.fill();
    },
  };
  let btns = [], prevBtns = [];
  function rr(x, y, w, h, r) {
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h);
  }

  // true — нажатие ушло на старт/рестарт, в игру не передаём (кроме игр «тап = действие»)
  function onTap() {
    if (K.state === 'title' && !EMBED) { start(); return !K.game.waitTap; }
    if (K.state === 'wait') { begin(); return !K.game.waitTap; }
    if (K.state === 'over' && K.stateT > 0.6 && !EMBED) { start(); return !K.game.waitTap; }
    return false;
  }
  function onSwipe() { if (K.state === 'wait') { const s = inp.swipe; begin(); inp.swipe = s; } }
  function toWait() { K.game.reset(); K.score = 0; K.runT = 0; K.parts = []; revived = false; K.state = 'wait'; K.stateT = 0; }
  function begin() { K.state = 'play'; K.stateT = 0; inp.taps.length = 0; inp.dx = 0; post({ type: 'started' }); }
  function start() {
    toWait(); begin(); inp.swipe = null;
  }
  function revive() {
    if (K.state !== 'over' || !K.game.revive) return;
    revived = true; K.state = 'play'; K.stateT = 0; K.invul = 2; inp.taps.length = 0; inp.swipe = null;
    K.game.revive(); post({ type: 'started' });
  }

  function drawBg() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (K.layer3d) { g.clearRect(0, 0, cv.width, cv.height); return; }
    const bg = K.game.bg || [C.sky, '#CDEBFF'];
    const gr = g.createLinearGradient(0, 0, 0, cv.height);
    gr.addColorStop(0, bg[0]); gr.addColorStop(1, bg[1] || bg[0]);
    g.fillStyle = gr; g.fillRect(0, 0, cv.width, cv.height);
  }

  function hand(kind) {
    const t = K.stateT, y0 = H * 0.7; let x = W / 2, y = y0, s = 96;
    if (kind === 'tap') s *= 1 - 0.18 * Math.max(0, Math.sin(t * 6));
    else if (kind === 'up') y = y0 - 90 * ((t * 0.8) % 1);
    else x = W / 2 + Math.sin(t * 2.6) * 130;
    K.icon('hand', x + 14, y + 30, s);
  }

  function frame(dt) {
    K.t += dt; K.stateT += dt;
    if (freeze > 0) { freeze -= dt; dt *= 0.05; }
    const game = K.game;
    K.pressed = null;
    if (prevBtns.length && inp.taps.length) {
      inp.taps = inp.taps.filter((t) => { const b = prevBtns.find((q) => t.x >= q.x && t.x <= q.x + q.w && t.y >= q.y && t.y <= q.y + q.h); if (b) { if (!b.off) K.pressed = b.id; return false; } return true; });
    }
    if (K.state === 'play') {
      K.runT += dt; K.invul = Math.max(0, K.invul - dt);
      if (AUTO && game.ai) game.ai(inp, dt);
      game.update(dt, inp);
    } else {
      if (game.idle) game.idle(dt);
      if (AUTO && ((K.state === 'title' && K.stateT > 0.5) || K.state === 'wait' || (K.state === 'over' && K.stateT > 1.3 && !EMBED))) start();
    }
    inp.taps.length = 0; inp.swipe = null; inp.dx = 0; inp.released = null; inp.jump = false;
    for (const p of K.parts) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; if (!p.txt) p.vy += 900 * dt; }
    K.parts = K.parts.filter((p) => p.life > 0);
    K.shakeV *= Math.pow(0.002, dt);

    drawBg();
    if (K.layer3d) K.layer3d.render(dt);
    const sx = (Math.random() - 0.5) * K.shakeV, sy = (Math.random() - 0.5) * K.shakeV;
    g.setTransform(scale, 0, 0, scale, ox + sx * scale, oy + sy * scale);
    prevBtns = btns; btns = [];
    if (K.state === 'loading') return;
    game.draw(g);
    for (const p of K.parts) {
      g.globalAlpha = Math.min(1, p.life * 2);
      if (p.txt) K.text(p.txt, p.x, p.y, p.s || 34, p.col);
      else { g.fillStyle = p.col; g.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
    }
    g.globalAlpha = 1;
    if (K.state === 'play' && !game.noHud) K.text(String(K.score), W / 2, 80, 64);
    if (K.state === 'wait') {
      const pulse = 1 + Math.sin(K.t * 5) * 0.04;
      if (game.hint) K.text(tr(game.hint), W / 2, H * 0.84, 32 * pulse, C.white, 'center', C.dark, W - 50);
      hand(game.gesture || 'tap');
    }
    if (EMBED) return;
    if (K.state === 'title') {
      dim(0.45);
      K.text(tr(game.title), W / 2, H * 0.34, 54, C.yellow, 'center', C.dark, W - 40);
      if (game.hint) K.text(tr(game.hint), W / 2, H * 0.44, 26, C.white, 'center', C.dark, W - 40);
      K.text(L('Тап — старт', 'Tap to start'), W / 2, H * 0.58, 40, C.green);
    }
    if (K.state === 'over') {
      dim(0.5);
      K.text(K.lastWin ? L('Победа!', 'You win!') : L('Конец!', 'Game over'), W / 2, H * 0.32, 60, K.lastWin ? C.green : C.red);
      K.text(L('Счёт: ', 'Score: ') + K.score, W / 2, H * 0.43, 44);
      if (K.stateT > 0.6) K.text(L('Тап — ещё раз', 'Tap to retry'), W / 2, H * 0.62, 38, C.green);
    }
  }

  function dim(a) {
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = 'rgba(20,24,50,' + a + ')'; g.fillRect(0, 0, cv.width, cv.height);
    g.restore();
  }
  K.dim = dim;
  // мировые координаты 3D → вирт. координаты 540×960 (для всплывающих цифр); nx,ny — 0..1 экрана
  K.fromScreen = (nx, ny) => ({ x: (nx * cv.width - ox) / scale, y: (ny * cv.height - oy) / scale });
  // прямоугольник всего экрана в вирт. координатах
  K.view = () => ({ x: -ox / scale, y: -oy / scale, w: cv.width / scale, h: cv.height / scale });

  let last = performance.now();
  function loop(now) {
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
    if (!paused) frame(dt);
    requestAnimationFrame(loop);
  }

  addEventListener('resize', () => { resize(); if (paused && K.state !== 'loading') frame(0); });

  K.run = async function (game) {
    K.game = game;
    if (EMBED) {
      await new Promise((res) => { onInit = res; post({ type: 'hello', id: game.id }); setTimeout(res, 1500); });
    } else {
      try { K.best = parseInt(localStorage.getItem('gf_best_' + game.id) || '0', 10) || 0; K.data = JSON.parse(localStorage.getItem('gf_data_' + game.id) || '{}'); } catch (_) {}
      if (CAPTURE) K.data = {};
    }
    icon('hand');
    try { await Promise.race([Promise.all([document.fonts.load('900 40px Rubik', 'Аа'), document.fonts.load('900 40px Rubik', 'Aa1')]), new Promise((r) => setTimeout(r, 2500))]); } catch (_) {}
    if (game.load) await game.load();
    resize();
    game.reset();
    K.state = 'title'; K.stateT = 0;
    if (EMBED) { paused = true; frame(0); }
    post({ type: 'ready', id: game.id });
    if (CAPTURE) {
      // Запись трейлера: время двигает скрипт, а не rAF.
      window.__step = (dt) => frame(dt);
      const mix = document.createElement('canvas'); mix.width = W; mix.height = H; const mg = mix.getContext('2d');
      window.__frame = (q) => {
        if (!K.layer3d) return cv.toDataURL('image/jpeg', q || 0.9);
        mg.drawImage(K.layer3d.canvas, 0, 0, W, H); mg.drawImage(cv, 0, 0);
        return mix.toDataURL('image/jpeg', q || 0.9);
      };
      return;
    }
    last = performance.now();
    requestAnimationFrame(loop);
  };
  window.Kit = K;
  window.__kit = K;
})();
