/* WebGL wallpaper and the colour palettes */
let BG = null;
const latar = () => {
  const cv = $('#bg'),
    g = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!g) return null;
  const p = g.createProgram();
  [
    [g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}'],
    [
      g.FRAGMENT_SHADER,
      `precision highp float;varying vec2 u;uniform vec3 c0,c1,c2,c3;uniform float t,sc,as,md;
float F(vec2 p){if(md>.5&&md<1.5){float y=p.y*1.5+sin(p.x*.8+t*.5)*.55+sin(p.x*1.7-t*.3)*.16;return sin(y*2.2)+.35*sin(y*5.);}if(md>1.5)return sin(p.x*.8+t*.4)*1.1+cos(p.y*1.05-t*.3+p.x*.4)*1.1;for(float i=1.;i<4.;i++)p+=.6/i*vec2(sin(i*1.25*p.y+t*.33+i*1.7),cos(i*1.1*p.x-t*.27+i*2.3));return sin(p.x*1.05)+cos(p.y*1.15);}
void main(){vec2 p=vec2((u.x-.5)*as,u.y-.5)*2.+vec2(0.,-sc);float e=.02,f=F(p);vec2 d=vec2(F(p+vec2(e,0.))-f,F(p+vec2(0.,e))-f)/e;vec3 n=normalize(vec3(-d*.4,1.));float x=.5+.5*n.x,y=.5+.5*n.y;vec3 c=mix(c0,c1,smoothstep(.25,.8,x));c=mix(c,c2,smoothstep(.55,.98,y)*.85);c=mix(c,c3,smoothstep(.55,1.02,1.-y)*.62);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)*.007;gl_FragColor=vec4(c,1.);}`,
    ],
  ].forEach(([k, s]) => {
    const h = g.createShader(k);
    g.shaderSource(h, s);
    g.compileShader(h);
    if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(h));
    g.attachShader(p, h);
  });
  g.linkProgram(p);
  g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const a = g.getAttribLocation(p, 'a');
  g.enableVertexAttribArray(a);
  g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  const U = {};
  ['c0', 'c1', 'c2', 'c3', 't', 'sc', 'as', 'md'].forEach((k) => (U[k] = g.getUniformLocation(p, k)));
  const uk = () => {
    const k = Math.sqrt(90000 / (W * H));
    cv.width = Math.round(W * k);
    cv.height = Math.round(H * k);
    g.viewport(0, 0, cv.width, cv.height);
  };
  uk();
  return {
    uk,
    n: 0,
    gambar(c, t, sc, md) {
      this.n++;
      ['c0', 'c1', 'c2', 'c3'].forEach((k, i) => g.uniform3f(U[k], ...c[i]));
      g.uniform1f(U.t, t);
      g.uniform1f(U.sc, sc);
      g.uniform1f(U.as, W / H);
      g.uniform1f(U.md, md);
      g.drawArrays(g.TRIANGLES, 0, 3);
    },
  };
};
const KUAT = {
    home: [0.13, 0.32, 0.62],
    more: [0.05, 0.13, 0.34],
    teach: [0.09, 0.24, 0.5],
    about: [0.05, 0.13, 0.36],
    stack: [0.08, 0.2, 0.44],
    exp: [0.05, 0.12, 0.32],
    cert: [0.1, 0.26, 0.54],
  },
  PUT = [1, 1, 1],
  HIT = [0.025, 0.028, 0.05];
let PAL = {},
  gelapS = false;
const palet = () => {
  const a = hx(ACC[S.acc][0]);
  PAL = {
    journey: [mx3(HIT, a, 0.07), mx3(HIT, a, 0.3), mx3(a, PUT, 0.05), mx3(HIT, a, 0.02)],
    contact: [mx3(a, HIT, 0.06), mx3(a, PUT, 0.2), mx3(a, PUT, 0.72), mx3(a, HIT, 0.45)],
  };
  for (const k in KUAT) {
    const q = KUAT[k];
    PAL[k] = gelapS
      ? [mx3(HIT, a, q[0] * 0.7), mx3(HIT, a, q[1] * 0.95), mx3(HIT, a, q[2] * 1.25), mx3(HIT, a, 0.01)]
      : [mx3(PUT, a, q[0]), mx3(PUT, a, q[1]), PUT, mx3(PUT, a, q[2])];
  }
};
