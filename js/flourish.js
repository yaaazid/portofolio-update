/* Apple style flourishes: hello, app zoom, Face ID, pointer, light on glass, Haptic Touch menu.
   All of them stay still when the visitor asks for less motion. */
const halus = matchMedia('(hover:hover) and (pointer:fine)').matches && !calm;
const getar = (p) => navigator.vibrate?.(p);

/* ---------- hello, once per visit ---------- */
const HURUF = {
  h: (x) =>
    `M${x} 112C${x + 26} 96 ${x + 48} 56 ${x + 48} 32C${x + 48} 12 ${x + 32} 12 ${x + 30} 36C${x + 28} 66 ${x + 28} 96 ${x + 26} 120C${x + 28} 92 ${x + 42} 72 ${x + 56} 72C${x + 70} 72 ${x + 68} 90 ${x + 66} 102C${x + 64} 116 ${x + 70} 122 ${x + 80} 118`,
  e: (x) =>
    `C${x + 16} 112 ${x + 36} 96 ${x + 34} 82C${x + 32} 68 ${x + 14} 70 ${x + 10} 90C${x + 7} 110 ${x + 20} 122 ${x + 36} 119`,
  l: (x) =>
    `C${x + 18} 114 ${x + 37} 72 ${x + 37} 36C${x + 37} 12 ${x + 20} 12 ${x + 18} 40C${x + 16} 76 ${x + 14} 123 ${x + 37} 119`,
  a: (x) =>
    `C${x + 10} 114 ${x + 14} 73 ${x + 40} 73C${x + 10} 70 ${x + 6} 121 ${x + 28} 120C${x + 44} 119 ${x + 49} 92 ${x + 49} 74C${x + 47} 96 ${x + 45} 123 ${x + 62} 118`,
  o: (x) =>
    `C${x + 12} 112 ${x + 13} 72 ${x + 36} 72C${x + 60} 72 ${x + 60} 120 ${x + 35} 120C${x + 13} 120 ${x + 13} 82 ${x + 33} 74C${x + 45} 86 ${x + 58} 87 ${x + 74} 78`,
};
const LEBAR = { h: 80, e: 36, l: 37, a: 62, o: 74 };
const halo = () => {
  let ada = calm || location.hash.length > 1;
  try {
    ada ||= sessionStorage.getItem('ydt-hello');
    sessionStorage.setItem('ydt-hello', 1);
  } catch {}
  if (ada) return;
  let x = 14,
    d = '';
  for (const c of t('hello', 'halo')) {
    d += HURUF[c](x);
    x += LEBAR[c];
  }
  const e = document.createElement('div');
  e.id = 'hello';
  e.className = gelapS ? 'gl' : '';
  e.setAttribute('aria-hidden', 'true');
  e.innerHTML = `<svg viewBox="0 0 ${x + 14} 140"><defs><linearGradient id="hg"><stop stop-color="#ff7a45"/><stop offset=".3" stop-color="#f0468c"/><stop offset=".62" stop-color="#8a5bff"/><stop offset="1" stop-color="#2b8cff"/></linearGradient></defs><path pathLength="1" stroke="url(#hg)" d="${d}"/></svg>`;
  document.body.append(e);
  let usai = false;
  const tutup = () => {
    if (usai) return;
    usai = true;
    ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach((k) => removeEventListener(k, tutup));
    e.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(1.12)' }], {
      duration: 480,
      easing: 'cubic-bezier(.4,0,.2,1)',
    }).finished.finally(() => e.remove());
    // the hero makes its entrance now instead of behind the greeting
    mlyP = -1;
    pasM();
    muncul(['h1 .a'], 0, 30);
    muncul(['h1 .c', '.baw'], 0, 30);
  };
  ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach((k) => addEventListener(k, tutup, { passive: true }));
  setTimeout(tutup, 2150);
};

/* ---------- entrances: played the first time something scrolls into view, nothing is hidden beforehand ---------- */
const PT = 'cubic-bezier(.2,1.15,.3,1)';
const masuk = new IntersectionObserver((E) => {
  let n = 0;
  E.forEach((q) => {
    if (!q.isIntersecting) return;
    const e = q.target;
    masuk.unobserve(e);
    const o = { duration: 760, delay: n++ * 65, fill: 'backwards', easing: PT };
    if (e.matches('.ap'))
      // app icons land like the Home Screen after unlocking
      e.animate(
        [
          { opacity: 0, transform: 'scale(1.9) translateY(-14px)' },
          { opacity: 1, transform: 'none' },
        ],
        o,
      );
    else
      e.animate(
        [
          { opacity: 0, transform: 'translateY(46px) scale(.93)' },
          { opacity: 1, transform: 'none' },
        ],
        o,
      );
  });
});
/** Called every time the content is written again, for example after a language change. */
let hiasKe = 0;
const hias = () => {
  const p = $('#bt .lb p');
  p.classList.add('tr');
  p.innerHTML = p.textContent
    .split(' ')
    .map((w) => `<span>${w}</span>`)
    .join(' ');
  if (calm) p.querySelectorAll('span').forEach((s) => s.classList.add('ny'));
  if (!calm && !hiasKe++) $$('#apk .ap,#bt>*,#exl li,#cg>*').forEach((e) => masuk.observe(e));
};
/** Runs inside the scroll loop, only while the section is near. */
let trN = -1;
const terang = () => {
  if (calm || Y < box.about[0] - H || Y > box.about[0] + box.about[1]) return;
  const p = $('#bt .lb p'),
    A = p.children,
    n = Math.round(ss(0.92, 0.5, p.getBoundingClientRect().top / H) * A.length);
  if (n === trN && p._n === n) return;
  trN = p._n = n;
  [...A].forEach((s, i) => s.classList.toggle('ny', i < n));
};

/* ---------- sheets open out of the thing that was tapped, and go back into it ---------- */
let asal = null;
addEventListener(
  'click',
  (e) => {
    const b = e.target.closest?.('.jdl,.mly,.ps,.ct,#ft,#gr button,#wl [data-pj],#cl button');
    if (b && !sh.open) asal = b.closest('#wl') ? jd[wa] : b;
    else if (!sh.open) asal = null;
  },
  true,
);
const titik = () => {
  const r = asal?.isConnected && getComputedStyle(asal).visibility != 'hidden' && asal.getBoundingClientRect(),
    d = sh.getBoundingClientRect();
  if (!r || r.width < 8 || r.bottom < 0 || r.top > H) return null;
  const s = r.width / d.width;
  return {
    opacity: 0.2,
    transform: `translate(${r.left - d.left}px,${r.top - d.top}px) scale(${s})`,
    clipPath: `inset(0 0 ${Math.max(0, d.height - r.height / s)}px 0 round ${24 / s}px)`,
  };
};
const zoom = () => {
  const a = titik() || { opacity: 0, transform: 'translateY(60px) scale(.92)', clipPath: 'inset(0 0 0 0 round 32px)' };
  sh.style.transformOrigin = '0 0';
  sh.animate([a, { opacity: 1, offset: 0.45 }, { opacity: 1, transform: 'none', clipPath: 'inset(0 0 0 0 round 32px)' }], {
    duration: 520,
    easing: 'cubic-bezier(.22,1,.3,1)',
  });
};
const tutupS = () => {
  if (calm || !sh.open || sh._t) return sh.open && !sh._t && sh.close();
  sh._t = 1;
  const a = titik() || { opacity: 0, transform: 'translateY(60px) scale(.94)' };
  sh.animate(
    [
      { opacity: 1, transform: 'none', clipPath: 'inset(0 0 0 0 round 32px)' },
      { opacity: 0.9, offset: 0.6 },
      { ...a, opacity: 0 },
    ],
    {
      duration: 330,
      easing: 'cubic-bezier(.4,0,.2,1)',
    },
  ).finished.finally(() => {
    sh._t = 0;
    sh.close();
  });
};
sh.addEventListener('cancel', (e) => {
  e.preventDefault();
  tutupS();
});
$('#sx').onclick = tutupS;

/* ---------- Face ID in the island ---------- */
const wajah = (a, b) => {
  if (calm || getComputedStyle(isl).display == 'none') return kabar(a, b);
  clearTimeout(isl._f);
  isl.querySelector('.fd')?.remove();
  islB(false);
  notT = performance.now() + 4000;
  isl.insertAdjacentHTML(
    'beforeend',
    '<svg class="fd" viewBox="0 0 100 100" aria-hidden="true"><g class="wj"><path d="M12 30V22a10 10 0 0 1 10-10h8M70 12h8a10 10 0 0 1 10 10v8M88 70v8a10 10 0 0 1-10 10h-8M30 88h-8a10 10 0 0 1-10-10v-8"/><g class="mk"><path d="M34 38v8M66 38v8M51 38v15h-5M36 65q14 11 28 0"/></g></g><circle class="lg2" cx="50" cy="50" r="38" pathLength="1"/><path class="ck" pathLength="1" d="M34 51l11 11l21-23"/></svg>',
  );
  isl.classList.add('fid');
  lebar();
  isl._f = setTimeout(() => {
    isl.classList.remove('fid');
    isl.querySelector('.fd')?.remove();
    getar(12);
    kabar(a, b);
  }, 1850);
};

/* ---------- dock icons bounce like an app that is opening ---------- */
$('#dock').addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a || calm) return;
  getar(8);
  const y = W <= 760 ? 7 : 24;
  (W <= 760 ? a.querySelector('.ik') : a).animate(
    [
      { translate: '0 0' },
      { translate: `0 -${y}px`, easing: 'ease-in' },
      { translate: '0 0', easing: 'ease-out' },
      { translate: `0 -${y * 0.42}px`, easing: 'ease-in' },
      { translate: '0 0' },
    ],
    { duration: 720, easing: 'ease-out' },
  );
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('.seg button'),
    i = b && b.parentNode.firstElementChild;
  if (!i || calm) return;
  getar(6);
  i.classList.remove('lari');
  void i.offsetWidth;
  i.classList.add('lari');
});

/* ---------- mouse only: light on glass, tilting tiles, the pointer that snaps to controls ---------- */
if (halus) {
  const pt = document.createElement('div');
  pt.id = 'ptr';
  pt.setAttribute('aria-hidden', 'true');
  document.body.append(pt);
  let kaca1 = null,
    ubin = null,
    tb1 = null;
  const lepas = () => {
    tb1 = null;
    pt.classList.remove('on');
  };
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType == 'touch' || !e.target.closest) return;
      const g = hemat ? null : e.target.closest('#bt>.lg,.kr.lg:not(#kw):not(#ki)'),
        u = hemat ? null : e.target.closest('#bt>*'),
        b = e.target.closest('main .tbl:not(.isi),#kanan button,main .seg button[aria-pressed="false"],#pw button');
      if (g !== kaca1) {
        kaca1?.classList.remove('sorot');
        (kaca1 = g)?.classList.add('sorot');
      }
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty('--lx', e.clientX - r.left + 'px');
        g.style.setProperty('--ly', e.clientY - r.top + 'px');
      }
      if (u !== ubin) {
        ubin?.classList.remove('miring');
        (ubin = u)?.classList.add('miring');
      }
      if (u) {
        const r = u.getBoundingClientRect();
        u.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 7 + 'deg');
        u.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 7 + 'deg');
      }
      if (!b) return tb1 && lepas();
      const r = b.getBoundingClientRect(),
        dx = (e.clientX - r.left - r.width / 2) * 0.07,
        dy = (e.clientY - r.top - r.height / 2) * 0.12;
      if (b !== tb1) {
        // arrives from the cursor the first time, slides over from the last control after that
        if (!tb1) {
          pt.style.transition = 'none';
          pt.style.cssText += `;width:20px;height:20px;border-radius:20px;transform:translate(${e.clientX - 10}px,${e.clientY - 10}px)`;
          void pt.offsetWidth;
          pt.style.transition = '';
        }
        tb1 = b;
        pt.style.width = r.width + 'px';
        pt.style.height = r.height + 'px';
        pt.style.borderRadius = getComputedStyle(b).borderRadius;
        pt.classList.add('on');
      }
      pt.style.transform = `translate(${r.left + dx}px,${r.top + dy}px)`;
    },
    { passive: true },
  );
  addEventListener('scroll', () => tb1 && lepas(), { passive: true });
  document.documentElement.addEventListener('pointerleave', lepas);
}

/* ---------- Haptic Touch: hold an app, or right click it ---------- */
const hm = document.createElement('dialog');
hm.id = 'hm';
document.body.append(hm);
const menuH = (li) => {
  const a = APPS.find((q) => q[0] == li.dataset.k),
    i = APPS.indexOf(a),
    w = i < WORK.length ? WORK[i] : null,
    kode = w?.l.find((q) => q[1].startsWith(GH)),
    r = li.getBoundingClientRect(),
    n = 2 + !!w + !!kode,
    tinggi = 92,
    bawah = r.top + tinggi + 12 + n * 51 < H - 10,
    y = Math.min(Math.max(r.top - 4, 10), H - tinggi - 10);
  hm.style.cssText = `--x:${Math.max(10, r.left - 14)}px;--w:${Math.min(W - 20, r.width + 28)}px;--y:${y}px;--m:${bawah ? y + tinggi + 12 : y - 12 - n * 51}px;--o:${bawah ? '0' : '100%'}`;
  hm.setAttribute('aria-label', a[0]);
  hm.innerHTML = `<div class="krt"><span class="ap" style="--c:${a[3]}">${ik(a[2])}</span><div><b>${a[0]}</b><small>${l(a[4])}</small></div></div><ul><li><a href="${a[5]}" target="_blank" rel="noopener">${t('Open', 'Buka')}<span aria-hidden="true">↗</span></a></li>${w ? `<li><button type="button" data-h="lihat">${t('Quick look', 'Lihat cepat')}</button></li>` : ''}${kode ? `<li><a href="${kode[1]}" target="_blank" rel="noopener">${t('View code', 'Lihat kode')}<span aria-hidden="true">↗</span></a></li>` : ''}<li><button type="button" data-h="salin">${t('Copy link', 'Salin link')}</button></li></ul>`;
  getar(18);
  len?.stop();
  hm.showModal();
  hm.onclick = async (e) => {
    const b = e.target.closest('[data-h]');
    if (e.target.closest('.krt')) return;
    hm.close();
    if (!b) return;
    if (b.dataset.h == 'lihat') return lembar(WORK, i, rPj);
    try {
      await navigator.clipboard.writeText(a[5]);
      kabar(t('Link copied', 'Link disalin'));
    } catch {
      kabar(t('Could not copy', 'Tidak bisa menyalin'));
    }
  };
};
hm.onclose = () => !sh.open && len?.start();
{
  const u = $('#apk');
  let tk = 0,
    ax = 0,
    ay = 0,
    baruSaja = 0;
  u.addEventListener('contextmenu', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    e.preventDefault();
    clearTimeout(tk);
    if (!hm.open) menuH(li);
  });
  u.addEventListener('pointerdown', (e) => {
    const li = e.target.closest('li');
    if (!li || e.pointerType != 'touch') return;
    ax = e.clientX;
    ay = e.clientY;
    if (!calm) li.animate([{ scale: 1 }, { scale: 0.97 }], { duration: 420, easing: 'ease-out' });
    tk = setTimeout(() => {
      baruSaja = Date.now();
      if (!hm.open) menuH(li);
    }, 430);
  });
  addEventListener('pointermove', (e) => Math.hypot(e.clientX - ax, e.clientY - ay) > 9 && clearTimeout(tk), { passive: true });
  ['pointerup', 'pointercancel', 'scroll'].forEach((k) => addEventListener(k, () => clearTimeout(tk), { passive: true }));
  // lifting the finger after a hold must not count as a tap on whatever is under it
  addEventListener(
    'click',
    (e) => {
      if (Date.now() - baruSaja < 60000 && baruSaja) {
        if (Date.now() - baruSaja < 700) {
          e.preventDefault();
          e.stopPropagation();
        }
        baruSaja = 0;
      }
    },
    true,
  );
}

/* ---------- Siri light around Spotlight ---------- */
$('#sp').insertAdjacentHTML('beforeend', '<i class="siri" aria-hidden="true"></i><i class="siri" aria-hidden="true"></i>');
