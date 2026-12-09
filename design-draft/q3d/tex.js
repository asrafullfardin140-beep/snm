// Procedural textures (nothing is downloaded): wood grain, marble, resin, concrete, plaster, floor planks.
// All use tileable value noise, so a small canvas repeats without visible seams.
import * as THREE from 'three';

function hash(ix, iy, seed) {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function vnoise(u, v, nx, ny, seed) {
  const x = u * nx, y = v * ny, x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const ix0 = ((x0 % nx) + nx) % nx, iy0 = ((y0 % ny) + ny) % ny, ix1 = (ix0 + 1) % nx, iy1 = (iy0 + 1) % ny;
  const a = hash(ix0, iy0, seed), b = hash(ix1, iy0, seed), c = hash(ix0, iy1, seed), d = hash(ix1, iy1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
function fbm(u, v, nx, ny, oct, seed) {
  let s = 0, a = 0.5, t = 0;
  for (let o = 0; o < oct; o++) { s += a * vnoise(u, v, nx << o, ny << o, seed + o * 17); t += a; a *= 0.5; }
  return s / t;
}
const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const mix = (a, b, t) => a + (b - a) * t;

// Paint a canvas pixel by pixel. fn(u, v) returns [r, g, b, height].
function paint(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const hc = document.createElement('canvas'); hc.width = w; hc.height = h;
  const cx = c.getContext('2d'), hx = hc.getContext('2d');
  const img = cx.createImageData(w, h), him = hx.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = fn((x + 0.5) / w, (y + 0.5) / h), i = (y * w + x) * 4;
    img.data[i] = o[0]; img.data[i + 1] = o[1]; img.data[i + 2] = o[2]; img.data[i + 3] = 255;
    const g = cl(o[3] === undefined ? 0.5 : o[3]) * 255;
    him.data[i] = him.data[i + 1] = him.data[i + 2] = g; him.data[i + 3] = 255;
  }
  cx.putImageData(img, 0, 0); hx.putImageData(him, 0, 0);
  return { color: c, height: hc };
}
function toTex(canvas, srgb, repeatU, repeatV, aniso) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatU, repeatV);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso || 4;
  t.needsUpdate = true;
  return t;
}

// Wood, grain running along u. light/dark are [r,g,b].
export function woodCanvases({ light, dark, rings = 16, warp = 1.4, streak = 0.55, seed = 1, contrast = 0.7 }) {
  return paint(512, 256, (u, v) => {
    const w = fbm(u, v, 2, 3, 3, seed);
    const t = v * rings + (w - 0.5) * warp * 3.2 + fbm(u, v, 3, 1, 2, seed + 5) * 0.9;
    const r = t - Math.floor(t);
    const band = Math.pow(r, 2.4);
    const st = fbm(u, v, 5, 70, 2, seed + 9);
    const fine = fbm(u, v, 8, 190, 1, seed + 13);
    const pore = vnoise(u, v, 160, 46, seed + 11) > 0.84 ? 0.78 : 1;
    const k = cl(band * contrast + st * streak * 0.55 + (fine - 0.5) * 0.25);
    const R = mix(light[0], dark[0], k) * pore, G = mix(light[1], dark[1], k) * pore, B = mix(light[2], dark[2], k) * pore;
    return [R, G, B, 0.55 - k * 0.3 + (fine - 0.5) * 0.3 - (pore < 1 ? 0.25 : 0)];
  });
}
export function marbleCanvases(seed = 4) {
  return paint(512, 512, (u, v) => {
    const w1 = fbm(u, v, 2, 2, 4, seed), w2 = fbm(u, v, 3, 3, 3, seed + 3), cloud = fbm(u, v, 3, 3, 4, seed + 9);
    const a = u * 3 + v * 2 + (w1 - 0.5) * 2.4;
    const vein = Math.pow(1 - Math.abs(Math.sin(a * Math.PI)), 15);
    const a2 = u * 5 - v * 4 + (w2 - 0.5) * 3.2 + 0.3;
    const vein2 = Math.pow(1 - Math.abs(Math.sin(a2 * Math.PI)), 28) * 0.7;
    const k = cl(vein * 0.85 + vein2 * 0.55);
    const base = 246 - cloud * 16;
    return [mix(base, 112, k), mix(base - 2, 108, k), mix(base - 6, 104, k), 0.5 + (cloud - 0.5) * 0.06];
  });
}
export function stoneCanvases(seed = 8, tone = [219, 216, 211]) {
  return paint(256, 256, (u, v) => {
    const n = fbm(u, v, 4, 4, 4, seed), sp = vnoise(u, v, 90, 90, seed + 2);
    const k = (n - 0.5) * 22 + (sp > 0.82 ? -14 : 0);
    return [tone[0] + k, tone[1] + k, tone[2] + k, 0.5 + (sp - 0.5) * 0.2];
  });
}
export const RESIN_PAL = {
  ocean: { a: [4, 58, 78], b: [22, 158, 168], e: 0x0a5a62 }, emerald: { a: [6, 60, 40], b: [30, 160, 100], e: 0x0a5a38 },
  sapphire: { a: [10, 30, 90], b: [40, 100, 200], e: 0x0a2a6a }, amber: { a: [100, 40, 4], b: [232, 152, 34], e: 0x7a3a0a }, smoke: { a: [16, 18, 22], b: [92, 100, 112], e: 0x1a1e24 }
};
export function resinCanvases(seed = 6, pal = RESIN_PAL.ocean) {
  const [r0, g0, b0] = pal.a, [r1, g1, b1] = pal.b;
  return paint(512, 256, (u, v) => {
    const w = fbm(u, v, 2, 2, 4, seed), f = fbm(u, v, 3, 2, 3, seed + 4);
    const a = v * 2 + u + (w - 0.5) * 2.6;
    const sw = 0.5 + 0.5 * Math.sin(a * Math.PI * 2);
    const k = cl(sw * 0.55 + f * 0.5);
    const hi = Math.pow(1 - Math.abs(Math.sin(a * Math.PI * 2 + f * 5)), 12) * 0.55;
    const R = mix(r0, r1, k) + hi * 150, G = mix(g0, g1, k) + hi * 150, B = mix(b0, b1, k) + hi * 130;
    return [R, G, B, 0.5];
  });
}
export function plasterCanvases(seed = 3) {
  return paint(256, 256, (u, v) => {
    const n = fbm(u, v, 5, 5, 4, seed), m = fbm(u, v, 40, 40, 2, seed + 1);
    const k = (n - 0.5) * 7 + (m - 0.5) * 5;
    return [232 + k, 226 + k, 216 + k, 0.5 + (m - 0.5) * 0.6];
  });
}
export function concreteCanvases(seed = 5) {
  return paint(512, 512, (u, v) => {
    const n = fbm(u, v, 3, 3, 5, seed), m = fbm(u, v, 30, 30, 2, seed + 2);
    const k = (n - 0.5) * 34 + (m - 0.5) * 8;
    return [176 + k, 172 + k, 165 + k, 0.5 + (m - 0.5) * 0.3];
  });
}
// Oak floor: boards laid along u, staggered joints, thin dark seams.
export function plankCanvas(woodCanvas) {
  const S = 1024, rows = 8, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d'), rh = S / rows;
  let s = 7; const rnd = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let r = 0; r < rows; r++) {
    const cut = rnd() < 0.5 ? S * (0.3 + rnd() * 0.4) : S;
    const segs = cut >= S ? [[0, S]] : [[0, cut], [cut, S]];
    for (const [a, b] of segs) {
      x.save(); x.beginPath(); x.rect(a, r * rh, b - a, rh); x.clip();
      x.drawImage(woodCanvas, 0, Math.floor(rnd() * 150), 512, 100, rnd() < 0.5 ? 0 : -S * 0.3, r * rh, S * 1.3, rh);
      const t = 0.04 + rnd() * 0.1; x.fillStyle = `rgba(${rnd() < 0.5 ? '96,62,30' : '230,200,160'},${t})`; x.fillRect(a, r * rh, b - a, rh);
      x.restore();
      x.fillStyle = 'rgba(40,24,10,.55)'; x.fillRect(a, r * rh, 2, rh);
    }
    x.fillStyle = 'rgba(40,24,10,.6)'; x.fillRect(0, r * rh, S, 2.5);
  }
  return c;
}
export function radialCanvas(size, stops) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d'), g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  x.fillStyle = g; x.fillRect(0, 0, size, size);
  return c;
}
export function labelCanvas(text, w = 256, h = 64) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); x.font = '600 30px Inter, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = '#cfe6ff'; x.fillText(text, w / 2, h / 2 + 1);
  return c;
}
export function artCanvas() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 192;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 256, 192); g.addColorStop(0, '#e9dfcf'); g.addColorStop(1, '#cdbfa8'); x.fillStyle = g; x.fillRect(0, 0, 256, 192);
  x.fillStyle = '#0D999E'; x.globalAlpha = 0.85; x.beginPath(); x.moveTo(0, 130); x.bezierCurveTo(70, 80, 130, 170, 256, 100); x.lineTo(256, 192); x.lineTo(0, 192); x.fill();
  x.globalAlpha = 1; x.fillStyle = '#5E2306'; x.beginPath(); x.arc(176, 64, 26, 0, 7); x.fill();
  x.fillStyle = 'rgba(30,24,16,.55)'; x.fillRect(40, 40, 70, 4); x.fillRect(40, 52, 44, 4);
  return c;
}
export { toTex, hash, fbm, vnoise };
