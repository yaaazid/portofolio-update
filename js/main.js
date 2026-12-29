/* Scroll driven animation loop and start up */
let Y = scrollY,
  t0 = 0,
  clk = 0,
  tx = 0,
  ty = 0,
  mx = 0,
  my = 0,
  lastY = -1,
  sec = 'home',
  navA = '',
  trk = null,
  geser = false,
  put = 0,
  putV = 0,
  cp = 0,
  cpV = 0,
  col = null,
  slow = 0.016,
  lam = 0.016,
  berat = 0,
  bgL = 0,
  gelap = null,
  bgT = 0,
  bgS = '',
  ganjil = 0;
const layout = () => {
    W = innerWidth;
    H = innerHeight;
    SE.forEach((s) => {
      const e = $('#' + s);
      box[s] = [e.offsetTop, e.offsetHeight];
    });
    ukurK();
    segar();
  },
  prog = (s, y = Y) => cl((y - box[s][0]) / Math.max(1, box[s][1] - H));
const kr = $('#kur'),
  krK = $('#kur>div');
let kx = 0,
  ky = 0,
  cx = 0,
  cy = 0;
addEventListener(
  'pointermove',
  (e) => {
    const nx = e.clientX,
      ny = e.clientY;
    if (trk && e.pointerId == trk.id) {
      const d = nx - trk.x;
      trk.x = nx;
      trk.j += Math.abs(d);
      if (trk.j > 8) geser = true;
      if (sec == 'journey') {
        put += d * 0.0052;
        putV = d * 0.3;
      } else if (sec == 'cert') {
        cp -= d / 210;
        cpV = (-d / 210) * 60;
      }
      segar();
    }
    if (e.pointerType == 'touch') return;
    cx = nx;
    cy = ny;
    tx = (nx / W) * 2 - 1;
    ty = (ny / H) * 2 - 1;
    segar();
    const q = e.target,
      b = q.closest?.('a,button:not(.ct),input,textarea,dialog,.lg'),
      z = q.closest?.('[data-kur]'),
      k = !b && z ? z.dataset.kur : '',
      r =
        k == 'work'
          ? q.closest('.jdl')
            ? t('Look', 'Lihat')
            : ''
          : k == 'spin'
            ? t('Spin', 'Putar')
            : k == 'drag'
              ? t('Drag', 'Geser')
              : '';
    if (r) kr.querySelector('b').textContent = r;
    kr.classList.toggle('on', !!r);
  },
  { passive: true },
);
addEventListener('pointerdown', (e) => {
  geser = false;
  if (e.target.closest('#journey,#cr') && !e.target.closest('.lg')) trk = { id: e.pointerId, x: e.clientX, j: 0 };
});
['pointerup', 'pointercancel'].forEach((k) => addEventListener(k, () => (trk = null)));
$('#journey .pin').style.touchAction = 'pan-y';
/* dock magnification: transforms only, so the glass never has to be rebuilt */
const dk = $('#dock');
dk.onpointermove = (e) => {
  if (W <= 760 || calm || e.pointerType == 'touch') return;
  const A = [...dk.children],
    L = dk.getBoundingClientRect().left,
    s = A.map((a) => {
      const d = Math.abs(e.clientX - L - a.offsetLeft - 26);
      return d > 130 ? 0 : Math.cos(((d / 130) * PI) / 2) ** 2 * 0.5;
    });
  const tot = s.reduce((a, b) => a + b, 0) * 26;
  let ac = 0;
  A.forEach((a, i) => {
    a.style.transform = `translateX(${(ac + s[i] * 26 - tot) * 0.62}px) scale(${1 + s[i]})`;
    ac += s[i] * 52;
  });
};
dk.onpointerleave = () => [...dk.children].forEach((a) => (a.style.transform = ''));
const frame = (nw, force) => {
  const raw = (nw - t0) / 1000 || 0.016,
    dt = Math.min(0.04, raw);
  t0 = nw;
  clk += dt;
  if (putarR) {
    const e = yJ(21);
    ke(Math.min(e, scrollY + ((dt * (box.journey[1] - H * 2.4)) / 21) * 0.62), 0);
    if (scrollY >= e - 3) rute(false);
  }
  Y = calm || force ? scrollY : Y + (scrollY - Y) * (1 - Math.exp(-dt * 18));
  if (Math.abs(scrollY - Y) < 0.4) Y = scrollY;
  const live = S.fx == 'full' && !calm && S.wall != 'plain',
    diam = Y === lastY && !baru && !force;
  if (diam && !live && sec != 'journey') return;
  baru = false;
  const vel = (Y - lastY) / Math.max(dt, 0.001);
  lastY = Y;
  mx += (tx - mx) * 0.09;
  my += (ty - my) * 0.09;
  if (Math.abs(tx - mx) + Math.abs(ty - my) > 0.004) baru = true;
  if (!trk) {
    put += putV * dt * 0.05;
    putV *= Math.exp(-dt * 2.5);
    put *= sec == 'journey' ? Math.exp(-dt * 0.5) : 0;
    cp += cpV * dt;
    cpV *= Math.exp(-dt * 2.6);
    if (Math.abs(cpV) > 0.01) baru = true;
  }
  if (kr.classList.contains('on')) {
    kx += (cx - kx) * 0.3;
    ky += (cy - ky) * 0.3;
    kr.style.transform = `translate(${kx}px,${ky}px)`;
    if (Math.abs(cx - kx) + Math.abs(cy - ky) > 0.3) baru = true;
  } else {
    kx = cx;
    ky = cy;
  }
  sec = SE.filter((k) => Y + H * 0.5 >= box[k][0]).pop() || 'home';
  const nv = { more: 'work', stack: 'about', exp: 'journey' }[sec] || sec,
    nk = nv + S.lang;
  if (nk !== navA) {
    navA = nk;
    kr.classList.remove('on');
    [...dk.children].forEach((a) => {
      const on = a.hash == '#' + nv;
      a.classList.toggle('on', on);
      on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    });
  }
  const pt = cl(Y / Math.max(1, document.documentElement.scrollHeight - H));
  $('#lk').setAttribute('stroke-dasharray', `${pt * 100} 100`);
  const nx2 = SE[SE.indexOf(sec) + 1];
  const lj = nx2 ? t('Next', 'Lanjut') : t('To top', 'Ke atas');
  if ($('#ilj').textContent !== lj) $('#ilj').textContent = lj;
  const ix = nx2 ? t('Up next: ', 'Berikutnya: ') + l(NS[nx2]) : t('You reached the end', 'Sudah sampai akhir');
  if ($('#inx').textContent !== ix) $('#inx').textContent = ix;
  if (nw > notT)
    sec == 'journey' && ja > 0
      ? tulis(neg(TRIP[ja][0]), `${ja}/21`)
      : sec == 'work' && wa >= 0
        ? tulis(l(NS.work), `${wa + 1}/${WORK.length}`)
        : tulis(l(NS[sec]), Math.round(pt * 100) + '%');
  // wallpaper: only redrawn when colour, scroll or style changed
  const pw = prog('work'),
    wi = Math.min(WORK.length - 1, (pw * WORK.length) | 0);
  if (sec == 'work' || wa < 0) tW(wi);
  const tg = sec == 'work' ? WORK[wi][gelapS ? 'p' : 'pl'] : PAL[sec],
    kf = force ? 1 : 1 - Math.exp(-dt * 4.5);
  let beda = 0;
  col = col
    ? col.map((q, i) =>
        q.map((v, j) => {
          const d = tg[i][j] - v;
          beda += Math.abs(d);
          return Math.abs(d) < 0.003 ? tg[i][j] : v + d * kf;
        }),
      )
    : tg.map((q) => [...q]);
  if (beda > 0.001) baru = true;
  const lum = tg[0][0] * 0.3 + tg[0][1] * 0.59 + tg[0][2] * 0.11,
    g2 = lum < 0.5;
  if (g2 !== gelap) {
    gelap = g2;
    document.body.classList.toggle('gelap', g2);
  }
  {
    const pol = S.wall == 'plain',
      k = [
        beda > 0.001 ? col[0].map((v) => (v * 500) | 0) + '' : sec + wi + S.acc + gelapS,
        pol || hemat ? 0 : Math.round(Y / 3),
        S.wall,
        W,
        H,
      ].join();
    if (live) bgT += dt * 1.6;
    if (!BG || pol) {
      if (k !== bgS) {
        const c = (q) => `rgb(${q.map((v) => (v * 255) | 0)})`;
        $('#bg').style.visibility = 'hidden';
        document.body.style.background = `linear-gradient(${c(col[0])},${c(mx3(col[0], col[1], 0.5))}) fixed`;
      }
    } else if (k !== bgS || force || (live && nw - bgL > 45)) {
      bgL = nw;
      $('#bg').style.visibility = '';
      BG.gambar(col, bgT + 3, hemat ? 0 : (Y / H) * 0.17, { flow: 0, wave: 1, glow: 2 }[S.wall] || 0);
    }
    bgS = k;
  }
  // hero
  if (Y < H * 1.8) {
    apung(prog('home'));
    if (!calm && !hemat && Y < H * 0.4) baru = true;
  }
  if (Y < H * 1.8 && !calm) {
    const p = prog('home'),
      o = 1 - ss(0.03, 0.4, p);
    $('h1 .a').style.transform = `translateY(${-p * H * 0.22}px)`;
    $('h1 .c').style.transform = `translateY(${p * H * 0.2}px)`;
    $('h1 .a').style.opacity = $('h1 .c').style.opacity = o;
    const b = $('.baw');
    b.style.opacity = o;
    b.style.transform = `translateY(${p * H * 0.3}px)`;
    const r = $('#kata').getBoundingClientRect(),
      dekat = cy > r.top - 60 && cy < r.bottom + 60 && cx > 0 && p < 0.05;
    hf.forEach((h) => {
      const a = cl((p - h.s * 0.9) / 0.76),
        e = a * a * (0.75 + 0.25 * a),
        g = dekat
          ? Math.max(0, 1 - Math.abs(cx - r.left - h.x) / (h.fs * 0.75)) ** 2 *
            (3 - 2 * Math.max(0, 1 - Math.abs(cx - r.left - h.x) / (h.fs * 0.75)))
          : 0;
      h.l += (g - h.l) * (force ? 1 : 1 - Math.exp(-dt * 11));
      if (Math.abs(g - h.l) > 0.003) baru = true;
      h.e.style.transform = `perspective(${h.fs * 6}px) translate(${h.d * h.fs * 0.2 * Math.sin(a * PI * 0.5) + h.t * Math.sin(a * PI) * h.fs * 0.16}px,${-e * (r.top + h.fs * 1.35) - h.l * h.fs * 0.11}px) rotate(${h.t * (e * 46 + h.l * 5)}deg) rotateX(${e * 38}deg) scale(${1 - e * 0.22})`;
      h.e.style.visibility = a >= 1 ? 'hidden' : '';
    });
  }
  // work
  if (Y > box.work[0] - H && Y < box.work[0] + box.work[1]) {
    const u = pw * WORK.length - 0.42,
      wd = W > 760,
      lid = tutupL();
    jd.forEach((e, i) => {
      const d = i - u,
        ed = (Math.sign(d) * Math.max(0, Math.abs(d) - 0.24)) / 0.76,
        o = d < 0 ? 1 - ss(0.1, 0.62, -ed) : ss(1.7, 0.2, ed);
      e.style.transform = `translate(0,-50%) translate3d(${ed * (wd ? W * 0.12 : 0) - mx * 10}px,${-ed * H * 0.07 - my * 8}px,${Math.min(-ed * 1500, 900)}px) rotateY(${mx * 4 + (wd ? -7 : 0) * (1 - Math.min(1, Math.abs(ed))) - ed * 12}deg) rotateX(${-my * 3 + ed * 4}deg)`;
      // every laptop opens its lid as it arrives
      const bk = i ? (calm ? 1 : ss(1.05, 0.22, ed)) : lid;
      if (bk !== e._bk) {
        e.style.setProperty('--ld', (e._bk = bk));
        e.style.setProperty('--md', 1 - ss(0.5, 1, bk));
      }
      if (wd && e.lastElementChild.classList.contains('ipn') && Math.abs(d) < 1.6) {
        // the phone floats in front of the laptop and arrives a little later
        const q = e.lastElementChild.style;
        q.setProperty('--hx', (-mx * 16 - ed * 40).toFixed(1));
        q.setProperty('--hy', (-my * 10 + Math.max(0, ed) * 130 - Math.max(0, -ed) * 70).toFixed(1));
        q.setProperty('--hr', (4 + ed * 9 + mx * 1.5).toFixed(2));
      }
      e.style.zIndex = 20 - i;
      e.style.setProperty('--op', o);
      e.style.opacity = wd || !e.classList.contains('ada') ? '' : o;
      e.style.visibility = o < 0.01 ? 'hidden' : '';
      e.style.pointerEvents = Math.abs(d) < 0.45 ? '' : 'none';
      if (!hemat && Math.abs(d) < 1.2) e.style.setProperty('--kl', cl(50 + d * 62 + mx * 22, 0, 100) + '%');
    });
  }
  // school passes
  if (Y > box.teach[0] - H && Y < box.teach[0] + box.teach[1]) {
    const wd = W > 760,
      u = prog('teach') * 4.5 + 0.35,
      sp2 = wd ? 58 : 45,
      sk = Math.min(1, (H - (wd ? (H <= 500 ? 24 : 190) : 0)) / (wd ? 510 : 1));
    let sw = 0,
      hr = 0;
    $('#dmp').style.scale = wd ? sk : 1;
    ps.forEach((e, i) => {
      const a = calm ? +(u > i * 0.9) : ss(i * 0.9 - 0.42, i * 0.9 + 0.32, u),
        top = ss(i * 0.9 + 0.5, i * 0.9 + 1.3, u);
      sw += TEACH[i].s * a;
      hr += TEACH[i].h * a;
      e.style.transform = `translateY(${mix(H * 1.05, i * sp2, a)}px) rotate(${(1 - a) * (i % 2 ? 9 : -9)}deg) scale(${1 - (i < 4 ? top : 0) * 0.012 * (4 - i)})`;
      e.style.visibility = a < 0.005 ? 'hidden' : '';
    });
    odo($('#as'), String(Math.round(sw / 10) * 10) + (sw > 349 ? '+' : ''));
    odo($('#ah'), String(Math.round(hr)));
    $$('#pt3 button').forEach((e, i) => {
      const a = ss(3.5 + i * 0.12, 4.05 + i * 0.12, u);
      e.style.transform = `translateY(${(1 - a) * 70}px) rotate(${(i - 1) * 5 * a}deg) scale(${0.7 + a * 0.3})`;
      e.style.opacity = a;
      e.style.pointerEvents = a > 0.5 ? '' : 'none';
    });
  }
  terang();
  koreo();
  hpF();
  // keyboard
  if (Y > box.stack[0] - H && Y < box.stack[0] + box.stack[1]) {
    const s = ss(0, 0.42, cl((Y - box.stack[0] + H * 0.6) / (box.stack[1] - H * 0.6))),
      e = prog('stack'),
      wd = W > 760;
    $('#kb').style.transform =
      `rotateX(${mix(20, 48, s) - my * 6}deg) rotateZ(${mix(-60, wd ? -28 : -22, s) + mx * 7 + e * 8}deg)`;
    tb.forEach((b, i) => {
      const q = tz[i],
        r = ((i * 7) % 12) / 12,
        a = ss(r * 0.5, r * 0.5 + 0.5, s),
        rd = b.classList.contains('redup');
      q.d = Math.max(0, q.d - dt);
      const g = (q.d > 0 ? 1 : 0) + (i === ka ? 0.42 : 0) + (rd ? 0.75 : 0);
      q.v += ((Math.min(1.1, g) - q.z) * 420 - q.v * 24) * dt;
      q.z = force ? g : q.z + q.v * dt;
      if (Math.abs(g - q.z) > 0.004 || Math.abs(q.v) > 0.01) baru = true;
      b.style.transform = `translate3d(${(1 - a) * (i % 2 ? 1 : -1) * 600}px,${(1 - a) * (r - 0.5) * 800}px,${(1 - a) * 800}px) rotateZ(${(1 - a) * (r - 0.5) * 300}deg)`;
      b.style.opacity = a;
      if (q._z !== q.z) {
        q._z = q.z;
        [...b.children].forEach((c, j) => {
          if (j) c.style.transform = `translateZ(${j * 10.3 * (1 - q.z * 0.62)}px)`;
        });
      }
    });
  }
  // journey
  const inJ = Y > box.journey[0] - H && Y < box.journey[0] + box.journey[1];
  if (inJ) {
    const a = (Y - box.journey[0] - H * 1.1) / (box.journey[1] - H * 2.4),
      u = cl(a, 0, 0.9999) * 21,
      ms = ss(box.journey[0] + H * 0.15, box.journey[0] + H * 1.05, Y),
      kl = ss(box.journey[0] + box.journey[1] - H, box.journey[0] + box.journey[1], Y),
      i = u | 0,
      k = ss(0.3, 0.9, u - i),
      n = k > 0.55 ? i + 1 : i,
      h = $('#journey h2');
    tJ(n);
    odo($('#kj'), ang(Math.round(mix(KM[i], KM[i + 1], k) / 10) * 10));
    h.style.opacity = 1 - ss(0.25, 0.75, ms);
    h.style.transform = calm ? '' : `scale(${1 + ms * 0.6})`;
    h.style.visibility = ms > 0.8 ? 'hidden' : '';
    [
      ['#jk', -1],
      ['#km', 1],
    ].forEach(([q, d]) => {
      const e = $(q),
        o = ss(0.55, 1, ms);
      e.style.transform = calm ? '' : `translateX(${d * (1 - o) * 0.55 * W}px)`;
      e.style.visibility = o < 0.01 ? 'hidden' : '';
    });
    ganjil ^= 1;
    if (G3 && (!diam || force || ganjil)) {
      G3.draw({ u, t: clk, force, mx, my, putar: put, masuk: ms, keluar: kl });
      $('#gl').style.opacity = ss(box.journey[0] - H * 0.8, box.journey[0] - H * 0.1, Y) * (1 - kl);
      slow = mix(slow, raw, 0.05);
      if (!force && clk > 5 && slow > 0.032 && slow < 0.3) {
        G3.slow();
        slow = 0.016;
      }
    }
  }
  $('#gl').style.visibility = inJ ? '' : 'hidden';
  // certificates
  if (!$('#cert').classList.contains('dft') && Y > box.cert[0] - H && Y < box.cert[0] + box.cert[1]) {
    const e = prog('cert'),
      N = CERT.length,
      u = singgah(e * (N - 1) + cp),
      en = ss(box.cert[0] - H * 0.8, box.cert[0] + H * 0.1, Y),
      R = W > 760 ? Math.min(W * (W < H ? 0.62 : 0.5), 740) : W * 1.08;
    ct.forEach((c, i) => {
      const a = ((i - u) / N) * PI * 2,
        ca = Math.cos(a),
        sa = Math.sin(a);
      c.style.transform = `translate3d(${sa * R}px,${(1 - ca) * -40 + (1 - en) * (260 + (i % 3) * 140)}px,${(ca - 1) * R * 0.95}px) rotateY(${sa * 50 + mx * 3}deg) rotateZ(${cl(vel * -0.0005, -4, 4)}deg)`;
      c.style.zIndex = Math.round(ca * 100) + 100;
      c.style.opacity = cl(0.55 + ca * 0.9) * en;
      c.style.pointerEvents = ca > 0.3 ? '' : 'none';
    });
  }
  lam = mix(lam, Math.min(raw, 0.1), 0.03);
  // slow for 2.5 s in a row, and the visitor has not picked a level: drop to Lite once
  berat = clk > 6 && lam > 0.036 && !document.hidden ? berat + dt : 0;
  if (berat > 2.5 && S.fx == 'mid' && !S.fxm) {
    berat = 0;
    S.fx = 'lite';
    simpan();
    pakai();
    tCC();
    kabar(l(FX[S.fx]), t('effects, to stay smooth', 'efek, biar tetap lancar'));
  }
};
const loop = (n) => {
  len?.raf(n);
  frame(n);
  requestAnimationFrame(loop);
};
let rs;
addEventListener('resize', () => {
  clearTimeout(rs);
  rs = setTimeout(() => {
    layout();
    hrf.forEach((h) => h.bikin());
    pasM();
    G3?.size();
    BG?.uk();
    bgS = '';
    $$('.seg').forEach((s) => s._p?.());
    lebar();
    segar();
  }, 60);
});
document.addEventListener('visibilitychange', () => {
  lam = 0.016;
  segar();
});
$('#ilj').onclick = () => {
  const n = SE[SE.indexOf(sec) + 1];
  ke(n ? yS(n) : 0);
  islB(false);
};
const mulai = () => {
  pakai();
  bangun();
  layout();
  hrf = [kataK(t('obvious', 'mudah'))];
  layout();
  pasM();
  try {
    BG = latar();
  } catch (e) {
    console.warn(e);
  }
  try {
    G3 = bola();
    G3.size();
  } catch (e) {
    console.warn(e);
  }
  kaca($('#dock'), { tepi: 26, kuat: 40, blur: 3, pelangi: 0.08 });
  $$('#kanan button').forEach((e) => kaca(e, { tepi: 20, kuat: 30, blur: 3, pelangi: 0.08 }));
  kaca(cc, { tepi: 34, kuat: 54, blur: 12 });
  if (W > 760) ['#kw', '#jk', '#ki'].forEach((q) => kaca($(q), { tepi: 38, kuat: 62, blur: 6 }));
  if (matchMedia('(hover:hover)').matches) kaca(krK, { tepi: 40, kuat: 40, blur: 0, jen: 1.2, pelangi: 0.1 });
  $$('h2').forEach((h) => io.observe(h));
  io.observe($('#gnt'));
  lebar();
  if (!calm) {
    muncul(['h1 .a'], 0, 30);
    muncul(['h1 .c', '.baw'], 0, 30);
  }
  pembuka();
  requestAnimationFrame(loop);
};
Promise.race([document.fonts.load('750 100px Inter'), new Promise((r) => setTimeout(r, 2500))])
  .catch(() => {})
  .then(() => {
    mulai();
    document.fonts.ready.then(() => {
      layout();
      $$('.seg').forEach((s) => s._p?.());
    });
  });
