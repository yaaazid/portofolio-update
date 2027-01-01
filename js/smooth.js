/* Finds out before the page opens whether this computer can draw the project stage in 3D */
/** Waits until the graphics card has really finished, without holding up the page. */
const tuntas = async (g, maks = 1500) => {
  if (!g.fenceSync) return;
  const s = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0),
    a = performance.now();
  g.flush();
  while (g.clientWaitSync(s, 0, 0) == g.TIMEOUT_EXPIRED && performance.now() - a < maks) await new Promise((ok) => setTimeout(ok));
  g.deleteSync(s);
};
/** True without a graphics card, with one imitated by the processor, or when a quick test (under 0.2 s) is too slow. */
const lemahGL = async () => {
  try {
    const k = document.createElement('canvas');
    k.width = k.height = 1024;
    const g = k.getContext('webgl2');
    if (!g) return true;
    const e = g.getExtension('WEBGL_debug_renderer_info'),
      n = e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '';
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)) return true;
    const P = g.createProgram();
    [
      [g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],
      [g.FRAGMENT_SHADER, 'precision highp float;uniform float s;void main(){vec3 v=vec3(gl_FragCoord.xy*.01,s);for(int i=0;i<56;i++)v=abs(v.yzx*1.31-vec3(.7,.4,.9)*dot(v,vec3(.31,.27,.19)))+.001;gl_FragColor=vec4(fract(v),1.);}'],
    ].forEach(([t, s]) => {
      const h = g.createShader(t);
      g.shaderSource(h, s);
      g.compileShader(h);
      g.attachShader(P, h);
    });
    g.linkProgram(P);
    g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const a = g.getAttribLocation(P, 'a'),
      u = g.getUniformLocation(P, 's');
    g.enableVertexAttribArray(a);
    g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    let t = 1e4;
    for (let i = 0; i < 4; i++) {
      const m = performance.now();
      g.uniform1f(u, i);
      g.drawArrays(g.TRIANGLES, 0, 3);
      await tuntas(g, 400);
      t = Math.min(t, performance.now() - m);
      if (t < 20) break;
    }
    g.getExtension('WEBGL_lose_context')?.loseContext();
    return t > 55;
  } catch {
    return true;
  }
};
const ujiKuat = async () => {
  if (S.fx == 'full' || window.__kuat || !(await lemahGL())) return;
  lemah = true;
  pakai();
};
