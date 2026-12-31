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
      if ($('#gerbang')) return;
      ambil(v);
      const r = e.querySelector('img').getBoundingClientRect(),
        g = document.createElement('div'),
        i = new Image(),
        m = Math.min(W, H) * 0.76,
        x = r.left + r.width / 2,
        y = r.top + r.height / 2,
        o = { duration: 620, easing: 'cubic-bezier(.5,0,.15,1)', fill: 'forwards' };
      g.id = 'gerbang';
      if (gelapDunia()) g.className = 'malam';
      i.src = 'img/w/planet.webp';
      i.alt = '';
      g.append(i);
      document.body.append(g);
      g.animate({ clipPath: [`circle(${r.width * 0.3}px at ${x}px ${y}px)`, `circle(${Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 10}px at ${x}px ${y}px)`] }, o);
      i.animate({ transform: [`translate(${r.left}px,${r.top}px) scale(${r.width / m})`, `translate(${(W - m) / 2}px,${(H - m) / 2}px) scale(1)`] }, o).finished.finally(() => (location.href = e.href));
    });
  });
  // coming back restores the page as it was left: take the sky away
  addEventListener('pageshow', () => {
    const g = $('#gerbang');
    if (g) g.animate({ opacity: [1, 0] }, { duration: 380, easing: 'ease-out' }).finished.finally(() => g.remove());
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
    muncul() {
      setTimeout(() => a.classList.add('ada'), calm ? 0 : 1350);
      if (!c?.saveData && !/2g|3g/.test(c?.effectiveType || '')) setTimeout(function c() {
          performance.now() - gulirT < 1200 ? setTimeout(c, 400) : ambil();
        }, 4000);
    },
  };
})();
