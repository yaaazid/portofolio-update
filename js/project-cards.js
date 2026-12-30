/* Phones: selected work as a row of cards you swipe. The device has its own stage, the text sits below it, so they never meet. */
const hpL = () => W <= 760,
  rgbP = (q) => `rgb(${q.map((v) => Math.round(v * 255))})`;
$('#work .pin').insertAdjacentHTML(
  'beforeend',
  `<div id="kpj"><ul id="kpt">${WORK.map(
    (w, i) =>
      `<li class="kp" style="--c:${rgbP(w.p[1])};--c0:${rgbP(w.p[0])}"><button type="button" class="kpp" data-pj="${i}" aria-label="${w.n}">${
        w.m
          ? ipon(w, 'kpi')
          : `<span class="kpl2">${layarM(`<img src="img/${w.i}.webp" alt="Screenshot of ${w.n}" loading="lazy">`)}<i class="fr"></i></span>`
      }</button><div class="kpx"></div></li>`,
  ).join('')}</ul><div id="kpn" role="group">${WORK.map(
    (w, i) => `<button type="button" data-w="${i}" aria-label="${w.n}"><span style="--c:${APPS[i][3]}">${ik(APPS[i][2])}</span></button>`,
  ).join('')}</div></div>`,
);
const kpt = $('#kpt'),
  kpA = [...kpt.children],
  kpS = kpA.map((e) => e.querySelector('.kpp')),
  kpN = $$('#kpn button');
let kpI = 0,
  kpK = '',
  kpTanda = false;
/** Writes the text of every card, again after a language change. */
const kpTeks = () => {
  $('#kpn').setAttribute('aria-label', t('Projects', 'Proyek'));
  kpA.forEach((e, i) => {
    const w = WORK[i];
    e.querySelector('.kpx').innerHTML =
      `<span class="s2">${l(w.t)}</span><h3>${w.n}</h3><p>${l(w.d)}</p><div class="br"><button type="button" class="tbl isi" data-pj="${i}">${t('Quick look', 'Lihat cepat')}</button>${link(w.l[0], 1)}</div>`;
  });
};
/** Brings card `i` to the middle. */
const kpKe = (i) => {
  const e = kpA[i];
  if (e) kpt.scrollTo({ left: e.offsetLeft - (kpt.clientWidth - e.offsetWidth) / 2, behavior: calm ? 'instant' : 'smooth' });
};
/* the icon row: tap one to jump, or hold and slide along it and the cards follow the finger */
let kpP = null; // the finger on the row: pointer id, start, target scroll
{
  const r = $('#kpn');
  let ditarik = false,
    pulih = 0;
  const ikut = () => {
      if (!kpP?.jalan) return;
      const d = kpP.ke - kpt.scrollLeft;
      if (Math.abs(d) > 0.6) kpt.scrollLeft += calm || Math.abs(d) < 3 ? d : d * 0.34;
      requestAnimationFrame(ikut);
    },
    arah = (x) => {
      const a = kpN[0].getBoundingClientRect(),
        // rests on a card while the finger is over its icon, moves on in between
        u = singgah(cl((x - a.left - a.width / 2) / a.width, 0, WORK.length - 1));
      kpP.u = u;
      kpP.ke = u * (kpA[1].offsetLeft - kpA[0].offsetLeft);
    },
    lepas = (e) => {
      if (!kpP || e.pointerId != kpP.id) return;
      const p = kpP;
      kpP = null;
      if (!p.jalan) return;
      r.classList.remove('tahan');
      kpK = '';
      segar();
      kpKe(Math.round(p.u));
      // snapping comes back once the card has settled
      pulih = setTimeout(() => (kpt.style.scrollSnapType = ''), 520);
    };
  r.addEventListener('pointerdown', (e) => {
    if (kpP) return;
    ditarik = false;
    kpP = { id: e.pointerId, x: e.clientX };
  });
  r.addEventListener('pointermove', (e) => {
    if (!kpP || e.pointerId != kpP.id) return;
    if (!kpP.jalan) {
      if (Math.abs(e.clientX - kpP.x) < 7) return;
      kpP.jalan = ditarik = true;
      r.setPointerCapture(e.pointerId);
      r.classList.add('tahan');
      clearTimeout(pulih);
      kpt.style.scrollSnapType = 'none';
      requestAnimationFrame(ikut);
    }
    arah(e.clientX);
  });
  ['pointerup', 'pointercancel'].forEach((k) => r.addEventListener(k, lepas));
  r.onclick = (e) => {
    const b = e.target.closest('[data-w]');
    if (b && !ditarik) kpKe(+b.dataset.w);
    ditarik = false;
  };
}
kpt.addEventListener('scroll', () => segar(), { passive: true });
/** Per frame: which card is in the middle, how each device leans, and the icon row that follows the finger. */
const kpF = () => {
  if (Y < box.work[0] - H * 1.2 || Y > box.work[0] + box.work[1] + H * 0.2) return;
  const lp = kpA[1].offsetLeft - kpA[0].offsetLeft,
    u = cl(kpt.scrollLeft / lp, 0, WORK.length - 1),
    // 0 while the row is still below the screen, 1 once it has arrived
    m = calm ? 1 : ss(box.work[0] - H * 0.75, box.work[0] - H * 0.02, Y),
    k = u.toFixed(3) + m.toFixed(3) + W;
  if (k === kpK) return;
  kpK = k;
  const i = Math.round(u);
  if (i !== kpI) {
    kpI = i;
    segar(); // the wallpaper and the counter follow one frame later
    if (sec == 'work') getar(6);
  }
  kpA.forEach((e, n) => {
    const d = n - u,
      a = Math.abs(d);
    if (a < 2.2) {
      const g = e.querySelector('img');
      if (g.loading == 'lazy') g.loading = 'eager';
    }
    if (a < 1.6 && !calm)
      kpS[n].firstElementChild.style.transform =
        `translate3d(${(d * 34).toFixed(1)}px,${((1 - m) * 70 + a * 10).toFixed(1)}px,0) rotateY(${(-d * 32).toFixed(2)}deg) rotateX(${((1 - m) * 24).toFixed(2)}deg) scale(${(1 - Math.min(a, 1) * 0.07).toFixed(3)})`;
    n == i ? e.classList.add('kini') : e.classList.remove('kini');
  });
  kpN.forEach((b, n) => {
    // held: a wave like the dock, the icon under the finger rises and its neighbours make room
    const h = kpP?.jalan,
      z = Math.max(0, 1 - Math.abs(n - u)),
      g = h ? Math.max(0, 1 - Math.abs(n - u) / 2.6) ** 2 : z;
    b.firstElementChild.style.scale = (1 + g * (h ? 0.7 : 0.42)).toFixed(3);
    b.firstElementChild.style.translate = h ? `${(cl(n - u, -1, 1) * 6).toFixed(1)}px ${(-18 * g).toFixed(1)}px` : '';
    b.firstElementChild.style.opacity = (0.62 + z * 0.38).toFixed(2);
    n == i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
  });
  // one small nudge the first time, to show that the row moves sideways
  if (!kpTanda && m == 1 && !calm) {
    kpTanda = true;
    if (u < 0.01)
      kpt.animate([{ transform: 'none' }, { transform: 'translateX(-30px)', offset: 0.42 }, { transform: 'none' }], {
        duration: 950,
        delay: 350,
        easing: 'cubic-bezier(.4,0,.2,1)',
      });
  }
};
