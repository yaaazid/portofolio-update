/* Small helpers, saved settings, language */
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  ss = (a, b, x) => {
    x = cl((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  },
  mix = (a, b, t) => a + (b - a) * t,
  PI = Math.PI,
  hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255),
  mx3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
WORK.forEach((w) => {
  w.p = w.p.map(hx);
  const c = w.p[1],
    putih = [1, 1, 1];
  w.pl = [mx3(putih, c, 0.16), mx3(putih, c, 0.38), putih, mx3(putih, c, 0.6)]; // light theme
});
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  mq = matchMedia('(prefers-color-scheme:dark)'),
  sentuh = matchMedia('(pointer: coarse)').matches; // phones and tablets: the page is moved by the device itself, nothing stands between finger and scroll
let W = innerWidth,
  H = innerHeight;
const DEF = { tema: 'auto', acc: 'blue', wall: 'flow', fx: 'mid', fxm: 0, glass: 44, ts: 100, lang: 'en' };
let S = { ...DEF };
try {
  S = { ...DEF, ...JSON.parse(localStorage.getItem('ydt-os') || '{}') };
} catch {}
if (!ACC[S.acc]) S.acc = 'blue';
if (!S.fxm) S.fx = sentuh ? 'lite' : 'mid'; // phones start on Lite, computers on Balanced. fxm: the visitor picked the level themselves
const simpan = () => {
    try {
      localStorage.setItem('ydt-os', JSON.stringify(S));
    } catch {}
  },
  ID = () => S.lang == 'id',
  t = (a, b) => (ID() ? b : a),
  l = (x) => (Array.isArray(x) ? x[+ID()] : x),
  neg = (n) => (ID() ? NEG[n] || n : n),
  ang = (n) => n.toLocaleString(ID() ? 'id-ID' : 'en-US');
let len = null;
try {
  // boxes with their own scroll keep the wheel and the finger, the page behind them does not move
  if (!calm && !sentuh) len = new Lenis({ lerp: 0.13, prevent: (e) => /^(shi|su|cc|tmo)$/.test(e.id) && e.scrollHeight > e.clientHeight + 1 });
} catch {}
const ke = (y, h = 1) => {
  if (h && putarR) rute(false); // going somewhere else stops the route player
  return len
    ? len.scrollTo(
        y,
        h
          ? { duration: Math.min(2, 0.8 + Math.abs(y - scrollY) / 12000), easing: (t) => 1 - (1 - t) ** 4, force: true }
          : { immediate: true, force: true },
      )
    : scrollTo({ top: y, behavior: h && !calm ? 'smooth' : 'instant' });
};
const odo = (e, t) => {
  if (e._t === t) return;
  const same = e._t && e._t.length === t.length && [...t].every((c, i) => /\d/.test(c) === /\d/.test(e._t[i]));
  if (!same) {
    e.innerHTML = `<span class="odo" aria-hidden="true">${[...t].map((c) => (/\d/.test(c) ? `<i>${[...'0123456789'].map((n) => `<span>${n}</span>`).join('')}</i>` : `<span>${c}</span>`)).join('')}</span><span class="vh"></span>`;
  }
  e._t = t;
  e.lastElementChild.textContent = t;
  [...e.firstElementChild.children].forEach((k, i) => {
    if (k.tagName == 'I') k.style.transform = `translateY(${-t[i] * 10}%)`;
  });
};
const muncul = (q, x = 0, y = 12) => {
  if (!calm)
    q.forEach((s, j) =>
      $(s).animate(
        [
          { opacity: 0, transform: `translate(${x}px,${y}px)` },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 420, delay: j * 40, fill: 'backwards', easing: 'cubic-bezier(.2,.9,.25,1)' },
      ),
    );
};
const pecah = (h) => {
  let n = 0;
  const w = (x) =>
    x
      .split(/(\s+)/)
      .map((q) => (/\S/.test(q) ? `<span class="kt" style="--i:${n++}">${q}</span>` : q))
      .join('');
  h.innerHTML = [...h.childNodes].map((c) => (c.nodeType == 3 ? w(c.data) : `<em>${w(c.textContent)}</em>`)).join('');
};
const io = new IntersectionObserver(
  (E) =>
    E.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('lihat');
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.2 },
);
const buka = (u) => {
  const a = document.createElement('a');
  a.href = u;
  a.target = '_blank';
  a.rel = 'noopener';
  a.click();
};
const seg = (e, ops, val, cb, lab) => {
  e.setAttribute('role', 'group');
  if (lab) e.setAttribute('aria-label', lab);
  e.innerHTML = '<i></i>' + ops.map((o) => `<button type="button" data-v="${o[0]}">${o[1]}</button>`).join('');
  const p = (v) => {
    e._v = v;
    [...e.querySelectorAll('button')].forEach((b) => {
      const on = b.dataset.v == v;
      b.setAttribute('aria-pressed', on);
      if (on) {
        const i = e.firstElementChild;
        i.style.width = b.offsetWidth + 'px';
        i.style.transform = `translateX(${b.offsetLeft}px)`;
      }
    });
  };
  e._p = () => p(e._v);
  p(val);
  e.onclick = (x) => {
    const b = x.target.closest('button');
    if (b) {
      p(b.dataset.v);
      cb(b.dataset.v);
    }
  };
};
