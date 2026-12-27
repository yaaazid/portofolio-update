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
let G3 = null;
const bola = () => {
  const T = THREE,
    r = new T.WebGLRenderer({ canvas: $('#gl'), alpha: true, antialias: true }),
    sc = new T.Scene(),
    c = new T.PerspectiveCamera(30, 1, 0.1, 40),
    gb = new T.Group();
  sc.add(gb);
  // Satellite Earth: daylight, city lights, relief, water glint and drifting clouds
  const lt = { value: 0 }, // 1 in the light theme
    eU = {
      lt,
      t: { value: 0 },
      f: { value: new T.Vector3(0, 0, 1) },
      ada: { value: 0 },
      day: { value: null },
      lights: { value: null },
      height: { value: null },
      water: { value: null },
      clouds: { value: null },
    },
    bumi = new T.Mesh(
      new T.SphereGeometry(1, 128, 96),
      new T.ShaderMaterial({
        uniforms: eU,
        vertexShader: `varying vec2 u;varying vec3 o,v;varying mat3 m;
void main(){u=uv;o=normalize(position);vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;m=normalMatrix;gl_Position=projectionMatrix*p;}`,
        fragmentShader: `uniform float lt,t,ada;uniform vec3 f;uniform sampler2D day,lights,height,water,clouds;varying vec2 u;varying vec3 o,v;varying mat3 m;
void main(){vec3 O=normalize(o),V=normalize(v),L=normalize(vec3(-.5,.52,mix(.78,1.05,lt)));
vec3 E=normalize(vec3(-O.z,0.,O.x)+vec3(1e-5)),N0=cross(E,O);vec2 px=vec2(1./2048.,1./1024.);
float h=texture2D(height,u).r,hx=texture2D(height,u+vec2(px.x,0.)).r-h,hy=texture2D(height,u+vec2(0.,px.y)).r-h;
vec3 G=normalize(m*O),N=normalize(m*normalize(O-(E*-hx-N0*-hy)*5.5));
float w=texture2D(water,u).r;N=normalize(mix(N,G,w));
float d=dot(N,L),dg=dot(G,L),siang=smoothstep(-.16,.3,dg);
vec3 c=pow(texture2D(day,u).rgb,vec3(1.75))*1.75;c=mix(c,c*vec3(.72,.98,1.3)+vec3(.0,.012,.045),w);
if(ada<.5)c=vec3(.03,.12,.3);
float ds=distance(O,normalize(f)),jau=smoothstep(.12,.62,ds);
vec2 cu=vec2(u.x+t*.00035,u.y);float aw=texture2D(clouds,cu).r*ada,by=texture2D(clouds,cu+vec2(-.0035,-.0035)).r*ada;
c*=1.-by*.42*mix(.35,1.,jau);
vec3 q=c*(.05+1.18*max(d,0.)+.1*siang);
vec3 H=normalize(L+V);q+=vec3(1.,.93,.8)*pow(max(dot(G,H),0.),70.)*w*.55*siang*(1.-aw);
q=mix(q,vec3(1.)*(.06+1.02*max(dg,0.)),aw*mix(.3,.86,jau)*.92);
vec3 ml=c*mix(.045,.16,lt)+vec3(.004,.009,.024)+vec3(1.,.72,.36)*pow(texture2D(lights,u).r,1.5)*1.7*(1.-aw*.6)*ada;
q=mix(ml,q,siang);
q+=vec3(1.,.42,.16)*smoothstep(.0,.12,dg+.1)*smoothstep(.3,.08,dg)*.05;
float fr=1.-max(dot(G,V),0.);q+=vec3(.22,.5,1.)*pow(fr,2.6)*(.12+.95*smoothstep(-.25,.5,dg));
q=q/(1.+q*.22);gl_FragColor=vec4(pow(q,vec3(.4545)),1.);}`,
      }),
    );
  bumi.rotation.y = -PI / 2; // texture longitude 0 faces the same way as ll(0, 0)
  gb.add(bumi);
  const muatB = () => {
    const L = new T.TextureLoader(),
      A = ['day', 'lights', 'height', 'water', 'clouds'];
    Promise.all(A.map((k) => L.loadAsync(`img/earth/${k == 'day' && Math.min(W, H) < 600 ? 'day-small' : k}.webp`)))
      .then((x) => {
        x.forEach((q, i) => {
          q.wrapS = T.RepeatWrapping;
          q.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy());
          eU[A[i]].value = q;
          r.initTexture(q);
        });
        eU.ada.value = 1;
        segar();
      })
      .catch((e) => console.warn(e));
  };
  setTimeout(muatB, 1800);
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
    ap = new T.MeshBasicMaterial({ color: '#ffd36b' }),
    V = (a) => new T.Vector3(...ll(a[1], a[2], 1.003)),
    mk = TRIP.map((a) => {
      const m = new T.Mesh(new T.SphereGeometry(0.0098, 14, 12), am);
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
        g = new T.TubeGeometry(cv, 56, 0.0042, 8),
        e = new T.Mesh(g, ap);
      gb.add(e);
      return { e, cv, n: g.index.count };
    });
  // a small plane for flights, a rounded coach for buses and trains, lying flat on the route
  const btk = (P) => new T.Shape(P.map((q) => new T.Vector2(...q))),
    pes = btk([
      [0, 1],
      [0.13, 0.72],
      [0.13, 0.3],
      [0.95, -0.22],
      [0.95, -0.42],
      [0.13, -0.16],
      [0.1, -0.62],
      [0.38, -0.86],
      [0.38, -1],
      [0, -0.9],
      [-0.38, -1],
      [-0.38, -0.86],
      [-0.1, -0.62],
      [-0.13, -0.16],
      [-0.95, -0.42],
      [-0.95, -0.22],
      [-0.13, 0.3],
      [-0.13, 0.72],
    ]),
    bus = new T.Shape(new T.EllipseCurve(0, 0, 0.42, 0.8, 0, PI * 2).getPoints(24)),
    pl = new T.Group(),
    kdr = [pes, bus].map((s) => {
      const q = new T.Group();
      [
        ['#0a1430', 1.32, 0],
        ['#ffffff', 1, 0.05],
      ].forEach(([k, z, y]) => {
        const e = new T.Mesh(new T.ShapeGeometry(s), new T.MeshBasicMaterial({ color: k, side: T.DoubleSide }));
        e.scale.setScalar(z);
        e.position.z = y;
        q.add(e);
      });
      pl.add(q);
      return q;
    });
  pl.scale.setScalar(0.036);
  gb.add(pl);
  const rg = new T.Mesh(
    new T.RingGeometry(0.9, 1, 48),
    new T.MeshBasicMaterial({ color: '#fff', transparent: true, side: T.DoubleSide, depthWrite: false }),
  );
  gb.add(rg);
  const v1 = new T.Vector3(),
    v2 = new T.Vector3(),
    v3 = new T.Vector3(),
    m1 = new T.Matrix4();
  let dp = Math.min(devicePixelRatio || 1, 1.5),
    rx = 0,
    ry = -107 * RD;
  return {
    size() {
      r.setPixelRatio(dp);
      r.setSize(W, H, false);
      c.aspect = W / H;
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
      eU.t.value = o.t;
      const [fx, fy, fz] = ll(k > 0.5 ? B[1] : A[1], k > 0.5 ? B[2] : A[2]);
      eU.f.value.set(fz, fy, -fx);
      const dekat = mix(6.2, 4.75 + Math.min(1.5, Math.max(JR[i + 1], 0.05) * 1.1) * Math.sin(k * PI), o.masuk);
      c.position.z = dekat * (wd ? 1 : 1.42) + (1 - o.masuk) * 1.5 + o.keluar * 3;
      // while the title is on screen the Earth rises below it like a horizon
      c.setViewOffset(W, H, -(wd ? 0.16 * o.masuk : 0) * W, ((wd ? 0 : 0.17 * o.masuk) - (1 - o.masuk) * 0.62) * H, W, H);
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
        v2.copy(pl.position).normalize();
        v3.crossVectors(v1.normalize(), v2).normalize();
        pl.quaternion.setFromRotationMatrix(m1.makeBasis(v3, v2.clone().cross(v3), v2));
        kdr[0].visible = B[5] == 'plane';
        kdr[1].visible = !kdr[0].visible;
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
