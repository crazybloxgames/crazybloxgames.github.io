// 3D-слой для игр ленты: сцена Three.js под канвасом кита, блоки со студами, человечек, монеты, таблички.
import * as THREE from './three.module.min.js';
const K = window.Kit;
export { THREE, K };

const geoCache = new Map(), matCache = new Map();
let studTex = null;
function studTexture() {
  if (studTex) return studTex;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(0,0,0,.20)'; g.beginPath(); g.arc(33, 36, 18, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(32, 31, 18, 0, 7); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.13)'; g.lineWidth = 3; g.beginPath(); g.arc(32, 31, 17, 0, 7); g.stroke();
  studTex = new THREE.CanvasTexture(c); studTex.wrapS = studTex.wrapT = THREE.RepeatWrapping; studTex.colorSpace = THREE.SRGBColorSpace; studTex.anisotropy = 4;
  return studTex;
}
export function mat(col, o = {}) {
  const k = col + (o.stud ? 's' : '') + (o.glow || '') + (o.alpha ?? '');
  if (!matCache.has(k)) {
    const m = new THREE.MeshLambertMaterial({ color: col, map: o.stud ? studTexture() : null });
    if (o.glow) { m.emissive = new THREE.Color(col); m.emissiveIntensity = o.glow; }
    if (o.alpha != null) { m.transparent = true; m.opacity = o.alpha; m.depthWrite = false; }
    matCache.set(k, m);
  }
  return matCache.get(k);
}
// коробка; stud — студы сверху (1 студ на единицу мира × studs)
function boxGeo(w, h, d, studs) {
  const k = [w, h, d, studs].map((v) => +v.toFixed(3)).join('_');
  if (!geoCache.has(k)) {
    const geo = new THREE.BoxGeometry(w, h, d);
    if (studs) {
      const uv = geo.attributes.uv, nx = Math.max(1, Math.round(w * studs)), nz = Math.max(1, Math.round(d * studs));
      for (let i = 8; i < 12; i++) uv.setXY(i, uv.getX(i) * nx, uv.getY(i) * nz);
    }
    geoCache.set(k, geo);
  }
  return geoCache.get(k);
}
export function box(w, h, d, col, o = {}) {
  const side = mat(col, o), studs = o.studs ?? 0;
  const top = studs ? mat(K.shade(col, 0.06), { ...o, stud: true }) : side;
  const m = new THREE.Mesh(boxGeo(w, h, d, studs), studs ? [side, side, top, side, side, side] : side);
  m.castShadow = o.cast !== false; m.receiveShadow = o.receive !== false;
  return m;
}
export function put(parent, mesh, x = 0, y = 0, z = 0) { mesh.position.set(x, y, z); parent.add(mesh); return mesh; }

// ---------- сцена ----------
export function createWorld(o = {}) {
  const canvas = document.createElement('canvas'); canvas.style.zIndex = '1';
  document.body.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: K.CAPTURE });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const sky = o.sky || '#8fd3ff';
  scene.background = new THREE.Color(sky);
  scene.fog = new THREE.Fog(o.fog || sky, o.near ?? 40, o.far ?? 95);
  const cam = new THREE.PerspectiveCamera(60, 9 / 16, 0.1, 220);
  scene.add(new THREE.HemisphereLight('#ffffff', o.ground || '#8a9a78', o.hemi ?? 2.1));
  const sun = new THREE.DirectionalLight('#fff4d6', o.sun ?? 2.2);
  sun.position.set(-8, 16, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  const S = o.shadow ?? 16; Object.assign(sun.shadow.camera, { left: -S, right: S, top: S * 1.6, bottom: -S, near: 1, far: 60 }); sun.shadow.bias = -0.002; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const root = new THREE.Group(); scene.add(root);
  const w = { THREE, canvas, renderer, scene, cam, sun, root, hfov: o.hfov ?? 44, minV: o.minV ?? 46, maxV: o.maxV ?? 74 };
  w.setSky = (a, b) => { scene.background.set(a); scene.fog.color.set(b || a); };
  // солнце с тенью ездит за героем
  w.follow = (x, z) => { sun.position.set(x - 8, 16, z + 6); sun.target.position.set(x, 0, z - 6); };
  w.clear = () => root.clear();
  w.project = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam); return K.fromScreen(v.x * 0.5 + 0.5, -v.y * 0.5 + 0.5); };
  // --- кубики-искры
  const PN = 160, pi = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: '#fff' }), PN);
  pi.frustumCulled = false; const ps = []; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), SC = new THREE.Vector3(), CO = new THREE.Color();
  for (let i = 0; i < PN; i++) { pi.setMatrixAt(i, M.makeScale(0, 0, 0)); pi.setColorAt(i, CO.set('#fff')); }
  scene.add(pi);
  w.burst = (x, y, z, col, n = 10, sp = 6, size = 0.22) => {
    for (let i = 0; i < n; i++) { if (ps.length >= PN) ps.shift(); ps.push({ x, y, z, vx: K.rand(-sp, sp), vy: K.rand(sp * 0.4, sp * 1.3), vz: K.rand(-sp, sp), t: K.rand(0.4, 0.9), s: size * K.rand(0.6, 1.4), r: K.rand(0, 6), col }); }
  };
  let warm = false;
  w.stepFx = (dt) => {
    for (const p of ps) { p.t -= dt; p.vy -= 18 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += dt * 8; }
    for (let i = ps.length - 1; i >= 0; i--) if (ps[i].t <= 0) ps.splice(i, 1);
    for (let i = 0; i < PN; i++) {
      const p = ps[i]; if (!p) { if (i > ps.length + 30 && warm) break; pi.setMatrixAt(i, M.makeScale(0, 0, 0)); continue; }
      const s = p.s * Math.min(1, p.t * 3); M.compose(V.set(p.x, p.y, p.z), Q.setFromEuler(E.set(p.r, p.r, 0)), SC.set(s, s, s)); pi.setMatrixAt(i, M); pi.setColorAt(i, CO.set(p.col));
    }
    warm = true; pi.instanceMatrix.needsUpdate = true; pi.instanceColor.needsUpdate = true;
  };
  K.layer3d = {
    canvas,
    resize(cw, ch) {
      renderer.setPixelRatio(K.CAPTURE ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(cw, ch, false);
      cam.aspect = cw / ch;
      const v = 2 * Math.atan(Math.tan(w.hfov * Math.PI / 360) / cam.aspect) * 180 / Math.PI;
      cam.fov = Math.max(w.minV, Math.min(w.maxV, v)); cam.updateProjectionMatrix();
    },
    render(dt) {
      w.stepFx(dt);
      const sh = K.shakeV * 0.012; if (sh > 0.002) { cam.position.x += (Math.random() - 0.5) * sh; cam.position.y += (Math.random() - 0.5) * sh; }
      renderer.render(scene, cam);
    },
  };
  addEventListener('pagehide', () => { try { renderer.dispose(); renderer.forceContextLoss(); } catch (_) {} });
  return w;
}

// ---------- человечек ----------
const faceCache = {};
function faceMat(col) {
  if (faceCache[col]) return faceCache[col];
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = col; g.fillRect(0, 0, 128, 128); g.fillStyle = '#1D2440';
  g.beginPath(); g.ellipse(42, 54, 8, 13, 0, 0, 7); g.ellipse(86, 54, 8, 13, 0, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(45, 49, 3.5, 0, 7); g.arc(89, 49, 3.5, 0, 7); g.fill();
  g.strokeStyle = '#1D2440'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.arc(64, 76, 22, 0.35, Math.PI - 0.35); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return (faceCache[col] = new THREE.MeshLambertMaterial({ map: t }));
}
export function human(skin = K.skin, scale = 1) {
  const h = new THREE.Group(), b = new THREE.Group(); h.add(b);
  const body = put(b, box(0.8, 0.8, 0.42, skin.shirt), 0, 1.1, 0);
  const head = new THREE.Group(); put(b, head, 0, 1.52, 0);
  const hm = box(0.56, 0.56, 0.56, skin.head); hm.material = [mat(skin.head), mat(skin.head), mat(skin.head), mat(skin.head), faceMat(skin.head), mat(skin.head)]; put(head, hm, 0, 0.28, 0);
  if (skin.hat === 'cap') { put(head, box(0.62, 0.18, 0.62, skin.hatCol), 0, 0.62, 0); put(head, box(0.5, 0.06, 0.3, skin.hatCol), 0, 0.56, 0.42); }
  if (skin.hat === 'santa') { put(head, box(0.64, 0.14, 0.64, '#ffffff'), 0, 0.58, 0); put(head, box(0.5, 0.26, 0.5, '#FF3B3B'), 0, 0.76, 0); put(head, box(0.3, 0.22, 0.3, '#FF3B3B'), 0.06, 0.96, 0); put(head, box(0.18, 0.18, 0.18, '#ffffff'), 0.18, 1.1, 0); }
  if (skin.hat === 'crown') { put(head, box(0.6, 0.14, 0.6, '#FFD60A'), 0, 0.62, 0); for (const x of [-0.24, 0, 0.24]) for (const z of [-0.24, 0.24]) put(head, box(0.12, 0.18, 0.12, '#FFD60A'), x, 0.76, z); }
  if (skin.hat === 'helmet') { put(head, box(0.68, 0.34, 0.68, skin.hatCol), 0, 0.5, 0); put(head, box(0.14, 0.2, 0.6, '#ffffff'), 0, 0.72, 0); }
  if (skin.hat === 'horns') for (const s of [-1, 1]) { const q = put(head, box(0.12, 0.34, 0.12, skin.hatCol), s * 0.24, 0.7, 0); q.rotation.z = -s * 0.4; }
  if (skin.hat === 'ears') for (const s of [-1, 1]) put(head, box(0.18, 0.24, 0.1, skin.hatCol), s * 0.2, 0.66, 0);
  const limb = (w, l, col, x, y) => { const p = new THREE.Group(); put(b, p, x, y, 0); put(p, box(w, l, w, col), 0, -l / 2, 0); return p; };
  const aL = limb(0.26, 0.76, skin.head, -0.54, 1.46), aR = limb(0.26, 0.76, skin.head, 0.54, 1.46);
  const lL = limb(0.34, 0.7, skin.pants, -0.2, 0.7), lR = limb(0.34, 0.7, skin.pants, 0.2, 0.7);
  h.scale.setScalar(scale);
  // pose: run | jump | slide | idle | fall | ski | aim | win
  h.anim = (pose, t) => {
    const s = Math.sin(t); b.rotation.set(0, 0, 0); b.position.set(0, 0, 0); aL.rotation.set(0, 0, 0); aR.rotation.set(0, 0, 0); lL.rotation.set(0, 0, 0); lR.rotation.set(0, 0, 0);
    if (pose === 'run') { lL.rotation.x = s * 1.0; lR.rotation.x = -s * 1.0; aL.rotation.x = -s * 1.1; aR.rotation.x = s * 1.1; b.position.y = Math.abs(Math.cos(t)) * 0.1; b.rotation.x = 0.12; }
    else if (pose === 'jump') { aL.rotation.x = aR.rotation.x = -2.7; lL.rotation.x = 0.6; lR.rotation.x = -0.4; }
    else if (pose === 'slide') { b.rotation.x = -1.25; b.position.y = 0.32; aL.rotation.x = aR.rotation.x = -2.4; }
    else if (pose === 'fall') { b.rotation.x = -1.5; b.position.y = 0.25; aL.rotation.z = -1.2; aR.rotation.z = 1.2; lL.rotation.z = -0.3; lR.rotation.z = 0.3; }
    else if (pose === 'ski') { b.rotation.x = 0.35; aL.rotation.x = aR.rotation.x = -0.9; lL.rotation.x = lR.rotation.x = -0.35; }
    else if (pose === 'aim') { lL.rotation.x = s * 0.8; lR.rotation.x = -s * 0.8; aR.rotation.x = aL.rotation.x = -1.5; }
    else if (pose === 'win') { aL.rotation.z = -2.6 + s * 0.3; aR.rotation.z = 2.6 - s * 0.3; b.position.y = Math.abs(s) * 0.4; }
    else { aL.rotation.z = -0.08; aR.rotation.z = 0.08; b.position.y = s * 0.02; }
  };
  return h;
}

// ---------- мелочи ----------
const coinGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.12, 18); coinGeo.rotateX(Math.PI / 2);
const coinIn = new THREE.CylinderGeometry(0.28, 0.28, 0.14, 18); coinIn.rotateX(Math.PI / 2);
export function coin(s = 1) { const c = new THREE.Group(); const a = new THREE.Mesh(coinGeo, mat('#FFC312', { glow: 0.25 })); a.castShadow = true; c.add(a, new THREE.Mesh(coinIn, mat('#FFE66B', { glow: 0.25 }))); c.scale.setScalar(s); return c; }

const labCache = new Map();
// табличка с текстом, всегда поверх геометрии рядом; w,h — размер в мире
export function label(text, w, h, o = {}) {
  const key = [text, o.col, o.bg, w / h].join('|');
  if (!labCache.has(key)) {
    const c = document.createElement('canvas'); c.height = 128; c.width = Math.round(128 * w / h); const g = c.getContext('2d');
    if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, c.width, 128); }
    let s = o.size || 92; g.font = `900 ${s}px Rubik, Arial`; const m = g.measureText(text).width; if (m > c.width - 16) { s *= (c.width - 16) / m; g.font = `900 ${s}px Rubik, Arial`; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = s / 6; g.strokeStyle = '#1D2440'; g.strokeText(text, c.width / 2, 68); g.fillStyle = o.col || '#fff'; g.fillText(text, c.width / 2, 68);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; labCache.set(key, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false }));
    if (labCache.size > 240) { const k0 = labCache.keys().next().value, m0 = labCache.get(k0); m0.map.dispose(); m0.dispose(); labCache.delete(k0); }
  }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), labCache.get(key));
  mesh.setText = (s2, o2 = {}) => { const n = label(s2, w, h, { ...o, ...o2 }); mesh.material = n.material; n.geometry.dispose(); };
  return mesh;
}
export function tree(kind = 'green') {
  const t = new THREE.Group();
  if (kind === 'snow') { put(t, box(0.4, 1, 0.4, '#8E5A3C'), 0, 0.5, 0); put(t, box(2, 0.9, 2, '#2E9A5A'), 0, 1.4, 0); put(t, box(1.4, 0.9, 1.4, '#37B56B'), 0, 2.2, 0); put(t, box(0.8, 0.8, 0.8, '#ffffff'), 0, 3, 0); }
  else { put(t, box(0.5, 1.4, 0.5, '#8E5A3C'), 0, 0.7, 0); put(t, box(1.9, 1.5, 1.9, '#2ED573', { studs: 1 }), 0, 2.1, 0); }
  return t;
}
// Много одинаковых предметов одним вызовом: it.begin(); it.add(x,y,z, sx,sy,sz, ry, цвет, rx); it.end()
export function inst(parent, geo, max, o = {}) {
  const m = new THREE.InstancedMesh(geo, o.mat || new THREE.MeshLambertMaterial({ color: '#fff', map: o.stud ? studTexture() : null }), max);
  m.castShadow = o.cast !== false; m.receiveShadow = !!o.receive; m.frustumCulled = false; parent.add(m);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), V = new THREE.Vector3(), S = new THREE.Vector3(), CO = new THREE.Color(); let n = 0;
  if (!o.mat) for (let i = 0; i < max; i++) m.setColorAt(i, CO.set('#fff'));
  return { mesh: m, begin() { n = 0; }, add(x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, col, rx = 0, rz = 0) { if (n >= max) return; M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz)); m.setMatrixAt(n, M); if (col) m.setColorAt(n, CO.set(col)); n++; }, end() { m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } };
}
export const unit = new THREE.BoxGeometry(1, 1, 1);
export const coinMat = () => mat('#FFC312', { glow: 0.3 });
export { coinGeo };
