/* Liquid glass refraction and the glass hero word */
const CHR =
  !matchMedia('(pointer: coarse)').matches && // bending light is far too much work for phones
  !!(
  navigator.userAgentData?.brands?.some((b) => /Chromium/.test(b.brand)) ||
  (/Chrome\//.test(navigator.userAgent) && !/CriOS/.test(navigator.userAgent))
);
let kcN = 0,
  hemat = false,
  lemah = false; // no graphics card worth the name, found out in js/smooth.js
const KC = [];
const saring = (id, w, h, u, kuat, blur, pel) => {
  const dp = (s, n) => `<feDisplacementMap in="s" in2="m" scale="${s}" xChannelSelector="R" yChannelSelector="G" result="${n}"/>`,
    cw = (n, k, q) =>
      `<feColorMatrix in="${n}" type="matrix" values="${[0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j && i === k ? 1 : 0)).join(' ') + ' 0 0').join(' ')} 0 0 0 1 0" result="${q}"/>`;
  return `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${u}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" edgeMode="duplicate" result="s"/>${pel ? dp(kuat * 2 * (1 + pel), 'a') + cw('a', 0, 'A') + dp(kuat * 2, 'b') + cw('b', 1, 'B') + dp(kuat * 2 * (1 - pel), 'c') + cw('c', 2, 'C') + '<feBlend in="A" in2="B" mode="screen" result="D"/><feBlend in="D" in2="C" mode="screen"/>' : dp(kuat * 2, 'a')}</filter>`;
};
const grup = () => {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  $('#fk').append(g);
  return g;
};
const peta = (w, h, r, b) => {
  const q = Math.max(w, h) > 420 ? 0.5 : 1,
    W2 = Math.max(4, (w * q) | 0),
    H2 = Math.max(4, (h * q) | 0),
    k = document.createElement('canvas');
  k.width = W2;
  k.height = H2;
  const x = k.getContext('2d'),
    d = x.createImageData(W2, H2),
    D = d.data,
    hw = w / 2,
    hh = h / 2;
  r = Math.min(r, hw, hh);
  b = Math.min(b, hw, hh);
  for (let j = 0; j < H2; j++)
    for (let i = 0; i < W2; i++) {
      const px = (i + 0.5) / q - hw,
        py = (j + 0.5) / q - hh,
        qx = Math.abs(px) - hw + r,
        qy = Math.abs(py) - hh + r;
      let dis,
        nx = 0,
        ny = 0;
      if (qx > 0 && qy > 0) {
        const l = Math.hypot(qx, qy) || 1;
        dis = r - l;
        nx = qx / l;
        ny = qy / l;
      } else if (qx > qy) {
        dis = r - qx;
        nx = 1;
      } else {
        dis = r - qy;
        ny = 1;
      }
      const t = cl(1 - dis / b),
        m = 1 - Math.sqrt(1 - t * t),
        o = (j * W2 + i) * 4;
      D[o] = 128 - 127 * m * nx * Math.sign(px);
      D[o + 1] = 128 - 127 * m * ny * Math.sign(py);
      D[o + 2] = 128;
      D[o + 3] = 255;
    }
  x.putImageData(d, 0, 0);
  return k.toDataURL();
};
const petaK = {};
/** `penuh`: only the Full setting bends the light behind this one. It sits over things that move while the page scrolls. */
const kaca = (el, { tepi = 40, kuat = 66, blur = 4, jen = 1.5, pelangi = 0.06, penuh = false } = {}) => {
  if (!CHR || !el) return;
  const id = 'kc' + kcN++,
    g = grup();
  let pw = 0,
    ph = 0,
    tm;
  const boleh = () => !hemat && (!penuh || S.fx == 'full');
  const pas = () => {
    if (!boleh()) return;
    const w = Math.round(el.offsetWidth),
      h = Math.round(el.offsetHeight);
    if (!w || !h || (w === pw && h === ph)) return;
    pw = w;
    ph = h;
    const R = getComputedStyle(el).borderTopLeftRadius,
      r = R.includes('%') ? w / 2 : parseFloat(R) || 0;
    g.innerHTML = saring(id, w, h, (petaK[[w, h, r, tepi]] ??= peta(w, h, r, tepi)), kuat, blur, pelangi);
    el._f = `url(#${id}) saturate(${jen})`;
    el.style.backdropFilter = el._f;
  };
  el._kaca = () => {
    pas();
    el.style.backdropFilter = (boleh() && el._f) || '';
  };
  KC.push(el);
  new ResizeObserver(() => {
    clearTimeout(tm);
    tm = setTimeout(pas, pw ? 140 : 0);
  }).observe(el);
};
// huruf raksasa dari kaca: tinggi permukaan dihitung dari bentuk hurufnya
const hurufKaca = (wadah, teks, O) => {
  const FN = (s) => `750 ${s}px Inter,system-ui,sans-serif`;
  const e = document.createElement('div');
  e.className = 'hrf';
  e.innerHTML = '<div class="bay"></div><div class="kc"><div class="kl"></div></div>';
  wadah.append(e);
  const id = 'hk' + kcN++,
    g = grup(),
    bikin = () => {
      const w = Math.round(O.w()),
        h = Math.round(O.h);
      if (e._w === w) return;
      e._w = w;
      e.style.width = w + 'px';
      e.style.height = h + 'px';
      const k = document.createElement('canvas'),
        q = O.q,
        a = (k.width = (w * q) | 0),
        b = (k.height = (h * q) | 0),
        x = k.getContext('2d', { willReadFrequently: true });
      x.font = FN(100);
      const fs = O.fs * q;
      x.font = FN(fs);
      x.textAlign = 'center';
      x.textBaseline = 'alphabetic';
      const mt = x.measureText(teks),
        yy = O.by * q;
      x.lineJoin = 'round';
      x.lineWidth = fs * O.t;
      x.strokeStyle = x.fillStyle = '#000';
      x.fillText(teks, a / 2, yy);
      x.strokeText(teks, a / 2, yy);
      const id0 = x.getImageData(0, 0, a, b).data,
        al = new Float32Array(a * b);
      for (let i = 0; i < a * b; i++) al[i] = id0[i * 4 + 3] / 255;
      const mask = k.toDataURL();
      const kab = (s, r) => {
        let o = s;
        for (let p = 0; p < 2; p++) {
          const t = new Float32Array(a * b),
            z = new Float32Array(a * b);
          for (let j = 0; j < b; j++) {
            let c = 0;
            for (let i = -r; i < a; i++) {
              if (i + r < a) c += o[j * a + i + r];
              if (i - r - 1 >= 0) c -= o[j * a + i - r - 1];
              if (i >= 0) t[j * a + i] = c / (2 * r + 1);
            }
          }
          for (let i = 0; i < a; i++) {
            let c = 0;
            for (let j = -r; j < b; j++) {
              if (j + r < b) c += t[(j + r) * a + i];
              if (j - r - 1 >= 0) c -= t[(j - r - 1) * a + i];
              if (j >= 0) z[j * a + i] = c / (2 * r + 1);
            }
          }
          o = z;
        }
        return o;
      };
      const R = Math.max(3, (fs * 0.036) | 0),
        T = kab(al, R),
        T2 = kab(al, Math.max(2, (R / 3) | 0)),
        s = x.createImageData(a, b);
      for (let j = 1; j < b - 1; j++)
        for (let i = 1; i < a - 1; i++) {
          const o = j * a + i,
            hx1 = (T2[o + 1] - T2[o - 1]) * R * 0.5,
            hy1 = (T2[o + a] - T2[o - a]) * R * 0.5,
            p = o * 4;
          const nx = -hx1 * 2.4,
            ny = -hy1 * 2.4,
            l = Math.hypot(nx, ny, 1),
            d = (nx * -0.5 + ny * -0.72 + 0.5) / l,
            d2 = (nx * 0.55 + ny * 0.7 + 0.35) / l,
            sp = Math.max(0, d - 0.52) ** 2 * 7 + Math.max(0, d2 - 0.6) ** 2 * 5 + 0.05 * (1 - T[o]) * 2,
            dk = cl((ny * 0.6) / l, 0, 1) * 0.12;
          s.data[p] = s.data[p + 1] = s.data[p + 2] = 255;
          s.data[p + 3] = 255 * cl(sp - dk);
        }
      x.putImageData(s, 0, 0);
      const us = k.toDataURL(),
        [by, kc] = e.children;
      by.style.backgroundImage = `url(${mask})`;
      kc.style.webkitMaskImage = kc.style.maskImage = `url(${mask})`;
      kc.firstChild.style.backgroundImage = `url(${us})`;
      if (!CHR) return;
      kc._f = '';
      // bends what is behind the letter; only Full shows it, so the other settings leave it unmade
      kc._bias = () => {
        kc._bias = null;
        const m = x.createImageData(a, b);
        for (let j = 1; j < b - 1; j++)
          for (let i = 1; i < a - 1; i++) {
            const o = j * a + i,
              p = o * 4;
            m.data[p] = 128 + cl((T[o + 1] - T[o - 1]) * R * 1.15, -1, 1) * 127;
            m.data[p + 1] = 128 + cl((T[o + a] - T[o - a]) * R * 1.15, -1, 1) * 127;
            m.data[p + 2] = 128;
            m.data[p + 3] = 255;
          }
        x.putImageData(m, 0, 0);
        g.innerHTML = saring(id, w, h, k.toDataURL(), O.k, 1.2, 0.09);
        kc._f = `url(#${id}) saturate(1.45) brightness(1.13)`;
        kc.style.backdropFilter = kc._f;
      };
      if (S.fx == 'full') kc._bias();
    };
  KC.push(e.lastElementChild);
  bikin();
  return { e, g };
};

/* The hero word is one piece of glass per letter, never drawn larger than its bitmap, so it stays sharp. */
let hf = [];
const kataK = (teks) => {
  const K = $('#kata');
  let lw = 0,
    lh = 0;
  const bikin = (masuk) => {
    // phones change height when the address bar hides: keep the letters unless the space really changed
    const kc = [W, teks].join(),
      hB = Math.abs(H - lh) > 170;
    if (lw === kc && !hB) return;
    lw = kc;
    lh = H;
    hf.forEach((h) => {
      h.g.remove();
      const i = KC.indexOf(h.e.lastElementChild);
      if (i >= 0) KC.splice(i, 1);
    });
    K.innerHTML = '';
    const x = document.createElement('canvas').getContext('2d'),
      A = [...teks],
      pos = [];
    x.font = '750 100px Inter,system-ui,sans-serif';
    let lb = 0;
    A.forEach((c, i) => {
      pos.push(x.measureText(teks.slice(0, i + 1)).width - x.measureText(c).width - i * 2.4);
    });
    lb = pos.at(-1) + x.measureText(A.at(-1)).width;
    const fs =
        (100 * Math.min(W * (W > 760 ? (W < H ? 0.8 : 0.66) : 0.9), 990, H * (H <= 500 ? 0.98 : H < 720 ? 1.05 : 1.24))) / lb,
      pd = fs * 0.13;
    K.style.width = (lb * fs) / 100 + 'px';
    K.style.height = fs * 1.02 + 'px';
    hf = A.map((c, i) => {
      const h = hurufKaca(K, c, {
        t: 0.02,
        fs,
        by: fs * 0.88,
        k: Math.min(110, fs * 0.28),
        q: cl(devicePixelRatio || 1, 1.5, 2),
        w: () => (x.measureText(c).width * fs) / 100 + pd * 2,
        h: fs * 1.12,
      });
      h.e.style.left = (pos[i] * fs) / 100 - pd + 'px';
      h.x = (pos[i] * fs) / 100 + (x.measureText(c).width * fs) / 200;
      h.fs = fs;
      h.d = i - (A.length - 1) / 2;
      h.l = 0;
      h.s = [0.1, 0.02, 0.16, 0.06, 0.2, 0, 0.13][i % 7];
      h.t = [1, -1, 0.6, -0.8, 0.9, -0.6, 1][i % 7];
      if (!calm)
        h.e.animate(
          [
            { translate: `0 ${fs * 0.5}px`, rotate: h.t * 24 + 'deg', scale: 0 },
            { translate: `0 ${-fs * 0.07}px`, rotate: h.t * -3 + 'deg', scale: 1, offset: 0.62 },
            { translate: '0 0', rotate: '0deg', scale: 1 },
          ],
          { duration: 950, delay: 80 + i * 70, fill: 'backwards', easing: 'cubic-bezier(.2,.85,.3,1)' },
        );
      return h;
    });
    segar();
  };
  bikin();
  return {
    bikin,
    ganti(q) {
      teks = q;
      bikin();
    },
  };
};
