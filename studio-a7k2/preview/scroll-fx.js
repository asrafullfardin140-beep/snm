// Homepage scroll animations: headings rise word by word, photos open like a curtain. Progressive: no JS, no effect.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.setAttribute('data-fx', '1');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.setAttribute('data-in', '1'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0 });
  const scan = () => document.querySelectorAll('#root h2.d2, #root h2.d3, #root .sw-img, #root img.cover, #root .cmp').forEach((el) => {
    if (!el.__fx) { el.__fx = 1; io.observe(el); }
  });
  // slide story: scrub the panels with scroll
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let ticking = false;
  const slide = () => {
    ticking = false;
    const sec = document.querySelector('#root .ss'); if (!sec) return;
    const ps = [...sec.querySelectorAll('.ss-p')], r = sec.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - innerHeight), 0, 1) * (ps.length - 1);
    ps.forEach((el, i) => { if (i) el.style.setProperty('--k', clamp(p - (i - 1), 0, 1).toFixed(3)); });
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(slide); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  addEventListener('DOMContentLoaded', () => { scan(); setInterval(() => { scan(); slide(); }, 800); });
})();

// 3D scenes: set a few numbers from the scroll position; the shapes themselves are plain page elements.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  let ticking = false;
  const run = () => {
    ticking = false;
    document.querySelectorAll('#root .x3d').forEach((sec) => {
      const r = sec.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < -80 || r.top > vh + 80) return;
      const kind = sec.getAttribute('data-x3d');
      const p = reduce ? .6 : clamp(-r.top / Math.max(1, r.height - vh));
      const set = (k, v) => sec.style.setProperty(k, (+v).toFixed(3));
      if (kind === 'room') {
        set('--fit', Math.min(.85, (innerWidth - 24) / 640));
        set('--kw', sm(.12, .45, p)); set('--kc', sm(.4, .75, p)); set('--w', sm(.45, .7, p));
        set('--tl', sm(0, .6, p)); set('--sp', sm(.1, .9, p)); set('--ph', sm(.84, .98, p));
        const step = p < .22 ? 0 : p < .45 ? 1 : p < .8 ? 2 : 3;
        if (sec.getAttribute('data-step') !== String(step)) sec.setAttribute('data-step', step);
      } else if (kind === 'slabs') {
        set('--fit', Math.min(1, (innerWidth - 24) / 720));
        sec.querySelectorAll('.slab').forEach((s, i) => { const ph = p * 2 - i * .25;
          s.style.setProperty('--ry', (Math.sin(ph * 3.1) * 38).toFixed(2)); s.style.setProperty('--rx', (Math.cos(ph * 2.2) * 8).toFixed(2)); s.style.setProperty('--mx', (50 + Math.sin(ph * 3.1) * 70).toFixed(1)); });
      }
    });
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  addEventListener('DOMContentLoaded', () => { run(); setInterval(run, 800); });
})();

// Phone quick-action bar and the homepage top bar that stays after the video.
(function () {
  const bar = () => document.querySelector('.mbar');
  const update = () => {
    const root = document.getElementById('root'); if (!root) return;
    const hero = root.querySelector('.hero, .hero-slider'), hdr = root.querySelector('.hdr.over');
    if (hdr && hero) { const solid = hero.getBoundingClientRect().bottom < 70; if (solid !== hdr.hasAttribute('data-solid')) solid ? hdr.setAttribute('data-solid', '') : hdr.removeAttribute('data-solid'); }
    const b = bar(); if (!b) return;
    let hide = false;
    if (hero && hero.getBoundingClientRect().bottom > innerHeight * 0.8) hide = true;
    if (root.querySelector('.mnav, .lb, .intro')) hide = true;
    const ae = document.activeElement; if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) hide = true;
    const band = root.querySelector('.cta-band');
    if (band) { const r = band.getBoundingClientRect(); if (r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.4) hide = true; }
    if (hide !== b.hasAttribute('data-hide')) hide ? b.setAttribute('data-hide', '') : b.removeAttribute('data-hide');
  };
  let t = false; const req = () => { if (!t) { t = true; requestAnimationFrame(() => { t = false; update(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); addEventListener('focusin', req); addEventListener('focusout', () => setTimeout(req, 50)); addEventListener('click', () => setTimeout(req, 60));
  addEventListener('DOMContentLoaded', () => { update(); setInterval(update, 500); });
})();

// Homepage hero: slow fade between the photos. The next photos are downloaded ahead of time, and a photo only
// takes over once it has fully arrived, so the hero is never blank. The previous photo stays underneath while the new one fades in.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let started = false;
  const start = () => {
    const stack = document.querySelector('#root .hi-stack'); if (!stack || started) return;
    const imgs = [...stack.querySelectorAll('.hi')]; if (imgs.length < 2) return;
    started = true; stack.setAttribute('data-js', '');
    const N = imgs.length; let cur = 0;
    const pre = (n) => { const el = imgs[n % N]; if (!el.__pre) { el.__pre = new Image(); el.__pre.src = el.getAttribute('src'); } return el.__pre; };
    const ready = (n) => { const p = pre(n); return p.complete && p.naturalWidth > 0; };
    const show = (n, prev) => { imgs.forEach((el, k) => {
      k === n ? el.setAttribute('data-on', '') : el.removeAttribute('data-on');
      k === prev && k !== n ? el.setAttribute('data-prev', '') : el.removeAttribute('data-prev');
      (k === n || k === prev || k === (n + 1) % N) ? el.setAttribute('data-near', '') : el.removeAttribute('data-near'); }); };
    const hero = stack.closest('.hero'); const mark = (n) => { if (hero) hero.setAttribute('data-cap', n); };
    show(0, -1); mark(0); pre(1); pre(2);
    setInterval(() => {
      const next = (cur + 1) % N; pre(next + 1);
      if (!ready(next)) return;                                  // wait for the photo to arrive
      stack.toggleAttribute('data-instant', document.hidden || reduce);   // no fade if the page is in the background or motion is reduced
      show(next, cur); cur = next; mark(cur);
    }, reduce ? 8000 : 6500);
  };
  addEventListener('DOMContentLoaded', () => { setTimeout(start, 300); setInterval(start, 1000); });
})();
