// The pieces. Each builder lists parts in model space (metres, floor at y = 0, +z toward the viewer).
// A part: geometry, material key, position, rotation, and (optionally) late:true for things that arrive at the finishing stage.
import * as THREE from 'three';
import { RB, CY, uvm, merge, mergeVC, slab, shaker, flutes, bar, vase, bowl, lathe, longAxis } from './geo.js';
import { PAINT as P } from './mats.js';

class Bld {
  constructor() { this.parts = []; this.cam = { el: 0 }; this.room = { kind: 'home', floor: 'oak', wallZ: -1, pend: [] }; }
  add(g, m, o = {}) { const p = { g, m, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, late: false, kind: '', ...o }; this.parts.push(p); return p; }
  box(w, h, d, x, y, z, m, o = {}) { const g = RB(w, h, d, o.r); uvm(g, o.grain === undefined ? longAxis(w, h, d) : o.grain); return this.add(g, m, { x, y, z, ...o }); }
  hw(geos, m = 'brass', o = {}) { if (geos.length) this.add(merge(geos), m, { late: true, kind: 'hw', ...o }); }
}
const at = (g, x, y, z) => { g.translate(x, y, z); const a = g.userData.boxes; if (a) for (let i = 0; i < a.length; i += 3) { a[i] += x; a[i + 1] += y; a[i + 2] += z; } return g; };
const barAt = (len, dir, x, y, z, flip) => { const g = bar(len, dir); if (flip) g.rotateY(Math.PI); return at(g, x, y, z); };
const sph = (r, ws = 24, hs = 16) => new THREE.SphereGeometry(r, ws, hs);
const PAL = ['#e6e1d8', '#22304a', '#6b7d6a', '#b8a284', '#37373b', '#85604a', '#d8ccb8', '#2e4b4e', '#9aa3ad', '#7b4b4f'];

// ---------- something else: a fluted credenza ----------
function credenza(b, o = {}) {
  const W = o.W || 1.8, X = o.x || 0, Z = o.z || 0, legH = 0.18, H = 0.56, D = 0.46, hw = [], hd = [];
  b.box(W, H, D - 0.02, X, legH + H / 2, Z, 'walnut', { fin: true });
  b.box(W + 0.04, 0.03, D + 0.03, X, legH + H + 0.015, Z, 'walnut', { fin: true });
  const dw = W / 3 - 0.008;
  for (let i = 0; i < 3; i++) {
    const x = X + (i - 1) * (W / 3);
    b.add(flutes(dw, H - 0.04, 0.034, Math.round(dw / 0.03)), 'oak', { x, y: legH + H / 2, z: Z + D / 2 - 0.004 });
    hd.push(barAt(0.16, 'v', x + (i === 2 ? -1 : 1) * (dw / 2 - 0.05), legH + H / 2, Z + D / 2 + 0.014));
  }
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) legs.push(at(CY(0.017, 0.009, legH, 14), X + sx * (W / 2 - 0.07), legH / 2, Z + sz * (D / 2 - 0.08)));
  hw.push(...legs); b.hw(hw); b.hw(hd, 'brass', { opt: 'handles' });
  b.add(at(vase(0.3, 0.085), X + W * 0.3, legH + H + 0.03, Z), 'ceramic', { late: true, kind: 'decor', opt: 'styling' });
  b.add(mergeVC([[at(RB(0.26, 0.04, 0.19), X - W * 0.3, legH + H + 0.05, Z), '#6b7d6a'], [at(RB(0.24, 0.035, 0.18), X - W * 0.3, legH + H + 0.087, Z + 0.01), '#b8a284'], [at(RB(0.22, 0.03, 0.17), X - W * 0.3, legH + H + 0.12, Z), '#22304a']]), 'vc', { late: true, kind: 'decor', opt: 'styling' });
  b.room = { kind: 'home', floor: 'oak', wallZ: Z - D / 2 - 0.03, pend: [], art: { x: X, y: 1.5, w: 1.15, h: 0.82, opt: 'art' } };
}

// ---------- kitchen: a run of cabinets with a hood, and an island with stools ----------
function kitchen(b) {
  const Z0 = -1.26, C = P.greige, hw = [], hwU = [], hwI = [];
  b.box(3.4, 0.72, 0.58, 0, 0.46, Z0 + 0.29, C, { fin: true });
  b.box(3.38, 0.1, 0.5, 0, 0.05, Z0 + 0.31, P.black);
  b.box(3.5, 1.46, 0.02, 0, 1.58, Z0 + 0.0, P.white);
  const zf = Z0 + 0.58 + 0.011;
  [-1.275, -0.425, 0.425, 1.275].forEach((xm, i) => {
    if (i === 0 || i === 3) {
      [[0.26, 0.235], [0.24, 0.491], [0.2, 0.717]].forEach(([h, y]) => { b.add(shaker(0.835, h, 0.02, 0.055), C, { x: xm, y, z: zf, fin: true }); hw.push(barAt(0.2, 'h', xm, y + (h > 0.22 ? 0.05 : 0.03), zf + 0.01)); });
    } else {
      [-1, 1].forEach((s) => { const x = xm + s * 0.2085; b.add(shaker(0.41, 0.7, 0.02, 0.058), C, { x, y: 0.46, z: zf, fin: true }); hw.push(barAt(0.16, 'v', x - s * 0.15, 0.64, zf + 0.01)); });
    }
  });
  b.box(3.46, 0.04, 0.64, 0, 0.84, Z0 + 0.32, 'marble');
  b.box(3.4, 0.58, 0.016, 0, 1.15, Z0 + 0.024, 'marble', { opt: 'backsplash' });
  [-1.125, 1.125].forEach((xc) => {
    b.box(1.15, 0.72, 0.33, xc, 1.86, Z0 + 0.165, C, { fin: true });
    [-1, 1].forEach((s) => { const x = xc + s * 0.2875; b.add(shaker(0.565, 0.7, 0.02, 0.058), 'oak', { x, y: 1.86, z: Z0 + 0.341 }); hwU.push(barAt(0.14, 'v', x - s * 0.22, 1.62, Z0 + 0.351)); });
  });
  const hood = CY(0.14, 0.46, 0.25, 4); hood.rotateY(Math.PI / 4); hood.scale(1, 1, 0.55);
  b.add(at(hood, 0, 1.625, Z0 + 0.2), 'steel', { late: true, kind: 'slide', opt: 'hood' });
  b.add(at(RB(0.22, 0.78, 0.2), 0, 2.135, Z0 + 0.12), 'steel', { late: true, kind: 'slide', opt: 'hood' });
  // island
  b.box(1.9, 0.72, 0.7, 0, 0.46, 0.73, P.teal, { opt: 'island' });
  b.box(1.86, 0.1, 0.62, 0, 0.05, 0.73, P.black, { opt: 'island' });
  [-0.63, 0, 0.63].forEach((x) => { b.add(shaker(0.6, 0.66, 0.02, 0.055), P.teal, { x, y: 0.46, z: 0.369, ry: Math.PI, opt: 'island' }); hwI.push(barAt(0.2, 'h', x, 0.64, 0.358, true)); });
  b.add(flutes(1.9, 0.66, 0.034, 63), 'oak', { x: 0, y: 0.46, z: 1.095, opt: 'island' });
  b.box(2.2, 0.04, 1.05, 0, 0.9, 0.855, 'marble', { opt: 'island' });
  const seats = [], legs = [];
  [-0.6, 0, 0.6].forEach((x) => { const s = CY(0.17, 0.17, 0.05, 32); uvm(s, 0); seats.push(at(s, x, 0.66, 1.62)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, c]) => legs.push(at(CY(0.012, 0.008, 0.63, 10), x + a * 0.11, 0.315, 1.62 + c * 0.11))); });
  b.add(merge(seats), 'oak', { opt: 'island' });
  b.add(merge(legs), 'steel', { late: true, kind: 'hw', opt: 'island' });
  b.add(at(RB(0.56, 0.012, 0.38), 0.425, 0.866, Z0 + 0.32), 'steelLight', { late: true, kind: 'hw' });
  const fx = [at(CY(0.011, 0.011, 0.3, 10), 0.425, 1.0, Z0 + 0.1)]; const arm = CY(0.01, 0.01, 0.2, 10); arm.rotateX(Math.PI / 2); fx.push(at(arm, 0.425, 1.15, Z0 + 0.2));
  b.hw(fx);
  b.hw(hw); b.hw(hwU); b.hw(hwI, 'brass', { opt: 'island' });
  b.add(at(bowl(0.17, 0.09), 0.3, 0.92, 0.8), 'ceramic', { late: true, kind: 'decor', opt: 'island' });
  b.room = { kind: 'home', floor: 'oak', wallZ: Z0 - 0.02, pend: [-0.6, 0, 0.6].map((x) => ({ x, y: 1.8, z: 0.85, opt: 'pendants' })) };
}

// ---------- vanity: floating double vanity with round mirrors ----------
function vanity(b) {
  const hw = [];
  b.box(1.3, 0.44, 0.46, 0, 0.57, 0, 'walnut', { fin: true });
  [-1, 1].forEach((c) => [0.458, 0.674].forEach((y) => { b.box(0.628, 0.208, 0.02, c * 0.32, y, 0.235, 'oak', { grain: 1, fin: true }); hw.push(barAt(0.18, 'h', c * 0.32, y + 0.05, 0.245)); }));
  b.box(1.34, 0.03, 0.5, 0, 0.805, 0, 'marble');
  const basins = [], fx = [], mir = [], rings = [], halo = [];
  [-0.32, 0.32].forEach((x) => {
    basins.push(at(bowl(0.2, 0.14), x, 0.82, 0.02));
    const sp = CY(0.011, 0.011, 0.19, 10); sp.rotateX(Math.PI / 2); fx.push(at(sp, x, 1.02, -0.145));
    fx.push(at(CY(0.011, 0.011, 0.07, 10), x, 0.985, -0.06)); fx.push(at(CY(0.03, 0.03, 0.01, 20).rotateX(Math.PI / 2), x, 1.02, -0.24));
    const m = CY(0.27, 0.27, 0.018, 64); m.rotateX(Math.PI / 2); mir.push(at(m, x, 1.55, -0.225));
    rings.push(at(new THREE.TorusGeometry(0.275, 0.012, 10, 64), x, 1.55, -0.222));
    halo.push(at(new THREE.TorusGeometry(0.303, 0.006, 8, 64), x, 1.55, -0.238));
  });
  b.add(merge(basins), 'ceramic', { late: true, kind: 'hw', opt: 'sinks' });
  b.add(merge(mir), 'mirror', { late: true, kind: 'glass', opt: 'mirrors' });
  b.hw(fx, 'brass', { opt: 'sinks' }); b.hw(rings, 'brass', { opt: 'mirrors' }); b.hw(hw); b.add(merge(halo), 'led', { late: true, kind: 'hw', opt: 'mirrors' });
  b.add(at(vase(0.22, 0.05), 0.6, 0.82, 0.05), 'ceramic', { late: true, kind: 'decor', opt: 'styling' });
  b.room = { kind: 'home', floor: 'stone', wallZ: -0.25, pend: [] };
}

// ---------- closet: shelving, drawers and hanging rails with clothes ----------
function closet(b) {
  const xs = [-1.3, -0.45, 0.45, 1.3], hw = [], rods = [], led = [];
  b.box(2.6, 2.4, 0.02, 0, 1.2, -0.25, P.white, { fin: true });
  xs.forEach((x) => b.box(0.02, 2.4, 0.52, x, 1.2, 0, P.white, { fin: true }));
  b.box(2.62, 0.02, 0.52, 0, 2.41, 0, P.white, { fin: true });
  b.box(2.58, 0.08, 0.5, 0, 0.04, 0.01, P.black);
  [0.2, 0.43, 0.66].forEach((y) => { b.add(shaker(0.82, 0.22, 0.02, 0.05), 'oak', { x: -0.875, y, z: 0.265, opt: 'drawers' }); hw.push(barAt(0.16, 'h', -0.875, y + 0.04, 0.275)); });
  const shelfA = [1.05, 1.4, 1.75, 2.1].map((y) => slab(0.83, 0.025, 0.5, -0.875, y, 0, 0));
  const shelfB = [2.2].map((y) => slab(0.88, 0.025, 0.5, 0, y, 0, 0));
  const shelfC = [0.3, 0.6].map((y) => slab(0.83, 0.025, 0.5, 0.875, y, 0, 0));
  b.add(merge([...shelfA, ...shelfB, ...shelfC]), 'oak');
  const stack = [];
  [1.05, 1.4, 1.75].forEach((y, i) => [-1.12, -0.68].forEach((x, j) => { for (let k = 0; k < 3; k++) stack.push([at(RB(0.3, 0.05, 0.38, 0.012), x, y + 0.0375 + k * 0.052, 0.02), PAL[(i * 3 + j * 2 + k) % PAL.length]]); }));
  const shoes = []; [0.3, 0.6].forEach((y, i) => { for (let k = 0; k < 4; k++) shoes.push([at(RB(0.16, 0.11, 0.3, 0.02), 0.55 + k * 0.2, y + 0.07, 0.02), i ? '#37373b' : '#85604a']); });
  b.add(mergeVC([...stack, ...shoes]), 'vc', { late: true, kind: 'decor', opt: 'styling' });
  const garm = (n, x0, x1, ytop, len, off) => { const a = []; for (let i = 0; i < n; i++) { const g = RB(0.034, len, 0.4, 0.01); g.rotateY(((i * 7) % 5 - 2) * 0.03); a.push([at(g, x0 + (x1 - x0) * (i / (n - 1)), ytop - 0.02 - len / 2, 0.01), PAL[(i + off) % PAL.length]]); } return a; };
  b.add(mergeVC(garm(11, -0.38, 0.38, 1.95, 0.72, 0)), 'fabric', { late: true, kind: 'decor', opt: 'rails' });
  b.add(mergeVC(garm(11, -0.38, 0.38, 1.05, 0.62, 3)), 'fabric', { late: true, kind: 'decor', opt: 'rails' });
  b.add(mergeVC(garm(11, 0.5, 1.25, 1.95, 1.3, 6)), 'fabric', { late: true, kind: 'decor', opt: 'rails' });
  [[0, 1.95], [0, 1.05], [0.875, 1.95]].forEach(([x, y]) => { const r = CY(0.011, 0.011, 0.86, 10); r.rotateZ(Math.PI / 2); rods.push(at(r, x, y, 0)); });
  [[-0.875, 1.025], [-0.875, 1.375], [-0.875, 1.725], [-0.875, 2.075], [0, 2.175]].forEach(([x, y]) => led.push(at(RB(0.78, 0.006, 0.012, 0.002), x, y, 0.235)));
  b.hw(rods, 'brass', { opt: 'rails' }); b.hw(hw, 'brass', { opt: 'drawers' }); b.add(merge(led), 'led', { late: true, kind: 'hw', opt: 'lighting' });
  b.room = { kind: 'home', floor: 'oak', wallZ: -0.27, pend: [] };
}

// ---------- built-in media wall ----------
function builtin(b) {
  const hw = [], led = [];
  b.box(3.4, 2.6, 0.02, 0, 1.3, -0.2, P.teal, { fin: true });
  b.box(3.4, 0.08, 0.38, 0, 0.04, 0, P.black);
  b.box(3.4, 0.56, 0.4, 0, 0.36, 0, P.teal, { fin: true });
  [-1.275, -0.425, 0.425, 1.275].forEach((x) => { b.add(flutes(0.83, 0.52, 0.034, 28), 'walnut', { x, y: 0.36, z: 0.21 }); hw.push(barAt(0.16, 'v', x + (x < 0 ? 0.3 : -0.3), 0.36, 0.228)); });
  b.box(3.44, 0.03, 0.42, 0, 0.655, 0, 'oak');
  [-0.78, 0.78].forEach((x) => b.box(0.02, 1.64, 0.36, x, 1.46, -0.01, 'oak'));
  [-1.69, 1.69].forEach((x) => b.box(0.02, 1.64, 0.36, x, 1.46, -0.01, 'oak'));
  b.add(merge([1.0, 1.4, 1.8, 2.2].flatMap((y) => [-1.235, 1.235].map((x) => slab(0.89, 0.025, 0.34, x, y, -0.01, 0)))), 'oak');
  b.box(3.4, 0.3, 0.38, 0, 2.45, 0, P.teal, { fin: true });
  [-1.1, 0, 1.1].forEach((x) => { b.add(shaker(1.08, 0.27, 0.02, 0.045), 'oak', { x, y: 2.45, z: 0.2 }); });
  b.add(at(RB(1.4, 0.8, 0.03, 0.006), 0, 1.5, -0.12), 'tv', { late: true, kind: 'glass', opt: 'tv' });
  b.add(at(RB(1.43, 0.83, 0.03, 0.008), 0, 1.5, -0.145), 'steel', { late: true, kind: 'hw', opt: 'tv' });
  const bk = [];
  [[-1.235, 1.0], [-1.235, 1.8], [1.235, 1.4], [1.235, 2.2]].forEach(([x, y], i) => { for (let k = 0; k < 5; k++) bk.push([at(RB(0.04 + (k % 2) * 0.01, 0.2 + (k % 3) * 0.04, 0.2, 0.004), x - 0.3 + k * 0.045, y + 0.1 + (k % 3) * 0.02, -0.03), PAL[(i + k * 2) % PAL.length]]); });
  b.add(mergeVC(bk), 'vc', { late: true, kind: 'decor', opt: 'styling' });
  b.add(at(vase(0.26, 0.07), -1.0, 1.4 + 0.0125, 0), 'ceramic', { late: true, kind: 'decor', opt: 'styling' });
  b.add(at(vase(0.22, 0.06), 1.0, 1.8 + 0.0125, 0), 'ceramic', { late: true, kind: 'decor', opt: 'styling' });
  [-0.78, 0.78].forEach((x) => led.push(at(RB(0.008, 1.6, 0.008, 0.002), x + (x < 0 ? -0.012 : 0.012), 1.46, 0.17)));
  led.push(at(RB(3.2, 0.008, 0.02, 0.002), 0, 2.28, 0.16));
  b.hw(hw, 'brass', { opt: 'handles' }); b.add(merge(led), 'led', { late: true, kind: 'hw', opt: 'lighting' });
  b.room = { kind: 'home', floor: 'oak', wallZ: -0.22, pend: [] };
}

// ---------- resin river table ----------
function resinTable(b) {
  const N = 64, L = 2.2, xs = Array.from({ length: N + 1 }, (_, i) => -L / 2 + (L * i) / N);
  const c = (x) => 0.06 * Math.sin(x * 2.2 + 0.5) + 0.035 * Math.sin(x * 5.1 + 1.2);
  const w = (x) => 0.075 + 0.05 * Math.pow(Math.sin(x * 1.6 + 1.0), 2) + 0.02 * Math.sin(x * 4.3);
  const outer = (x, s) => s * (0.475 + 0.012 * Math.sin(x * 6 + s) + 0.008 * Math.sin(x * 13 + 2 * s));
  const poly = (edgeA, edgeB) => { const sh = new THREE.Shape(); sh.moveTo(xs[0], edgeA(xs[0])); xs.forEach((x) => sh.lineTo(x, edgeA(x))); for (let i = N; i >= 0; i--) sh.lineTo(xs[i], edgeB(xs[i])); return sh; };
  const ext = (sh, depth, bev) => { const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bev, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 1, steps: 1 }); g.rotateX(Math.PI / 2); g.translate(0, depth, 0); return g; };
  const sA = ext(poly((x) => outer(x, 1), (x) => c(x) + w(x)), 0.05, true), sB = ext(poly((x) => outer(x, -1), (x) => c(x) - w(x)), 0.05, true);
  const rv = ext(poly((x) => c(x) + w(x), (x) => c(x) - w(x)), 0.05, false);
  b.add(sA, 'walnut', { y: 0.7 }); b.add(sB, 'walnut', { y: 0.7 });
  const r = b.add(rv, 'resin', { y: 0.7, late: true, kind: 'resin' }); r.pourAxis = [1, 0, 0];
  [-0.82, 0.82].forEach((x) => { b.box(0.05, 0.7, 0.7, x, 0.35, 0, 'steel', { r: 0.008 }); b.box(0.09, 0.025, 0.82, x, 0.0125, 0, 'steel', { r: 0.006 }); });
  b.add(at(vase(0.3, 0.07), 0.5, 0.75, 0.12), 'ceramic', { late: true, kind: 'decor', opt: 'styling' });
  b.add(at(bowl(0.16, 0.08), -0.45, 0.75, -0.14), 'ceramic', { late: true, kind: 'decor', opt: 'styling' });
  b.box(1.7, 0.05, 0.34, 0, 0.455, 0.82, 'walnut', { opt: 'bench' });
  [-0.7, 0.7].forEach((x) => b.box(0.04, 0.43, 0.3, x, 0.215, 0.82, 'steel', { r: 0.006, opt: 'bench' }));
  b.cam = { el: 17 };
  b.room = { kind: 'home', floor: 'oak', wallZ: -1.5, pend: [-0.7, 0, 0.7].map((x) => ({ x, y: 1.5, z: 0, opt: 'pendants' })) };
}

// ---------- millwork package: panelled wall with a door ----------
function millwork(b) {
  const Wt = P.white, Tl = P.teal, st = [-1.78, -1.28, -0.78, -0.28, 0.22, 0.72], xm = -0.54;
  b.box(3.6, 2.7, 0.02, 0, 1.35, -0.035, Wt);
  b.box(3.6, 0.14, 0.03, 0, 0.07, 0.012, Wt);
  b.add(merge([...st.map((x) => slab(0.07, 0.84, 0.035, x, 0.56, 0)), slab(2.56, 0.08, 0.035, xm, 0.97, 0), slab(2.56, 0.07, 0.035, xm, 0.175, 0)]), Tl, { fin: true });
  b.add(merge([-1.53, -1.03, -0.53, -0.03, 0.47].map((x) => slab(0.38, 0.66, 0.018, x, 0.57, 0.0, 1))), Tl, { fin: true });
  b.box(2.62, 0.05, 0.05, xm, 1.03, 0.008, Wt);
  b.add(merge([...st.map((x) => slab(0.06, 1.4, 0.03, x, 1.8, 0)), slab(2.56, 0.07, 0.03, xm, 2.5, 0), slab(2.56, 0.07, 0.03, xm, 1.12, 0)]), Wt);
  b.add(merge([-1.53, -1.03, -0.53, -0.03, 0.47].map((x) => slab(0.4, 1.2, 0.014, x, 1.81, 0.0, 1))), Wt);
  b.add(merge([slab(3.6, 0.09, 0.07, 0, 2.64, 0.02, 0), slab(3.6, 0.05, 0.1, 0, 2.575, 0.035, 0), slab(3.6, 0.04, 0.04, 0, 2.52, 0.0, 0)]), Wt, { opt: 'crown' });
  b.add(merge([slab(0.07, 2.16, 0.04, 0.77, 1.08, 0.005, 1), slab(0.07, 2.16, 0.04, 1.73, 1.08, 0.005, 1), slab(1.03, 0.08, 0.04, 1.25, 2.2, 0.005, 0)]), Wt, { opt: 'door' });
  b.add(shaker(0.84, 2.06, 0.045, 0.12), 'walnut', { x: 1.25, y: 1.06, z: 0.012, opt: 'door' });
  b.hw([barAt(0.18, 'v', 0.9, 1.0, 0.036)], 'brass', { opt: 'door' });
  const sc = [], scl = [];
  [-1.28, -0.28].forEach((x) => { sc.push(at(RB(0.07, 0.24, 0.03, 0.01), x, 1.66, 0.04)); sc.push(at(CY(0.045, 0.075, 0.14, 20), x, 1.72, 0.1)); scl.push(at(CY(0.04, 0.04, 0.012, 16), x, 1.655, 0.1)); });
  b.hw(sc, 'brass', { opt: 'sconces' }); b.add(merge(scl), 'led', { late: true, kind: 'hw', opt: 'sconces' });
  b.room = { kind: 'home', floor: 'oak', wallZ: -0.06, pend: [] };
}

// ---------- slat feature wall, optional resin river with LED ----------
function featureWall(b, o = {}) {
  const W = o.W || 3.4, X = o.x || 0, Z = o.z || 0, H = 2.6, river = o.river !== false, led = [];
  b.box(W, H, 0.03, X, H / 2, Z - 0.03, P.black);
  const pitch = 0.068, n = Math.floor(W / pitch), grp = [[], [], [], []];
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + pitch * (i + 0.5);
    if (river && Math.abs(x) < 0.29) continue;
    grp[Math.min(3, Math.floor((i / n) * 4))].push(slab(0.048, H - 0.02, 0.05, X + x, H / 2, Z + 0.015, 1));
  }
  grp.forEach((g) => g.length && b.add(merge(g), 'oak', { fin: true }));
  if (river) {
    const sh = new THREE.Shape(), M = 48, ys = Array.from({ length: M + 1 }, (_, i) => 0.04 + ((H - 0.08) * i) / M);
    const xl = (y) => -0.2 + 0.05 * Math.sin(y * 2.6 + 0.4) + 0.02 * Math.sin(y * 7), xr = (y) => 0.2 + 0.06 * Math.sin(y * 2.2 + 2) + 0.02 * Math.sin(y * 6.5);
    sh.moveTo(xl(ys[0]), ys[0]); ys.forEach((y) => sh.lineTo(xl(y), y)); for (let i = M; i >= 0; i--) sh.lineTo(xr(ys[i]), ys[i]);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false, curveSegments: 1, steps: 1 });
    const r = b.add(g, 'resin', { x: X, z: Z - 0.01, late: true, kind: 'resin' }); r.pourAxis = [0, 1, 0];
  }
  led.push(at(RB(W - 0.1, 0.01, 0.02, 0.003), X, H - 0.04, Z + 0.05), at(RB(W - 0.1, 0.01, 0.02, 0.003), X, 0.1, Z + 0.05));
  b.add(merge(led), 'led', { late: true, kind: 'hw', ...(o.optLed ? { opt: 'lighting' } : {}) });
  b.box(W, 0.08, 0.07, X, 0.04, Z + 0.02, P.black);
  if (o.plate) { b.hw([at(RB(1.2, 0.16, 0.012, 0.003), X + (o.plateX || 0), 1.65, Z + 0.062)], 'brass', { opt: 'plate' }); }
}
function deskUnit(b, o = {}) {
  const W = o.W || 2.6, X = o.x || 0, Z = o.z || 0.45;
  b.box(W - 0.04, 0.98, 0.58, X, 0.49, Z, P.black);
  b.box(W - 0.1, 0.08, 0.5, X, 0.04, Z - 0.02, P.black);
  b.add(flutes(W - 0.04, 0.9, 0.04, Math.round(W / 0.03)), 'oak', { x: X, y: 0.5, z: Z + 0.29 + 0.016, fin: true });
  b.box(W + 0.1, 0.04, 0.72, X, 1.0, Z, 'marble');
  b.box(W + 0.1, 0.07, 0.2, X, 1.065, Z + 0.23, 'marble', { late: true, kind: 'slide', ...(o.optLedge ? { opt: 'ledge' } : {}) });
  b.hw([at(RB(W - 0.1, 0.014, 0.014, 0.003), X, 0.96, Z + 0.34)]);
}
function reception(b) {
  featureWall(b, { x: 0, z: -1.2, W: 3.6, river: false, plate: true, optLed: true });
  deskUnit(b, { x: 0, z: 0.45, W: 2.6, optLedge: true });
  b.room = { kind: 'office', floor: 'stone', wallZ: -1.27, pend: [-0.8, 0.8].map((x) => ({ x, y: 1.95, z: 0.5, dome: true })) };
}
function feature(b) {
  featureWall(b, { W: 3.4, plate: true, plateX: 1.0, optLed: true });
  b.add(at(RB(2.1, 0.06, 0.38, 0.006), 0, 0.46, 0.2), 'oak', { late: true, kind: 'slide', opt: 'shelf' });
  b.room = { kind: 'office', floor: 'stone', wallZ: -0.065, pend: [] };
}

// ---------- retail fixtures: wall display, cash wrap, display table ----------
function retail(b) {
  const upr = [-1.5, -0.5, 0.5, 1.5], z0 = -1.0, led = [], items = [];
  b.box(3.04, 2.2, 0.015, 0, 1.1, z0 - 0.18, P.black);
  upr.forEach((x) => b.box(0.035, 2.2, 0.38, x, 1.1, z0, 'steel', { r: 0.006 }));
  const ys = [0.35, 0.75, 1.15, 1.55, 1.95];
  b.add(merge(ys.flatMap((y) => [-1, 0, 1].map((c) => slab(0.96, 0.03, 0.34, c, y, z0 + 0.01, 0)))), 'oak', { fin: true });
  ys.forEach((y, r) => [-1, 0, 1].forEach((c, k) => {
    led.push(at(RB(0.9, 0.006, 0.012, 0.002), c, y - 0.02, z0 + 0.16));
    for (let i = 0; i < 6; i++) { const col = PAL[(r * 3 + k * 2 + i) % PAL.length], x = c - 0.38 + i * 0.15; items.push([(i + r) % 3 === 0 ? at(RB(0.11, 0.16, 0.11, 0.008), x, y + 0.095, z0) : at(CY(0.04, 0.04, 0.2 - (i % 2) * 0.05, 14), x, y + 0.115 - (i % 2) * 0.025, z0), col]); }
  }));
  b.add(mergeVC(items), 'vc', { late: true, kind: 'decor', opt: 'products' });
  b.add(merge(led), 'led', { late: true, kind: 'hw', opt: 'lighting' });
  b.box(1.5, 1.05, 0.6, 1.0, 0.525, 0.55, P.black);
  b.add(flutes(1.46, 0.98, 0.04, 48), 'walnut', { x: 1.0, y: 0.52, z: 0.866 });
  b.box(1.56, 0.04, 0.66, 1.0, 1.07, 0.55, 'marble');
  b.hw([at(RB(1.46, 0.016, 0.016, 0.003), 1.0, 0.99, 0.89)]);
  b.box(1.2, 0.8, 0.6, -0.9, 0.4, 0.75, P.teal, { opt: 'table', fin: true });
  b.box(1.26, 0.03, 0.66, -0.9, 0.815, 0.75, 'oak', { opt: 'table' });
  const top = []; for (let i = 0; i < 5; i++) top.push([i % 2 ? at(RB(0.14, 0.1, 0.14, 0.01), -1.3 + i * 0.2, 0.88, 0.72) : at(CY(0.05, 0.05, 0.14, 16), -1.3 + i * 0.2, 0.9, 0.78), PAL[(i * 3) % PAL.length]]);
  b.add(mergeVC(top), 'vc', { late: true, kind: 'decor', opt: 'table' });
  b.room = { kind: 'office', floor: 'stone', wallZ: z0 - 0.2, pend: [-0.9, 1.0].map((x) => ({ x, y: 1.85, z: 0.7, dome: true, opt: 'pendants' })) };
}

// ---------- full interior fit-out: feature wall, reception, glass partition, bench ----------
function fitout(b) {
  featureWall(b, { x: 0, z: -1.2, W: 2.6, river: true });
  deskUnit(b, { x: 0, z: 0.35, W: 1.7 });
  const fr = [], gl = [], px = 1.95, pz = -0.35;
  fr.push(at(RB(0.04, 2.3, 0.05, 0.006), px - 0.7, 1.15, pz), at(RB(0.04, 2.3, 0.05, 0.006), px + 0.7, 1.15, pz), at(RB(0.04, 2.3, 0.05, 0.006), px, 1.15, pz), at(RB(1.44, 0.04, 0.05, 0.006), px, 2.3, pz), at(RB(1.44, 0.04, 0.05, 0.006), px, 0.03, pz));
  gl.push(at(RB(0.66, 2.22, 0.012, 0.002), px - 0.35, 1.15, pz), at(RB(0.66, 2.22, 0.012, 0.002), px + 0.35, 1.15, pz));
  b.add(merge(fr), 'steel', { opt: 'partition' });
  b.add(merge(gl), 'glass', { late: true, kind: 'glass', opt: 'partition' });
  b.box(1.1, 0.42, 0.4, -1.85, 0.21, -0.15, P.sage, { opt: 'bench' });
  b.add(at(RB(1.08, 0.08, 0.38, 0.03), -1.85, 0.46, -0.15), 'walnut', { late: true, kind: 'slide', opt: 'bench' });
  b.room = { kind: 'office', floor: 'stone', wallZ: -1.25, pend: [-0.5, 0.3].map((x) => ({ x, y: 1.95, z: 0.4, dome: true, opt: 'pendants' })) };
}

export const MODELS = { credenza, kitchen, vanity, closet, builtin, resin: resinTable, millwork, reception, feature, retail, fitout };
export const KEY = { other: 'credenza', kitchen: 'kitchen', vanity: 'vanity', closet: 'closet', builtin: 'builtin', resin: 'resin', millwork: 'millwork', reception: 'reception', feature: 'feature', retail: 'retail', fitout: 'fitout' };

export function build(key) {
  const b = new Bld();
  MODELS[key](b);
  const bb = new THREE.Box3(), E = new THREE.Euler(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), c = new THREE.Vector3(), M = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1);
  b.parts.forEach((p) => {
    p.g.computeBoundingBox(); p.g.boundingBox.getCenter(c); p.g.translate(-c.x, -c.y, -c.z);
    const bxs = p.g.userData.boxes; if (bxs) for (let i = 0; i < bxs.length; i += 3) { bxs[i] -= c.x; bxs[i + 1] -= c.y; bxs[i + 2] -= c.z; }
    E.set(p.rx, p.ry, p.rz); V.copy(c).applyEuler(E); p.x += V.x; p.y += V.y; p.z += V.z;
    p.g.computeBoundingBox(); Q.setFromEuler(E); M.compose(V.set(p.x, p.y, p.z), Q, one);
    p.bb = p.g.boundingBox.clone().applyMatrix4(M);
    if (p.kind !== 'decor' && !p.opt) bb.union(p.bb);
  });
  const size = bb.getSize(new THREE.Vector3()), cen = bb.getCenter(new THREE.Vector3());
  b.parts.forEach((p, i) => {
    const yn = (p.y - bb.min.y) / (size.y || 1), xn = (p.x - cen.x) / ((size.x || 1) / 2);
    const s = (i * 0.6180339) % 1, s2 = (i * 0.7548776) % 1, s3 = (i * 0.5698403) % 1;
    p.o = p.late ? Math.min(1, Math.max(0, (xn + 1) / 2)) : Math.min(1, Math.max(0, yn * 0.78 + ((xn + 1) / 2) * 0.22));
    p.from = [xn * 0.5 + (s - 0.5) * 0.5, 0.7 + 0.9 * s2, 1.1 + 1.0 * s3];
    p.fromR = [(s2 - 0.5) * 0.8, (s - 0.5) * 1.2, (s3 - 0.5) * 0.6];
  });
  return { parts: b.parts, room: b.room, cam: b.cam, box: bb, size, center: cen };
}
