/* Quick look sheets, photo gallery, message composer, route player */
const sh = $('#sh');
let SL = null;
// phones: the page behind an open sheet stays where it is; only boxes with their own scroll move
const diamkan = (d) =>
  sentuh &&
  d.addEventListener(
    'touchmove',
    (e) => {
      for (let q = e.target; q && q != d.parentNode; q = q.parentElement) {
        const o = getComputedStyle(q);
        if ((/auto|scroll/.test(o.overflowY) && q.scrollHeight > q.clientHeight + 1) || (/auto|scroll/.test(o.overflowX) && q.scrollWidth > q.clientWidth + 1)) return;
      }
      if (e.cancelable) e.preventDefault();
    },
    { passive: false },
  );
diamkan(sh);
const isiS = () => {
    const { a, i, r, j } = SL;
    sh.classList.toggle('cv', r == rCv);
    $('#shi').innerHTML = r(a[i], i);
    $('#shi').scrollTop = 0;
    $('#sht').textContent = a.length > 1 ? `${i + 1} / ${a.length}` : j || '';
    $('#sl1').hidden = $('#sr1').hidden = a.length < 2;
    $$('#sl1,#sr1').forEach((b) => (b.style.display = a.length < 2 ? 'none' : ''));
    $$('#shi .seg').forEach((s) => s._p?.());
  },
  lembar = (a, i, r, j) => {
    SL = { a, i, r, j };
    if (!sh.open) {
      len?.stop();
      sh.showModal();
      isiS();
      if (!calm) zoom();
      return;
    }
    isiS();
  },
  gsr = (d) => {
    if (!SL || SL.a.length < 2) return;
    SL.i = (SL.i + d + SL.a.length) % SL.a.length;
    isiS();
    if (!calm)
      $('#shi').animate(
        [
          { opacity: 0, transform: `translateX(${d * 46}px)` },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1)' },
      );
  };
$('#sl1').onclick = () => gsr(-1);
$('#sr1').onclick = () => gsr(1);
sh.onclose = () => !sp.open && len?.start();
sh.onkeydown = (e) => {
  if (e.key == 'ArrowLeft') gsr(-1);
  if (e.key == 'ArrowRight') gsr(1);
};
let gx = 0;
sh.onpointerdown = (e) => (gx = e.clientX);
sh.onpointerup = (e) => {
  if (e.pointerType == 'touch' && Math.abs(e.clientX - gx) > 70) gsr(e.clientX < gx ? 1 : -1);
};
const rPj = (w) =>
    `<div class="glr"><span class="dt">${layarM(`<img src="img/${w.i}.webp" alt="Screenshot of ${w.n}">`)}<i class="fr"></i></span>${w.m ? ipon(w, 'sht') : ''}</div><h3>${w.n}</h3><small>${l(w.t)}</small><p>${l(w.d)}</p>${w.s.length ? `<ul class="tg">${w.s.map((s) => `<li>${s}</li>`).join('')}</ul>` : ''}<div class="br">${w.l.map(link).join('')}</div>`,
  rTc = (s) =>
    `<img class="lgo" src="img/s/${s.i}.webp" alt="Logo ${s.n}" style="width:76px"><h3>${t('Volunteer IT Trainer', 'Relawan IT Trainer')}, ${s.n}</h3><small>${l(s.w)}, ${s.h} ${t('days', 'hari')}, ${s.s}+ ${t('students', 'siswa')}</small><p>${l(s.d)}</p>${s.f && CLASS_PHOTOS ? `<div class="f3">${s.f.map((f, i) => `<button type="button" data-tf="${i}" aria-label="${t('Open photo', 'Buka foto')} ${i + 1}"><img src="img/s/${f}.webp" alt=""></button>`).join('')}</div>` : ''}`,
  rCe = (c, i) =>
    `${CIMG[i] ? `<img src="img/c/${CIMG[i]}.webp" alt="${c[0]} certificate: ${c[1]}">` : ''}${i ? '' : `<img src="img/c/bpk-score.webp" alt="${t('BPK RI score sheet, average 92.3', 'Daftar nilai BPK RI, rata-rata 92,3')}" loading="lazy">`}<h3>${c[1]}</h3><p>${c[0]}<br>${c[2]}<br>${sah(c[3])}</p>${c[0] == 'Dicoding' ? `<div class="br"><a class="tbl isi" href="https://www.dicoding.com/certificates/${c[2]}" target="_blank" rel="noopener">${t('Verify on Dicoding', 'Verifikasi di Dicoding')}</a></div>` : ''}`;
const FT = TRIP.map((a, i) => ({ s: `img/${a[3]}.webp`, n: a[0], i, ada: a[3] })).filter((f) => f.ada),
  FM = TEACH[4].f.map((f) => ({ s: `img/s/${f}.webp`, m: 1 })),
  rFt = (f) =>
    `<img src="${f.s}" alt="${f.m ? t('Yazid teaching at SMAN 8 Jakarta', 'Yazid mengajar di SMAN 8 Jakarta') : neg(f.n)}"><h3>${f.m ? 'SMAN 8 Jakarta' : neg(f.n)}</h3><p>${f.m ? t('Web development course, May 2025', 'Kelas web development, Mei 2025') : t(`Stop ${f.i} of 21`, `Singgah ${f.i} dari 21`)}</p><div class="br"><button type="button" class="tbl" data-gl="${f.m || 0}">${t('All photos', 'Semua foto')}</button>${f.m ? '' : `<button type="button" class="tbl isi" data-gb="${f.i}">${t('Show on globe', 'Lihat di globe')}</button>`}</div>`;
const galeri = (m = 0) => {
  lembar(
    [0],
    0,
    () =>
      `${CLASS_PHOTOS ? '<div class="seg" id="gs"></div>' : ''}<div id="gr">${(m ? FM : FT).map((f, i) => `<button type="button" data-${m ? 'tf' : 'ft'}="${i}"><img src="${f.s}" alt="" loading="lazy"><span>${m ? 'SMAN 8 Jakarta' : neg(f.n)}</span></button>`).join('')}</div>`,
    t('Photos', 'Foto'),
  );
  if (!CLASS_PHOTOS) return;
  seg(
    $('#gs'),
    [
      ['0', t('Journey', 'Perjalanan')],
      ['1', t('Teaching', 'Mengajar')],
    ],
    String(m),
    (v) => galeri(+v),
  );
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pj],[data-tc],[data-ce],[data-tf],[data-ft],[data-gl],[data-gb]');
  if (!b || geser) return;
  const d = b.dataset;
  if (d.pj) lembar(WORK, +d.pj, rPj);
  else if (d.tc) lembar(TEACH, +d.tc, rTc);
  else if (d.ce) lembar(CERT, +d.ce, rCe);
  else if (d.tf) lembar(FM, +d.tf, rFt);
  else if (d.ft) lembar(FT, +d.ft, rFt);
  else if (d.gl) galeri(+d.gl);
  else if (d.gb) {
    sh.close();
    ke(yJ(+d.gb), 0);
  }
});
$('#lorong').onclick = (e) => {
  const j = e.target.closest('.jdl');
  if (j) lembar(WORK, +j.dataset.i, rPj);
};
const psn = () => encodeURIComponent($('#tx').value.trim() || t('Hi Yazid!', 'Halo Yazid!'));
$('#kwa').onclick = () => buka(WA + '?text=' + psn());
$('#kem').onclick = () => {
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent(t('Hello from your portfolio', 'Halo dari portofoliomu'))}&body=${psn()}`;
};
$('#jf').onclick = () => galeri();
$('#ft').onclick = () => {
  const i = FT.findIndex((f) => f.i == ja);
  i < 0 ? galeri() : lembar(FT, i, rFt);
};
$('#jr2').oninput = (e) => {
  rute(false);
  ke(yJ(+e.target.value), 0);
};
/* the route plays itself until the visitor touches anything */
let putarR = false;
const mainT = () => {
    $('#jp').innerHTML = ik(putarR ? 'jeda' : 'main') + (putarR ? t('Pause', 'Jeda') : t('Play', 'Putar'));
  },
  rute = (v) => {
    if (v === putarR) return;
    putarR = v;
    mainT();
    if (v && (ja >= 21 || sec != 'journey')) ke(yJ(0), 0);
    segar();
  };
$('#jp').onclick = () => rute(!putarR);
['wheel', 'touchmove'].forEach((k) => addEventListener(k, () => rute(false), { passive: true }));
