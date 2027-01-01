/* Turns the content into HTML */
const SE = ['home', 'work', 'more', 'teach', 'about', 'stack', 'journey', 'exp', 'cert', 'contact'],
  NS = {
    home: ['Home', 'Beranda'],
    work: ['Work', 'Karya'],
    more: ['Apps', 'Aplikasi'],
    teach: ['Teaching', 'Mengajar'],
    about: ['About', 'Tentang'],
    stack: ['Tools', 'Alat'],
    journey: ['Journey', 'Perjalanan'],
    exp: ['Experience', 'Pengalaman'],
    cert: ['Certificates', 'Sertifikat'],
    contact: ['Contact', 'Kontak'],
  };
let box = {},
  hrf = [],
  baru = true;
const segar = () => (baru = true);
$('#lorong').innerHTML = WORK.map(
  (w, i) =>
    `<div class="jdl${w.m ? ' ada' : ''}" data-i="${i}" style="--gl:${w.p[1]}">${mac(`<img src="img/${w.i}.webp" alt="Screenshot of ${w.n}" loading="lazy">`)}${w.m ? ipon(w, 'st') : ''}</div>`,
).join('');
const jd = $$('.jdl');
/* Weak computers: laptop and phone of a project as one ready picture (img/l) instead of a dozen layers in space */
let rata = false;
const datar = () => {
    const v = lemah && S.fx != 'full' && innerWidth > 760;
    if (v === rata) return;
    rata = v;
    $('#lorong').classList.toggle('rata', v);
    jd.forEach((e) => {
      if (v && !e._rt) {
        e._rt = new Image();
        e._rt.className = 'rt';
        e._rt.alt = '';
        e._rt.loading = 'lazy';
        e._rt.src = `img/l/${WORK[e.dataset.i].i}.webp`;
        e.append(e._rt);
      }
      e._op = e._jauh = e._bk = null;
      e.style.opacity = '';
    });
    segar();
  },
  /** Has the pictures of the next projects ready before they come in. */
  siapJ = (i) =>
    jd.slice(i, i + 3).forEach((e) => {
      if (e._siap === rata) return;
      e._siap = rata;
      (rata ? [e._rt] : [...e.querySelectorAll('img:not(.rt)')]).forEach((m) => {
        m.loading = 'eager';
        m.decode?.().catch(() => {});
      });
    });
$('#kb').innerHTML = KEYS.map((k, i) => `<button type="button" class="tb" data-i="${i}">${k[0]}</button>`).join('');
const tb = $$('.tb');
let ka = 2,
  wa = -1,
  ja = -1,
  ct = [],
  ps = [],
  fk = 'all',
  fa = 'all';
const tK = () => {
    $('#kn').textContent = KEYS[ka][0];
    $('#kp').textContent = l(KEYS[ka][3]);
  },
  /** Brings tool `i` forward. `oto` is set when the tour does it, not the visitor. */
  pilK = (i, oto) => {
    if (A3 && !oto) A3.sentuh = true;
    if (!oto) klik(i);
    segar();
    const sama = i === ka;
    ka = i;
    $('#pdr').style.setProperty('--c', KEYS[i][1]);
    if (A3) A3.pilih(i);
    if (sama) return;
    tK();
    muncul(['#kn', '#kp']);
  };
$('#pdr').style.setProperty('--c', KEYS[ka][1]);
tb.forEach((b, i) => (b.onclick = b.onfocus = () => pilK(i)));
const link = (l1, j) => `<a class="tbl${j ? '' : ' isi'}" href="${l1[1]}" target="_blank" rel="noopener">${l(l1[0])}</a>`;
const tW = (i, f) => {
  if (i === wa && !f) return;
  wa = i;
  const w = WORK[i];
  $('#wt').textContent = l(w.t);
  $('#wn').textContent = w.n;
  $('#wd').textContent = l(w.d);
  $('#ws').innerHTML = w.s.map((s) => `<li>${s}</li>`).join('');
  $('#wl').innerHTML =
    `<button type="button" class="tbl isi" data-pj="${i}">${t('Quick look', 'Lihat cepat')}</button>` + link(w.l[0], 1);
  if (!f) muncul(['#wt', '#wn', '#wd', '#ws']);
};
const muat = (i) => {
    const a = TRIP[i];
    if (!a || a._m || !i) return;
    a._m = new Image();
    a._m.src = a[3] ? `img/${a[3]}.webp` : `img/f/${a[4]}.webp`;
  },
  tJ = (i, f) => {
    if (i === ja && !f) return;
    const maju = i > ja,
      a = TRIP[i],
      sama = i === ja;
    ja = i;
    [i, i + 1, i + 2].forEach(muat);
    $('#jn').textContent = i ? t(`Stop ${i} of 21`, `Singgah ${i} dari 21`) : t('Starting point', 'Titik awal');
    $('#jb').textContent = i ? t(`by ${a[5]}`, `naik ${NAIK[a[5]]}`) : t('home', 'rumah');
    $('#jt').textContent = neg(a[0]);
    const r = $('#jr2');
    r.value = i;
    r.style.setProperty('--v', (i / 21) * 100 + '%');
    r.setAttribute('aria-valuetext', neg(a[0]));
    if (sama) return;
    const m = document.createElement(i ? 'img' : 'span');
    if (i) {
      m.src = a._m.src;
      m.alt = a[3] ? neg(a[0]) : `Flag of ${a[0]}`;
      if (!a[3]) m.className = 'bd';
    } else {
      m.className = 'mulai';
      m.textContent = 'Start';
    }
    const e = $('#ft'),
      lama = [...e.children];
    e.append(m);
    if (!calm && lama.length) {
      m.animate([{ clipPath: maju ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], {
        duration: 600,
        easing: 'cubic-bezier(.7,0,.15,1)',
      });
      muncul(['#jt'], 20, 0);
    }
    setTimeout(() => lama.forEach((e) => e.remove()), calm ? 0 : 620);
  };
const tA = () => {
  $('#apk').innerHTML = APPS.filter((a) => fa == 'all' || a[1] == fa)
    .map(
      (a) =>
        `<li data-k="${a[0]}"><span class="ap" style="--c:${a[3]}">${ik(a[2])}</span><div><b>${a[0]}</b><small>${l(a[4])}</small></div><a class="tbl" href="${a[5]}" target="_blank" rel="noopener" aria-label="${t('Open', 'Buka')} ${a[0]}">${t('Open', 'Buka')}</a></li>`,
    )
    .join('');
};
const saringA = (v) => {
  const p = {};
  $$('#apk li').forEach((e) => (p[e.dataset.k] = e.getBoundingClientRect()));
  fa = v;
  tA();
  layout();
  if (!calm)
    $$('#apk li').forEach((e) => {
      const a = p[e.dataset.k],
        b = e.getBoundingClientRect();
      e.animate(
        a
          ? [{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }]
          : [
              { opacity: 0, scale: 0.9 },
              { opacity: 1, scale: 1 },
            ],
        { duration: 480, easing: 'cubic-bezier(.2,.9,.25,1)' },
      );
    });
};
const jarum = () => {
  const n = new Date(Date.now() + 7 * 36e5),
    h = n.getUTCHours(),
    m = n.getUTCMinutes(),
    s = n.getUTCSeconds(),
    r = (q, d) => $(q)?.setAttribute('transform', `rotate(${d} 50 50)`);
  r('#j1', ((h % 12) + m / 60) * 30);
  r('#j2', (m + s / 60) * 6);
  r('#j3', s * 6);
};
setInterval(() => {
  if (!document.hidden) jarum();
}, 1000);
const LNK = [
  ['WhatsApp', WA],
  ['GitHub', GH],
  ['LinkedIn', 'https://www.linkedin.com/in/yazid-denny-troya-399805394/'],
  ['Instagram', 'https://www.instagram.com/yazedtroyaa'],
  ['CV', 'media/resume.pdf'],
];
const rad = (i) => ([7, 8, 1, 2, 4, 5, 10, 11].includes(i) ? 1.6 : 2.6);
const bangun = () => {
  document.documentElement.lang = S.lang;
  $$('[data-id]').forEach((e) => {
    e._en ??= e.innerHTML;
    e.innerHTML = ID() ? e.dataset.id : e._en;
  });
  $$('h2').forEach(pecah);
  $('#kata').setAttribute('aria-label', t('obvious', 'mudah'));
  $('#dock').innerHTML = [
    ['home', 'rumah', '#2f7cf6'],
    ['work', 'koper', '#f0701e'],
    ['teach', 'topi', '#1f9d5b'],
    ['about', 'orang', '#8b54e8', 1],
    ['journey', 'bumi', '#1797c4'],
    ['cert', 'medali', '#dba017', 1],
    ['contact', 'surat', '#e5416f'],
    ['terminal', 'term', '#30343f', 1],
  ]
    .map(
      (d) =>
        `<a href="#${d[0]}" class="${d[3] ? 'xs' : ''}" style="--c:${d[2]}">${ik(d[1])}<span>${d[0] == 'terminal' ? 'Terminal' : l(NS[d[0]])}</span></a>`,
    )
    .join('');
  seg(
    $('#fa'),
    [
      ['all', t('All', 'Semua')],
      ['web', 'Web'],
      ['mobile', 'Mobile'],
    ],
    fa,
    saringA,
    'Filter',
  );
  seg(
    $('#fk2'),
    [
      ['all', t('All', 'Semua')],
      ['web', 'Web'],
      ['mobile', 'Mobile'],
      ['data', 'Data'],
    ],
    fk,
    (v) => {
      fk = v;
      tb.forEach((b, i) => b.classList.toggle('redup', v != 'all' && KEYS[i][2] != v));
      const i = KEYS.findIndex((k) => v == 'all' || k[2] == v);
      pilK(i);
    },
    'Filter',
  );
  seg(
    $('#fc'),
    [
      ['ring', hpL() ? t('Cards', 'Kartu') : t('Ring', 'Cincin')],
      ['list', t('List', 'Daftar')],
    ],
    $('#cert').classList.contains('dft') ? 'list' : 'ring',
    (v) => {
      $('#cert').classList.toggle('dft', v == 'list');
      layout();
      ke(box.cert[0] + (v == 'list' || hpL() ? 0 : H * 0.3), 0);
      segar();
    },
    'View',
  );
  tA();
  tK();
  if (wa >= 0) tW(wa, 1);
  kpTeks();
  if (ja >= 0) tJ(ja, 1);
  $('#dmp').innerHTML = TEACH.map(
    (s, i) =>
      `<button type="button" class="ps" data-tc="${i}" style="--c:${s.c}"><span class="at"><img src="img/s/${s.i}.webp" alt="" width="42" height="42"><span>${s.n}</span><span>${l(s.w)}</span></span><span class="tj">${t('Web development training', 'Pelatihan web development')}</span><span class="bw"><span><b>${s.s}+</b>${t('students', 'siswa')}</span><span><b>${s.h}</b>${t('days', 'hari')}</span><span>${t('Details', 'Detail')}</span></span></button>`,
  ).join('');
  ps = $$('.ps');
  $('#pt3').hidden = !CLASS_PHOTOS;
  $('#pt3').innerHTML = (CLASS_PHOTOS ? TEACH[4].f : [])
    .map(
      (f, i) =>
        `<button type="button" data-tf="${i}" aria-label="${t('Teaching photo', 'Foto mengajar')} ${i + 1}"><img src="img/s/${f}.webp" alt="" loading="lazy"></button>`,
    )
    .join('');
  const KMT = Math.round(KM.at(-1) / 10) * 10;
  $('#bt').innerHTML =
    `<div class="ft"><img src="img/me.webp" alt="Yazid Denny Troya"></div><div class="lg lb"><p>${t('I’m a web and mobile developer based in Bekasi, Indonesia. On the web I work with Laravel, React and Next.js. On phones, Flutter.', 'Saya developer web dan mobile di Bekasi, Indonesia. Untuk web saya memakai Laravel, React, dan Next.js. Untuk ponsel, Flutter.')}</p></div><div class="lg" id="jr"><svg viewBox="0 0 100 100" role="img" aria-label="${t('Clock, Bekasi time', 'Jam, waktu Bekasi')}"><circle cx="50" cy="50" r="48" fill="var(--isi)"/>${Array.from({ length: 12 }, (_, i) => `<path d="M50 6v${i % 3 ? 4 : 8}" transform="rotate(${i * 30} 50 50)" stroke="var(--fg)" stroke-width="${i % 3 ? 1.4 : 2.4}" stroke-linecap="round"/>`).join('')}<path id="j1" d="M50 50V27" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/><path id="j2" d="M50 50V13" stroke="var(--fg)" stroke-width="2.800" stroke-linecap="round"/><path id="j3" d="M50 58V11" stroke="var(--ac)" stroke-width="1.200" stroke-linecap="round"/><circle cx="50" cy="50" r="2.600" fill="var(--ac)"/></svg></div><a class="lg" href="#teach"><b class="gd">350+</b><span>${t('students taught', 'siswa diajar')}</span></a><a class="lg" href="#journey"><b class="gd">${ang(KMT)}</b><span>${t('kilometres travelled', 'kilometer perjalanan')}</span></a><a class="lg" href="#cert"><b class="gd">13</b><span>${t('certificates', 'sertifikat')}</span></a>${[
      [
        ['Clarity over cleverness', 'Jelas dulu, baru canggih'],
        [
          'If it needs a tooltip to explain it, it is not finished.',
          'Kalau masih butuh tooltip buat menjelaskan, berarti belum selesai.',
        ],
      ],
      [
        ['Design the states, not the screens', 'Desain kondisinya, bukan layarnya'],
        [
          'Empty, loading, error and edge cases are where trust is won or lost.',
          'Kondisi kosong, loading, dan error yang menentukan orang percaya atau tidak.',
        ],
        1,
      ],
      [
        ['Small teams, short loops', 'Tim kecil, siklus pendek'],
        [
          'Weekly reviews, working prototypes and decisions written down.',
          'Review mingguan, prototipe yang jalan, dan keputusan yang dicatat.',
        ],
      ],
    ]
      .map((p) => `<div class="lg pp${p[2] ? ' lb' : ''}"><h3>${l(p[0])}</h3><span class="s2">${l(p[1])}</span></div>`)
      .join('')}`;
  [
    ['#edl', EDU],
    ['#exl', EXP],
  ].forEach(([q, a]) => {
    // the green label stands beside the name, on phones beside the level, where there is room
    $(q).innerHTML = a
      .map((e) => {
        const kini = (k) => (e[5] ? ` <span class="kini2 ${k}">${t('Current', 'Saat ini')}</span>` : '');
        return `<li>${e[3] ? `<img src="img/s/${e[3]}.webp" alt="" width="60" height="60" loading="lazy">` : ''}<time>${l(e[0])}${e[4] ? `<span class="thn">, ${l(e[4])}</span>` : ''}${kini('hp')}</time><div><h3>${l(e[1])}${kini('lp')}</h3><p>${l(e[2])}</p></div></li>`;
      })
      .join('');
  });
  $('#cr').innerHTML = CERT.map(
    (c, i) =>
      `<button type="button" class="ct" data-ce="${i}" style="--c:${c[4]}"><b>${c[0]}</b><h3>${c[1]}</h3><small>${c[2]}<br>${sah(c[3])}</small></button>`,
  ).join('');
  ct = $$('.ct');
  sfTeks();
  $('#cl').innerHTML = CERT.map(
    (c, i) =>
      `<li><button type="button" data-ce="${i}"><i style="--c:${c[4]}"></i><span><b>${c[1]}</b><small>${c[0]}</small></span><small>${sah(c[3])}</small></button></li>`,
  ).join('');
  $('#tx').placeholder = t('Hi Yazid, I would like to…', 'Halo Yazid, saya mau…');
  $('#tl').innerHTML =
    `<li><button type="button" id="sl"><span>${MAIL}</span><span>${t('Copy', 'Salin')}</span></button></li>` +
    LNK.map((x) => `<li><a href="${x[1]}"${x[0] == 'CV' ? ' data-cv' : ''} target="_blank" rel="noopener">${x[0]}<span aria-hidden="true">↗</span></a></li>`).join(
      '',
    );
  $('#sl').onclick = salin;
  $('#si').placeholder = t('Search', 'Cari');
  $('#cari').setAttribute('aria-label', t('Search', 'Cari'));
  tCC();
  mainT();
  jarum();
  indeks();
  $$('a[href^="#"]').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        a.hash == '#terminal' ? tmB(!trm.classList.contains('buka')) : ke(yS(a.hash.slice(1)));
      }),
  );
  tG();
  tP();
  hias();
  if (box.home) {
    layout();
    $$('h2').forEach((h) => h.classList.add('lihat'));
  }
  segar();
};
const sah = (s) => (ID() ? s.replace('Valid to', 'Berlaku sampai').replace('Aug', 'Agu').replace('Oct', 'Okt') : s);
