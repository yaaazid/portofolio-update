/* Search (Ctrl or Cmd + K) */
const yS = (k) =>
    box[k][0] +
    ({ work: hpL() ? 0 : H * 0.2, journey: H * 0.05, teach: 2, cert: hpL() || $('#cert').classList.contains('dft') ? 0 : H * 0.35, stack: Math.min(H * 0.8, (box.stack[1] - H) * 0.62) }[
      k
    ] || 0),
  yW = (i) => box.work[0] + ((i + 0.42) / WORK.length) * (box.work[1] - H),
  yJ = (i) => box.journey[0] + H * 1.1 + ((i + 0.02) / 21) * (box.journey[1] - H * 2.4);
/* ---------- what can be found: title, kind, action, tile, line below the title ---------- */
let IDX = [];
const ubin = (c, isi, k = '') => `<span class="sk ${k}" style="--c:${c}">${isi}</span>`,
  /** A tool logo as an SVG, from the same outlines the 3D blocks use. */
  logoS = (i) =>
    `<svg class="lgo" viewBox="0 0 1200 1200" aria-hidden="true"><path fill-rule="evenodd" d="${Object.values(LOGO)
      [i].flat()
      .map((a) => 'M' + a.join(' ') + 'Z')
      .join('')}"/></svg>`,
  JNS = {
    pj: ['Projects', 'Proyek'],
    sc: ['Sections', 'Bagian'],
    tc: ['Teaching', 'Mengajar'],
    al: ['Tools', 'Alat'],
    tp: ['Places', 'Tempat'],
    sr: ['Certificates', 'Sertifikat'],
    ak: ['Actions', 'Aksi'],
    ln: ['Links', 'Tautan'],
    st: ['Settings', 'Pengaturan'],
  };
const indeks = () => {
  const IS = {
      home: ['rumah', '#2f7cf6'],
      work: ['koper', '#f0701e'],
      more: ['kisi', '#5b5fe0'],
      teach: ['topi', '#1f9d5b'],
      about: ['orang', '#8b54e8'],
      stack: ['papan', '#30343f'],
      journey: ['bumi', '#1797c4'],
      exp: ['kalender', '#c1562c'],
      cert: ['medali', '#dba017'],
      contact: ['surat', '#e5416f'],
    },
    lom = t('Jump to this section', 'Pindah ke bagian ini'),
    abu = '#7b8194',
    tema = (v) => () => {
      atur('tema', v);
      tCC();
    };
  IDX = [
    ...PJ.map((w, i) => [w.n, 'pj', () => lembar(i < WORK.length ? WORK : PJ, i, rPj), ubin(APPS[i][3], ik(APPS[i][2])), l(w.t)]),
    ...SE.map((k) => [l(NS[k]), 'sc', () => ke(yS(k)), ubin(IS[k][1], ik(IS[k][0])), lom]),
    ...TEACH.map((s, i) => [s.n, 'tc', () => lembar(TEACH, i, rTc), ubin('#fff', `<img src="img/s/${s.i}.webp" alt="">`, 'putih'), l(s.w)]),
    ...KEYS.map((k, i) => [
      k[0],
      'al',
      () => {
        ke(yS('stack'));
        setTimeout(() => pilK(i), 900);
      },
      ubin(k[1], logoS(i), terangW(k[1]) ? 'trg' : ''),
      l(k[3]),
    ]),
    ...TRIP.slice(1).map((q, i) => [
      neg(q[0]),
      'tp',
      () => ke(yJ(i + 1), 0),
      ubin('#1797c4', q[4] ? `<img src="img/f/${q[4]}.webp" alt="">` : ik('bumi')),
      t(`Stop ${i + 1} of 21`, `Singgah ${i + 1} dari 21`),
    ]),
    ...CERT.map((c, i) => [c[1], 'sr', () => lembar(CERT, i, rCe), ubin(c[4], ik('medali'), terangW(c[4]) ? 'trg' : ''), c[0]]),
    [t('Read my CV', 'Baca CV saya'), 'ak', () => bukaCv(), ubin('#e5416f', ik('berkas')), t('Open it here, then download', 'Buka di sini, lalu unduh')],
    [t('Copy email', 'Salin email'), 'ak', salin, ubin('#2f7cf6', ik('salin')), MAIL],
    [t('Play route', 'Putar rute'), 'ak', AK.rute, ubin('#1797c4', ik('main')), t('Fly through all 21 stops', 'Lewati semua 21 persinggahan')],
    [t('Photos', 'Foto'), 'ak', () => galeri(), ubin('#f0701e', ik('foto')), t('From the journey', 'Dari perjalanan')],
    ['Terminal', 'ak', () => tmB(true), ubin('#30343f', ik('term')), t('Type commands', 'Ketik perintah')],
    ...LNK.filter((x) => x[0] != 'CV').map((x) => [x[0], 'ln', () => buka(x[1]), ubin(abu, ik('tautan')), t('Opens a new tab', 'Buka tab baru')]),
    [t('Dark mode', 'Mode gelap'), 'st', tema('dark'), ubin('#30343f', ik('bulan')), t('Appearance', 'Tampilan')],
    [t('Light mode', 'Mode terang'), 'st', tema('light'), ubin('#e0991a', ik('surya')), t('Appearance', 'Tampilan')],
    ...Object.entries(ACC).map(([k, a]) => [l(a[1]), 'st', () => atur('acc', k), ubin(a[0], ''), t('Accent colour', 'Warna aksen')]),
    ...Object.entries(WALL).map(([k, a]) => [l(a), 'st', () => atur('wall', k), ubin('#5b5fe0', ik('foto')), 'Wallpaper']),
    ['Bahasa Indonesia', 'st', () => atur('lang', 'id'), ubin(abu, ik('aksara')), t('Language', 'Bahasa')],
    ['English', 'st', () => atur('lang', 'en'), ubin(abu, ik('aksara')), t('Language', 'Bahasa')],
  ];
};
/** Light tiles get dark drawings. */
const terangW = (c) => {
  const [r, g, b] = hx(c);
  return r * 0.3 + g * 0.59 + b * 0.11 > 0.66;
};

/* ---------- the panel ---------- */
const sp = $('#sp'),
  si = $('#si'),
  su = $('#su');
let hs = [],
  pl = 0,
  kol = 0; // icons per row while nothing is typed, 0 in a result list
const aman = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
  /** 0: the title starts with it, 1: a word in it does, 2: somewhere in the title, 3: in the line below, 9: no match */
  cocok = (x, q) => {
    const a = x[0].toLowerCase(),
      i = a.indexOf(q);
    if (!i) return 0;
    if (i > 0) return /[\s:.-]/.test(a[i - 1]) ? 1 : 2;
    return (x[4] + ' ' + l(JNS[x[1]])).toLowerCase().includes(q) ? 3 : 9;
  },
  tandai = (s, q) => {
    const i = q ? s.toLowerCase().indexOf(q) : -1;
    return i < 0 ? aman(s) : aman(s.slice(0, i)) + `<mark>${aman(s.slice(i, i + q.length))}</mark>` + aman(s.slice(i + q.length));
  },
  baris = (x, i, q, k = '') =>
    `<button type="button" role="option" class="sr ${k}" id="so${i}" data-i="${i}">${x[3]}<span><b>${tandai(x[0], q)}</b><small>${aman(x[4])}</small></span>${k ? `<span class="ent">${t('Open', 'Buka')} ↵</span>` : ''}</button>`,
  sorot = (i, gulir) => {
    pl = i;
    $$('#su [role=option]').forEach((b, j) => {
      b.setAttribute('aria-selected', j === pl);
      if (gulir && j === pl) b.scrollIntoView({ block: 'nearest' });
    });
    si.setAttribute('aria-activedescendant', hs.length ? 'so' + pl : '');
    // the rest of the title, greyed, after what was typed
    const x = hs[pl],
      v = si.value;
    $('#sg').innerHTML = v && x && x[0].toLowerCase().startsWith(v.toLowerCase()) ? `<i>${aman(v)}</i>${aman(x[0].slice(v.length))}` : '';
  },
  tinggi = () => ($('#sph').style.height = su.offsetHeight + 'px'),
  tS = () => {
    const q = si.value.trim().toLowerCase();
    $('#shp').hidden = !si.value;
    su.scrollTop = 0;
    if (!q) {
      kol = hpL() ? 4 : 6;
      const n = hpL() ? 8 : 6,
        ak = IDX.filter((x) => x[1] == 'ak').slice(0, 4);
      hs = [...IDX.slice(0, n), ...ak];
      su.innerHTML =
        `<h4>${t('Suggested projects', 'Proyek pilihan')}</h4><div class="kis" role="presentation">${hs
          .slice(0, n)
          .map((x, i) => `<button type="button" role="option" id="so${i}" data-i="${i}" title="${aman(x[0])}">${x[3]}<b>${APPS[i][0]}</b></button>`)
          .join('')}</div><h4>${t('Quick actions', 'Aksi cepat')}</h4><div class="aks" role="presentation">${ak.map((x, i) => baris(x, n + i, '')).join('')}</div>`;
    } else {
      kol = 0;
      const R = IDX.map((x, i) => [cocok(x, q), i, x])
          .filter((r) => r[0] < 9)
          .sort((a, b) => a[0] - b[0] || a[1] - b[1]),
        G = {};
      R.slice(1).forEach((r) => (G[r[2][1]] ??= []).push(r[2]));
      hs = R.length ? [R[0][2]] : [];
      let h = R.length
        ? `<h4>${t('Top hit', 'Paling cocok')}</h4>` + baris(hs[0], 0, q, 'top')
        : `<div class="kos"><b>${t('No results for', 'Tidak ada hasil untuk')} “${aman(si.value.trim())}”</b>${t('Try a tool, a country or a school.', 'Coba nama alat, negara, atau sekolah.')}</div>`;
      Object.entries(G)
        .slice(0, 5)
        .forEach(([k, a]) => {
          h += `<h4>${l(JNS[k])}</h4>`;
          a.slice(0, 4).forEach((x) => (h += baris(x, hs.push(x) - 1, q)));
        });
      su.innerHTML = h;
    }
    sorot(0);
    tinggi();
  },
  bS = () => {
    si.value = '';
    vv();
    len?.stop();
    sp.classList.remove('tutup');
    sp.showModal();
    tS();
    if (calm) return;
    // the capsule swells into place, the panel drops out of it, then its content arrives
    const o = (d, w = 460) => ({ duration: w, delay: d, fill: 'backwards', easing: 'cubic-bezier(.2,1.15,.3,1)' });
    $('#spk').animate([{ opacity: 0, scale: '.9', filter: 'blur(8px)' }, { opacity: 1, scale: '1', filter: 'none' }], o(0, 380));
    $('#sph').animate([{ opacity: 0, translate: '0 -26px', scale: '.95 .8' }, { opacity: 1, translate: '0 0', scale: '1' }], { ...o(60), composite: 'replace' });
    $$('#su .kis button').forEach((b, i) =>
      b.animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1' }], o(110 + i * 24)),
    );
  },
  tutupC = (f) => {
    if (!sp.open) return;
    const s = () => {
      sp.close();
      sp.classList.remove('tutup');
      f?.();
    };
    if (calm) return s();
    sp.classList.add('tutup');
    sp.animate([{ opacity: 1, scale: '1' }, { opacity: 0, scale: '.96' }], { duration: 150, easing: 'ease-in', fill: 'forwards' }).finished.then((a) => {
      s();
      a.cancel();
    });
  },
  jS = (i) => {
    const x = hs[i];
    if (x) tutupC(() => setTimeout(x[2], 20));
  },
  // the on-screen keyboard covers the page without resizing it
  vv = () => sp.style.setProperty('--vv', (window.visualViewport?.height || innerHeight) + 'px');
window.visualViewport?.addEventListener('resize', () => {
  if (!sp.open) return;
  vv();
  tinggi();
});
sp.onclose = () => len?.start();
diamkan(sp);
sp.oncancel = (e) => {
  e.preventDefault();
  tutupC();
};
$('#cari').onclick = bS;
$('#sb').onclick = () => tutupC();
$('#shp').onclick = () => {
  si.value = '';
  tS();
  si.focus();
};
si.oninput = tS;
su.onclick = (e) => {
  const b = e.target.closest('[data-i]');
  if (b) jS(+b.dataset.i);
};
su.onpointermove = (e) => {
  const b = e.pointerType == 'mouse' && e.target.closest('[data-i]');
  if (b && +b.dataset.i !== pl) sorot(+b.dataset.i);
};
sp.addEventListener('click', (e) => {
  if (e.target === sp) tutupC();
});
sh.addEventListener('click', (e) => {
  if (e.target === sh) tutupS();
});
sp.onkeydown = (e) => {
  const n = hs.length,
    // icons sit side by side: left and right step, up and down change row
    grid = kol ? (hpL() ? 8 : 6) : 0,
    d = { ArrowDown: pl < grid ? Math.min(kol, grid - pl) : 1, ArrowUp: pl < grid ? -kol : -1, ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (d && n && (kol || e.key == 'ArrowDown' || e.key == 'ArrowUp')) {
    e.preventDefault();
    sorot((pl + d + n) % n, 1);
  }
  if ((e.key == 'Tab' || (e.key == 'ArrowRight' && si.selectionStart == si.value.length)) && !kol && $('#sg').textContent) {
    // takes over the greyed ending
    e.preventDefault();
    si.value = hs[pl][0];
    tS();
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
    sp.open ? tutupC() : bS();
    return;
  }
  if (e.key == 'Escape') {
    ccB(false);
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
