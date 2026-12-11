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

// Phone quick-action bar (glass pill: hidden at the top, pops up after the first scroll (on the one-screen homepage: right when the site opens), then stays; tucks away at the quote band, menus and forms) and the homepage top bar that stays after the video.
(function () {
  const bar = () => document.querySelector('.mbar');
  let mbarReady = 0;
  const update = () => {
    const root = document.getElementById('root'); if (!root) return;
    const hero = root.querySelector('.hero, .hero-slider'), hdr = root.querySelector('.hdr.over');
    if (hdr && hero) { const solid = hero.getBoundingClientRect().bottom < 70; if (solid !== hdr.hasAttribute('data-solid')) solid ? hdr.setAttribute('data-solid', '') : hdr.removeAttribute('data-solid'); }
    const b = bar(); if (!b) return;
    let hide = false;
    const intro = root.querySelector('.intro');                   // the logo intro stays in the page (invisible) after it fades on inner pages, so only count it while it can still be seen
    const ics = intro && getComputedStyle(intro), introUp = !!intro && ics.visibility !== 'hidden' && parseFloat(ics.opacity) > 0.4;   // counts as gone as soon as it is mostly faded, so the bar rises while the logo dissolves
    if (document.documentElement.scrollHeight > innerHeight + 8) {
      // hidden at the very top of the page; pops up once the visitor has scrolled down a little, then stays (small gap so it never flickers at the edge)
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (y < (b.hasAttribute('data-hide') ? 90 : 40)) hide = true;
    } else if (b.hasAttribute('data-hide')) {
      // a one-screen page (the homepage) cannot be scrolled, so the bar pops up by itself the moment the site opens (right after the logo intro on a first visit)
      const ready = !introUp;
      if (!ready) mbarReady = 0; else if (!mbarReady) { mbarReady = performance.now(); setTimeout(req, 220); }
      if (!mbarReady || performance.now() - mbarReady < 200) hide = true;
    }
    if (root.querySelector('.mnav, .lb')) hide = true;
    if (introUp) hide = true;
    const dark = !!root.querySelector('.hi-stack');                 // over the dark photo homepage the glass turns dark
    if (dark !== b.hasAttribute('data-dark')) dark ? b.setAttribute('data-dark', '') : b.removeAttribute('data-dark');
    const ae = document.activeElement; if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) hide = true;
    const band = root.querySelector('.cta-band');
    if (band) { const r = band.getBoundingClientRect(); if (r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.4) hide = true; }
    if (hide !== b.hasAttribute('data-hide')) hide ? b.setAttribute('data-hide', '') : b.removeAttribute('data-hide');
  };
  let t = false; const req = () => { if (!t) { t = true; requestAnimationFrame(() => { t = false; update(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); addEventListener('focusin', req); addEventListener('focusout', () => setTimeout(req, 50)); addEventListener('click', () => setTimeout(req, 60));
  addEventListener('DOMContentLoaded', () => { update(); setInterval(update, 500); });
})();

// Homepage hero: full-screen photos that fade into each other while each one slowly zooms in.
// - the first photo is revealed the moment it has arrived, and its zoom starts right then (nothing sits still)
// - the other photos are downloaded one after another in the background; a photo only takes over once it is fully loaded and decoded
// - the slideshow looks up the hero on the page every time, and puts it back in the right state if the page ever redraws it
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stackEl = () => document.querySelector('#root .hi-stack');
  const list = () => { const s = stackEl(); return s ? [...s.querySelectorAll('.hi')] : []; };
  let N = 0, cur = -1, begun = false;
  const pre = (n) => { const el = list()[n % N]; if (!el) return null; if (!el.__pre) { el.__pre = new Image(); el.__pre.src = el.getAttribute('src'); } return el.__pre; };
  const ready = (n) => { const p = pre(n); return !!p && p.complete && p.naturalWidth > 0; };
  const apply = (n, prev) => {                                   // set which photo is showing, which one is fading out, which are kept ready
    const imgs = list(), s = stackEl(); if (!s) return;
    imgs.forEach((el, k) => {
      k === n ? el.setAttribute('data-on', '') : el.removeAttribute('data-on');
      k === prev && k !== n ? el.setAttribute('data-prev', '') : el.removeAttribute('data-prev');
      (k === n || k === prev || k === (n + 1) % N || (n < 0 && k < 2)) ? el.setAttribute('data-near', '') : el.removeAttribute('data-near');
    });
    const hero = s.closest('.hero'); if (hero && n >= 0) hero.setAttribute('data-cap', n);
  };
  const decoded = (n, cb) => {                                   // wait until the browser has decoded the photo, so the fade never stutters
    const el = list()[n]; let done = false; const fin = () => { if (!done) { done = true; cb(); } };
    if (el && el.decode) el.decode().then(fin, fin); else fin();
    setTimeout(fin, 900);
  };
  const begin = () => {
    const s = stackEl(); if (!s || begun) return; const imgs = list(); if (imgs.length < 2) return;
    begun = true; N = imgs.length; s.setAttribute('data-js', ''); apply(-1, -1);
    let q = 0, busy = 0;                                         // background download, two photos at a time, in order
    const pump = () => { while (q < N && busy < 2) { const p = pre(q++); if (!p || p.complete) continue; busy++; const d = () => { busy--; pump(); }; p.addEventListener('load', d, { once: true }); p.addEventListener('error', d, { once: true }); } };
    pump();
    const t0 = Date.now(), withIntro = !!document.querySelector('#root .intro');
    const step = () => {
      const next = (cur + 1) % N;
      if (!ready(next)) { setTimeout(step, 120); return; }       // not arrived yet: look again very soon, do not skip a whole turn
      decoded(next, () => {
        const sv = stackEl(); if (sv) sv.toggleAttribute('data-instant', document.hidden || reduce);
        const prev = cur; cur = next; apply(cur, prev);
        setTimeout(step, reduce ? 7000 : (prev < 0 ? (withIntro ? 6200 : 4500) : 6000));
      });
    };
    const first = () => { if (ready(0) || Date.now() - t0 > 8000) step(); else setTimeout(first, 50); };
    cur = -1; first();
  };
  const watch = () => {                                          // if the page redrew the hero, put the current photo back at once
    const s = stackEl(); if (!s || !begun || cur < 0) return;
    if (!s.hasAttribute('data-js')) { s.setAttribute('data-js', ''); s.setAttribute('data-instant', ''); apply(cur, -1); }
  };
  const boot = () => { begin(); const t = setInterval(() => { begin(); if (begun) { clearInterval(t); setInterval(watch, 400); } }, 100); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', boot); else boot();
})();
