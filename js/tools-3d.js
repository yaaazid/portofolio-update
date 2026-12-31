/* What I build with: twelve glossy blocks with the real logos. They float, bump into each other, can be grabbed and
   thrown, and the chosen one comes to the front. Drawn only while the section is on screen. */
// block and logo colour, in the order of KEYS
const BLOK = [
  ['#ff3b2f', '#ffffff'],
  ['#182238', '#61dafb'],
  ['#101013', '#ffffff'],
  ['#6d78d6', '#ffffff'],
  ['#f9dc1f', '#1b1b1d'],
  ['#12b5c9', '#ffffff'],
  ['#7b35ee', '#ffffff'],
  ['#0b628f', '#ffffff'],
  ['#f3f7fd', '#2a9df4'],
  ['#0a7d8c', '#ffffff'],
  ['#ff9214', '#ffffff'],
  ['#3d9a45', '#ffffff'],
];
/** The raised logo as a solid shape. Kept, so it can be made ahead of time. */
const HRF = [],
  huruf = (n) => {
    if (HRF[n]) return HRF[n];
    const T = THREE,
      d = Object.values(LOGO)[n];
    const X = [],
      Y2 = [];
    d.forEach((s) => s[0].forEach((v, i) => (i % 2 ? Y2 : X).push(v)));
    const x0 = Math.min(...X),
      x1 = Math.max(...X),
      y0 = Math.min(...Y2),
      y1 = Math.max(...Y2),
      k = 0.82 / Math.max(x1 - x0, y1 - y0),
      jalur = (a, o) => {
        for (let i = 0; i < a.length; i += 2)
          o[i ? 'lineTo' : 'moveTo']((a[i] - (x0 + x1) / 2) * k, ((y0 + y1) / 2 - a[i + 1]) * k);
        return o;
      };
    return (HRF[n] = new T.ExtrudeGeometry(
      d.map((s) => {
        const h = jalur(s[0], new T.Shape());
        h.holes = s.slice(1).map((a) => jalur(a, new T.Path()));
        return h;
      }),
      { depth: 0.05, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.006, bevelOffset: -0.004, bevelSegments: 2 },
    ));
  };
let A3 = null;
const balok = () => {
  const T = THREE,
    cv = $('#al'),
    r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' }),
    sc = new T.Scene(),
    FOV = 28,
    cam = new T.PerspectiveCamera(FOV, 1, 1, 80),
    isi = new T.Group();
  sc.add(isi);

  /* studio light: large soft boxes that slide over the gloss */
  {
    const s = new T.Scene(),
      k = (x, y, z, w, h, c) => {
        const m = new T.Mesh(
          new T.PlaneGeometry(w, h),
          new T.MeshBasicMaterial({ color: new T.Color(c, c, c * 1.03), side: T.DoubleSide }),
        );
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        s.add(m);
      };
    s.background = new T.Color(0.13, 0.14, 0.18);
    k(-5, 7, 5, 7, 3.4, 9);
    k(7, 3, 4, 1.6, 8, 6);
    k(-8, -1, 1, 2, 9, 2.4);
    k(0, -8, 3, 12, 4, 0.9);
    k(1, 3, -9, 14, 6, 0.35);
    const p = new T.PMREMGenerator(r);
    sc.environment = p.fromScene(s, 0.02).texture;
    p.dispose();
  }
  const sorot = new T.DirectionalLight('#ffffff', 2.25);
  sorot.position.set(-4, 7, 9);
  sorot.castShadow = true;
  sorot.shadow.mapSize.set(1024, 1024);
  sorot.shadow.radius = 7;
  sorot.shadow.bias = -0.0006;
  sorot.shadow.normalBias = 0.03;
  Object.assign(sorot.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 26 });
  sc.add(sorot);
  r.shadowMap.type = T.PCFShadowMap; // the one that honours the soft radius

  /* one pillow shape for all: a rounded square whose face curves off towards the rim */
  const TB = 0.27,
    badan = (() => {
      const N = 112,
        R = 26,
        P = [],
        I = [],
        sg = (v, p) => Math.sign(v) * Math.abs(v) ** p;
      for (const m of [1, -1]) {
        const b = P.length / 3;
        P.push(0, 0, m * TB);
        for (let j = 1; j <= R; j++) {
          const q = Math.sin(((j / R) * PI) / 2) ** 0.8;
          for (let i = 0; i < N; i++) {
            const a = (i / N) * PI * 2;
            P.push(q * 0.7 * sg(Math.cos(a), 0.46), q * 0.7 * sg(Math.sin(a), 0.46), m * TB * Math.max(0, 1 - q ** 7) ** 0.46);
          }
        }
        const f = (x, y, z) => (m > 0 ? I.push(x, y, z) : I.push(x, z, y));
        for (let i = 0; i < N; i++) {
          const k = (i + 1) % N;
          f(b, b + 1 + i, b + 1 + k);
          for (let j = 0; j < R - 1; j++) {
            const c = b + 1 + j * N,
              d = c + N;
            f(c + i, d + i, d + k);
            f(c + i, d + k, c + k);
          }
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
      g.setIndex(I);
      g.computeVertexNormals();
      // both halves meet at the rim, there the light must run on without a seam
      const n = g.attributes.normal,
        h = P.length / 6;
      for (let i = 0; i < N; i++) {
        const c = 1 + (R - 1) * N + i,
          x = n.getX(c),
          y = n.getY(c),
          j = Math.hypot(x, y) || 1;
        n.setXYZ(c, x / j, y / j, 0);
        n.setXYZ(c + h, x / j, y / j, 0);
      }
      return g;
    })();
  const abu = new T.Color('#aeb4c2'),
    B = Object.values(LOGO).map((_, i) => {
      const [c, h] = BLOK[i],
        g = new T.Group(),
        mb = new T.MeshPhysicalMaterial({ color: c, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.06 }),
        mh = new T.MeshPhysicalMaterial({ color: h, roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.1 }),
        b = new T.Mesh(badan, mb),
        f = new T.Mesh(huruf(i), mh),
        a = i * 2.39996,
        q = 0.9 + Math.sqrt(i) * 0.95,
        z = ((i * 7) % 12) / 12;
      f.position.z = TB - 0.022;
      [b, f].forEach((m) => (m.castShadow = m.receiveShadow = true));
      g.add(b, f);
      isi.add(g);
      return {
        g,
        mb,
        mh,
        z, // 0..1, different for each
        cb: mb.color.clone(),
        ch: mh.color.clone(),
        p: new T.Vector3(Math.cos(a) * q, Math.sin(a) * q, 0),
        v: new T.Vector3(),
        r: [0, 0, 0], // turn, and its speed below
        w: [0, 0, 0],
        pt: 0, // full turns still owed after a tap
        s: 1,
        sv: 0,
        k: 0, // greyed out by the filter
        e: new T.Vector3(Math.cos(a) * 11, Math.sin(a) * 9 - 2, 7 + z * 6), // where it flies in from
        x: 0, // on screen
        y: 0,
        f: 1,
      };
    });

  let w0 = 0,
    h0 = 0,
    cx = 0,
    cy = 0,
    cyA = 0, // the middle while the address bar shows
    bilah = 0, // height of that bar where the page can grow under it
    u = 100, // pixels per unit
    D = 16,
    lx = 1, // how wide and how tall the cloud settles
    ly = 1,
    bx = 3, // half the room, in units
    by = 3,
    jam2 = 0,
    sisa = 0,
    hv = -1,
    tarik = null,
    px = null,
    py = null,
    sG = 0,
    bunyi = 0,
    siap = false,
    gl = null;
  const layarK = () => {
    // the smallest height of the screen, with every bar of the browser showing
    const e = document.createElement('i');
    e.style.cssText = 'position:fixed;top:0;visibility:hidden;height:100svh';
    document.body.append(e);
    const t = e.offsetHeight;
    e.remove();
    return t || H;
  };
  const ukur = () => {
    w0 = cv.clientWidth;
    h0 = cv.clientHeight;
    if (!w0 || !h0) return;
    const k = $('#ki').getBoundingClientRect(),
      pr = $('#papan').getBoundingClientRect(),
      sisi = k.right - pr.left < w0 * 0.72, // card beside the blocks, otherwise below them
      a = sisi ? k.right - pr.left : 0;
    bilah = sisi ? 0 : Math.max(0, h0 - layarK());
    const t0 = sisi ? 60 : h0 > 620 ? 98 : 80, // clear of the round buttons in the corners
      b = sisi ? h0 - (h0 > 560 ? 104 : 16) : $('#ki').offsetTop - bilah,
      lw = w0 - a,
      th = b - t0,
      rs = cl(lw / th, 0.8, 2.1); // the cloud takes the shape of its room
    cx = a + lw / 2;
    cy = cyA = t0 + th / 2;
    u = Math.min(lw / (6.9 * Math.sqrt(rs) + 0.5), th / (6.9 / Math.sqrt(rs) + 0.4), 150);
    bx = lw / 2 / u;
    by = th / 2 / u;
    lx = 1 / rs;
    ly = rs;
    D = h0 / u / (2 * Math.tan((FOV * PI) / 360));
    r.setPixelRatio(Math.min(devicePixelRatio, sentuh ? 1.5 : hemat ? 1 : 1.75));
    r.setSize(w0, h0, false);
    cam.aspect = w0 / h0;
    cam.position.z = D;
    cam.far = D + 20;
    cam.setViewOffset(w0, h0, w0 / 2 - cx, h0 / 2 - cy, w0, h0);
    siap = true;
  };
  const kena = (x, y) => {
      let n = -1,
        z = -99;
      B.forEach((b, i) => {
        const j = 0.72 * b.s * b.f * u;
        if (Math.abs(x - b.x) < j && Math.abs(y - b.y) < j && b.p.z > z) ((n = i), (z = b.p.z));
      });
      return n;
    },
    dunia = (x, y, z) => [((x - cx) / u) * ((D - z) / D), ((cy - y) / u) * ((D - z) / D)],
    redup = (i) => fk != 'all' && KEYS[i][2] != fk;

  const langkah = (dt) => {
    B.forEach((b, i) => {
      const pil = i === ka,
        re = redup(i),
        ts = (pil ? 1.62 : re ? 0.6 : 1) * (i === hv && !pil ? 1.12 : 1);
      b.sv += ((ts - b.s) * 150 - b.sv * 15) * dt;
      b.s += b.sv * dt;
      if (tarik?.i === i) {
        const [x, y] = dunia(px, py, 1.4);
        b.v.x += ((x + tarik.dx - b.p.x) * 260 - b.v.x * 24) * dt;
        b.v.y += ((y + tarik.dy - b.p.y) * 260 - b.v.y * 24) * dt;
        b.v.z += ((1.4 - b.p.z) * 90 - b.v.z * 16) * dt;
        return;
      }
      const k = pil ? 26 : re ? 1.8 : 5.5,
        c = pil ? 6.5 : 2.7,
        o = jam2 * 0.7 + i * 1.7,
        n = calm ? 0 : 0.42;
      b.v.x += (-b.p.x * k * (pil ? 1 : lx) + Math.sin(o) * n - b.v.x * c) * dt;
      b.v.y += (-b.p.y * k * (pil ? 1 : ly) + Math.cos(o * 1.3) * n - b.v.y * c) * dt;
      // soft walls keep them clear of the card, the edges and the dock
      const tx2 = Math.abs(b.p.x) + b.s * 0.76 - bx,
        ty2 = Math.abs(b.p.y) + b.s * 0.76 - by;
      if (tx2 > 0) b.v.x -= Math.sign(b.p.x) * tx2 * 130 * dt;
      if (ty2 > 0) b.v.y -= Math.sign(b.p.y) * ty2 * 130 * dt;
      b.v.z += (((pil ? 0.9 : re ? -0.9 : 0) - b.p.z) * 26 - b.v.z * 7) * dt;
    });
    for (let i = 0; i < 12; i++)
      for (let j = i + 1; j < 12; j++) {
        const a = B[i],
          b = B[j],
          dx = b.p.x - a.p.x,
          dy = b.p.y - a.p.y,
          d = Math.hypot(dx, dy) || 0.01,
          // corners reach further than sides, so the room a block needs depends on the direction
          g = Math.max(Math.abs(dx), Math.abs(dy)) / d,
          m = (a.s + b.s) * (0.78 + (1 - g) * 0.16);
        if (d >= m) continue;
        const nx = dx / d,
          ny = dy / d,
          ma = i === ka || tarik?.i === i ? 0.12 : 0.5,
          mb = j === ka || tarik?.i === j ? 0.12 : 0.5,
          q = ((m - d) * 0.35) / (ma + mb),
          vr = (b.v.x - a.v.x) * nx + (b.v.y - a.v.y) * ny;
        a.p.x -= nx * q * ma;
        a.p.y -= ny * q * ma;
        b.p.x += nx * q * mb;
        b.p.y += ny * q * mb;
        if (vr >= 0) continue;
        const e = (-vr * 1.35) / (ma + mb);
        a.v.x -= nx * e * ma;
        a.v.y -= ny * e * ma;
        b.v.x += nx * e * mb;
        b.v.y += ny * e * mb;
        if (vr > -1.2) continue;
        // a real bump: both get a twist, and a sound when it is on
        const p = Math.min(3.2, -vr * 0.55);
        a.w[1] -= nx * p;
        b.w[1] += nx * p;
        a.w[0] += ny * p;
        b.w[0] -= ny * p;
        if (sG > 0.95 && jam2 - bunyi > 0.07) ((bunyi = jam2), klik(j, Math.min(0.35, -vr * 0.05)));
      }
    B.forEach((b, i) => {
      b.p.addScaledVector(b.v, dt);
      if (tarik?.i !== i) {
        const mx2 = Math.max(0, bx - b.s * 0.8),
          my2 = Math.max(0, by - b.s * 0.8);
        if (Math.abs(b.p.x) > mx2) ((b.p.x = Math.sign(b.p.x) * mx2), (b.v.x *= -0.4));
        if (Math.abs(b.p.y) > my2) ((b.p.y = Math.sign(b.p.y) * my2), (b.v.y *= -0.4));
      }
      const pil = i === ka,
        ada = px !== null && !tarik,
        o = jam2 * 0.6 + i * 2.1,
        n = calm ? 0 : pil ? 0.05 : 0.13,
        tuju = [
          (pil ? 0.1 : 0.16) + Math.sin(o) * n + (ada ? cl((py - b.y) / 520, -0.5, 0.5) : 0) - cl(b.v.y * 0.05, -0.5, 0.5),
          (pil ? -0.2 : (b.z - 0.5) * 0.3 - 0.12) +
            Math.cos(o * 0.8) * n * 1.4 +
            (ada ? cl((px - b.x) / 520, -0.6, 0.6) : 0) +
            cl(b.v.x * 0.06, -0.6, 0.6) +
            b.pt,
          (pil ? 0 : (b.z - 0.5) * 0.36) - cl(b.v.x * 0.03, -0.25, 0.25),
        ];
      for (let k = 0; k < 3; k++) {
        b.w[k] += ((tuju[k] - b.r[k]) * 52 - b.w[k] * 9.5) * dt;
        b.r[k] += b.w[k] * dt;
      }
      if (b.pt && Math.abs(b.r[1] - tuju[1]) < 0.02) ((b.r[1] -= b.pt), (b.pt = 0));
    });
  };

  const O = {
    sejak: 0, // when the last change was
    langkah,
    sentuh: false, // the visitor has chosen a tool, so the tour stops
    /** Brings a block forward with one full turn. */
    pilih: (i) => {
      if (!calm) B[i].pt += PI * 2;
      B[i].v.z += 5;
      O.sejak = jam2;
    },
    /** Pushes every block away from the middle, `p` strong. */
    dorong: (p) =>
      B.forEach((b, i) => {
        const d = Math.hypot(b.p.x, b.p.y) || 1;
        if (i !== ka) ((b.v.x += (b.p.x / d) * p), (b.v.y += (b.p.y / d) * p));
      }),
    /** Where each block is on screen, and its half size. */
    letak: () => B.map((b) => [b.x, b.y, 0.7 * b.s * b.f * u]),
    /** One frame: `s` 0..1 is how far they have arrived, `vy` the scroll speed. */
    tik: (dt, s, vy) => {
      if (r.shadowMap.enabled === hemat) {
        r.shadowMap.enabled = !hemat;
        siap = false;
        B.forEach((b) => (b.mb.needsUpdate = b.mh.needsUpdate = true));
      }
      if (!siap || cv.clientWidth !== w0 || cv.clientHeight !== h0) ukur();
      if (!siap) return;
      const ct = cyA + cl(H - h0 + bilah, 0, bilah) / 2;
      if (Math.abs(ct - cy) > 0.3) {
        cy += (ct - cy) * (1 - Math.exp(-dt * 7));
        cam.setViewOffset(w0, h0, w0 / 2 - cx, h0 / 2 - cy, w0, h0);
      }
      sG = s;
      jam2 += dt;
      if (calm) for (let i = 0; i < 240; i++) langkah(1 / 90); // no motion wanted: straight to rest
      else {
        // scrolling shakes them a little
        const g = cl(vy, -3000, 3000) * 0.0011 * dt;
        B.forEach((b, i) => i !== ka && (b.v.y += g * (6 + b.z * 8)));
        for (sisa = Math.min(0.05, sisa + dt); sisa >= 1 / 120; sisa -= 1 / 120) langkah(1 / 120);
      }
      if (gl !== gelap) {
        gl = gelap;
        sorot.intensity = gelap ? 1.9 : 2.25;
        B.forEach((b) => ((b.mb.envMapIntensity = gelap ? 0.8 : 1), (b.mh.envMapIntensity = gelap ? 0.8 : 1)));
      }
      B.forEach((b, i) => {
        const a = ss(b.z * 0.5, b.z * 0.5 + 0.5, s),
          m = 1 - a,
          re = +redup(i);
        b.g.position.set(b.p.x + b.e.x * m, b.p.y + b.e.y * m, b.p.z + b.e.z * m);
        b.g.rotation.set(b.r[0] + m * 3, b.r[1] + m * 5 * (i % 2 ? 1 : -1), b.r[2] + m * 2);
        b.g.scale.setScalar(b.s);
        b.g.visible = a > 0.01;
        b.f = D / (D - b.g.position.z);
        b.x = cx + b.g.position.x * u * b.f;
        b.y = cy - b.g.position.y * u * b.f;
        if (b.k === re) return;
        b.k = calm || Math.abs(re - b.k) < 0.02 ? re : b.k + (re - b.k) * Math.min(1, dt * 7);
        b.mb.color.copy(b.cb).lerp(abu, b.k * 0.72);
        b.mh.color.copy(b.ch).lerp(abu, b.k * 0.35);
      });
      r.render(sc, cam);
      // left alone, it shows the tools one after another
      if (calm || O.sentuh || s < 0.98 || jam2 - O.sejak < 3.6 || hv >= 0) return;
      let n = ka;
      do n = (n + 5) % 12;
      while (redup(n));
      pilK(n, true);
    },
  };

  /* pointer: hover, tap, grab and throw. On touch a vertical move still scrolls the page. */
  const pos = (e) => {
      const q = cv.getBoundingClientRect();
      px = e.clientX - q.left;
      py = e.clientY - q.top;
    },
    arah = () => {
      hv = tarik ? tarik.i : kena(px, py);
      cv.style.cursor = tarik ? 'grabbing' : hv < 0 ? '' : 'grab';
      if (calm) segar();
    },
    pergi = () => {
      px = py = null;
      hv = -1;
    },
    lepas = (e) => {
      if (tarik && !tarik.g && e.type == 'pointerup') pilK(tarik.i);
      tarik = null;
      if (e.pointerType != 'mouse' || e.type == 'pointercancel') pergi();
      else arah();
    };
  cv.addEventListener('pointermove', (e) => {
    pos(e);
    if (tarik && Math.hypot(px - tarik.x, py - tarik.y) > 7) tarik.g = 1;
    arah();
  });
  cv.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    pos(e);
    const i = kena(px, py);
    if (i < 0) return;
    const [x, y] = dunia(px, py, 1.4);
    tarik = { i, x: px, y: py, dx: B[i].p.x - x, dy: B[i].p.y - y, g: 0 };
    cv.setPointerCapture(e.pointerId);
    O.sentuh = true;
    arah();
  });
  cv.addEventListener('pointerup', lepas);
  cv.addEventListener('pointercancel', lepas);
  cv.addEventListener('pointerleave', () => tarik || pergi());
  ukur();
  r.shadowMap.enabled = !hemat;
  r.debug.checkShaderErrors = false; // asking for the result would stop everything until the card has answered
  r.compile(sc, cam); // so the first look does not stutter
  return O;
};
const buatA = () => {
  if (A3 !== null || !window.THREE) return;
  try {
    A3 = balok();
  } catch {
    // no 3D here: the names stay as plain buttons
    A3 = false;
    $('#papan').classList.add('datar');
  }
};
/** Builds the scene ahead of time in small steps, each in a moment without scrolling, and draws it once out of sight. */
const siapkanA = async () => {
  for (let i = 0; i < 12 && !A3; i++) {
    await tenang();
    huruf(i);
  }
  await tenang();
  buatA();
  await tenang();
  const a = Y - box.stack[0];
  if (A3 && (a < -H || a > box.stack[1])) {
    A3.tik(0, 0.97, 0);
    A3.tik(0, 0, 0);
  }
};
/** Called every frame. */
const alatF = (dt, v) => {
  const a = Y - box.stack[0];
  if (A3 === false || a < -H || a > box.stack[1]) return;
  if (!sentuh) buatA(); // phones get it in small pieces, see siapkanA
  if (A3) A3.tik(dt, ss(0, 0.42, cl((a + H * 0.6) / (box.stack[1] - H * 0.6))), v);
};
