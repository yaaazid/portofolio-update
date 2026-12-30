/* Control Center */
const cc = $('#cc'),
  WALL = { flow: ['Flow', 'Alir'], wave: ['Dunes', 'Bukit'], glow: ['Glow', 'Pendar'], plain: ['Plain', 'Polos'] },
  FX = { lite: ['Lite', 'Ringan'], mid: ['Balanced', 'Seimbang'], full: ['Full', 'Penuh'] };
const tCC = () => {
  const w = {
    flow: 'conic-gradient(from 200deg at 60% 40%,#fff,color-mix(in srgb,var(--acc) 60%,#fff),#fff,color-mix(in srgb,var(--acc) 35%,#fff),#fff)',
    wave: 'repeating-linear-gradient(170deg,#fff 0 6px,color-mix(in srgb,var(--acc) 55%,#fff) 16px,#fff 24px)',
    glow: 'radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--acc) 62%,#fff),#fff 75%)',
    plain: 'color-mix(in srgb,var(--acc) 14%,#fff)',
  };
  cc.innerHTML = `<div><span class="jd">${t('Appearance', 'Tampilan')}</span><div class="seg" id="c1"></div></div><div><span class="jd">${t('Accent', 'Warna aksen')}</span><div class="wr">${Object.entries(
    ACC,
  )
    .map(([k, a]) => `<button type="button" data-ac="${k}" style="--c:${a[0]}" aria-label="${l(a[1])}"></button>`)
    .join('')}</div></div><div><span class="jd">Wallpaper</span><div class="wp">${Object.entries(WALL)
    .map(([k, a]) => `<button type="button" data-wl="${k}"><i style="--w:${w[k]}"></i>${l(a)}</button>`)
    .join(
      '',
    )}</div></div><div><span class="jd">${t('Effects', 'Efek')}</span><div class="seg" id="c2"></div><small id="c2k"></small></div><div class="st"><label for="c3">${t('Glass', 'Kaca')}</label><input type="range" id="c3" min="16" max="84"></div><div class="st"><label for="c4">${t('Text size', 'Ukuran teks')}</label><input type="range" id="c4" min="90" max="125" step="5"></div><div><span class="jd">${t('Language', 'Bahasa')}</span><div class="seg" id="c5"></div></div>${[
    ['rute', 'main', t('Play route', 'Putar rute')],
    ['foto', 'foto', t('Photos', 'Foto')],
    ['salin', 'salin', t('Copy email', 'Salin email')],
    ['ulang', 'ulang', t('Reset', 'Atur ulang')],
  ]
    .map((b) => `<button type="button" data-ak="${b[0]}">${ik(b[1])}${b[2]}</button>`)
    .join('')}`;
  seg(
    $('#c1'),
    [
      ['light', t('Light', 'Terang')],
      ['auto', 'Auto'],
      ['dark', t('Dark', 'Gelap')],
    ],
    S.tema,
    (v) => {
      atur('tema', v);
      const g = v == 'dark' || (v == 'auto' && mq.matches);
      kabar(g ? t('Dark mode', 'Mode gelap') : t('Light mode', 'Mode terang'));
    },
  );
  seg(
    $('#c2'),
    Object.entries(FX).map(([k, a]) => [k, l(a)]),
    S.fx,
    (v) => {
      S.fxm = 1;
      atur('fx', v);
      kabar(l(FX[v]), t('effects', 'efek'));
    },
  );
  seg(
    $('#c5'),
    [
      ['en', 'English'],
      ['id', 'Indonesia'],
    ],
    S.lang,
    (v) => atur('lang', v),
  );
  [
    ['#c3', 'glass'],
    ['#c4', 'ts'],
  ].forEach(([q, k]) => {
    const e = $(q),
      p = () => e.style.setProperty('--v', ((e.value - e.min) / (e.max - e.min)) * 100 + '%');
    e.value = S[k];
    p();
    e.oninput = () => {
      p();
      atur(k, +e.value);
    };
    if (k == 'ts') e.onchange = layout;
  });
  tanda();
};
const KET = {
  lite: ['Still wallpaper, no blur. Lightest.', 'Wallpaper diam, tanpa blur. Paling ringan.'],
  mid: ['Light first screen, glass and moving wallpaper after it.', 'Layar pertama ringan, setelahnya kaca dan wallpaper gerak.'],
  full: ['Glass on, wallpaper never stops moving.', 'Kaca aktif, wallpaper gerak terus.'],
};
const tanda = () => {
  $('#c2k').textContent = l(KET[S.fx]);
  $$('[data-ac]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ac == S.acc));
  $$('[data-wl]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.wl == S.wall));
};
const pakai = () => {
    const r = document.documentElement.style;
    r.setProperty('--acc', ACC[S.acc][0]);
    r.setProperty('--ga', S.glass / 100);
    r.setProperty('--gb', Math.round(5 + S.glass * 0.22) + 'px');
    r.setProperty('--ts', S.ts / 100);
    gelapS = S.tema == 'dark' || (S.tema == 'auto' && mq.matches);
    palet();
    hemat = S.fx == 'lite';
    document.body.classList.toggle('ringan', hemat);
    document.body.classList.toggle('awal', S.fx == 'mid'); // Balanced: the first screen is as light as Lite
    KC.forEach((e) => (e.style.backdropFilter = hemat || !e._f ? '' : e._f));
    segar();
  },
  atur = (k, v) => {
    S[k] = v;
    simpan();
    k == 'tema' ? sebar(pakai) : pakai();
    if (k == 'lang') {
      bangun();
      hrf[0]?.ganti(t('obvious', 'mudah'));
    }
    tanda();
  };
mq.onchange = pakai;
const ccB = (v) => {
  cc.classList.toggle('buka', v);
  $('#cb').setAttribute('aria-expanded', v);
  if (v) cc.querySelectorAll('.seg').forEach((s) => s._p());
};
$('#cb').onclick = () => ccB(!cc.classList.contains('buka'));
const AK = {
  rute: () => {
    ccB(false);
    rute(true);
  },
  foto: () => {
    ccB(false);
    galeri();
  },
  salin,
  ulang: () => {
    S = { ...DEF };
    simpan();
    pakai();
    bangun();
    hrf[0]?.ganti('obvious');
    kabar('Reset');
  },
};
cc.onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.ac) atur('acc', d.ac);
  if (d.wl) atur('wall', d.wl);
  if (d.ak) AK[d.ak]();
};
addEventListener('pointerdown', (e) => {
  if (!e.target.closest('#cc,#cb')) ccB(false);
  if (!e.target.closest('#isl')) islB(false);
});
