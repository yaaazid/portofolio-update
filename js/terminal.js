/* Terminal: every command reads the same content as the page */
const trm = $('#trm'),
  tmo = $('#tmo'),
  tmi = $('#tmi');
let tmH = [],
  tmN = 0,
  tmX = 0,
  tmY = 0,
  tmS = null;
const cari = (A, q, f) => (q ? A.findIndex((a) => f(a).toLowerCase().includes(q.toLowerCase())) : -1),
  cet = (s, k) => {
    const e = document.createElement('div');
    if (k) e.className = k;
    // **bold** is the only markup, everything else is plain text
    s.split('**').forEach((x, i) => {
      if (i % 2) e.append(Object.assign(document.createElement('b'), { textContent: x }));
      else e.append(x);
    });
    tmo.append(e);
    tmo.scrollTop = 1e6;
  },
  pad = (s, n) => s + ' '.repeat(Math.max(1, n - s.length)),
  tmB = (v) => {
    if (v && !tmo.childElementCount)
      cet(
        t(
          'Hi, this is Yazid’s portfolio as a command line. Type **help** to see what it can do.',
          'Halo, ini portofolio Yazid dalam bentuk terminal. Ketik **help** untuk lihat perintahnya.',
        ),
      );
    trm.classList.toggle('buka', v);
    trm.inert = !v;
    if (v && matchMedia('(hover:hover)').matches) setTimeout(() => tmi.focus(), 60);
  };
const PRT = {
  help: () =>
    [
      ['about', t('who I am', 'siapa saya')],
      ['work', t('projects, then: open escape', 'proyek, lalu: open escape')],
      ['apps', t('everything shipped', 'semua yang sudah jadi')],
      ['stack', t('tools I use', 'alat yang saya pakai')],
      ['teach', t('five schools', 'lima sekolah')],
      ['exp', t('experience', 'pengalaman')],
      ['trip nepal', t('fly to a stop on the globe', 'terbang ke satu tempat di globe')],
      ['cert', t('certificates', 'sertifikat')],
      ['go work', t('jump to a section', 'pindah ke satu bagian')],
      ['theme dark', 'light, dark, auto'],
      ['accent pink', Object.keys(ACC).join(', ')],
      ['lang id', 'en, id'],
      ['contact', t('email and links', 'email dan tautan')],
      ['cv', t('open my CV', 'buka CV saya')],
      ['clear', t('empty this window', 'kosongkan jendela')],
    ].forEach((a) => cet(`**${pad(a[0], 13)}**${a[1]}`)),
  about: () => cet($('#bt .lb p').textContent),
  work: () => WORK.forEach((w) => cet(`**${w.n}**\n${l(w.t)}. ${w.s.join(', ')}`)),
  open: (q) => {
    const i = cari(WORK, q, (w) => w.n),
      a = i < 0 ? APPS.find((x) => q && x[0].toLowerCase().includes(q.toLowerCase())) : null;
    if (i >= 0) {
      cet(t('Opening ', 'Membuka ') + WORK[i].n);
      lembar(WORK, i, rPj);
    } else if (a) {
      cet(t('Opening ', 'Membuka ') + a[0]);
      buka(a[5]);
    } else cet(t('Open what? Try: open escape', 'Buka apa? Coba: open escape'));
  },
  apps: () => APPS.forEach((a) => cet(`**${pad(a[0], 20)}**${l(a[4])}`)),
  stack: () =>
    ['web', 'mobile', 'data'].forEach((k) =>
      cet(
        `**${pad(k, 8)}**${KEYS.filter((x) => x[2] == k)
          .map((x) => x[0])
          .join(', ')}`,
      ),
    ),
  teach: () => TEACH.forEach((s) => cet(`**${s.n}**\n${l(s.w)}, ${s.h} ${t('days', 'hari')}, ${s.s}+ ${t('students', 'siswa')}`)),
  exp: () => [...EDU, ...EXP].forEach((e) => cet(`**${l(e[1])}**\n${l(e[0])}${e[4] ? ', ' + l(e[4]) : ''}`)),
  trip: (q) => {
    const i = cari(TRIP, q, (a) => a[0] + ' ' + neg(a[0]));
    if (i < 0)
      return cet(
        TRIP.slice(1)
          .map((a) => neg(a[0]))
          .join(', '),
      );
    cet(t(`Stop ${i} of 21: `, `Singgah ${i} dari 21: `) + neg(TRIP[i][0]));
    ke(yJ(i), 0);
    if (W <= 760) tmB(false);
  },
  cert: () => CERT.forEach((c) => cet(`**${c[1]}**\n${c[0]}, ${sah(c[3])}`)),
  go: (q) => {
    const k = SE.find((s) => q && (s.startsWith(q.toLowerCase()) || l(NS[s]).toLowerCase().startsWith(q.toLowerCase())));
    if (!k) return cet(SE.join(', '));
    cet(t('Going to ', 'Menuju ') + l(NS[k]));
    ke(yS(k));
  },
  theme: (q) => {
    if (!['light', 'dark', 'auto'].includes(q)) return cet('light, dark, auto');
    atur('tema', q);
    tCC();
    cet(q);
  },
  accent: (q) => {
    if (!ACC[q]) return cet(Object.keys(ACC).join(', '));
    atur('acc', q);
    cet(l(ACC[q][1]));
  },
  lang: (q) => {
    if (!['en', 'id'].includes(q)) return cet('en, id');
    atur('lang', q);
    cet(q == 'id' ? 'Bahasa Indonesia' : 'English');
  },
  cv: () => {
    cet(t('Opening my CV', 'Membuka CV saya'));
    bukaCv();
  },
  clear: () => (tmo.textContent = ''),
  exit: () => tmB(false),
  sudo: () => {
    cet(t('Permission granted. Let’s talk.', 'Izin diberikan. Yuk ngobrol.'));
    ke(yS('contact'));
  },
};
PRT.contact = () => {
  cet(`**${MAIL}**\n${LNK.map((x) => x[0]).join(', ')}`);
  cet(t('Write to me: go contact', 'Kirim pesan: go contact'));
};
const jln = (s) => {
  s = s.trim();
  if (!s) return;
  tmH.push(s);
  tmN = tmH.length;
  cet(s, 'tk');
  const [k, ...q] = s.split(/\s+/),
    f = Object.hasOwn(PRT, k.toLowerCase()) ? PRT[k.toLowerCase()] : null;
  f
    ? f(q.join(' '))
    : cet(t(`I don’t know “${k}”. Type help for the list.`, `Perintah “${k}” belum ada. Ketik help untuk daftarnya.`));
};
$('#trm form').onsubmit = (e) => {
  e.preventDefault();
  const v = tmi.value;
  tmi.value = '';
  jln(v);
};
tmi.onkeydown = (e) => {
  if (e.key == 'ArrowUp' || e.key == 'ArrowDown') {
    e.preventDefault();
    tmN = cl(tmN + (e.key == 'ArrowUp' ? -1 : 1), 0, tmH.length);
    tmi.value = tmH[tmN] || '';
  }
  if (e.key == 'Tab' && tmi.value) {
    const c = Object.keys(PRT).find((k) => k.startsWith(tmi.value.toLowerCase()));
    if (c) {
      e.preventDefault();
      tmi.value = c + ' ';
    }
  }
};
$('#tmc').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) jln(b.textContent);
};
$('#tmx').onclick = () => tmB(false);
const tmP = $('#trm header');
tmP.onpointerdown = (e) => {
  if (e.target.closest('button') || W <= 760) return;
  tmP.setPointerCapture(e.pointerId);
  tmS = { x: e.clientX - tmX, y: e.clientY - tmY };
};
tmP.onpointermove = (e) => {
  if (!tmS) return;
  const w = trm.offsetWidth,
    h = trm.offsetHeight;
  tmX = cl(e.clientX - tmS.x, -(W + w) / 2 + 120, (W + w) / 2 - 120);
  tmY = cl(e.clientY - tmS.y, -(H - h) / 2 + 8, (H + h) / 2 - 60);
  trm.style.transform = `translate(${tmX}px,${tmY}px)`;
};
tmP.onpointerup = tmP.onpointercancel = () => (tmS = null);
