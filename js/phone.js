/* Phone behaviour (sheet that can be pulled down, swipe between projects, Home Screen icons) and the project ruler */
document.body.insertAdjacentHTML('beforeend', '<div id="atasan" aria-hidden="true"></div>');

/* ---------- moving between projects ---------- */
const yPj = (i) => box.work[0] + ((i + 0.42) / WORK.length) * (box.work[1] - H),
  keW = (d) => {
    const i = wa + d;
    if (i < 0 || i >= WORK.length) return false;
    hpL() ? kpKe(i) : ke(yPj(i));
    return true;
  };
$('#work .pin').insertAdjacentHTML(
  'beforeend',
  `<div id="pgr" role="group" aria-label="Projects">${WORK.map((w, i) => `<button type="button" data-w="${i}" aria-label="${w.n}"><i></i><span aria-hidden="true">${w.n}</span></button>`).join('')}</div>`,
);
$('#pgr').onclick = (e) => {
  const b = e.target.closest('[data-w]');
  if (b) ke(yPj(+b.dataset.w));
};
addEventListener('keydown', (e) => {
  if (sec != 'work' || sh.open || sp.open || hm.open || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (e.key == 'ArrowRight' || e.key == 'ArrowLeft') if (keW(e.key == 'ArrowRight' ? 1 : -1)) e.preventDefault();
});
{
  // a sideways swipe on the stage or the card goes to the next project
  let x = 0,
    y = 0;
  const s = $('#work .pin');
  // (tablets; on phones the cards scroll by themselves)
  s.addEventListener('touchstart', (e) => ((x = e.touches[0].clientX), (y = e.touches[0].clientY)), { passive: true });
  s.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - x,
        dy = e.changedTouches[0].clientY - y;
      if (hpL()) return;
      // waits a moment: the smooth scroller drops any jump started before it has handled the same touch
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) setTimeout(() => keW(dx < 0 ? 1 : -1) && getar(8), 40);
    },
    { passive: true },
  );
}

/* ---------- Home Screen icons open the sheet, the ones without a sheet open their site ---------- */
$('#apk').addEventListener('click', (e) => {
  const a = e.target.closest('a'),
    i = a && APPS.findIndex((q) => q[0] == a.closest('li').dataset.k);
  if (!a || !hpL() || i >= WORK.length) return;
  e.preventDefault();
  asal = a.closest('li').querySelector('.ap');
  lembar(WORK, i, rPj);
});

/* ---------- sheet: pull the bar down to close ---------- */
{
  const b = $('#shb');
  let y0 = null,
    d = 0,
    t = 0;
  b.addEventListener('pointerdown', (e) => {
    if (!hpL() || e.target.closest('button')) return;
    y0 = e.clientY;
    t = e.timeStamp;
    d = 0;
    b.setPointerCapture(e.pointerId);
  });
  b.addEventListener('pointermove', (e) => {
    if (y0 === null) return;
    d = Math.max(0, e.clientY - y0);
    sh.style.transform = `translateY(${d}px)`;
  });
  const lepas = (e) => {
    if (y0 === null) return;
    const cepat = d / Math.max(1, e.timeStamp - t) > 0.6;
    y0 = null;
    if (d > 130 || (d > 30 && cepat)) {
      const f = calm
        ? Promise.resolve()
        : sh.animate([{ transform: `translateY(${d}px)` }, { transform: 'translateY(100%)' }], {
            duration: 230,
            easing: 'ease-in',
          }).finished;
      f.finally(() => ((sh.style.transform = ''), sh.close()));
    } else {
      if (!calm && d)
        sh.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], {
          duration: 380,
          easing: 'cubic-bezier(.2,1.1,.3,1)',
        });
      sh.style.transform = '';
    }
  };
  b.addEventListener('pointerup', lepas);
  b.addEventListener('pointercancel', lepas);
}

/* ---------- per frame, called from the scroll loop ---------- */
let pgA = -1,
  lwt = null;
const hpF = () => {
  if (wa !== pgA) {
    pgA = wa;
    $$('#pgr button').forEach((b, i) => (i == wa ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  }
  const l = hpL() && Y > H * 0.25 && !(sec == 'journey' && ja > 0);
  if (l !== lwt) document.body.classList.toggle('lewat', (lwt = l));
};
/** Lets a card rest in the middle for a moment instead of drifting past it. */
const singgah = (u) => {
  const i = Math.floor(u);
  return i + ss(0.18, 0.82, u - i);
};

/* ---------- laptop: a preview of the project next to the pointer in the app list ---------- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.body.insertAdjacentHTML('beforeend', '<div id="cpl" aria-hidden="true"><img alt=""></div>');
  const k = $('#cpl'),
    g = k.firstElementChild;
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    r = 0,
    jalan = 0;
  const maju = () => {
    const vx = tx - x;
    x += vx * (calm ? 1 : 0.16);
    y += (ty - y) * (calm ? 1 : 0.16);
    r += (Math.max(-7, Math.min(7, vx * 0.06)) - r) * 0.2;
    k.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${calm ? 0 : r.toFixed(2)}deg)`;
    // stops by itself once hidden, so it costs nothing while reading
    jalan = k.classList.contains('ada') ? requestAnimationFrame(maju) : 0;
  };
  const sembunyi = () => k.classList.remove('ada');
  $('#apk').addEventListener('pointermove', (e) => {
    const l = e.target.closest('li'),
      n = l ? APPS.findIndex((q) => q[0] == l.dataset.k) : -1,
      f = n < 0 ? '' : WORK[n] ? WORK[n].i : APPS[n][6];
    if (!f || hpL() || e.pointerType != 'mouse') return sembunyi();
    const kanan = e.clientX + 390 > innerWidth;
    tx = kanan ? e.clientX - 366 : e.clientX + 26;
    ty = Math.max(76, Math.min(innerHeight - 236, e.clientY - 108));
    const u = `img/${f}.webp`;
    if (g.getAttribute('src') != u) g.src = u;
    if (!k.classList.contains('ada')) ((x = tx), (y = ty), (r = 0), k.classList.add('ada'));
    if (!jalan) jalan = requestAnimationFrame(maju);
  });
  $('#apk').addEventListener('pointerleave', sembunyi);
  addEventListener('scroll', sembunyi, { passive: true });
}
