// The live preview: a WebGL stage that tells the making-of story (concept, design, fabricate, finish, installed)
// for whichever service the visitor picked. Everything is built in code, nothing is downloaded.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { build, KEY } from './models.js';
import { getMat, SH, setAniso, isFinishable, PAINT } from './mats.js';
import * as T from './tex.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const backOut = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const STAGES = ['Concept', 'Design', 'Fabricate', 'Finish', 'Installed'];
const CAPS = [
  'Tell us who it is for and what you need. Every piece starts as a drawing.',
  'We draw it in 3D and plan every joint before anything is cut.',
  'Panels are cut and assembled in our workshop.',
  'Finished by hand, stained, sprayed or poured to your choice.',
  'Delivered and installed by our crew, ready for its room.'
];
const KF = [{ az: 0, el: 2, f: 1 }, { az: -34, el: 21, f: 1 }, { az: -27, el: 17, f: 1 }, { az: -21, el: 14, f: 1 }, { az: -10, el: 7, f: 1 }];
const NOSHADOW = ['glass', 'led', 'ledCool', 'mirror'];

export function createStage(slot) {
  const root = document.createElement('div');
  root.className = 'q3d'; root.setAttribute('role', 'img'); root.setAttribute('aria-label', 'Live 3D preview of your project');
  root.innerHTML = '<div class="q3d-bg q3d-bp"></div><div class="q3d-bg q3d-studio"></div><div class="q3d-bg q3d-warm"></div><canvas class="q3d-c" aria-hidden="true"></canvas>' +
    '<div class="q3d-frame" aria-hidden="true"></div><div class="q3d-hud"><div class="q3d-top"><span class="q3d-step"><i>1</i><b>Concept</b></span><span class="q3d-tb" aria-hidden="true"></span></div>' +
    '<div class="q3d-bot"><div class="q3d-txt"><b class="q3d-name">Your project</b><span class="q3d-cap"></span><span class="q3d-ill">Illustrative model. Yours is drawn to your measurements.</span></div>' +
    '<ol class="q3d-rail">' + STAGES.map((n) => '<li>' + n + '</li>').join('') + '</ol></div></div>';
  root.__keep = true;
  slot.appendChild(root);
  const canvas = root.querySelector('canvas'), $ = (s) => root.querySelector(s);
  const el = { step: $('.q3d-step'), stepN: $('.q3d-step i'), stepT: $('.q3d-step b'), tb: $('.q3d-tb'), name: $('.q3d-name'), cap: $('.q3d-cap'), rail: [...root.querySelectorAll('.q3d-rail li')], top: $('.q3d-top'), bot: $('.q3d-bot') };

  const mobile = window.matchMedia('(max-width: 900px)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { root.remove(); return null; }
  if (!renderer.getContext()) { root.remove(); return null; }
  let dprCap = mobile ? 1.5 : 2, shadowsOn = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  setAniso(Math.min(8, renderer.capabilities.getMaxAnisotropy()));

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.035).texture; scene.environmentIntensity = 0.85; pm.dispose();
  const key = new THREE.DirectionalLight(0xfff0dc, 2.5);
  key.castShadow = true; key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); key.shadow.bias = -0.0003; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
  scene.add(key, key.target, new THREE.HemisphereLight(0xdfe9ff, 0x3a2e24, 0.4));
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.3, transparent: true }));
  ground.position.y = 0.001; ground.receiveShadow = true; ground.renderOrder = -1; scene.add(ground);
  const aoTex = new THREE.CanvasTexture(T.radialCanvas(128, [[0, 'rgba(0,0,0,.55)'], [0.55, 'rgba(0,0,0,.28)'], [1, 'rgba(0,0,0,0)']]));
  const aoMat = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false, opacity: 0 });
  const ao = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), aoMat); ao.position.y = 0.003; ao.renderOrder = -1; scene.add(ao);
  const glowTex = new THREE.CanvasTexture(T.radialCanvas(128, [[0, 'rgba(255,214,150,.9)'], [0.3, 'rgba(255,190,110,.35)'], [1, 'rgba(255,170,90,0)']]));

  // ----- one model = solids (the real parts), wire (blueprint lines and faint faces), room (floor, wall, lamps) -----
  function make(keyName) {
    const def = build(keyName), g = new THREE.Group(), solids = new THREE.Group(), wire = new THREE.Group(), roomG = new THREE.Group();
    g.add(roomG, solids, wire);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    const lines = [], faces = [];
    def.parts.forEach((p) => {
      const mat = getMat(p.m), mesh = new THREE.Mesh(p.g, mat);
      mesh.position.set(p.x, p.y, p.z); mesh.rotation.set(p.rx, p.ry, p.rz);
      mesh.castShadow = !NOSHADOW.includes(p.m); mesh.receiveShadow = true; mesh.visible = false; mesh.matrixAutoUpdate = true;
      p.mesh = mesh; solids.add(mesh);
      if (p.kind === 'decor' || p.opt) return;
      M.compose(V.set(p.x, p.y, p.z), Q.setFromEuler(E.set(p.rx, p.ry, p.rz)), one);
      const boxEdges = (a) => { const [x0, y0, z0, x1, y1, z1] = a, P = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], out = []; [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => out.push(...P[i], ...P[j])); const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); return g2; };
      const ud = p.g.userData, add = (g2) => { g2.applyMatrix4(M); lines.push(g2.attributes.position.array); };
      if (ud.rb) { p.g.computeBoundingBox(); const bb = p.g.boundingBox; add(boxEdges([bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z])); }
      else { if (ud.boxes) for (let i = 0; i < ud.boxes.length; i += 6) add(boxEdges(ud.boxes.slice(i, i + 6))); if (!ud.simple) add(new THREE.EdgesGeometry(p.g, 30)); }
      const ng = p.g.index ? p.g.toNonIndexed() : p.g.clone(); ng.applyMatrix4(M); faces.push(ng.attributes.position.array);
    });
    const cat = (arrs) => { let n = 0; arrs.forEach((a) => (n += a.length)); const out = new Float32Array(n); let o = 0; arrs.forEach((a) => { out.set(a, o); o += a.length; }); const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(out, 3)); return bg; };
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xaed8ff, transparent: true, opacity: 0, depthTest: false, depthWrite: false });
    const edges = new THREE.LineSegments(cat(lines), edgeMat); edges.renderOrder = 5;
    const ghostMat = new THREE.MeshBasicMaterial({ color: 0x4aa3ff, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
    const ghost = new THREE.Mesh(cat(faces), ghostMat); ghost.renderOrder = 4;
    wire.add(ghost, edges);
    // dimension lines and labels
    const bx = def.box, zf = bx.max.z + 0.02, dl = [], dimMat = new THREE.LineBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0, depthTest: false, depthWrite: false });
    const seg = (a, b) => dl.push(...a, ...b), yb = -0.16, xh = bx.min.x - 0.22;
    seg([bx.min.x, yb, zf], [bx.max.x, yb, zf]); seg([bx.min.x, yb - 0.06, zf], [bx.min.x, yb + 0.06, zf]); seg([bx.max.x, yb - 0.06, zf], [bx.max.x, yb + 0.06, zf]);
    seg([bx.min.x, 0, zf], [bx.min.x, yb + 0.07, zf]); seg([bx.max.x, 0, zf], [bx.max.x, yb + 0.07, zf]);
    seg([xh, 0, zf], [xh, bx.max.y, zf]); seg([xh - 0.06, 0, zf], [xh + 0.06, 0, zf]); seg([xh - 0.06, bx.max.y, zf], [xh + 0.06, bx.max.y, zf]);
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dl, 3));
    const dims = new THREE.LineSegments(dg, dimMat); dims.renderOrder = 6; wire.add(dims);
    const sprites = [], lab = (text, x, y) => { const t = new THREE.CanvasTexture(T.labelCanvas(text)); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.SpriteMaterial({ map: t, transparent: true, opacity: 0, depthTest: false, depthWrite: false }); const s = new THREE.Sprite(m); const k = clamp(def.size.x / 3.4, 0.7, 1.5); s.scale.set(0.62 * k, 0.155 * k, 1); s.position.set(x, y, zf); s.renderOrder = 7; wire.add(s); sprites.push(s); };
    const mm = (v) => String(Math.round(v * 1000)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' mm';
    lab(mm(def.size.x), (bx.min.x + bx.max.x) / 2, yb - 0.13); lab(mm(def.size.y), xh - 0.3, bx.max.y / 2);
    // room
    const r = def.room, span = 16, floorKey = r.floor === 'stone' ? 'floorStone' : 'floorOak';
    const scaleUV = (geo, k) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * k, uv.getY(i) * k); return geo; };
    const fm = getMat(floorKey).clone(); fm.transparent = true; fm.opacity = 0;
    const floor = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(span, span).rotateX(-Math.PI / 2), span), fm); floor.position.set(0, 0, r.wallZ + span / 2); floor.receiveShadow = true; floor.renderOrder = -3; roomG.add(floor);
    const wm = getMat('plaster').clone(); wm.transparent = true; wm.opacity = 0;
    const wall = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(span, 3.4), span), wm); wall.position.set(0, 1.7, r.wallZ); wall.receiveShadow = true; wall.renderOrder = -3; roomG.add(wall);
    const bbm = wm.clone(); bbm.color = new THREE.Color(0xf4efe6); const base = new THREE.Mesh(new THREE.BoxGeometry(span, 0.1, 0.02), bbm); base.position.set(0, 0.05, r.wallZ + 0.01); base.renderOrder = -2; roomG.add(base);
    const fades = [fm, wm, bbm], extras = [];
    if (r.art) {
      const at = new THREE.CanvasTexture(T.artCanvas()); at.colorSpace = THREE.SRGBColorSpace;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(r.art.w + 0.07, r.art.h + 0.07, 0.035), getMat('walnut').clone()); frame.position.set(r.art.x, r.art.y, r.wallZ + 0.02);
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(r.art.w, r.art.h), new THREE.MeshStandardMaterial({ map: at, roughness: 0.8 })); pic.position.set(r.art.x, r.art.y, r.wallZ + 0.0385);
      frame.castShadow = true; frame.userData.opt = pic.userData.opt = r.art.opt || ''; extras.push(frame, pic); roomG.add(frame, pic);
    }
    const lamps = [];
    (r.pend || []).forEach((pd) => {
      const lg = new THREE.Group(); lg.position.set(pd.x, pd.y, pd.z);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 3.2, 6), getMat('steel')); cord.position.y = 1.6 + 0.12; lg.add(cord);
      if (pd.dome) { const dome = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), getMat('brass').clone()); dome.material.side = THREE.DoubleSide; dome.castShadow = true; lg.add(dome); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), getMat('led')); bulb.position.y = 0.02; lg.add(bulb); }
      else { const globe = new THREE.Mesh(new THREE.SphereGeometry(0.13, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0xfff4e0, emissive: 0xffd9a0, emissiveIntensity: 0.9, roughness: 0.3 })); globe.position.y = -0.05; lg.add(globe); const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 14), getMat('brass')); cap.position.y = 0.1; lg.add(cap); }
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, opacity: 0 })); glow.scale.set(0.62, 0.62, 1); glow.position.y = pd.dome ? -0.08 : -0.05; lg.add(glow);
      lg.userData.glow = glow; lg.userData.y = pd.y; lg.userData.opt = pd.opt || ''; roomG.add(lg); lamps.push(lg);
    });
    const pour = def.parts.find((p) => p.kind === 'resin'); let pr = null;
    if (pour) { const ax = pour.pourAxis, bb = pour.g.boundingBox; pr = { ax: new THREE.Vector3(...ax), lo: bb.min.x * ax[0] + bb.min.y * ax[1] + bb.min.z * ax[2] - 0.03, hi: bb.max.x * ax[0] + bb.max.y * ax[1] + bb.max.z * ax[2] + 0.05 }; }
    const optIds = new Set(); def.parts.forEach((p) => p.opt && optIds.add(p.opt)); (r.pend || []).forEach((pd) => pd.opt && optIds.add(pd.opt)); if (r.art && r.art.opt) optIds.add(r.art.opt);
    return { key: keyName, def, group: g, solids, wire, roomG, edgeMat, ghostMat, dimMat, sprites, fades, extras, lamps, pr, pourPart: pour || null, finParts: def.parts.filter((p) => p.fin), optIds: [...optIds], optT: {}, vis: 0, visT: 1, gone: false };
  }

  // ----- state -----
  let cur = null, outgoing = [], S = 0, TS = 0, label = 'Your project', modelKey = 'credenza';
  let info = {}, extrasOn = [], finishId = '', appliedFinish = '', pulse = 0, fitB = new THREE.Box3(), fitReady = false;
  const FIN_MAT = { oak: 'oak', walnut: 'walnut', white: PAINT.white, sage: PAINT.sage, navy: PAINT.navy, black: PAINT.black };
  let dragAz = 0, dragging = false, lastDrag = 0, swayT = 0, running = true, last = performance.now(), dirty = true;
  let W = 10, H = 10, hudTop = 40, tbH = 0, hudBot = 90, frames = 0, acc = 0, shown = { idx: -1, label: '' };

  function attach(m) { scene.add(m.group); }
  function setModel(k) {
    if (cur && cur.key === k) return;
    let m; try { m = make(k); } catch (e) { console.warn('q3d model', k, e); return; }
    if (cur) { cur.visT = 0; outgoing.push(cur); if (S > 1.05) { S = 1.0; } }
    cur = m; attach(m); m.vis = cur === m && outgoing.length ? 0 : 1; if (!outgoing.length) m.vis = 1;
    fitReady = false; appliedFinish = ''; applyFinish(m);
    if (k === 'resin') ['resin:emerald', 'resin:sapphire', 'resin:amber', 'resin:smoke'].forEach((id, i) => setTimeout(() => { try { getMat(id); } catch (e) {} }, 400 + i * 350));
    const sz = m.def.size, c = m.def.center;
    key.position.set(c.x + 2.6 + sz.x * 0.2, 4.6 + sz.y * 0.4, c.z + 3.6 + sz.z * 0.3); key.target.position.set(c.x, c.y * 0.6, c.z);
    const R = Math.max(sz.x, sz.y, sz.z) * 0.9 + 1.4, sc = key.shadow.camera; sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 0.5; sc.far = 24; sc.updateProjectionMatrix(); key.shadow.needsUpdate = true;
    ao.scale.set(sz.x * 1.25, 1, sz.z * 1.35 + 0.3); ao.position.set(c.x, 0.003, c.z); aoMat.opacity = 0;
    dirty = true;
  }
  // The story position (0 concept ... 4 installed) follows the question being answered.
  function targetFor(p) {
    if (p.sent) return 4;
    const st = p.step || 1;
    if (st >= 7) return 3.85; if (st === 6) return 3.65; if (st === 5) return 3.4; if (st === 4) return 3;
    if (st === 3) return p.finish ? 3 : 2;
    return p.need ? 1 : p.who ? 0.35 : 0;
  }
  function applyFinish(m) {
    if (!m || m.fin === finishId) return;
    m.fin = finishId;
    m.finParts.forEach((p) => { p.mesh.material = getMat(finishId && FIN_MAT[finishId] ? FIN_MAT[finishId] : p.m); });
    if (m.pourPart) m.pourPart.mesh.material = getMat(finishId && /^(ocean|emerald|sapphire|amber|smoke)$/.test(finishId) ? 'resin:' + finishId : m.pourPart.m);
  }
  function set(p) {
    if (!p) return;
    label = p.label || (p.who === 'res' ? 'Your home project' : p.who === 'com' ? 'Your business project' : 'Your project');
    info = { who: p.who || '', need: p.label || '', finish: p.finishLabel || '', extras: p.extraLabels || [], when: p.when || '', budget: (p.budget || '').replace(/[\[\]]/g, ''), name: p.name || '', loc: p.loc || '' };
    extrasOn = Array.isArray(p.extras) ? p.extras : [];
    if ((p.finish || '') !== finishId) { finishId = p.finish || ''; pulse = 1; }
    setModel(p.need ? KEY[p.need] || 'credenza' : 'credenza');
    TS = targetFor(p);
    if (reduce) S = TS;
    dirty = true;
  }

  // ----- camera -----
  const tmp = new THREE.Vector3(), cen = new THREE.Vector3(), fb = new THREE.Box3(), basisR = new THREE.Vector3(), basisU = new THREE.Vector3(), dirV = new THREE.Vector3();
  function camAt(s) { const i = Math.min(3, Math.floor(s)), t = ss(0, 1, s - i), a = KF[i], b = KF[i + 1]; return { az: lerp(a.az, b.az, t), el: lerp(a.el, b.el, t) }; }
  function fitDist(box, az, el, aspect, vFrac) {
    const A = THREE.MathUtils.degToRad(az), Ea = THREE.MathUtils.degToRad(el), cx = (box.min.x + box.max.x) / 2, cy = (box.min.y + box.max.y) / 2, cz = (box.min.z + box.max.z) / 2;
    dirV.set(Math.sin(A) * Math.cos(Ea), Math.sin(Ea), Math.cos(A) * Math.cos(Ea)).normalize();
    basisR.crossVectors(new THREE.Vector3(0, 1, 0), dirV).normalize(); basisU.crossVectors(dirV, basisR).normalize();
    const t0 = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), tv = t0 * 0.94 * vFrac, th = t0 * 0.92 * aspect; let D = 0;
    for (let i = 0; i < 8; i++) {
      tmp.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(cen.set(cx, cy, cz));
      const dx = Math.abs(tmp.dot(basisR)), dy = Math.abs(tmp.dot(basisU)), dz = tmp.dot(dirV);
      D = Math.max(D, dx / th + dz, dy / tv + dz);
    }
    return { D, dir: dirV.clone(), c: new THREE.Vector3(cx, cy, cz) };
  }
  const tbx = new THREE.Box3();
  function fitTarget(m) {
    tbx.copy(m.def.box);
    m.def.parts.forEach((p) => { if (p.opt && p.kind !== 'decor' && (m.optT[p.opt] || 0) > 0.02) tbx.union(p.bb); });
    const ar = m.def.room.art; if (ar && ar.opt && (m.optT[ar.opt] || 0) > 0.02) { tbx.expandByPoint(tmp.set(ar.x - ar.w / 2 - 0.05, ar.y - ar.h / 2, 0)); tbx.expandByPoint(tmp.set(ar.x + ar.w / 2 + 0.05, ar.y + ar.h / 2 + 0.05, tbx.max.z)); }
    return tbx;
  }
  function placeCamera(t, dt) {
    if (!cur) return;
    const k4 = ss(3.2, 4, S), c0 = camAt(S); c0.el += (cur.def.cam.el || 0) * ss(0.5, 1, S); const sway = reduce ? 0 : Math.sin(t * 0.00032) * 2.4 + Math.sin(t * 0.00071 + 1) * 0.8;
    const tb2 = fitTarget(cur);
    if (!fitReady) { fitB.copy(tb2); fitReady = true; } else { const k = 1 - Math.exp(-(dt || 0.016) * 3.2); fitB.min.lerp(tb2.min, k); fitB.max.lerp(tb2.max, k); }
    fb.copy(fitB); const zs = cur.wire.scale.z; fb.min.z *= zs; fb.max.z *= zs; fb.expandByVector(tmp.set(0.3 * k4, 0.15 * k4, 0.25 * k4)); fb.min.y = Math.min(fb.min.y, 0);
    const kd = 1 - ss(0.8, 1.3, S); fb.min.y -= 0.42 * kd; fb.min.x -= 0.8 * kd;
    // keep the piece clear of the title strip (top) and the caption and progress bar (bottom)
    const strip = H < 140, padT = strip ? 6 : Math.max(hudTop * 0.55, tbH + 8), padB = strip ? 12 : hudBot * 0.8, vFrac = clamp((H - padT - padB) / H, strip ? 0.62 : 0.42, 1);
    const f = fitDist(fb, c0.az + sway + dragAz, c0.el, W / H, vFrac);
    const dist = f.D;
    camera.position.copy(f.c).addScaledVector(f.dir, dist); camera.lookAt(f.c);
    camera.aspect = W / H; const off = (padB - padT) / 2; camera.setViewOffset(W, H, 0, off, W, H); camera.updateProjectionMatrix();
  }

  // ----- per-frame model update -----
  function applyModel(m) {
    const v = m.vis, wo = lerp(0.5, 1, ss(0, 0.35, S)) * (1 - ss(1.1, 1.75, S));
    m.wire.visible = v > 0.004 && S < 1.8;
    m.wire.scale.z = lerp(0.004, 1, easeOut(ss(0.05, 1.0, S)));
    m.edgeMat.opacity = wo * v * 0.95; m.ghostMat.opacity = 0.07 * ss(0.5, 1.0, S) * (1 - ss(1.5, 2.0, S)) * v;
    const dop = lerp(0.55, 1, ss(0, 0.4, S)) * (1 - ss(0.8, 1.3, S)) * v; m.dimMat.opacity = dop; m.sprites.forEach((s) => (s.material.opacity = dop));
    m.solids.visible = v > 0.01; const sv = lerp(0.9, 1, easeOut(clamp(v)));
    m.solids.scale.setScalar(sv); m.roomG.scale.setScalar(1);
    const room = ss(3.35, 3.95, S) * v;
    m.fades.forEach((f) => { f.opacity = room; });
    m.roomG.visible = true;
    m.extras.forEach((o) => { const oid = o.userData.opt; const t2 = oid ? clamp((m.optT[oid] || 0) * ss(1.9, 2.3, S) * v) : ss(3.5, 3.95, S) * v; o.visible = t2 > 0.01; o.scale.setScalar(Math.max(0.001, backOut(t2))); });
    m.roomG.children.forEach((c) => { if (c.isMesh && m.fades.includes(c.material)) c.visible = room > 0.002; });
    m.lamps.forEach((lg, i) => {
      const oid = lg.userData.opt;
      if (oid) { const a = clamp((m.optT[oid] || 0) * ss(1.9, 2.3, S) * v), e = easeOut(a); lg.visible = a > 0.001; lg.position.y = lg.userData.y + (1 - e) * 1.6; lg.userData.glow.material.opacity = 0.5 * e * (0.45 + 0.55 * ss(3.5, 4, S)); return; }
      const t2 = clamp((S - 3.45 - i * 0.07) / 0.5) * v, e = easeOut(t2); lg.visible = t2 > 0.001; lg.position.y = lg.userData.y + (1 - e) * 1.4; lg.userData.glow.material.opacity = 0.5 * ss(3.7, 4, S) * v;
    });
    m.def.parts.forEach((p) => {
      const o = p.mesh;
      if (p.opt) {
        const a = clamp((m.optT[p.opt] || 0) * ss(1.9, 2.3, S) * v), e = easeOut(a);
        if (!p.cen) { p.cen = p.bb.getCenter(new THREE.Vector3()); p.cen.x -= p.x; p.cen.y -= p.y; p.cen.z -= p.z; }
        const sc = Math.max(0.001, backOut(a)), k = 1 - sc;
        o.visible = a > 0.001; o.position.set(p.x + p.cen.x * k, p.y + p.cen.y * k + (1 - e) * 0.2, p.z + p.cen.z * k); o.rotation.set(p.rx, p.ry, p.rz); o.scale.setScalar(sc);
        return;
      }
      if (!p.late) {
        const a = 1.0 + 0.55 * p.o, t = clamp((S - a) / 0.45), e = easeOut(t);
        o.visible = t > 0.001;
        if (t < 1) { o.position.set(p.x + p.from[0] * (1 - e) * 0.8, p.y + p.from[1] * (1 - e) * 0.8, p.z + p.from[2] * (1 - e) * 0.8); o.rotation.set(p.rx + p.fromR[0] * (1 - e), p.ry + p.fromR[1] * (1 - e), p.rz + p.fromR[2] * (1 - e)); }
        else { o.position.set(p.x, p.y, p.z); o.rotation.set(p.rx, p.ry, p.rz); }
      } else if (p.kind === 'resin') {
        const t = ss(2.45, 3.3, S); o.visible = t > 0.001; o.position.set(p.x, p.y, p.z);
      } else if (p.kind === 'slide') {
        const a = 2.45 + 0.4 * p.o, t = clamp((S - a) / 0.4), e = easeOut(t); o.visible = t > 0.001; o.position.set(p.x, p.y + (1 - e) * 0.5, p.z); o.scale.setScalar(1);
      } else {
        const a = (p.kind === 'decor' ? 3.3 : 2.45) + 0.4 * p.o, t = clamp((S - a) / 0.3); o.visible = t > 0.001; o.scale.setScalar(Math.max(0.001, backOut(t)));
      }
    });
  }
  function applyGlobal() {
    SH.uFinish.value = ss(2.0, 3.0, S) * (1 - 0.85 * Math.sin(Math.min(1, pulse) * Math.PI * 0.5) * (pulse > 0 ? 1 : 0));
    if (cur && cur.pr) { SH.uPourAxis.value.copy(cur.pr.ax); SH.uPour.value = lerp(cur.pr.lo, cur.pr.hi, ss(2.45, 3.3, S)); if (cur.pourPart) cur.pourPart.mesh.material.emissiveIntensity = 0.4 + 0.7 * ss(3.0, 4, S); }
    aoMat.opacity = ss(1.0, 1.7, S) * (1 - ss(3.4, 3.9, S) * 0.4); ground.material.opacity = 0.3 * ss(1.0, 1.7, S);
    root.style.setProperty('--bp', (1 - ss(0.95, 1.9, S)).toFixed(3)); root.style.setProperty('--st', ss(0.9, 1.8, S).toFixed(3)); root.style.setProperty('--wm', ss(3.3, 3.95, S).toFixed(3));
    if ((S > 3.55) !== root.hasAttribute('data-warm')) S > 3.55 ? root.setAttribute('data-warm', '') : root.removeAttribute('data-warm');
  }
  // The drawing's title block: every answer is written into it as a new line.
  const esc = (t, n) => { t = String(t || '').trim(); return t.length > n ? t.slice(0, n - 1) + '\u2026' : t; };
  let tbKey = '', tbSeen = new Set();
  function titleBlock() {
    const rows = [['sheet', 'SNM \u00b7 DWG 01']];
    const whoT = info.who === 'res' ? 'Residential' : info.who === 'com' ? 'Commercial' : '';
    if (whoT || info.need) rows.push(['type', [whoT, esc(info.need, 24)].filter(Boolean).join(' \u00b7 ')]);
    const ex = info.extras.length, fin = info.finish ? esc(info.finish, 14) : '';
    if (fin || ex) rows.push(['fin', [fin && 'Finish ' + fin, ex && (ex === 1 ? '1 extra' : ex + ' extras')].filter(Boolean).join(' \u00b7 ')]);
    if (info.when) rows.push(['when', 'Needed \u00b7 ' + esc(info.when, 18)]);
    if (info.budget) rows.push(['bud', /not sure/i.test(info.budget) ? 'Budget \u00b7 to discuss' : 'Budget \u00b7 ' + esc(info.budget, 22)]);
    const nm = info.name.split(/\s+/).filter(Boolean), who = nm.length > 1 ? nm[0] + ' ' + nm[nm.length - 1][0] + '.' : nm[0] || '', loc = esc(info.loc, 16);
    if (who || loc) rows.push(['for', ['For', [who, loc].filter(Boolean).join(' \u00b7 ')].join(' ')]);
    const key = rows.map((r) => r[0] + ':' + r[1]).join('|');
    if (key === tbKey) return; tbKey = key;
    el.tb.textContent = '';
    rows.forEach(([id, txt]) => { const sp = document.createElement('span'); sp.textContent = txt.toUpperCase(); const sig = id + ':' + txt; if (!tbSeen.has(sig) && id !== 'sheet') sp.className = 'new'; tbSeen.add(sig); el.tb.appendChild(sp); });
    hudTop = el.top.getBoundingClientRect().height + 18; tbH = el.tb.getBoundingClientRect().height;
  }
  function hud() {
    const idx = S < 0.5 ? 0 : S < 1.5 ? 1 : S < 2.5 ? 2 : S < 3.5 ? 3 : 4;
    el.rail.forEach((li, k) => { li.style.setProperty('--f', clamp(S - k + 1).toFixed(2)); li.className = k === idx ? 'on' : k < idx ? 'done' : ''; });
    titleBlock();
    const lbl = label + '|' + idx;
    if (shown.label !== lbl) {
      shown.label = lbl; el.stepN.textContent = String(idx + 1); el.stepT.textContent = STAGES[idx];
      el.name.textContent = label; el.cap.textContent = idx === 3 && modelKey === 'resin' ? 'The resin is poured, cured and polished to a glass finish.' : CAPS[idx];
      root.setAttribute('aria-label', 'Live 3D preview: ' + label + ', ' + STAGES[idx].toLowerCase() + ' stage');
      slot.setAttribute('data-stage', String(idx));
    }
  }

  function resize() {
    const r = root.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    W = Math.round(r.width); H = Math.round(r.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap)); renderer.setSize(W, H, false);
    const tb = el.top.getBoundingClientRect(), bb = el.bot.getBoundingClientRect(); hudTop = tb.height + 18; tbH = el.tb.getBoundingClientRect().height; hudBot = Math.max(60, bb.height + 18);
    dirty = true;
  }
  const ro = new ResizeObserver(() => { resize(); }); ro.observe(root);
  const io = new IntersectionObserver((es) => { running = es[0].isIntersecting && !document.hidden; last = performance.now(); dirty = true; }); io.observe(root);
  document.addEventListener('visibilitychange', () => { running = !document.hidden; last = performance.now(); });

  // drag to turn (sideways only, so the page still scrolls up and down)
  let px = 0, pid = null;
  canvas.addEventListener('pointerdown', (e) => { pid = e.pointerId; px = e.clientX; dragging = true; try { canvas.setPointerCapture(pid); } catch (er) {} });
  canvas.addEventListener('pointermove', (e) => { if (!dragging || e.pointerId !== pid) return; dragAz = clamp(dragAz + (e.clientX - px) * 0.32, -38, 38); px = e.clientX; lastDrag = performance.now(); dirty = true; });
  const up = (e) => { if (e.pointerId === pid) dragging = false; };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); running = false; slot.setAttribute('data-fallback', ''); });

  // phones: while someone types, the stage shrinks to a strip so the keyboard has room
  const isField = (t) => t && t.matches && t.matches('input,textarea,select') && t.closest('.q-card');
  document.addEventListener('focusin', (e) => { if (mobile && isField(e.target)) slot.setAttribute('data-compact', ''); });
  document.addEventListener('focusout', () => { setTimeout(() => { if (!isField(document.activeElement)) slot.removeAttribute('data-compact'); }, 120); });

  function frame(now) {
    requestAnimationFrame(frame);
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    // watch the frame rate once, and lighten the load if this device struggles
    if (frames < 150 && !reduce) { frames++; acc += dt; if (frames === 150) { const avg = acc / 150; if (avg > 0.034 && dprCap > 1) { dprCap = 1; resize(); } else if (avg > 0.045 && shadowsOn) { shadowsOn = false; renderer.shadowMap.enabled = false; key.castShadow = false; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); } } }
    const diff = TS - S;
    if (Math.abs(diff) > 0.0008) { if (reduce) S = TS; else { const st = clamp(diff * (1 - Math.exp(-dt * 2.4)), -1.5 * dt, 1.5 * dt); S += Math.abs(st) < Math.abs(diff) ? st : diff; } dirty = true; } else if (S !== TS) { S = TS; dirty = true; }
    if (!dragging && dragAz !== 0 && now - lastDrag > 1500) { dragAz *= Math.exp(-dt * 1.6); if (Math.abs(dragAz) < 0.05) dragAz = 0; dirty = true; }
    let busy = false;
    if (pulse > 0) { pulse = Math.max(0, pulse - dt / 0.95); busy = true; if (pulse < 0.9 && cur && cur.fin !== finishId) applyFinish(cur); if (pulse === 0 && cur) applyFinish(cur); }
    if (cur) cur.optIds.forEach((id) => { const tgt = extrasOn.includes(id) ? 1 : 0, t0 = cur.optT[id] || 0; if (t0 !== tgt) { const n = t0 + Math.sign(tgt - t0) * dt / 0.7; cur.optT[id] = (tgt - t0) * (tgt - n) <= 0 ? tgt : n; busy = true; dirty = true; } });
    if (cur) { cur.vis += (cur.visT - cur.vis) * (1 - Math.exp(-dt * 7)); if (Math.abs(cur.visT - cur.vis) < 0.004) cur.vis = cur.visT; else busy = true; }
    for (let i = outgoing.length - 1; i >= 0; i--) { const o = outgoing[i]; o.vis += (0 - o.vis) * (1 - Math.exp(-dt * 9)); busy = true; if (o.vis < 0.01) { disposeModel(o); outgoing.splice(i, 1); } }
    if (!reduce || dirty || busy) {
      applyGlobal(); if (cur) applyModel(cur); outgoing.forEach(applyModel); hud(); placeCamera(now, dt); renderer.render(scene, camera); dirty = false;
    }
  }
  function disposeModel(m) { scene.remove(m.group); m.def.parts.forEach((p) => p.g.dispose()); m.wire.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); }); }
  resize();
  setModel('credenza'); if (cur) cur.vis = 1;
  requestAnimationFrame(frame);

  // warm up the heavier textures in idle moments, so picking a service never stalls
  const warm = ['walnut', 'marble', 'floorOak', 'plaster', 'brass', 'resin', 'floorStone', 'quartz'], ric = window.requestIdleCallback || ((f) => setTimeout(f, 80));
  const step = () => { const k = warm.shift(); if (!k) return; try { getMat(k); } catch (e) {} ric(step); };
  ric(step);
  // If the page re-draws and hands us a fresh empty slot, move the stage into it (the canvas and its context survive the move).
  function adopt(ns) { if (!ns || root.parentNode === ns) return; slot = ns; ns.appendChild(root); ns.setAttribute('data-ready', ''); shown.label = ''; resize(); dirty = true; }
  return { set, adopt, root, force: (s) => { S = TS = s; dirty = true; }, get S() { return S; } };
}
