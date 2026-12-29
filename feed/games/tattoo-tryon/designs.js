// Трафареты, нарисованные кодом: чёрные линии и серые тени на белом, как у картинок льва.
const TAU = Math.PI * 2;
function sheet(w, h) { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#000'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; return [c, g]; }
const circle = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); };
// лепесток от радиуса r0 до r1, шириной w радиан
function petal(g, a, r0, r1, w) {
  const P = (r, d) => [400 + r * Math.cos(a + d), 400 + r * Math.sin(a + d)];
  g.beginPath(); g.moveTo(...P(r0, 0)); g.bezierCurveTo(...P(r0 + (r1 - r0) * .35, w), ...P(r0 + (r1 - r0) * .75, w * .7), ...P(r1, 0));
  g.bezierCurveTo(...P(r0 + (r1 - r0) * .75, -w * .7), ...P(r0 + (r1 - r0) * .35, -w), ...P(r0, 0)); g.closePath();
}
function shadePetal(g, a, r0, r1, w) {
  const gr = g.createRadialGradient(400, 400, r0, 400, 400, r1); gr.addColorStop(0, '#333'); gr.addColorStop(1, '#fff');
  petal(g, a, r0, r1, w); g.fillStyle = gr; g.fill();
}
export function mandala() {
  const [line, g] = sheet(800, 800), [shade, s] = sheet(800, 800);
  const ring = (n, r0, r1, w, turn = 0) => { for (let i = 0; i < n; i++) { const a = i * TAU / n + turn; shadePetal(s, a, r0, r1, w); petal(g, a, r0, r1, w); g.stroke(); petal(g, a, r0 + (r1 - r0) * .25, r1 - (r1 - r0) * .18, w * .45); g.stroke(); } };
  ring(12, 215, 385, .23, TAU / 24); ring(12, 160, 300, .26); ring(8, 70, 200, .34, TAU / 16);
  for (const r of [70, 45]) { circle(g, 400, 400, r); g.stroke(); }
  const gr = s.createRadialGradient(400, 400, 0, 400, 400, 70); gr.addColorStop(0, '#222'); gr.addColorStop(1, '#aaa'); circle(s, 400, 400, 45); s.fillStyle = gr; s.fill();
  g.fillStyle = '#000'; for (let i = 0; i < 16; i++) { circle(g, 400 + 58 * Math.cos(i * TAU / 16), 400 + 58 * Math.sin(i * TAU / 16), 5); g.fill(); }
  for (let i = 0; i < 24; i++) { circle(g, 400 + 355 * Math.cos(i * TAU / 24), 400 + 355 * Math.sin(i * TAU / 24), i % 2 ? 9 : 4); g.stroke(); }
  return { line, shade };
}
export function mountains() {
  const [line, g] = sheet(800, 960), [shade, s] = sheet(800, 960);
  const poly = (c, pts, close) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); if (close) c.closePath(); };
  const fade = (c, pts, y0, y1, dark) => { const gr = s.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, dark); gr.addColorStop(1, '#fff'); poly(s, pts, true); s.fillStyle = gr; s.fill(); };
  // небо в круге
  const sky = s.createLinearGradient(0, 60, 0, 640); sky.addColorStop(0, '#3a3a3a'); sky.addColorStop(1, '#fff'); circle(s, 400, 440, 370); s.fillStyle = sky; s.fill();
  circle(g, 400, 440, 370); g.stroke(); circle(g, 400, 440, 392); g.stroke();
  // месяц
  const moon = c => { c.beginPath(); c.arc(455, 225, 105, -1.9, 1.75); c.bezierCurveTo(500, 310, 530, 170, 421, 126); c.closePath(); };
  moon(s); s.fillStyle = '#fff'; s.fill(); moon(g); g.stroke();
  for (const [x, y, r] of [[220, 200, 22], [300, 130, 14], [170, 320, 12], [620, 330, 16], [330, 270, 10]]) { poly(g, [[x, y - r], [x + r * .28, y - r * .28], [x + r, y], [x + r * .28, y + r * .28], [x, y + r], [x - r * .28, y + r * .28], [x - r, y], [x - r * .28, y - r * .28]], true); s.fillStyle = '#fff'; circle(s, x, y, r); s.fill(); g.stroke(); }
  // горы
  const back = [[55, 560], [250, 330], [330, 420], [500, 300], [745, 560]], front = [[70, 640], [200, 500], [265, 560], [400, 390], [560, 600], [620, 530], [730, 640]];
  for (const [pts, y0, dark] of [[back, 300, '#555'], [front, 390, '#1d1d1d']]) { s.fillStyle = '#fff'; poly(s, pts, true); s.fill(); fade(s, pts, y0, 660, dark); poly(g, pts); g.stroke(); }
  for (const p of [[[400, 390], [385, 470], [420, 500], [395, 590]], [[500, 300], [480, 370], [515, 405]], [[250, 330], [265, 390], [240, 430]], [[200, 500], [215, 570]]]) { poly(g, p); g.stroke(); }
  // ельник
  const tree = (x, y, h) => { const pts = [[x, y - h]]; for (let i = 1; i <= 4; i++) pts.push([x + h * .08 * i, y - h + h * .22 * i], [x + h * .03 * i, y - h + h * .22 * i]); pts.push([x, y]); const full = pts.concat(pts.slice(0, -1).reverse().map(([a, b]) => [2 * x - a, b])); s.fillStyle = '#222'; poly(s, full, true); s.fill(); poly(g, full, true); g.stroke(); };
  [[150, 700, 120], [225, 730, 170], [305, 705, 110], [480, 720, 135], [560, 740, 180], [650, 700, 115], [390, 745, 90]].forEach(t => tree(...t));
  for (const [y, a, b] of [[760, 190, 610], [790, 260, 540], [818, 340, 460]]) { poly(g, [[a, y], [b, y]]); g.stroke(); }
  return { line, shade };
}
