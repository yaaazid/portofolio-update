/* three.js globe with the travel route */
const RD = PI / 180,
  ll = (lo, la, r = 1) => [
    Math.cos(la * RD) * Math.sin(lo * RD) * r,
    Math.sin(la * RD) * r,
    Math.cos(la * RD) * Math.cos(lo * RD) * r,
  ],
  JR = TRIP.map((a, i) => {
    if (!i) return 0;
    const p = ll(a[1], a[2]),
      q = ll(TRIP[i - 1][1], TRIP[i - 1][2]);
    return Math.acos(cl(p[0] * q[0] + p[1] * q[1] + p[2] * q[2], -1, 1));
  }),
  KM = JR.reduce((a, v) => (a.push((a.at(-1) || 0) + v * 6371), a), []);
let G3 = null,
  gulirT = 0;
['scroll', 'touchstart', 'touchmove'].forEach((k) => addEventListener(k, () => (gulirT = performance.now()), { passive: true }));
/** Waits until the visitor is not scrolling, so heavy work never lands in the middle of a movement. One piece at a time, with frames in between. When the 3D is close, only the frames are kept. */
let antri = Promise.resolve();
/** Phones: waits until the graphics card has finished the piece before, so its work never piles up in front of a scroll. */
const lega = async () => {
  if (!sentuh) return;
  for (const q of ['#gl', '#al']) {
    const e = $(q),
      g = e._gl;
    if (!g?.fenceSync) continue;
    const s = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0),
      a = performance.now();
    g.flush();
    while (g.clientWaitSync(s, 0, 0) == g.TIMEOUT_EXPIRED && performance.now() - a < 1200) await new Promise((r) => setTimeout(r, 8));
    g.deleteSync(s);
  }
};
const tenang = () =>
  (antri = antri.then(
    () =>
      new Promise((ok) => {
        const lanjut = () => requestAnimationFrame(() => setTimeout(() => lega().then(ok), sentuh ? 24 : 0)),
          c = () =>
            // on phones nothing of this is touched while the visitor is still in the upper part of the page
            sentuh && Y < box.more[0] - H * 0.5
              ? setTimeout(c, 250)
              : Y > (sentuh ? box.about[0] - H : box.journey[0] - H * 1.5) && Y < box.journey[0] + box.journey[1]
              ? lanjut()
              : performance.now() - gulirT < (sentuh ? 900 : 400)
                ? setTimeout(c, 120)
                : window.requestIdleCallback
                  ? requestIdleCallback(lanjut, { timeout: 900 })
                  : setTimeout(lanjut, 60);
        c();
      }),
  ));
/** The 3D library is not needed for the first screen: it arrives after it, then the globe is built. */
let p3 = null;
const muat3 = () =>
  (p3 ??= (sentuh ? tenang() : Promise.resolve())
    .then(
      () =>
        new Promise((ok, gagal) => {
          const e = document.createElement('script');
          e.src = 'vendor/three.min.js';
          e.onload = ok;
          e.onerror = gagal;
          document.head.append(e);
        }),
    )
    .then(tenang)
    .then(() => {
      G3 = bola();
      G3.size();
      segar();
      siapkanA(); // the blocks of the tools section, one at a time
    })
    .catch((e) => console.warn(e)));
const bola = () => {
  const T = THREE,
    kecil = sentuh || Math.min(W, H) < 600,
    r = new T.WebGLRenderer({ canvas: $('#gl'), alpha: true, antialias: true }),
    sc = new T.Scene(),
    c = new T.PerspectiveCamera(30, 1, 0.05, 40),
    gb = new T.Group();
  $('#gl')._gl = r.getContext();
  sc.add(gb);
  // Satellite Earth: daylight, city lights, relief, water glint and drifting clouds.
  // west and east are sharper pictures of the regions on the route. mask holds the highlighted country.
  const WEST = [-22, 62, 8, 62],
    EAST = [66, 142, -14, 50],
    lt = { value: 0 }, // 1 in the light theme
    eU = {
      lt,
      t: { value: 0 },
      f: { value: new T.Vector3(0, 0, 1) },
      ada: { value: 0 },
      hd: { value: 0 },
      dkt: { value: 0 },
      mr: { value: new T.Vector4(0, 1, 0, 1) },
      mo: { value: 0 },
    };
  ['day', 'lights', 'height', 'water', 'clouds', 'west', 'east', 'mask'].forEach((k) => (eU[k] = { value: null }));
  const v4 = (a) => `vec4(${a.map((v) => v.toFixed(1)).join()})`,
    bumi = new T.Mesh(
      new T.SphereGeometry(1, kecil ? 112 : 192, kecil ? 72 : 128),
      new T.ShaderMaterial({
        uniforms: eU,
        vertexShader: `varying vec2 u;varying vec3 o,v;varying mat3 m;
void main(){u=uv;o=normalize(position);vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;m=normalMatrix;gl_Position=projectionMatrix*p;}`,
        fragmentShader: `uniform float lt,t,ada,hd,dkt,mo;uniform vec3 f;uniform vec4 mr;uniform sampler2D day,lights,height,water,clouds,west,east,mask;varying vec2 u;varying vec3 o,v;varying mat3 m;
vec2 petak(vec4 b,vec2 g){return vec2((g.x-b.x)/(b.y-b.x),(g.y-b.z)/(b.w-b.z));}
float tepi(vec2 q){vec2 e=min(q,1.-q);return smoothstep(0.,.05,min(e.x,e.y));}
void main(){vec3 O=normalize(o),V=normalize(v),L=normalize(vec3(-.52,.5,mix(.95,1.15,lt)));vec2 g=vec2(u.x*360.-180.,u.y*180.-90.);
vec3 E=normalize(vec3(-O.z,0.,O.x)+vec3(1e-5)),N0=cross(E,O);vec2 px=vec2(${kecil ? '1./2048.,1./1024.' : '1./4096.,1./2048.'});
float h=texture2D(height,u).r,hx=texture2D(height,u+vec2(px.x,0.)).r-h,hy=texture2D(height,u+vec2(0.,px.y)).r-h;
vec3 G=normalize(m*O),N=normalize(m*normalize(O-(E*-hx+N0*hy)*${kecil ? '3.' : '6.'}));
float w=texture2D(water,u).r;N=normalize(mix(N,G,max(w,.55*hd)));
float dg=dot(G,L),d=dot(N,L),siang=smoothstep(-.18,.26,dg);
vec3 c0=texture2D(day,u).rgb;
if(hd>.5){vec2 a=petak(${v4(WEST)},g),b=petak(${v4(EAST)},g);c0=mix(c0,texture2D(west,a).rgb,tepi(a));c0=mix(c0,texture2D(east,b).rgb,tepi(b));}
vec3 c=pow(c0,vec3(1.8))*1.22;c*=1.-.5*smoothstep(.34,1.,dot(c,vec3(.33)));c=mix(c,c*vec3(.95,1.02,1.06)+vec3(.0,.006,.02),w);
if(ada<.5)c=vec3(.03,.12,.3);
float jau=smoothstep(.45,1.1,distance(O,normalize(f)));
vec2 cu=vec2(u.x+t*.00035,u.y);float k=mix(.85,.5*jau,dkt)*ada,aw=texture2D(clouds,cu).r*k,by=texture2D(clouds,cu+vec2(-.0025,-.0025)).r*k;
c*=1.-by*.4;
vec3 q=c*(.07+1.22*max(d,0.)+.12*siang);
vec3 I=normalize(L+V);q+=vec3(1.,.93,.8)*pow(max(dot(G,I),0.),120.)*w*.1*siang*(1.-aw);
q=mix(q,vec3(1.)*(.06+1.02*max(dg,0.)),aw*.88);
vec3 ml=c*mix(.05,.2,lt)+vec3(.004,.009,.024)+vec3(1.,.72,.36)*pow(texture2D(lights,u).r,1.5)*1.7*(1.-aw*.6)*ada;
q=mix(ml,q,siang);
// highlighted country: a light gold fill, the rest steps back a little; its outline is a real line, see pita
if(mo>.002){vec2 a=petak(mr,g);vec4 s=a.x>0.&&a.x<1.&&a.y>0.&&a.y<1.?texture2D(mask,a):vec4(0.);
q*=1.-.14*mo*(1.-s.r);q=mix(q,q*vec3(1.22,1.12,.82)+vec3(.1,.06,.0),s.r*mo);}
float fr=1.-max(dot(G,V),0.);q+=vec3(.2,.5,1.)*pow(fr,mix(3.2,5.,dkt))*(.08+.9*smoothstep(-.25,.5,dg))*mix(1.,.6,dkt);
q=q/(1.+q*.3)*1.1;q=pow(q,vec3(.4545));gl_FragColor=vec4(clamp(mix(q,q*q*(3.-2.*q),.45),0.,1.),1.);}`,
      }),
    );
  bumi.rotation.y = -PI / 2; // texture longitude 0 faces the same way as ll(0, 0)
  gb.add(bumi);

  // Lines of a steady width on the screen: a full colour with a dark edge, sharp at any distance.
  const layarU = { value: new T.Vector2(1, 1) },
    tajam = { value: 0.5 },
    pitaM = (warna, lebar, { tepi = 0, ujung = 1, padat = 1 } = {}) =>
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        uniforms: { layar: layarU, tajam, warna: { value: new T.Color(warna).convertLinearToSRGB() }, lebar: { value: lebar + tepi * 2 }, ujung: { value: ujung }, padat: { value: padat }, maju: { value: 2 } },
        vertexShader: `uniform vec2 layar;uniform float lebar,ujung;attribute vec3 lain;attribute vec3 sisi;varying vec3 q;varying float s;
void main(){vec4 A=projectionMatrix*modelViewMatrix*vec4(position,1.),B=projectionMatrix*modelViewMatrix*vec4(lain,1.);vec2 a=A.xy/A.w*layar*.5,b=B.xy/B.w*layar*.5,d=b-a;float l=length(d),w=lebar*.5+1.;d=l>1e-4?d/l:vec2(1.,0.);
vec4 P=mix(A,B,sisi.y);float e=(sisi.y*2.-1.)*w*ujung;P.xy+=(vec2(-d.y,d.x)*sisi.x*w+d*e)*2./layar*P.w;q=vec3(sisi.y*l+e,sisi.x*w,l);s=sisi.z;gl_Position=P;}`,
        fragmentShader: `uniform vec3 warna;uniform float lebar,tajam,padat,maju;varying vec3 q;varying float s;
void main(){if(s>maju)discard;float d=length(vec2(max(max(-q.x,q.x-q.z),0.),q.y)),a=1.-smoothstep(lebar*.5-tajam,lebar*.5+tajam,d);if(a*padat<.004)discard;gl_FragColor=vec4(warna,a*padat);}`,
      }),
    /** Geometry for `pitaM` out of lists of points [x, y, z, x, y, z, ...]. */
    pitaG = (L) => {
      const n = L.reduce((s, p) => s + p.length / 3 - 1, 0),
        a = new Float32Array(n * 12),
        b = new Float32Array(n * 12),
        c = new Float32Array(n * 12),
        x = new Uint32Array(n * 6);
      let k = 0;
      L.forEach((p) => {
        const m = p.length / 3 - 1;
        for (let i = 0; i < m; i++, k++) {
          for (let v = 0; v < 4; v++)
            for (let j = 0; j < 3; j++) {
              const o = (k * 4 + v) * 3 + j;
              a[o] = p[i * 3 + j];
              b[o] = p[i * 3 + 3 + j];
              c[o] = j == 0 ? (v & 1 ? 1 : -1) : j == 1 ? v >> 1 : (i + (v >> 1)) / m;
            }
          x.set([0, 1, 2, 2, 1, 3].map((v) => k * 4 + v), k * 6);
        }
      });
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(a, 3));
      g.setAttribute('lain', new T.BufferAttribute(b, 3));
      g.setAttribute('sisi', new T.BufferAttribute(c, 3));
      g.setIndex(new T.BufferAttribute(x, 1));
      return g;
    },
    /** The dark edge below, the colour on top. */
    pita = (g, tepi, isi, urut) =>
      [tepi, isi].map((m, i) => {
        const e = new T.Mesh(g, m);
        e.frustumCulled = false;
        e.renderOrder = urut + i;
        gb.add(e);
        return e;
      }),
    GELAP = '#0b1530',
    tipisL = kecil ? 0.8 : 1,
    batasM = [pitaM(GELAP, 3.2 * tipisL, { tepi: 1.3 * tipisL }), pitaM('#ffd21c', 3.2 * tipisL)];

  // country shapes and borders
  // two pictures take turns: one is shown, the next country is drawn into the other while nothing moves
  const KZ = kecil ? 512 : 1024,
    LP = [0, 1].map(() => {
      const kv = document.createElement('canvas');
      kv.width = kv.height = KZ;
      return { x: kv.getContext('2d'), q: new T.CanvasTexture(kv), i: -1, mr: new T.Vector4(0, 1, 0, 1) };
    }),
    garisM = pitaM('#ffffff', kecil ? 1 : 1.15, { ujung: 0, padat: 0 });
  if (kecil) LP.forEach(({ q }) => ((q.generateMipmaps = false), (q.minFilter = T.LinearFilter)));
  let NGR = null,
    msk = 0; // the picture on show
  const luas = TRIP.map(() => 12), // height of each country in degrees, sets how close the camera goes
    /** Draws country `i` into picture `n` and hands it to the graphics card. */
    lukis = (i, n) => {
      const R = NGR.c[TRIP[i][0]],
        kx2 = LP[n].x;
      LP[n].i = i;
      if (!R) return;
      let a = 999,
        b = -999,
        d = 999,
        e = -999;
      R.forEach((p) => {
        for (let j = 0; j < p.length; j += 2) {
          a = Math.min(a, p[j]);
          b = Math.max(b, p[j]);
          d = Math.min(d, p[j + 1]);
          e = Math.max(e, p[j + 1]);
        }
      });
      const ky = Math.cos((((d + e) / 2) * PI) / 180),
        s = Math.max((b - a) * ky, e - d) * 1.16,
        x0 = (a + b) / 2 - s / ky / 2,
        y0 = (d + e) / 2 - s / 2;
      LP[n].mr.set(x0, x0 + s / ky, y0, y0 + s);
      kx2.globalCompositeOperation = 'source-over';
      kx2.fillStyle = '#000';
      kx2.fillRect(0, 0, KZ, KZ);
      kx2.beginPath();
      R.forEach((p) => {
        for (let j = 0; j < p.length; j += 2)
          kx2.lineTo(
            ((p[j] - x0) / (s / ky)) * KZ,
            (1 - (p[j + 1] - y0) / s) * KZ,
            j || kx2.moveTo(((p[0] - x0) / (s / ky)) * KZ, (1 - (p[1] - y0) / s) * KZ),
          );
        kx2.closePath();
      });
      kx2.fillStyle = '#f00';
      kx2.fill();
      // its outline, laid on the ground
      LP[n].g?.dispose();
      LP[n].g = pitaG(
        R.map((p) => {
          const q = [];
          for (let j = 0; j < p.length; j += 2) q.push(...ll(p[j], p[j + 1], 1.0014));
          return q;
        }),
      );
      LP[n].e ? LP[n].e.forEach((e) => (e.geometry = LP[n].g)) : (LP[n].e = pita(LP[n].g, ...batasM, 4));
      LP[n].q.needsUpdate = true;
      r.initTexture(LP[n].q);
    },
    /** Shows country `i`; `lalu` is the one that comes next, prepared when `diam`. */
    topeng = (i, lalu, diam) => {
      if (!NGR) return;
      if (LP[msk].i !== i) {
        msk ^= 1;
        if (LP[msk].i !== i) lukis(i, msk);
        eU.mask.value = LP[msk].q;
        eU.mr.value.copy(LP[msk].mr);
        LP.forEach((o, q) => o.e?.forEach((e) => (e.visible = q == msk)));
      } else if (diam && TRIP[lalu] && LP[msk ^ 1].i !== lalu) {
        lukis(lalu, msk ^ 1);
        LP[msk ^ 1].e?.forEach((e) => (e.visible = false));
      }
    },
    dekat = (i) => cl(1 + (luas[i] * 2.05 + 20) / 30.7, 2.2, 3.35);
  eU.mask.value = LP[0].q;
  const muatB = async () => {
    const L = new T.TextureLoader(),
      an = Math.min(8, r.capabilities.getMaxAnisotropy()),
      A = ['day', 'lights', 'height', 'water', 'clouds'],
      // Chromium can decode pictures away from the main thread and hand them over the right way up
      // (the pictures for phones are already stored upside down, so every browser can do it there)
      B = kecil
        ? window.createImageBitmap && new T.ImageBitmapLoader()
        : CHR && new T.ImageBitmapLoader().setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }),
      alamat = (k) => `img/earth/${kecil ? 'hp-' : ''}${k}.webp?v=2`,
      ambil = (u) =>
        B
          ? B.loadAsync(u).then((x) => {
              const q = new T.Texture(x);
              q.flipY = false;
              q.needsUpdate = true;
              return q;
            })
          : L.loadAsync(u).then((q) => ((q.flipY = !kecil), q)),
      siap = async (k, q) => {
        await tenang(); // one upload at a time
        q.anisotropy = an;
        r.initTexture(q);
        eU[k].value = q;
      };
    fetch('data/route.json?v=2')
      .then((x) => x.json())
      .then((d) => {
        NGR = d;
        TRIP.forEach((a, i) => {
          const y = (d.c[a[0]] || []).flatMap((p) => p.filter((_, j) => j % 2)),
            x = (d.c[a[0]] || []).flatMap((p) => p.filter((_, j) => !(j % 2)));
          if (!y.length) return;
          const mn = (q) => q.reduce((m, v) => Math.min(m, v), 999),
            mk = (q) => q.reduce((m, v) => Math.max(m, v), -999);
          luas[i] = i ? Math.max(mk(y) - mn(y), (mk(x) - mn(x)) * Math.cos(a[2] * RD) * 0.75) : 18;
        });
        const e = new T.Mesh(
          pitaG(
            d.b.map((p) => {
              const q = [];
              for (let j = 0; j < p.length; j += 2) q.push(...ll(p[j], p[j + 1], 1.0009));
              return q;
            }),
          ),
          garisM,
        );
        e.frustumCulled = false;
        e.renderOrder = 1;
        gb.add(e);
        segar();
      })
      .catch((e) => console.warn(e));
    try {
      const x = await Promise.all(A.map((k) => ambil(alamat(k))));
      for (const [i, q] of x.entries()) {
        q.wrapS = T.RepeatWrapping;
        await siap(A[i], q);
      }
      eU.ada.value = 1;
      segar();
      const y = await Promise.all(['west', 'east'].map((k) => ambil(alamat(k))));
      await siap('west', y[0]);
      await siap('east', y[1]);
      eU.hd.value = 1;
      segar();
    } catch (e) {
      console.warn(e);
    }
  };
  tenang()
    .then(muatB)
    .then(() => G3.panas())
    .catch((e) => console.warn(e));
  const hl = new T.Mesh(
    new T.SphereGeometry(1.17, 48, 32),
    new T.ShaderMaterial({
      uniforms: { lt },
      transparent: true,
      side: T.BackSide,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader:
        'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'uniform float lt;varying vec3 n;void main(){float a=pow(max(0.,.62-dot(n,vec3(0.,0.,1.))*-1.*.62-.0),1.);a=pow(clamp(-n.z*1.55,0.,1.),3.2);gl_FragColor=vec4(.3,.48,1.,a*mix(.55,.4,lt));}',
    }),
  );
  sc.add(hl);
  // route: solid gold with a dark edge. Past legs are a little thinner than the one being travelled.
  const am = new T.MeshBasicMaterial({ color: '#ffffff' }),
    amT = new T.MeshBasicMaterial({ color: GELAP, side: T.BackSide }),
    apL = [pitaM(GELAP, 3.1 * tipisL, { tepi: 1.3 * tipisL }), pitaM('#ffc21a', 3.1 * tipisL)],
    apK = [pitaM(GELAP, 4.6 * tipisL, { tepi: 1.5 * tipisL }), pitaM('#ffd21c', 4.6 * tipisL)],
    V = (a, h = 1.002) => new T.Vector3(...ll(a[1], a[2], h)),
    mk = TRIP.map((a) => {
      const m = new T.Mesh(new T.SphereGeometry(0.0062, 14, 12), am);
      m.position.copy(V(a));
      const t = new T.Mesh(m.geometry, amT);
      t.scale.setScalar(1.5);
      m.add(t);
      gb.add(m);
      return m;
    }),
    arc = TRIP.slice(1).map((b, i) => {
      const p = V(TRIP[i]),
        q = V(b),
        ud = b[5] == 'plane',
        h = ud ? 1.008 + Math.min(0.5, JR[i + 1] * 0.34) : 1.003 + JR[i + 1] * 0.05,
        m = p.clone().add(q).normalize(),
        tg = (x) =>
          x
            .clone()
            .lerp(m, 0.5)
            .normalize()
            .multiplyScalar(h * (ud ? 1.02 : 1.001)),
        cv = new T.CubicBezierCurve3(p, tg(p), tg(q), q),
        L = cv.getPoints(kecil ? 44 : 72).flatMap((v) => v.toArray());
      return { e: pita(pitaG([L]), ...apL, 6), cv };
    });

  // vehicles: nose towards +y, roof towards +z, about 2 units long
  sc.add(new T.HemisphereLight('#ffffff', '#6f86b8', 1.7));
  const lamp = new T.DirectionalLight('#fff4df', 2.6);
  lamp.position.set(-2, 2.4, 4);
  sc.add(lamp);
  const cat = (k, o = {}) => new T.MeshStandardMaterial({ color: k, roughness: 0.38, metalness: 0.08, side: T.DoubleSide, ...o }),
    putih = cat('#ffffff'),
    aks = cat(ACC[S.acc][0]),
    gelapM = cat('#1a2440', { roughness: 0.2 }),
    abu = cat('#aab6cc'),
    sayap = cat('#e6ebf4'),
    B = (p, g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
      const e = new T.Mesh(g, m);
      e.position.set(x, y, z);
      e.rotation.set(rx, ry, rz);
      p.add(e);
      return e;
    },
    pelat = (P, t) => {
      const g = new T.ExtrudeGeometry(new T.Shape(P.map((q) => new T.Vector2(...q))), {
        depth: t,
        bevelEnabled: true,
        bevelThickness: t * 0.5,
        bevelSize: t * 0.5,
        bevelSegments: 2,
      });
      g.translate(0, 0, -t / 2);
      return g;
    },
    pesawat = () => {
      const p = new T.Group(),
        bd = new T.LatheGeometry(
          [
            [0, -1],
            [0.035, -0.96],
            [0.075, -0.78],
            [0.125, -0.45],
            [0.135, 0],
            [0.135, 0.55],
            [0.12, 0.76],
            [0.085, 0.91],
            [0.04, 0.985],
            [0, 1],
          ].map((q) => new T.Vector2(...q)),
          24,
        );
      B(p, bd, putih);
      [-1, 1].forEach((s) => {
        // swept wing with a flap line, a slim winglet, tailplane, engine, cabin windows and a colour stripe
        B(
          p,
          pelat(
            [
              [0.06 * s, 0.4],
              [0.3 * s, 0.16],
              [0.97 * s, -0.36],
              [1.0 * s, -0.5],
              [0.93 * s, -0.5],
              [0.42 * s, -0.2],
              [0.06 * s, -0.17],
            ],
            0.02,
          ),
          sayap,
          0,
          0,
          -0.05,
          0,
          -0.08 * s,
        );
        B(
          p,
          pelat(
            [
              [0.12 * s, -0.12],
              [0.42 * s, -0.155],
              [0.9 * s, -0.45],
              [0.9 * s, -0.475],
              [0.42 * s, -0.185],
              [0.12 * s, -0.155],
            ],
            0.006,
          ),
          abu,
          0,
          0,
          -0.024,
          0,
          -0.08 * s,
        );
        B(
          p,
          pelat(
            [
              [-0.36, 0],
              [-0.5, 0],
              [-0.555, 0.15],
              [-0.505, 0.15],
            ],
            0.012,
          ),
          aks,
          0.985 * s,
          0,
          0.03,
          PI / 2,
          PI / 2,
        );
        B(
          p,
          pelat(
            [
              [0.03 * s, -0.68],
              [0.36 * s, -0.9],
              [0.37 * s, -0.985],
              [0.03 * s, -0.88],
            ],
            0.016,
          ),
          sayap,
          0,
          0,
          0.035,
        );
        const e = new T.LatheGeometry(
          [
            [0, -0.2],
            [0.042, -0.17],
            [0.068, -0.02],
            [0.074, 0.1],
            [0.062, 0.15],
          ].map((q) => new T.Vector2(...q)),
          20,
        );
        B(p, e, putih, 0.37 * s, 0.24, -0.12);
        B(p, new T.TorusGeometry(0.066, 0.011, 8, 22), aks, 0.37 * s, 0.385, -0.12, PI / 2);
        B(p, new T.CircleGeometry(0.056, 20), gelapM, 0.37 * s, 0.372, -0.12, -PI / 2);
        B(p, new T.BoxGeometry(0.012, 1.15, 0.018), gelapM, 0.121 * s, 0.03, 0.052);
        B(p, new T.BoxGeometry(0.012, 1.3, 0.022), aks, 0.1335 * s, 0, 0.004);
      });
      B(
        p,
        pelat(
          [
            [-0.58, 0.08],
            [-0.86, 0.47],
            [-0.99, 0.47],
            [-0.95, 0.06],
          ],
          0.018,
        ),
        aks,
        0,
        0,
        0,
        PI / 2,
        PI / 2,
      );
      B(p, new T.SphereGeometry(0.075, 16, 10), gelapM, 0, 0.82, 0.055).scale.set(1, 1.1, 0.62); // cockpit
      return p;
    },
    kotak = (w, h, d) => {
      const x = w / 2,
        y = h / 2,
        q = Math.min(x, 0.12),
        s = new T.Shape();
      s.moveTo(-x + q, -y);
      s.lineTo(x - q, -y);
      s.quadraticCurveTo(x, -y, x, -y + q);
      s.lineTo(x, y - q);
      s.quadraticCurveTo(x, y, x - q, y);
      s.lineTo(-x + q, y);
      s.quadraticCurveTo(-x, y, -x, y - q);
      s.lineTo(-x, -y + q);
      s.quadraticCurveTo(-x, -y, -x + q, -y);
      return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 2 });
    },
    bis = (n = 1) => {
      const p = new T.Group(),
        l = n > 1 ? 0.98 : 1.7;
      for (let i = 0; i < n; i++) {
        const y = n > 1 ? (i - 0.5) * 1.04 : 0;
        B(p, kotak(0.62, l, 0.26), aks, 0, y, 0.1);
        B(p, kotak(0.6, l - 0.02, 0.2), gelapM, 0, y, 0.38);
        B(p, kotak(0.6, l - 0.02, 0.07), putih, 0, y, 0.61);
        // roof: colour stripe, two cooling units and the windscreen
        B(p, new T.BoxGeometry(0.17, l * 0.94, 0.02), aks, 0, y, 0.715);
        for (const q of [-0.24, 0.2]) B(p, kotak(0.34, 0.2, 0.05), abu, 0, y + q * l, 0.72);
        if (i == n - 1) B(p, new T.BoxGeometry(0.54, 0.09, 0.3), gelapM, 0, y + l / 2 - 0.02, 0.5, 0.35);
        for (const s of [-1, 1])
          for (const q of [-0.32, 0.32])
            B(p, new T.CylinderGeometry(0.1, 0.1, 0.07, 14), gelapM, 0.29 * s, y + q * l, 0.09, 0, 0, PI / 2);
      }
      return p;
    },
    pl = new T.Group(),
    kdr = { plane: pesawat(), bus: bis(), train: bis(2) },
    bay = new T.Mesh(
      new T.PlaneGeometry(2.6, 2.6),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { o: { value: 0.4 } },
        vertexShader: 'varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:
          'uniform float o;varying vec2 u;void main(){float a=smoothstep(.09,.02,abs(u.x))*smoothstep(.42,.3,abs(u.y)),b=smoothstep(.1,.03,abs(u.y+abs(u.x)*.55-.02))*smoothstep(.42,.32,abs(u.x));gl_FragColor=vec4(0.,.02,.08,max(a,b)*o);}',
      }),
    );
  Object.values(kdr).forEach((k) => pl.add(k));
  gb.add(pl, bay);
  const rg = new T.Mesh(
    new T.RingGeometry(0.86, 1, 56),
    new T.MeshBasicMaterial({ color: '#ffe08a', transparent: true, side: T.DoubleSide, depthWrite: false }),
  );
  gb.add(rg);

  // name labels, plain HTML above the canvas
  const LB = $$('#journey .nm'),
    isiN = (e, i, k) => {
      const a = TRIP[i],
        s = i + '|' + k + S.lang;
      if (e._s === s) return;
      e._s = s;
      e.innerHTML = `<span>${a[4] ? `<img src="img/f/${a[4]}.webp" alt="">` : ''}<b></b></span>`;
      e.querySelector('b').textContent = neg(a[0]);
      e.classList.toggle('kini', k);
    };
  const v1 = new T.Vector3(),
    v2 = new T.Vector3(),
    v3 = new T.Vector3(),
    v5 = new T.Vector3(),
    m1 = new T.Matrix4(),
    q1 = new T.Quaternion(),
    yy = new T.Vector3(0, 1, 0);
  // on phones the picture is as tall as the screen can get, so it never has to be rebuilt when the address bar moves
  let HG = H;
  let dp = Math.min(devicePixelRatio || 1, sentuh ? 1.5 : 1.75),
    rx = 0,
    ry = -107 * RD,
    zz = 5;
  const layarP = (i) => {
    v1.copy(V(TRIP[i], 1)).applyEuler(gb.rotation).project(c);
    return [((v1.x + 1) * W) / 2, ((1 - v1.y) * HG) / 2];
  };
  // k: big label for the current country. Small ones sit on the outer side of the leg (ar), clear of the vehicle.
  const label = (e, i, k, o, ar, ax) => {
    v1.copy(V(TRIP[i], 1)).applyEuler(gb.rotation);
    v2.copy(c.position).sub(v1);
    const dpn = v1.dot(v2) > 0.12;
    v1.project(c);
    const x = ((v1.x + 1) * W) / 2,
      y = ((1 - v1.y) * HG) / 2,
      on = dpn && o > 0.02 && y > 60 && y < H - 60 && x > (W > 760 && W > H ? 330 : 30) && x < W - 30 && !(!k && W <= 760 && y < 165 && x > W * 0.3); // phones: the small ones not under the distance box
    e.style.opacity = on ? o : 0;
    e.style.visibility = on ? '' : 'hidden';
    if (!on) return;
    isiN(e, i, k);
    e.style.transform = `translate(${x + (k ? 0 : ar * ax[0] * 74)}px,${y + (k ? 0 : ar * ax[1] * 32)}px)`;
  };
  let naik = 0.17,
    uL = 0,
    arahU = 1;
  /** Draws every kind of scene once while it is hidden, so nothing has to be prepared on the first look. */
  const panas = async (G) => {
    for (const k of ['plane', 'bus', 'train']) {
      const i = TRIP.findIndex((a, j) => j && a[5] == k) - 1;
      await tenang();
      if (i >= 0 && $('#gl').style.visibility == 'hidden') G.draw({ u: i + 0.5, t: 0, force: true, mx: 0, my: 0, putar: 0, masuk: 1, keluar: 0 });
    }
    if ($('#gl').style.visibility == 'hidden') G.draw({ u: 0, t: 0, force: true, mx: 0, my: 0, putar: 0, masuk: 0, keluar: 0 });
  };
  r.debug.checkShaderErrors = false; // asking for the result would stop everything until the card has answered
  return {
    panas() {
      return panas(this);
    },
    size() {
      HG = sentuh ? Math.max(H, $('#gl').clientHeight) : H;
      r.setPixelRatio(dp);
      r.setSize(W, HG, false);
      layarU.value.set(W, HG);
      tajam.value = 0.7 / dp;
      c.aspect = W / H;
      // free space between the distance box and the card, 70 px kept for the name above the pin
      const a = $('#km'),
        b = $('#jk');
      // on phones the box behind them can be taller than what is visible
      const atasB = b.offsetTop - Math.max(0, b.offsetParent.offsetHeight - H);
      naik = cl(0.5 - (a.offsetTop + a.offsetHeight + 70 + atasB - 14) / 2 / H, -0.05, 0.2);
    },
    slow() {
      if (dp > (sentuh ? 1 : 0.8)) {
        dp = Math.max(dp * 0.82, sentuh ? 1 : 0.8);
        this.size();
      }
    },
    tema(terang) {
      lt.value = +terang;
      hl.material.blending = terang ? T.NormalBlending : T.AdditiveBlending;
    },
    draw(o) {
      if (lt.value !== +!gelapS) this.tema(!gelapS);
      aks.color.set(ACC[S.acc][0]);
      const wd = W > 760 && W > H, // side by side on wide screens, stacked on phones and upright tablets
        i = Math.min(TRIP.length - 2, o.u | 0),
        f = o.u - i,
        k = ss(0.3, 0.9, f),
        A = TRIP[i],
        B = TRIP[i + 1],
        tiba = k > 0.55,
        n = tiba ? i + 1 : i,
        q = o.force ? 1 : 0.16;
      // camera: close to the country while stopped, further away during the trip
      const zt = mix(dekat(i), dekat(i + 1), k) + Math.sin(k * PI) * Math.min(2.1, JR[i + 1] * 1.5),
        zf = wd ? 1 : 1.3;
      zz = o.force ? zt : zz + (zt - zz) * 0.14;
      c.position.z = mix(7.7, 1 + (zz - 1) * zf, o.masuk) + o.keluar * 3;
      const dkt = (c.position.z - 1) / 3.75,
        lo = mix(A[1], B[1], k),
        la = mix(A[2], B[2], k) + Math.sin(k * PI) * JR[i + 1] * 5,
        gy = Math.min(1, dkt);
      ry += (-lo * RD + o.putar * gy + o.mx * 0.08 * gy - ry) * q;
      rx += (la * RD + o.my * 0.06 * gy - rx) * q;
      gb.rotation.set(rx, ry, 0);
      eU.t.value = o.t;
      const [fx, fy, fz] = ll(lo, la);
      eU.f.value.set(fz, fy, -fx);
      eU.dkt.value = o.masuk;
      garisM.uniforms.padat.value = 0.62 * ss(0.75, 1, o.masuk);
      // highlighted country fades out on departure and in on arrival
      if (o.u !== uL) arahU = o.u < uL ? -1 : 1;
      uL = o.u;
      topeng(n, n + arahU, k < 0.01 || k > 0.99);
      eU.mo.value = NGR ? (tiba ? ss(0.62, 0.95, k) : 1 - ss(0.06, 0.45, k)) * ss(0.7, 1, o.masuk) * (1 - o.keluar) : 0;
      batasM.forEach((m) => (m.uniforms.padat.value = eU.mo.value));
      // while the title is on screen the Earth rises below it like a horizon
      c.setViewOffset(W, H, -(wd ? 0.16 * o.masuk : 0) * W, ((wd ? 0 : naik * o.masuk) - (1 - o.masuk) * 0.62) * H, W, HG);
      c.updateMatrixWorld();
      arc.forEach((a, j) => {
        const z = j < i ? 1 : j === i ? k : 0;
        a.e.forEach((e, q) => {
          e.visible = z > 0;
          e.material = (j === i ? apK : apL)[q];
        });
      });
      apK.forEach((m) => (m.uniforms.maju.value = k));
      const uk = cl(dkt * 1.25, 0.35, 1.25);
      mk.forEach((m, j) => {
        m.visible = j <= i || (j == i + 1 && k > 0.96);
        m.scale.setScalar(uk * (j === n ? 1.25 : 0.8));
      });
      const jalan = k > 0.004 && k < 0.996;
      pl.visible = bay.visible = jalan;
      if (jalan) {
        const kd = B[5],
          ud = kd == 'plane';
        arc[i].cv.getPoint(k, pl.position);
        arc[i].cv.getTangent(k, v1).normalize();
        v2.copy(pl.position).normalize();
        v3.crossVectors(v1, v2).normalize();
        v5.crossVectors(v3, v1);
        pl.quaternion.setFromRotationMatrix(m1.makeBasis(v3, v1, v5));
        // a constant lean shows the side of the vehicle, planes also sway a little
        pl.quaternion.multiply(q1.setFromAxisAngle(yy, ud ? -0.2 + Math.sin(o.t * 1.3) * 0.1 : v3.x < 0 ? 0.55 : -0.55));
        const s =
          Math.min(ud ? 0.09 : 0.05, (ud ? 0.014 : 0.022) + JR[i + 1] * (ud ? 0.5 : 0.28)) *
          cl(dkt * 1.45, 0.6, 1.5) *
          (wd ? 1 : 0.55) * // smaller on phones, where the map itself is small
          ss(0, 0.07, k) *
          ss(1, 0.93, k);
        pl.scale.setScalar(Math.max(0.0001, s));
        for (const x in kdr) kdr[x].visible = x == kd;
        const tg = pl.position.length() - 1;
        bay.position.copy(v2).multiplyScalar(1.0016);
        v5.crossVectors(v2, v3);
        bay.quaternion.setFromRotationMatrix(m1.makeBasis(v3, v5, v2));
        bay.scale.setScalar(Math.max(0.0001, s * (1 + tg * 0.8)));
        bay.visible = ud;
        bay.material.uniforms.o.value = 0.5 * (1 - Math.min(0.7, tg * 2.4));
      }
      rg.position.copy(V(TRIP[n], 1.0025));
      rg.lookAt(v2.copy(rg.position).applyEuler(gb.rotation).multiplyScalar(2));
      const w = (o.t * 0.7) % 1;
      rg.scale.setScalar((0.012 + w * 0.05) * uk);
      rg.material.opacity = (1 - w) * 0.95 * eU.mo.value;
      const lm = ss(0.85, 1, o.masuk) * (1 - ss(0, 0.3, o.keluar));
      const pa = layarP(i),
        pb = layarP(i + 1),
        pj = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) || 1,
        ax = [(pb[0] - pa[0]) / pj, (pb[1] - pa[1]) / pj];
      label(LB[0], i, k < 0.14, lm * (1 - ss(0.75, 0.97, k)), -1, ax);
      label(LB[1], i + 1, k > 0.84, lm * ss(0.03, 0.2, k), 1, ax);
      r.render(sc, c);
    },
  };
};
