/* Malas hero: a glossy strawberry-jam stream pouring behind the jar into a pool.
   The stream bends toward the cursor; the jar tilts toward it (site.js reads window.jamMouse). */
(() => {
  const canvas = document.getElementById('jam');
  const jar = document.getElementById('jar');
  const hero = document.querySelector('.hero');
  if (!canvas || !jar) return;
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: true, alpha: true });
  if (!gl) { document.documentElement.classList.add('no-gl'); return; }

  const vs = `#version 300 es
  in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

  const fs = `#version 300 es
  precision highp float;
  uniform vec2 uRes; uniform float uTime; uniform float uS;
  uniform vec2 uP0, uP1, uP2; uniform vec3 uPool;
  out vec4 o;
  float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
  vec2 bez(float t){ return mix(mix(uP0,uP1,t),mix(uP1,uP2,t),t); }
  float field(vec2 p, out float s){
    float best=1e9; s=0.; vec2 prev=bez(0.);
    for(int i=1;i<=28;i++){
      float t=float(i)/28.; vec2 cur=bez(t); vec2 pa=p-prev, ba=cur-prev;
      float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); float d=length(pa-ba*h);
      if(d<best){ best=d; s=(float(i-1)+h)/28.; } prev=cur;
    }
    float w = mix(30.,15.,smoothstep(0.,.9,s))*uS;
    w *= 1. + .14*sin(s*26.-uTime*6.5) + .06*sin(s*63.-uTime*10.3);
    float d = best - w;
    // drops that break off the stream and fall
    for(int k=0;k<5;k++){
      float fk=float(k); float ph=fract(uTime*.28 + fk*.211);
      vec2 c = bez(clamp(ph*1.05,0.,1.)) + vec2(sin(fk*2.7+1.3)*(10.+40.*ph)*uS, -8.*uS);
      float r = (5.+mod(fk*3.,7.))*uS*(1.-.35*ph);
      d = smin(d, length(p-c)-r, 16.*uS);
    }
    // the pool around the jar base
    vec2 q = p-uPool.xy; float a = atan(q.y*3.,q.x);
    float rr = uPool.z*(1.+.035*sin(a*5.+uTime*1.7)+.02*sin(a*9.-uTime*2.3));
    q.y *= 3.4;
    float dp = length(q)-rr;
    // the splash where the stream lands
    vec2 sp = p-(uP2+vec2(0.,6.*uS)); sp.y*=1.6;
    dp = smin(dp, length(sp)-(26.+6.*sin(uTime*5.))*uS, 30.*uS);
    return smin(d, dp, 34.*uS);
  }
  void main(){
    vec2 p = gl_FragCoord.xy; p.y = uRes.y - p.y;
    float s; float d = field(p, s);
    float aa = 1.25;
    float a = 1. - smoothstep(-aa, aa, d);
    // soft contact shadow on the cream ground
    vec2 ps = p - vec2(-10.,-14.)*uS; float s2; float ds = field(ps, s2);
    float sh = (1.-smoothstep(-4.*uS, 26.*uS, ds)) * .16 * smoothstep(-40.*uS, 160.*uS, p.y - uP0.y);
    if(a <= 0.001){ o = vec4(vec3(.35,.05,.1)*sh, sh); return; }
    float depth = clamp(-d/(20.*uS),0.,1.);
    float h = sqrt(1.-(1.-depth)*(1.-depth));
    vec3 n = normalize(vec3(-dFdx(h)*14.*uS, dFdy(h)*14.*uS, 1.));
    vec3 L = normalize(vec3(-.45,-.55,.75)); // light from top-left (screen space, y down)
    float dif = .55 + .45*max(dot(n,L),0.);
    vec3 R = reflect(-L, n);
    float spec = pow(max(R.z,0.), 38.);
    float streak = .65 + .35*sin(s*38. - uTime*8.);
    vec3 deep = vec3(.42,.02,.08), mid = vec3(.80,.07,.17), lite = vec3(1.,.33,.40);
    vec3 col = mix(deep, mid, h);
    col = mix(col, lite, pow(1.-h,3.)*.35);          // thin edges glow (light passing through)
    col *= dif;
    col += vec3(1.,.93,.92)*spec*.95*streak;
    col += vec3(1.,.8,.82)*pow(max(dot(n,normalize(vec3(.6,-.2,.5))),0.),60.)*.35; // rim
    // fade the stream in at the very top so it never starts with a hard edge
    float top = smoothstep(-40.*uS, 120.*uS, p.y - uP0.y);
    a *= mix(1., top, step(s,.25));
    o = vec4(col*a, a) + vec4(vec3(.35,.05,.1)*sh, sh)*(1.-a);
  }`;

  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (e) { console.warn('[jam]', e); document.documentElement.classList.add('no-gl'); return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n);
  const uRes = U('uRes'), uTime = U('uTime'), uS = U('uS'), uP0 = U('uP0'), uP1 = U('uP1'), uP2 = U('uP2'), uPool = U('uPool');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = window.jamMouse = { x: 0, y: 0, tx: 0, ty: 0 }; // -1..1, eased
  let dpr = 1, W = 0, H = 0, visible = true, raf = 0;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.75);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  addEventListener('resize', resize); resize();

  // stream top wanders with the cursor and a slow sway; the mid point lags behind (that's the bend)
  let topX = null, midX = null;
  const t0 = performance.now();
  const frame = now => {
    raf = 0;
    const t = reduce ? 4.2 : (now - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06;
    const hr = canvas.getBoundingClientRect();
    const jr = jar.getBoundingClientRect();
    const S = Math.max(.55, Math.min(H / 900, W / 1440) ) ;
    const cx = jr.left - hr.left + jr.width * .5;
    const mouthY = jr.top - hr.top + jr.height * .34;   // ends behind the jar
    const baseY = jr.top - hr.top + jr.height * .9;
    const sway = Math.sin(t * .7) * 26 * S;
    const wantTop = cx + mouse.x * 240 * S + sway;
    topX = topX == null ? wantTop : topX + (wantTop - topX) * .05;
    const wantMid = cx + mouse.x * 70 * S - sway * .6;
    midX = midX == null ? wantMid : midX + (wantMid - midX) * .03;
    // phones: the jar sits under the text, so the pour starts just above the jar instead of at the top
    const topY = W < 900 ? mouthY - Math.min(150, H * .17) : Math.min(-60 * S, mouthY - H * .9);
    const endX = cx + mouse.x * 10 * S;
    gl.uniform2f(uRes, W * dpr, H * dpr);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uS, S * dpr);
    gl.uniform2f(uP0, topX * dpr, topY * dpr);
    gl.uniform2f(uP1, midX * dpr, (topY + (mouthY - topY) * .55) * dpr);
    gl.uniform2f(uP2, endX * dpr, mouthY * dpr);
    gl.uniform3f(uPool, cx * dpr, baseY * dpr, jr.width * .5 * dpr);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduce && visible) raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }).observe(hero);
  // wait for the jar image so its box is real
  const start = () => { raf = requestAnimationFrame(frame); if (reduce) setTimeout(() => requestAnimationFrame(frame), 1600); };
  jar.complete ? start() : jar.addEventListener('load', start);
  window.jamRedraw = () => { if (!raf) raf = requestAnimationFrame(frame); };
})();
