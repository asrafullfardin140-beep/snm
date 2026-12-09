import { createStage } from './stage.js';

function init() {
  const slot = document.querySelector('.q3d-slot');
  if (!slot || slot.querySelector('.q3d')) return;
  if (!window.WebGLRenderingContext) { slot.setAttribute('data-fallback', ''); return; }
  let st = null;
  try { st = createStage(slot); } catch (e) { console.warn('q3d', e); }
  if (!st) { slot.setAttribute('data-fallback', ''); return; }
  slot.setAttribute('data-ready', '');
  window.addEventListener('snm-quote', (e) => { st.adopt(document.querySelector('.q3d-slot')); st.set(e.detail); });
  if (window.__snmQuote) st.set(window.__snmQuote);
  window.SNMQ3D = st;
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
