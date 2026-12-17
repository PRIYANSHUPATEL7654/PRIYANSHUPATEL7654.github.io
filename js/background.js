/* =========================================================
   Cinematic "video" background — a WebGL fragment shader.
   Looks like a looping video, but weighs ~3 KB, needs no
   video file, and adapts to the light/dark theme.
   Exposes window.BG = { play, pause, isPaused, setTheme }
   ========================================================= */
(function () {
  const canvas = document.getElementById('bg-canvas');
  const wrap = canvas && canvas.parentElement;
  const api = { play() {}, pause() {}, isPaused: () => true, setTheme() {} };
  window.BG = api;
  if (!canvas) return;

  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) { wrap.classList.add('no-webgl'); return; }

  const vert = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const frag = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uLight; uniform float uScroll;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y);
}
float fbm(vec2 p){ float v=0., a=.5; mat2 m=mat2(1.6,1.2,-1.2,1.6); for(int i=0;i<5;i++){ v+=a*noise(p); p=m*p; a*=.5; } return v; }

void main(){
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = (gl_FragCoord.xy - .5*uRes.xy) / uRes.y;
  float t = uTime * .045;
  p += uMouse * .06;
  p.y += uScroll * .25;

  // domain-warped flow field -> silky moving aurora
  vec2 q = vec2(fbm(p*1.4 + vec2(0., t)), fbm(p*1.4 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p*1.6 + 3.*q + vec2(1.7, 9.2) + .6*t), fbm(p*1.6 + 3.*q + vec2(8.3, 2.8) - .5*t));
  float f = fbm(p*1.2 + 2.6*r);

  // flowing light ribbons
  float band = sin((p.x*1.6 + p.y*2.4) + f*6.0 - uTime*.25);
  float ribbon = smoothstep(.82, 1., band) * .55 + smoothstep(.95, 1., band) * .6;

  vec3 deep   = mix(vec3(.016,.027,.06),  vec3(.93,.95,.99), uLight);
  vec3 blue   = mix(vec3(.12,.32,.95),    vec3(.45,.62,1.),  uLight);
  vec3 cyan   = mix(vec3(.05,.72,.85),    vec3(.45,.85,.92), uLight);
  vec3 violet = mix(vec3(.45,.22,.9),     vec3(.72,.6,.98),  uLight);

  vec3 col = deep;
  col = mix(col, blue,   smoothstep(.35, .95, f) * .85);
  col = mix(col, violet, smoothstep(.45, 1.0, length(q)) * .55);
  col = mix(col, cyan,   smoothstep(.55, 1.0, r.x) * .45);
  col += ribbon * mix(vec3(.25,.55,1.), vec3(.3,.5,.9), uLight) * (.35 + .65*f);

  // keep the left/text side calmer and darker (dark theme), fade at edges
  float vign = smoothstep(1.25, .25, length(p*vec2(.9,1.1)));
  col = mix(deep, col, mix(.35, 1., vign) * mix(.85, .55, uLight));

  // cinematic film grain + subtle scanline = "video" feel
  float grain = hash(gl_FragCoord.xy + fract(uTime)*100.) - .5;
  col += grain * mix(.045, .03, uLight);
  col *= 1. - .03 * sin(gl_FragCoord.y * 1.5);

  gl_FragColor = vec4(col, 1.);
}`;

  function sh(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  const vs = sh(gl.VERTEX_SHADER, vert), fs = sh(gl.FRAGMENT_SHADER, frag);
  if (!vs || !fs) { wrap.classList.add('no-webgl'); return; }
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { wrap.classList.add('no-webgl'); return; }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = n => gl.getUniformLocation(prog, n);
  const uRes = U('uRes'), uTime = U('uTime'), uMouse = U('uMouse'), uLight = U('uLight'), uScroll = U('uScroll');

  // Render at reduced resolution: the image is soft anyway and this keeps laptops/phones cool.
  const SCALE = window.innerWidth < 700 ? 0.4 : 0.55;
  function resize() {
    canvas.width = Math.max(1, Math.floor(innerWidth * SCALE));
    canvas.height = Math.max(1, Math.floor(innerHeight * SCALE));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    if (paused) frame(0, true);
  }

  let mouse = [0, 0], target = [0, 0], light = 0, lightTarget = 0, scroll = 0;
  let time = 8, last = performance.now(), raf = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduce.matches;

  addEventListener('pointermove', e => { target = [e.clientX / innerWidth - .5, .5 - e.clientY / innerHeight]; }, { passive: true });
  addEventListener('scroll', () => { scroll = Math.min(1, scrollY / (innerHeight * 3)); }, { passive: true });

  function frame(now, once) {
    const dt = Math.min(.05, ((now || performance.now()) - last) / 1000);
    last = now || performance.now();
    if (!paused) time += dt;
    mouse[0] += (target[0] - mouse[0]) * .04; mouse[1] += (target[1] - mouse[1]) * .04;
    light += (lightTarget - light) * (once ? 1 : .08);
    gl.uniform1f(uTime, time); gl.uniform2f(uMouse, mouse[0], mouse[1]);
    gl.uniform1f(uLight, light); gl.uniform1f(uScroll, scroll);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    if (!once && !paused) raf = requestAnimationFrame(frame);
  }

  api.play = () => { if (!paused) return; paused = false; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
  api.pause = () => { paused = true; cancelAnimationFrame(raf); frame(performance.now(), true); };
  api.isPaused = () => paused;
  api.setTheme = isLight => { lightTarget = isLight ? 1 : 0; if (paused) { light = lightTarget; frame(performance.now(), true); } };

  // Save battery: stop when the tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else if (!paused) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });

  lightTarget = light = document.documentElement.dataset.theme === 'light' ? 1 : 0;
  addEventListener('resize', resize);
  resize();
  if (paused) frame(performance.now(), true); else raf = requestAnimationFrame(frame);
})();
