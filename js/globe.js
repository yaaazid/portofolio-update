/* three.js globe with the travel route */
const RD = PI / 180,
  ll = (lo, la, r = 1) => [Math.cos(la * RD) * Math.sin(lo * RD) * r, Math.sin(la * RD) * r, Math.cos(la * RD) * Math.cos(lo * RD) * r],
  JR = TRIP.map((a, i) => {
    if (!i) return 0;
    const p = ll(a[1], a[2]),
      q = ll(TRIP[i - 1][1], TRIP[i - 1][2]);
    return Math.acos(cl(p[0] * q[0] + p[1] * q[1] + p[2] * q[2], -1, 1));
  }),
  KM = JR.reduce((a, v) => (a.push((a.at(-1) || 0) + v * 6371), a), []);
let G3 = null;
const bola = () => {
  const T = THREE,
    r = new T.WebGLRenderer({ canvas: $('#gl'), alpha: true, antialias: true }),
    sc = new T.Scene(),
    c = new T.PerspectiveCamera(30, 1, 0.1, 40),
    gb = new T.Group();
  sc.add(gb);
  let n = 0;
  const P = [];
  DOTS.split(',').forEach((d) => {
    n += parseInt(d, 36);
    const y = 1 - (2 * (n + 0.5)) / 15000,
      q = Math.sqrt(1 - y * y),
      lo = (((n * 137.50776) % 360) - 180) * RD;
    P.push(q * Math.sin(lo), y, q * Math.cos(lo));
  });
  const pg = new T.BufferGeometry();
  pg.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  const lt = { value: 0 }, // 1 in the light theme
    pU = { lt, s: { value: 1 }, t: { value: 0 }, f: { value: new T.Vector3() } },
    pm = new T.ShaderMaterial({
      uniforms: pU,
      transparent: true,
      depthWrite: false,
      vertexShader:
        'uniform float s,t;uniform vec3 f;varying float a,k;void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 N=normalize(mat3(modelMatrix)*position);float d=distance(position,f);k=exp(-d*d*26.);float w2=exp(-pow((d-fract(t*.35)*.7)*16.,2.))*(1.-fract(t*.35));a=smoothstep(-.12,.55,dot(N,normalize(cameraPosition-w.xyz)));vec4 v=viewMatrix*w;gl_Position=projectionMatrix*v;gl_PointSize=s*(1.25+k*.6+w2*.8)/-v.z;k=max(k,w2*.8);}',
      fragmentShader:
        'uniform float lt;varying float a,k;void main(){float d=length(gl_PointCoord-.5);vec3 c=mix(mix(vec3(.5,.64,1.),vec3(.16,.34,.8),lt),mix(vec3(1.,.98,.9),vec3(.02,.12,.5),lt),k);gl_FragColor=vec4(c,smoothstep(.5,.34,d)*a*(.85+k*.15));}',
    });
  gb.add(new T.Points(pg, pm));
  const at = new T.Mesh(
    new T.SphereGeometry(1, 64, 48),
    new T.ShaderMaterial({
      uniforms: { lt },
      transparent: true,
      depthWrite: true,
      vertexShader:
        'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position*.985,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
      fragmentShader:
        'uniform float lt;varying vec3 n,v;void main(){float f=1.-max(dot(n,v),0.);float s=pow(max(dot(n,normalize(vec3(-.5,.65,.7))),0.),22.);vec3 c=mix(mix(vec3(.03,.06,.2),vec3(.95,.97,1.),lt),mix(vec3(.3,.48,1.),vec3(.42,.6,1.),lt),pow(f,2.4));gl_FragColor=vec4(c+vec3(.8,.88,1.)*(s*.35+pow(f,7.)*.9*(1.-lt)),mix(.62,.8,lt)+mix(.38,.2,lt)*pow(f,1.5));}',
    }),
  );
  at.renderOrder = -1;
  sc.add(at);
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
  const am = new T.MeshBasicMaterial({ color: '#ffffff' }),
    ap = new T.MeshBasicMaterial({ color: '#8fb0ff', transparent: true, opacity: 0.6 }),
    V = (a) => new T.Vector3(...ll(a[1], a[2], 1.003)),
    mk = TRIP.map((a) => {
      const m = new T.Mesh(new T.SphereGeometry(0.0105, 12, 10), am);
      m.position.copy(V(a));
      gb.add(m);
      return m;
    }),
    arc = TRIP.slice(1).map((b, i) => {
      const p = V(TRIP[i]),
        q = V(b),
        h = 1 + Math.min(0.55, JR[i + 1] * 0.36) + 0.012,
        m = p.clone().add(q).normalize();
      const cv = new T.CubicBezierCurve3(
          p,
          p
            .clone()
            .lerp(m, 0.5)
            .normalize()
            .multiplyScalar(h * 1.02),
          q
            .clone()
            .lerp(m, 0.5)
            .normalize()
            .multiplyScalar(h * 1.02),
          q,
        ),
        g = new T.TubeGeometry(cv, 56, 0.0036, 6),
        e = new T.Mesh(g, ap);
      gb.add(e);
      return { e, cv, n: g.index.count };
    });
  const pl = new T.Mesh(new T.ConeGeometry(0.014, 0.05, 8), new T.MeshBasicMaterial({ color: '#ffce4a' }));
  gb.add(pl);
  const rg = new T.Mesh(
    new T.RingGeometry(0.9, 1, 48),
    new T.MeshBasicMaterial({ color: '#fff', transparent: true, side: T.DoubleSide, depthWrite: false }),
  );
  gb.add(rg);
  const up = new T.Vector3(0, 1, 0),
    v1 = new T.Vector3(),
    q1 = new T.Quaternion();
  let dp = Math.min(devicePixelRatio || 1, 1.5),
    rx = 0,
    ry = -107 * RD;
  return {
    size() {
      r.setPixelRatio(dp);
      r.setSize(W, H, false);
      c.aspect = W / H;
      pU.s.value = H * dp * 0.0125 * (W < 760 ? 0.8 : 1);
    },
    slow() {
      if (dp > 0.8) {
        dp *= 0.82;
        this.size();
      }
    },
    tema(terang) {
      lt.value = +terang;
      hl.material.blending = terang ? T.NormalBlending : T.AdditiveBlending;
      am.color.set(terang ? '#0b3aa8' : '#ffffff');
      ap.color.set(terang ? '#2a5ce0' : '#8fb0ff');
      ap.opacity = terang ? 0.85 : 0.6;
      pl.material.color.set(terang ? '#e06a00' : '#ffce4a');
      rg.material.color.set(terang ? '#1f55e0' : '#ffffff');
    },
    draw(o) {
      if (lt.value !== +!gelapS) this.tema(!gelapS);
      const wd = W > 760,
        i = Math.min(TRIP.length - 2, o.u | 0),
        f = o.u - i,
        k = ss(0.3, 0.9, f),
        A = TRIP[i],
        B = TRIP[i + 1];
      let dl = B[1] - A[1];
      const lo = A[1] + dl * k,
        la = mix(A[2], B[2], k) + Math.sin(k * PI) * JR[i + 1] * 5,
        ty2 = -lo * RD + o.putar + o.mx * 0.08,
        tx2 = la * RD * 0.9 + o.my * 0.06,
        q = o.force ? 1 : 0.16;
      ry += (ty2 - ry) * q;
      rx += (tx2 - rx) * q;
      gb.rotation.set(rx, ry, 0);
      pU.t.value = o.t;
      pU.f.value.set(...ll(k > 0.5 ? B[1] : A[1], k > 0.5 ? B[2] : A[2]));
      const dekat = mix(6.2, 4.75 + Math.min(1.5, Math.max(JR[i + 1], 0.05) * 1.1) * Math.sin(k * PI), o.masuk);
      c.position.z = dekat * (wd ? 1 : 1.42) + (1 - o.masuk) * 1.5 + o.keluar * 3;
      c.setViewOffset(W, H, -(wd ? 0.16 * o.masuk : 0) * W, (wd ? 0 : 0.17 * o.masuk) * H, W, H);
      arc.forEach((a, j) => {
        const z = j < i ? 1 : j === i ? k : 0;
        a.e.visible = z > 0;
        a.e.geometry.setDrawRange(0, Math.floor((a.n * z) / 6) * 6);
      });
      mk.forEach((m, j) => m.scale.setScalar(j <= i || (j == i + 1 && k > 0.96) ? 1 : 0.45));
      const pv = k > 0.01 && k < 0.99;
      pl.visible = pv;
      if (pv) {
        arc[i].cv.getPoint(k, pl.position);
        arc[i].cv.getTangent(k, v1);
        pl.quaternion.copy(q1.setFromUnitVectors(up, v1.normalize()));
      }
      const cur = k > 0.5 ? B : A;
      rg.position.copy(V(cur));
      rg.lookAt(rg.position.clone().multiplyScalar(2));
      const w = (o.t * 0.9) % 1;
      rg.scale.setScalar(0.012 + w * 0.06);
      rg.material.opacity = (1 - w) * 0.9;
      r.render(sc, c);
    },
  };
};
