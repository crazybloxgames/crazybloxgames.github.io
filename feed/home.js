// Блок ленты на главной: игры сменяются сами или листаются стрелками и свайпом вбок; прокрутка вниз всегда ведёт дальше по сайту.
// Состав — список ниже (id и dir как в games.js ленты). Нажатие открывает ленту на показанной игре.
(() => {
  const G = [
    ['doll-revenge', 'doll-revenge', 'Doll’s Revenge', '#C0392B'],
    ['egg-tsunami-escape', 'egg-demo', 'Egg Tsunami Escape', '#1F8FE0'],
    ['hover-racer', 'hover-racer', 'Neon Hover Racer', '#8E44EC'],
    ['raft-run', 'raft-run', 'Raft Runner', '#1FA7A0'],
    ['meow-choir', 'meow-choir', 'Meow Choir', '#D6409F'],
    ['paper-plane-rings', 'plane-demo', 'Paper Plane Rings', '#3BA55D'],
    ['speed-gates-racing', 'gate-racer', 'Speed Gates Racing', '#2E6BE0'],
    ['asmr-keys', 'asmr-keys', 'Keyboard Crew', '#E0912F'],
    ['santa-sled-rush', 'santa-demo', 'Santa Sled Rush', '#3E7BE0'],
    ['obby-prison-escape', 'prison-demo', 'Obby Prison Escape', '#D9772B'],
  ];
  const box = document.querySelector('.ft'); if (!box) return; const base = 'feed/', win = box.querySelector('.ft-win'), cap = box.querySelector('.ft-cap span'), phone = box.querySelector('.ft-phone'), links = [phone, box.querySelector('.btn.go')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData, N = G.length; let i = 0, now = null, seen = false, timer = 0, busy = false, drag = null, moved = false;
  function slide(n) { const s = document.createElement('span'), p = new Image(); p.src = `${base}video/${G[n][1]}/cover.jpg`; p.alt = ''; p.draggable = false; s.append(p); if (!calm) { const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.src = `${base}video/${G[n][1]}/trailer.mp4`; s.append(v); } return s; }
  const video = () => now?.querySelector('video');
  function name() { const g = G[i]; cap.textContent = g[2]; box.style.setProperty('--tint', g[3]); for (const a of links) a.href = `${base}?game=${g[0]}`; phone.setAttribute('aria-label', `Play ${g[2]} in the feed`); }
  function run(ms = 4500) { clearTimeout(timer); if (!seen || document.hidden) { video()?.pause(); return; } if (!now) { now = slide(i); win.replaceChildren(now); } video()?.play().catch(() => {}); if (!calm) timer = setTimeout(() => go(1), ms); }
  function go(d, ms) {
    if (busy || !now) return; busy = true; clearTimeout(timer); const old = now; i = (i + d + N) % N; now = slide(i); now.className = d > 0 ? 'right' : 'left'; win.append(now); name(); const p = now.querySelector('img');
    const move = () => { void now.offsetWidth; now.className = 'move'; old.classList.add('move', d > 0 ? 'left' : 'right'); old.style.transform = ''; setTimeout(() => { const v = old.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } old.remove(); busy = false; }, calm ? 0 : 380); run(ms); };
    Promise.race([p.decode ? p.decode().catch(() => {}) : null, new Promise((r) => setTimeout(r, 700))]).then(move);
  }
  box.querySelector('.ft-prev').onclick = () => go(-1, 9000); box.querySelector('.ft-next').onclick = () => go(1, 9000);
  phone.draggable = false; phone.addEventListener('dragstart', (e) => e.preventDefault());
  phone.addEventListener('pointerdown', (e) => { if (e.button || busy || !now) return; drag = { x: e.clientX, id: e.pointerId }; moved = false; });
  addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; const x = e.clientX - drag.x; if (Math.abs(x) > 8) { moved = true; clearTimeout(timer); } if (moved && now) { now.className = ''; now.style.transform = `translateX(${x}px)`; } });
  const end = (e) => { if (!drag || e.pointerId !== drag.id) return; const x = e.clientX - drag.x; drag = null; if (!moved) return; if (e.type === 'pointerup' && Math.abs(x) > 40) go(x < 0 ? 1 : -1, 9000); else { now.className = 'move'; now.style.transform = ''; run(); } };
  addEventListener('pointerup', end); addEventListener('pointercancel', end); phone.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } });
  name(); new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; run(); }, { threshold: 0.35 }).observe(box); document.addEventListener('visibilitychange', () => run());
})();
