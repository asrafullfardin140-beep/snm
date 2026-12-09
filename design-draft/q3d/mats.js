// Materials. Wood and paint are "finishable": one shared uniform (SH.uFinish) blends raw plywood into the final finish,
// so the whole piece can go from fabricated to finished with a single number.
import * as THREE from 'three';
import * as T from './tex.js';

export const SH = { uFinish: { value: 0 }, uPour: { value: -9 }, uPourAxis: { value: new THREE.Vector3(1, 0, 0) } };
let aniso = 4;
export const setAniso = (n) => { aniso = n; };
const cache = {}, woods = {};

const WOODS = {
  oak: { light: [222, 186, 132], dark: [168, 124, 76], rings: 18, warp: 1.3, streak: 0.5, seed: 3, contrast: 0.62 },
  walnut: { light: [118, 76, 46], dark: [56, 32, 18], rings: 26, warp: 0.9, streak: 0.6, seed: 9, contrast: 0.7 },
  ply: { light: [238, 216, 172], dark: [204, 174, 124], rings: 9, warp: 0.9, streak: 0.35, seed: 21, contrast: 0.42 }
};
function wood(name) { return woods[name] || (woods[name] = T.woodCanvases(WOODS[name])); }
function map(canvas, ru, rv, srgb = true) { return T.toTex(canvas, srgb, ru, rv, aniso); }

let rawTex, whiteTex;
const raw = () => rawTex || (rawTex = map(wood('ply').color, 1, 1));
const white = () => whiteTex || (whiteTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 4, 4); return map(c, 1, 1); })());

function patchFinish(m) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uFinish = SH.uFinish;
    sh.uniforms.uRaw = { value: raw() };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vRawUv;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvRawUv = uv * vec2(1.25, 2.5);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uFinish;\nuniform sampler2D uRaw;\nvarying vec2 vRawUv;')
      .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(texture2D(uRaw, vRawUv).rgb, diffuseColor.rgb, uFinish);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(0.92, roughnessFactor, uFinish);')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= uFinish;\n#endif');
  };
  m.customProgramCacheKey = () => 'snm-finish-1';
  return m;
}
function patchPour(m) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uPour = SH.uPour; sh.uniforms.uPourAxis = SH.uPourAxis;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vLx;\nuniform vec3 uPourAxis;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLx = dot(position, uPourAxis);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uPour;\nvarying float vLx;').replace('void main() {', 'void main() {\nif (vLx > uPour) discard;');
  };
  m.customProgramCacheKey = () => 'snm-pour-1';
  return m;
}

const make = {
  wood: (name, o) => {
    const w = wood(name), m = new THREE.MeshPhysicalMaterial({ map: map(w.color, 1.25, 2.5), bumpMap: map(w.height, 1.25, 2.5, false), bumpScale: 1.2, roughness: o.rough, clearcoat: o.cc, clearcoatRoughness: 0.32 });
    return patchFinish(m);
  },
  paint: (hex) => patchFinish(new THREE.MeshPhysicalMaterial({ map: white(), color: new THREE.Color('#' + hex), roughness: 0.55, clearcoat: 0.18, clearcoatRoughness: 0.5 })),
  brass: () => new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: 1, roughness: 0.3 }),
  steel: () => new THREE.MeshStandardMaterial({ color: 0x1a1b1e, metalness: 0.85, roughness: 0.42 }),
  steelLight: () => new THREE.MeshStandardMaterial({ color: 0xb9bcc0, metalness: 1, roughness: 0.28 }),
  marble: () => { const c = T.marbleCanvases(); return new THREE.MeshPhysicalMaterial({ map: map(c.color, 1 / 1.2, 1 / 1.2), roughness: 0.2, clearcoat: 0.7, clearcoatRoughness: 0.12 }); },
  quartz: () => { const c = T.stoneCanvases(); return new THREE.MeshPhysicalMaterial({ map: map(c.color, 1 / 0.6, 1 / 0.6), roughness: 0.32, clearcoat: 0.35, clearcoatRoughness: 0.2 }); },
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0xd6ecf0, transparent: true, opacity: 0.2, roughness: 0.02, metalness: 0, envMapIntensity: 1.8, depthWrite: false }),
  mirror: () => new THREE.MeshStandardMaterial({ color: 0xe6edf1, metalness: 1, roughness: 0.05 }),
  resin: (id = 'ocean') => { const pal = T.RESIN_PAL[id] || T.RESIN_PAL.ocean, c = T.resinCanvases(6, pal); return patchPour(new THREE.MeshPhysicalMaterial({ map: map(c.color, 1 / 0.9, 1 / 0.6), roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03, emissive: new THREE.Color(pal.e), emissiveIntensity: 0.55 })); },
  ceramic: () => new THREE.MeshPhysicalMaterial({ color: 0xf5f3ef, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05 }),
  tv: () => new THREE.MeshPhysicalMaterial({ color: 0x07090b, roughness: 0.07, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.03 }),
  led: () => new THREE.MeshBasicMaterial({ color: 0xffd9a2, toneMapped: false }),
  ledCool: () => new THREE.MeshBasicMaterial({ color: 0x9ff2f4, toneMapped: false }),
  fabric: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }),
  vc: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }),
  plaster: () => { const c = T.plasterCanvases(); return new THREE.MeshStandardMaterial({ color: 0xe6ddcf, map: map(c.color, 0.5, 0.5), bumpMap: map(c.height, 0.5, 0.5, false), bumpScale: 0.4, roughness: 0.95 }); },
  floorOak: () => { const p = T.plankCanvas(wood('oak').color); return new THREE.MeshPhysicalMaterial({ color: 0xcdb89a, map: map(p, 1 / 1.4, 1 / 1.4), roughness: 0.42, clearcoat: 0.3, clearcoatRoughness: 0.4 }); },
  floorStone: () => { const c = T.concreteCanvases(); return new THREE.MeshPhysicalMaterial({ map: map(c.color, 1 / 1.6, 1 / 1.6), bumpMap: map(c.height, 1 / 1.6, 1 / 1.6, false), bumpScale: 0.3, roughness: 0.36, clearcoat: 0.25, clearcoatRoughness: 0.3 }); },
  leaf: () => new THREE.MeshStandardMaterial({ color: 0x4d6b49, roughness: 0.8 })
};

export function getMat(key) {
  if (cache[key]) return cache[key];
  let m;
  if (key === 'oak') m = make.wood('oak', { rough: 0.5, cc: 0.32 });
  else if (key === 'walnut') m = make.wood('walnut', { rough: 0.46, cc: 0.4 });
  else if (key.startsWith('paint:')) m = make.paint(key.slice(6));
  else if (key.startsWith('resin:')) m = make.resin(key.slice(6));
  else m = make[key]();
  m.name = key;
  return (cache[key] = m);
}
export const isFinishable = (key) => key === 'oak' || key === 'walnut' || key.startsWith('paint:');
export const PAINT = { white: 'paint:ebe6dd', greige: 'paint:cfc8bb', teal: 'paint:1d4a4e', black: 'paint:1d1e21', navy: 'paint:243650', sage: 'paint:8d9c87', clay: 'paint:b98a6a' };
export function disposeMats() { Object.values(cache).forEach((m) => { ['map', 'bumpMap'].forEach((k) => m[k] && m[k].dispose && m[k].dispose()); m.dispose(); }); for (const k in cache) delete cache[k]; rawTex = whiteTex = null; for (const k in woods) delete woods[k]; }
