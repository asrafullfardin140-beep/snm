// Geometry helpers shared by every model. Units are metres. y is up, +z faces the viewer.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const ni = (g) => (g.index ? g.toNonIndexed() : g);
export const RB = (w, h, d, r = 0.004) => { const g = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, Math.min(w, h, d) * 0.45)); g.userData.rb = true; return g; };
export const CY = (rt, rb, h, seg = 20) => new THREE.CylinderGeometry(rt, rb, h, seg, 1);
let useed = 0;
// Texture coordinates in metres, so grain keeps the same scale on every part; grain runs along the chosen axis.
export function uvm(g, grain) {
  const p = g.attributes.position, n = g.attributes.normal;
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(p.count * 2), 2));
  const uv = g.attributes.uv, s = ++useed, ou = (s * 0.371) % 1.7, ov = (s * 0.613) % 1.3;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    const dom = ax >= ay && ax >= az ? 0 : ay >= az ? 1 : 2;
    const a = [p.getX(i), p.getY(i), p.getZ(i)], pl = [0, 1, 2].filter((k) => k !== dom);
    let u, v;
    if (pl.includes(grain)) { u = a[grain]; v = a[pl.find((k) => k !== grain)]; } else { u = a[pl[0]]; v = a[pl[1]]; }
    uv.setXY(i, u + ou, v + ov);
  }
  return g;
}
export const longAxis = (w, h, d) => (w >= h && w >= d ? 0 : h >= d ? 1 : 2);
export const T = (g, x = 0, y = 0, z = 0) => g.translate(x, y, z);
// Rounded boxes have no sharp edges for a line drawing to pick up, so merged parts remember their boxes (userData.boxes).
export function merge(list) {
  const boxes = [];
  list.forEach((g) => { if (g.userData.rb) { g.computeBoundingBox(); const b = g.boundingBox; boxes.push(b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z); } else if (g.userData.boxes) boxes.push(...g.userData.boxes); });
  const geos = list.map(ni).map((g) => { const c = g.clone(); ['uv1', 'uv2', 'tangent'].forEach((k) => c.deleteAttribute(k)); return c; });
  const m = mergeGeometries(geos, false); m.userData.boxes = boxes; return m;
}
export function colored(g, hex) {
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
export function mergeVC(items) { // [[geometry, '#hex'], ...]
  return merge(items.map(([g, hex]) => { const c = ni(g).clone(); if (!c.attributes.uv) c.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(c.attributes.position.count * 2), 2)); return colored(c, hex); }));
}
// A box with grain texture coordinates, translated into place (for merging).
export function slab(w, h, d, x, y, z, grain, r) { const g = RB(w, h, d, r); uvm(g, grain === undefined ? longAxis(w, h, d) : grain); g.translate(x, y, z); return g; }
// Shaker door or drawer front: four rails around a recessed panel. Faces +z, centred on the origin.
export function shaker(w, h, t = 0.02, rw = 0.062) {
  const a = [];
  a.push(slab(rw, h, t, -w / 2 + rw / 2, 0, 0, 1), slab(rw, h, t, w / 2 - rw / 2, 0, 0, 1));
  a.push(slab(w - 2 * rw + 0.004, rw, t, 0, h / 2 - rw / 2, 0, 0), slab(w - 2 * rw + 0.004, rw, t, 0, -h / 2 + rw / 2, 0, 0));
  a.push(slab(w - 2 * rw + 0.006, h - 2 * rw + 0.006, t * 0.42, 0, 0, -t * 0.22, 1));
  return merge(a);
}
// Reeded / fluted front: a backing slab with half-round ribs. Faces +z.
export function flutes(w, h, d = 0.03, n) {
  n = n || Math.max(4, Math.round(w / 0.03));
  const pitch = w / n, r = pitch * 0.47, a = [slab(w, h, d * 0.5, 0, 0, -d * 0.25, 1)];
  for (let i = 0; i < n; i++) { const g = CY(r, r, h - 0.004, 8); uvm(g, 1); g.translate(-w / 2 + pitch * (i + 0.5), 0, 0); a.push(g); }
  const m = merge(a); m.userData.simple = true; return m;
}
// Brass bar handle on two posts. dir 'h' or 'v'. Centred on its bar, posts reach back to z = 0.
export function bar(len, dir = 'h', r = 0.0055) {
  const a = [], gap = 0.03, pl = Math.max(0.02, len - 0.05);
  const b = CY(r, r, len, 10); if (dir === 'h') b.rotateZ(Math.PI / 2); b.translate(0, 0, gap); a.push(b);
  for (const s of [-1, 1]) { const p = CY(r * 0.8, r * 0.8, gap, 8); p.rotateX(Math.PI / 2); p.translate(dir === 'h' ? s * pl / 2 : 0, dir === 'h' ? 0 : s * pl / 2, gap / 2); a.push(p); }
  return merge(a);
}
export function lathe(pts, seg = 28) { return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg); }
export function vase(h = 0.3, r = 0.08) { return lathe([[0, 0], [r * 0.7, 0], [r, h * 0.28], [r * 0.95, h * 0.55], [r * 0.45, h * 0.86], [r * 0.5, h], [r * 0.38, h], [r * 0.34, h * 0.88], [0, h * 0.2]], 24); }
export function bowl(r = 0.2, h = 0.12) { return lathe([[0, 0], [r * 0.45, 0], [r * 0.85, h * 0.4], [r, h], [r * 0.96, h], [r * 0.8, h * 0.5], [r * 0.4, h * 0.1], [0, h * 0.06]], 40); }
