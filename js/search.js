/* Search (Ctrl or Cmd + K) */
const yS = (k) =>
    box[k][0] +
    ({ work: hpL() ? 0 : H * 0.2, journey: H * 0.05, teach: 2, cert: hpL() || $('#cert').classList.contains('dft') ? 0 : H * 0.35, stack: H * 0.8 }[
      k
    ] || 0),
  yW = (i) => box.work[0] + ((i + 0.42) / WORK.length) * (box.work[1] - H),
  yJ = (i) => box.journey[0] + H * 1.1 + ((i + 0.02) / 21) * (box.journey[1] - H * 2.4);
let IDX = [];
const indeks = () => {
  const st = t('Setting', 'Pengaturan');
  IDX = [
    ...SE.map((k) => [l(NS[k]), t('Section', 'Bagian'), () => ke(yS(k))]),
    ...WORK.map((w, i) => [w.n, t('Project', 'Proyek'), () => lembar(WORK, i, rPj)]),
    ...PJ.slice(WORK.length).map((a, i) => [a.n, t('App', 'Aplikasi'), () => lembar(PJ, WORK.length + i, rPj)]),
    ...TEACH.map((s, i) => [s.n, t('Teaching', 'Mengajar'), () => lembar(TEACH, i, rTc)]),
    ...KEYS.map((k, i) => [
      k[0],
      t('Tool', 'Alat'),
      () => {
        ke(yS('stack'));
        setTimeout(() => pilK(i), 900);
      },
    ]),
    ...TRIP.slice(1).map((q, i) => [neg(q[0]), t('Place', 'Tempat'), () => ke(yJ(i + 1), 0)]),
    ...CERT.map((c, i) => [c[1], t('Certificate', 'Sertifikat'), () => lembar(CERT, i, rCe)]),
    [
      t('Dark mode', 'Mode gelap'),
      st,
      () => {
        atur('tema', 'dark');
        tCC();
      },
    ],
    [
      t('Light mode', 'Mode terang'),
      st,
      () => {
        atur('tema', 'light');
        tCC();
      },
    ],
    ...Object.entries(ACC).map(([k, a]) => [t('Accent: ', 'Aksen: ') + l(a[1]), st, () => atur('acc', k)]),
    ...Object.entries(WALL).map(([k, a]) => ['Wallpaper: ' + l(a), st, () => atur('wall', k)]),
    ['Bahasa Indonesia', st, () => atur('lang', 'id')],
    ['English', st, () => atur('lang', 'en')],
    ['Terminal', t('App', 'Aplikasi'), () => tmB(true)],
    [t('Play route', 'Putar rute'), t('Action', 'Aksi'), AK.rute],
    [t('Photos', 'Foto'), t('Action', 'Aksi'), () => galeri()],
    [t('Copy email', 'Salin email'), t('Action', 'Aksi'), salin],
    ...LNK.map((x) => [x[0], 'Link', () => (x[0] == 'CV' ? bukaCv() : buka(x[1]))]),
  ];
};
const sp = $('#sp'),
  si = $('#si');
let hs = [],
  pl = 0;
const tS = () => {
    const q = si.value.trim().toLowerCase();
    hs = IDX.filter((x) => !q || (x[0] + ' ' + x[1]).toLowerCase().includes(q)).slice(0, q ? 9 : 7);
    pl = 0;
    $('#su').innerHTML =
      hs
        .map(
          (x, i) =>
            `<li><button type="button" role="option" aria-selected="${!i}" data-i="${i}">${x[0]}<small>${x[1]}</small></button></li>`,
        )
        .join('') ||
      `<li style="padding:10px 16px 16px">${t('Nothing found. Try a tool, a country or a school.', 'Tidak ketemu. Coba nama alat, negara, atau sekolah.')}</li>`;
  },
  bS = () => {
    si.value = '';
    tS();
    len?.stop();
    sp.showModal();
    if (!calm)
      sp.animate(
        [
          { scale: '.86', opacity: 0 },
          { scale: '1', opacity: 1 },
        ],
        { duration: 320, easing: 'cubic-bezier(.3,1.4,.45,1)' },
      );
  },
  jS = (i) => {
    const x = hs[i];
    sp.close();
    x && setTimeout(x[2], 20);
  };
sp.onclose = () => len?.start();
$('#cari').onclick = bS;
si.oninput = tS;
$('#su').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) jS(+b.dataset.i);
};
[sp, sh].forEach((d) =>
  d.addEventListener('click', (e) => {
    if (e.target === d) d === sh ? tutupS() : d.close();
  }),
);
sp.onkeydown = (e) => {
  const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (d && hs.length) {
    e.preventDefault();
    pl = (pl + d + hs.length) % hs.length;
    $$('#su button').forEach((b, i) => {
      b.setAttribute('aria-selected', i === pl);
      if (i === pl) b.scrollIntoView({ block: 'nearest' });
    });
  }
  if (e.key == 'Enter' && e.target === si) {
    e.preventDefault();
    jS(pl);
  }
};
addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() == 'k') {
    e.preventDefault();
    if (sh.open) sh.close();
    sp.open ? sp.close() : bS();
    return;
  }
  if (e.key == 'Escape') {
    ccB(false);
    islB(false);
    tmB(false);
  }
  if (
    !sp.open &&
    !sh.open &&
    sec == 'stack' &&
    /^[a-z]$/i.test(e.key) &&
    !e.ctrlKey &&
    !e.metaKey &&
    !/INPUT|TEXTAREA/.test(document.activeElement.tagName)
  ) {
    const c = KEYS.map((k, i) => [k[0][0].toLowerCase(), i]).filter((x) => x[0] === e.key.toLowerCase());
    if (c.length) pilK((c.find((x) => x[1] > ka) || c[0])[1]);
  }
});
