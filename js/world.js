/* The small planet: the way into Wander World (world/) */
const dunia = (() => {
  const a = $('#dn'),
    k = $('#dnk');
  let s = -1;
  // first screen: planet and label; a little further only the planet; after that it steps aside
  const atur = () => {
    const p = scrollY / H,
      n = p < 0.3 ? 0 : p < 0.62 ? 1 : 2;
    if (n == s) return;
    s = n;
    a.classList.toggle('diam', n > 0);
    a.classList.toggle('kecil', n > 1);
    k.classList.toggle('ada', n > 1);
  };
  // once per frame at most, together with everything else
  let antre = 0;
  addEventListener('scroll', () => antre || (antre = requestAnimationFrame(() => ((antre = 0), atur()))), { passive: true });
  addEventListener('resize', atur);
  atur();
  // everything the world opens with is fetched ahead: at once when someone reaches for it, otherwise when there is nothing else to do
  let siap = false;
  const ambil = (e) => {
    if (siap || !a.dataset.app) return;
    siap = true;
    a.dataset.app.split(' ').forEach((u) => fetch(u, { priority: e ? 'high' : 'low' }).catch(() => {}));
  };
  const c = navigator.connection;
  [a, k].forEach((e) => {
    e.addEventListener('pointerenter', ambil);
    e.addEventListener('pointerdown', ambil);
    e.addEventListener('focus', ambil);
    e.addEventListener('click', (v) => {
      if (v.metaKey || v.ctrlKey || v.shiftKey || v.button || calm) return;
      v.preventDefault();
      if (sibuk) return;
      ambil(v);
      berangkat(e);
    });
  });

  /* ---------- there and back: one scene (#lt) shared with the world, see index.html ---------- */
  const lt = $('#lt'),
    [langit, bulat, planet] = ['.lt-l', '.lt-c', '.lt-p'].map((q) => lt.querySelector(q)),
    awan = [...lt.querySelectorAll('.lt-a')],
    o = (duration, easing, delay = 0) => ({ duration, easing, delay, fill: 'both' }),
    bersih = () => lt.getAnimations({ subtree: true }).forEach((q) => q.effect.getComputedTiming().iterations == 1 && q.cancel());
  let sibuk = false;
  /** Where a picture of the planet on the page is, seen from the middle of the screen, and how big. */
  const letak = (g) => {
      const r = g.getBoundingClientRect(),
        w = innerWidth,
        h = innerHeight;
      return { x: r.left + r.width / 2 - w / 2, y: r.top + r.height / 2 - h / 2, s: r.width / (Math.min(w, h) * 0.76), w, h };
    },
    /** How large the round sky has to be to cover everything from there. */
    penuh = ({ x, y, w, h }) => (Math.hypot(w / 2 + Math.abs(x), h / 2 + Math.abs(y)) + 12) / 256,
    /** Outside the screen, on the side a cloud belongs to. */
    luar = (q, { w }) => {
      const r = q.getBoundingClientRect(),
        kiri = r.left + r.width / 2 < w / 2;
      return `translate(${kiri ? -(r.right + 30) : w - r.left + 30}px,0)`;
    };
  /** The planet hops off the page and flies to the middle in a bow, the sky opens behind it, clouds drift in. */
  const berangkat = (e) => {
    sibuk = true;
    bersih();
    lt.className = 'diam' + (gelapDunia() ? ' mlm' : '');
    const g = e.querySelector('img'),
      L = letak(g),
      { x, y, s, h } = L,
      naik = Math.min(h * 0.1, 90);
    lt.hidden = false;
    langit.style.opacity = 0;
    bulat.hidden = false;
    g.style.visibility = 'hidden';
    e.classList.add('pergi');
    // the sky opens around the planet and travels with it
    bulat.animate(
      [
        { transform: `translate(${x}px,${y}px) scale(0)` },
        { transform: `translate(${x}px,${y}px) scale(${(s * L.w) / 1400})`, offset: 0.14, easing: 'cubic-bezier(.5,.1,.6,.8)' },
        { transform: `translate(${x * 0.42}px,${y * 0.42 - naik * 0.6}px) scale(${penuh(L) * 0.42})`, offset: 0.52, easing: 'cubic-bezier(.3,.3,.4,1)' },
        { transform: `translate(0px,0px) scale(${penuh(L)})` },
      ],
      o(800, 'linear'),
    );
    awan.forEach((q, i) => q.animate([{ transform: luar(q, L) }, { transform: 'none' }], o(560, 'cubic-bezier(.15,.75,.3,1.05)', 260 + i * 34)));
    planet.animate([{ translate: `${x}px 0` }, { translate: `${x}px 0`, offset: 0.13, easing: 'cubic-bezier(.45,0,.25,1)' }, { translate: '0 0' }], o(900, 'linear'));
    planet
      .animate(
        [
          { transform: `translateY(${y}px) scale(${s})`, easing: 'ease-out' },
          { transform: `translateY(${y + 6}px) scale(${s * 1.1},${s * 0.84})`, offset: 0.13, easing: 'cubic-bezier(.3,.6,.5,1)' }, // crouches
          { transform: `translateY(${y * 0.42 - naik}px) scale(${mix(s, 1, 0.5)}) rotate(-150deg)`, offset: 0.5, easing: 'cubic-bezier(.4,.1,.5,1)' },
          { transform: 'translateY(0px) scale(1.07) rotate(-352deg)', offset: 0.84, easing: 'ease-in-out' },
          { transform: 'translateY(0px) scale(1) rotate(-360deg)' },
        ],
        o(900, 'linear'),
      )
      .finished.then(
        () => (location.href = e.href),
        () => {},
      );
  };
  /** Home again: the sky draws back into the spot where the planet lives, and it lands there with a bounce. */
  const pulang = () => {
    sibuk = true;
    bersih();
    atur();
    lt.hidden = false;
    lt.classList.add('diam');
    a.classList.add('ada');
    // measured where it will rest, not on its way there
    [a, k].forEach((q) => {
      q.style.transition = 'none';
      q.classList.remove('pergi');
    });
    const pl = a.querySelector('.pl');
    pl.style.animation = 'none';
    const diBar = scrollY / H >= 0.62 && k.checkVisibility({ opacityProperty: true, visibilityProperty: true }),
      g = (diBar ? k : a).querySelector('img'),
      L = letak(g),
      { x, y, s, h } = L,
      naik = Math.min(h * 0.12, 110);
    $$('#dn img,#dnk img').forEach((q) => (q.style.visibility = ''));
    g.style.visibility = 'hidden';
    langit.style.opacity = 0;
    bulat.hidden = false;
    bulat.animate(
      [
        { transform: `translate(0px,0px) scale(${penuh(L)})`, easing: 'cubic-bezier(.6,0,.7,.7)' },
        { transform: `translate(${x * 0.55}px,${y * 0.4 - naik * 0.5}px) scale(${penuh(L) * 0.4})`, offset: 0.52, easing: 'cubic-bezier(.3,.3,.5,1)' },
        { transform: `translate(${x}px,${y}px) scale(0)` },
      ],
      o(860, 'linear', 60),
    );
    awan.forEach((q, i) => q.animate([{ transform: 'none' }, { transform: luar(q, L) }], o(520, 'cubic-bezier(.6,0,.75,.5)', i * 26)));
    planet.animate([{ translate: '0 0', easing: 'cubic-bezier(.5,0,.4,1)' }, { translate: `${x}px 0` }], o(860, 'linear', 60));
    planet
      .animate(
        [
          { transform: 'translateY(0px) scale(1) rotate(0deg)', easing: 'cubic-bezier(.3,.4,.5,1)' },
          { transform: `translateY(${y * 0.2 - naik}px) scale(${mix(1, s, 0.4)}) rotate(150deg)`, offset: 0.42, easing: 'cubic-bezier(.5,0,.75,.6)' },
          { transform: `translateY(${y}px) scale(${s}) rotate(360deg)` },
        ],
        o(860, 'linear', 60),
      )
      .finished.then(() => {
        g.style.visibility = '';
        lt.hidden = true;
        langit.style.opacity = '';
        bulat.hidden = true;
        bersih();
        document.documentElement.classList.remove('pulang');
        pl.style.animation = '';
        [a, k].forEach((q) => (q.style.transition = ''));
        sibuk = false;
        g.animate([{ scale: '1.16 .82' }, { scale: '.93 1.1', offset: 0.36 }, { scale: '1.04 .97', offset: 0.68 }, { scale: '1 1' }], { duration: 460, easing: 'ease-out' });
      }, () => {});
  };
  // the browser kept this page: it is shown exactly as it was left, under the sky
  addEventListener('pageshow', (v) => {
    if (!v.persisted || lt.hidden) return;
    try {
      const d = JSON.parse(sessionStorage.getItem('dari-dunia') || 'null');
      sessionStorage.setItem('dari-dunia', 'null');
      if (d) lt.classList.toggle('mlm', !!d.m);
    } catch {}
    pulang();
  });
  // the same rule as in world/index.html
  const gelapDunia = () => {
    try {
      const d = JSON.parse(localStorage.getItem('keliling') || '{}').malam;
      if (d !== undefined) return d;
    } catch {}
    return S.tema == 'dark' || (S.tema == 'auto' && mq.matches);
  };
  return {
    /** Freshly loaded, but coming from the world: its sky stands in for the opening screen. */
    dari: document.documentElement.classList.contains('pulang'),
    pulang,
    muncul() {
      if (!this.dari) setTimeout(() => a.classList.add('ada'), calm ? 0 : 1350);
      if (!c?.saveData && !/2g|3g/.test(c?.effectiveType || '')) setTimeout(function c() {
          performance.now() - gulirT < 1200 ? setTimeout(c, 400) : ambil();
        }, 4000);
    },
  };
})();
