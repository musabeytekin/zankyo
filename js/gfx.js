// ───────── ZANKYŌ · graphics: canvases, WebGL post, camera, particles ─────────
const H = 720; let W = 1280, RS = 1;
const view = $('view');
const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const sceneCv = mkCanvas(1280, 720), glowCv = mkCanvas(1280, 720), snapCv = mkCanvas(1280, 720);
const C = sceneCv.getContext('2d', { alpha: false }), L = glowCv.getContext('2d', { alpha: false }), SN = snapCv.getContext('2d', { alpha: false });

const post = { ca: 0, sat: 1, vig: 1, flash: 0, fr: 1, fg: 1, fb: 1, haze: 0, rb: 0, trans: 1, red: 0, dark: 0, box: 0, ray: 0, shocks: [] };
const GLX = {
  gl: null,
  init() {
    const gl = view.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) { this.c2 = view.getContext('2d'); return; }
    this.gl = gl; const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    const prog = fs => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, 'precision highp float;varying vec2 v;' + fs]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p, u }; };
    this.blur = prog(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;
      c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`);
    // light shafts: smear the bright sky away from the sun or moon, so silhouettes cast shadow through it
    this.shaft = prog(`uniform sampler2D t;uniform vec2 o;void main(){vec3 c=vec3(0.);vec2 u=v,d=(o-v)/22.;float w=1.;for(int i=0;i<22;i++){c+=max(texture2D(t,u).rgb-.58,0.)*w;u+=d;w*=.93;}gl_FragColor=vec4(c*.1,1.);}`);
    this.comp = prog(`uniform sampler2D S,G,B1,B2,P,Y;uniform vec2 R;uniform float ray,T,ca,sat,vig,flash,haze,rb,trans,red,dark,box;uniform vec3 fc,tint;uniform vec4 sh[4];
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*n(p);p=p*2.03+7.1;a*=.5;}return r;}
      vec3 smp(vec2 u){return texture2D(S,u).rgb+texture2D(G,u).rgb;}
      void main(){vec2 u=v,asp=vec2(R.x/R.y,1.);
        for(int i=0;i<4;i++){vec4 s=sh[i];if(s.w>.0005){vec2 d=(u-s.xy)*asp;float r=length(d),x=(r-s.z)/(.05+s.z*.25);if(abs(x)<1.)u-=d/max(r,.001)/asp*s.w*x*(1.-x*x)*2.6;}}
        if(haze>0.)u+=vec2(sin(u.y*70.+T*6.)+sin(u.y*31.-T*4.),0.)*haze*.0011*(1.-v.y);
        vec2 q=u-.5;vec3 c;
        if(rb>.003){c=vec3(0.);for(int i=0;i<10;i++){float k=1.-rb*float(i)*.02;c+=vec3(smp(.5+q*k*(1.+ca*.02)).r,smp(.5+q*k).g,smp(.5+q*k*(1.-ca*.02)).b);}c*=.1;}
        else{vec2 o=q*(.0012+ca*.022);c=vec3(smp(u+o).r,smp(u).g,smp(u-o).b);}
        c+=texture2D(B1,u).rgb*.85+texture2D(B2,u).rgb*1.05;if(ray>.01)c+=texture2D(Y,u).rgb*ray;
        float l=dot(c,vec3(.3,.59,.11));float rd=smoothstep(.12,.45,c.r-max(c.g,c.b))*red;c=mix(vec3(l),c,max(sat,rd));c*=mix(1.,.52+rd*.8,dark);
        c*=tint;c=c*(1.+c*.22)/(1.+c*.24);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.32);
        float vg=smoothstep(1.25,.35,length(q*vec2(1.25,1.15))*vig);c*=mix(.3,1.,vg);
        c=mix(c,fc,flash);
        float pg=fbm(v*R*.012);c*=.965+pg*.07;c+=(h(v*R+fract(T)*91.)-.5)*.035;if(box>.002)c*=smoothstep(box-.0015,box+.0015,min(v.y,1.-v.y));
        if(trans<1.){float m=fbm(v*asp*3.1+vec2(3.,1.))*.75+fbm(v*asp*11.)*.18+(1.-v.x)*.0+v.x*.45;float e=trans*1.75-.18;float k=smoothstep(e-.05,e+.05,m);
          vec3 pv=texture2D(P,v).rgb;float ink=smoothstep(.22,.0,abs(m-e-.06));vec3 o=mix(c,pv,k);o=mix(o,vec3(.015,.01,.012),ink);o+=vec3(1.,.28,.08)*smoothstep(.028,.0,abs(m-e+.13))*.55*(1.-trans);c=o;}
        gl_FragColor=vec4(c,1.);}`);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); return t; };
    this.S = tex(); this.G = tex(); this.P = tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, null);
    this.rt = [0, 1, 2, 3, 4].map(() => ({ t: tex(), f: gl.createFramebuffer() }));
    view.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); view.addEventListener('webglcontextrestored', () => location.reload());
    this.size();
  },
  size() {
    const gl = this.gl; if (!gl) return;
    this.rt.forEach((r, i) => { const s = i < 2 || i > 3 ? 4 : 10; r.w = Math.ceil(view.width / s); r.h = Math.ceil(view.height / s); gl.bindTexture(gl.TEXTURE_2D, r.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, r.w, r.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, r.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, r.t, 0); });
  },
  up(t, cv) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, cv); },
  pass(src, dst, dx, dy) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h); gl.bindTexture(gl.TEXTURE_2D, src); gl.uniform2f(this.blur.u.d, dx, dy); gl.drawArrays(gl.TRIANGLES, 0, 3); },
  render(T, tint) {
    const gl = this.gl;
    if (!gl) { const x = this.c2; x.globalCompositeOperation = 'source-over'; x.drawImage(sceneCv, 0, 0); x.globalCompositeOperation = 'lighter'; x.drawImage(glowCv, 0, 0); return; }
    if (this.lost) return;
    gl.activeTexture(gl.TEXTURE0); this.up(this.S, sceneCv); this.up(this.G, glowCv); gl.useProgram(this.blur.p); const [a, b, c, d] = this.rt;
    this.pass(this.G, a, 1.2 / a.w, 0); this.pass(a.t, b, 0, 1.2 / a.h); this.pass(b.t, a, 1.6 / a.w, 0); this.pass(a.t, b, 0, 1.6 / a.h);
    this.pass(b.t, c, 1.5 / c.w, 0); this.pass(c.t, d, 0, 1.5 / c.h); this.pass(d.t, c, 2 / c.w, 0); this.pass(c.t, d, 0, 2 / c.h);
    if (post.ray > .01 && G.stageDef.orb) { const o = G.stageDef.orb, y = this.rt[4], q = this.shaft; gl.useProgram(q.p); gl.uniform1i(q.u.t, 0); gl.uniform2f(q.u.o, o.x - cam.x * .012 / W, 1 - (o.y - (cam.y + 200) * .15) / H); gl.bindFramebuffer(gl.FRAMEBUFFER, y.f); gl.viewport(0, 0, y.w, y.h); gl.bindTexture(gl.TEXTURE_2D, this.S); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, view.width, view.height); const { p, u } = this.comp; gl.useProgram(p);
    [this.S, this.G, b.t, d.t, this.P, this.rt[4].t].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[['S', 'G', 'B1', 'B2', 'P', 'Y'][i]], i); });
    gl.uniform2f(u.R, view.width, view.height); gl.uniform1f(u.T, T % 100); for (const k of ['ca', 'sat', 'vig', 'flash', 'haze', 'rb', 'trans', 'red', 'dark', 'box', 'ray']) gl.uniform1f(u[k], post[k]);
    gl.uniform3f(u.fc, post.fr, post.fg, post.fb); gl.uniform3f(u.tint, ...tint);
    const s = new Float32Array(16); post.shocks.slice(-4).forEach((q, i) => { const [x, y] = toScreen(q.x, q.y); s.set([x / W, 1 - y / H, q.r, q.s], i * 4); }); gl.uniform4fv(u.sh, s); gl.drawArrays(gl.TRIANGLES, 0, 3);
  },
  // freeze the last composited frame, then let the shader dissolve it like wet ink
  snapshot() { SN.drawImage(view, 0, 0, snapCv.width, snapCv.height); if (this.gl) { this.gl.activeTexture(this.gl.TEXTURE0); this.up(this.P, snapCv); } },
};
function resize() {
  const w = innerWidth, h = innerHeight, asp = clamp(w / h, 1.25, 2.3); let ch = h, cw = h * asp; if (cw > w + 1) { cw = w; ch = w / asp; }
  W = Math.round(H * asp); const q = Math.min((window.devicePixelRatio || 1) * ch / H, resize.cap || 1.5); RS = Math.max(.6, q);
  const pw = Math.round(W * RS), ph = Math.round(H * RS); for (const c of [view, sceneCv, glowCv, snapCv]) { c.width = pw; c.height = ph; }
  view.style.width = $('hud').style.width = cw + 'px'; view.style.height = $('hud').style.height = ch + 'px'; $('hud').style.fontSize = Math.max(10, ch / 45) + 'px'; GLX.size();
}
addEventListener('resize', resize);

// ───────── camera ─────────
const cam = {
  x: 0, y: -200, z: 1, r: 0, tr: 0, kx: 0, ky: 0, sx: 0, sy: 0, t: 0, lock: null, // lock: cinematic {x,y,z,k,r}
  shake(v) { this.tr = Math.min(1.1, this.tr + v * Save.d.shake); }, kick(x, y) { this.kx += x * Save.d.shake; this.ky += y * Save.d.shake; },
  update(dt) {
    this.t += dt; this.tr = Math.max(0, this.tr - dt * 2.4); const s = this.tr ** 2, t = this.t * 34;
    this.kx = damp(this.kx, 0, 14, dt); this.ky = damp(this.ky, 0, 14, dt);
    this.sx = (Math.sin(t * 1.1) + Math.sin(t * 2.3 + 1)) * 13 * s + this.kx; this.sy = (Math.sin(t * 1.7 + 4) + Math.sin(t * 2.9)) * 11 * s + this.ky; this.sr = Math.sin(t * .9 + 2) * .012 * s + this.r;
  },
  apply(c) { const k = this.z * RS, co = Math.cos(this.sr) * k, si = Math.sin(this.sr) * k, x = -(this.x + this.sx), y = -(this.y + this.sy); c.setTransform(co, si, -si, co, W / 2 * RS + x * co - y * si, H / 2 * RS + x * si + y * co); },
};
const toScreen = (x, y) => [W / 2 + (x - cam.x - cam.sx) * cam.z, H / 2 + (y - cam.y - cam.sy) * cam.z];
const screenSpace = c => c.setTransform(RS, 0, 0, RS, 0, 0);

// ───────── cached soft sprites ─────────
const sprites = {};
function soft(col) { if (sprites[col]) return sprites[col]; const s = mkCanvas(64, 64), x = s.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); x.fillStyle = col; x.fillRect(0, 0, 64, 64); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.25, 'rgba(0,0,0,.6)'); g.addColorStop(.6, 'rgba(0,0,0,.15)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(0, 0, 64, 64); return sprites[col] = s; }
function dot(c, x, y, r, col, a = 1, ry) { if (a <= 0) return; c.globalAlpha = Math.min(1, a); c.drawImage(soft(col), x - r, y - (ry || r), r * 2, (ry || r) * 2); c.globalAlpha = 1; }

// ───────── particles & effects ─────────
const FX = {
  bloodCol: null, p: [], fx: [], decals: [], weather: [], ghosts: [],
  clear() { this.p.length = this.fx.length = this.decals.length = this.ghosts.length = 0; },
  add(o) { if (this.p.length > 900) this.p.shift(); o.t = 0; this.p.push(o); return o; },
  sparks(x, y, n, col = '#ffc76b', dir = 0, spd = 700, spread = 2.4) { for (let i = 0; i < n; i++) { const a = dir + rand(-spread, spread) * .5 - .35, v = rand(.25, 1) * spd; this.add({ k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 1100, l: rand(.18, .6), c: col, w: rand(1.2, 2.8), dr: 2.2 }); } },
  blood(x, y, dir, n, spd = 520) { for (let i = 0; i < n; i++) { const a = rand(-.9, .45), v = rand(.2, 1) * spd; this.add({ k: 'blood', x, y, vx: Math.cos(a) * v * dir, vy: Math.sin(a) * v - 60, g: 1500, l: 1.6, c: pick(['#a80f1c', '#7d0a14', '#c9182a']), w: rand(1.5, 5.5), dr: .6 }); } },
  dust(x, y, n, col, spd = 160, up = 40) { for (let i = 0; i < n; i++) this.add({ k: 'dust', x: x + rand(-14, 14), y: y - rand(6), vx: rand(-spd, spd), vy: -rand(up), g: -20, l: rand(.35, .9), c: col, w: rand(12, 34), dr: 3.4 }); },
  smoke(x, y, n = 16) { for (let i = 0; i < n; i++) this.add({ k: 'dust', x: x + rand(-20, 20), y: y - rand(130), vx: rand(-90, 90), vy: rand(-60, 20), g: -30, l: rand(.4, 1), c: '#15131c', w: rand(24, 60), dr: 3, al: .8 }); },
  embers(x, y, n, col = '#ff7a2b', spd = 200) { for (let i = 0; i < n; i++) this.add({ k: 'ember', x: x + rand(-20, 20), y: y - rand(60), vx: rand(-spd, spd), vy: -rand(40, spd * 1.4), g: -120, l: rand(.5, 1.5), c: col, w: rand(1.5, 4), dr: 1.6 }); },
  leaves(x, y, n, col) { for (let i = 0; i < n; i++) this.add({ k: 'leaf', x: x + rand(-30, 30), y: y - rand(40), vx: rand(-260, 260), vy: rand(-330, -40), g: 260, l: rand(.8, 2), c: col, w: rand(4, 9), dr: 2, a: rand(TAU), va: rand(-9, 9) }); },
  ring(x, y, col = '#fff', r = 160, l = .35, w = 7, ry = 1) { this.fx.push({ k: 'ring', x, y, r, l, t: 0, c: col, w, ry }); },
  shock(x, y, s = .035, sp = 1.5, l = .55) { if (post.shocks.length > 3) post.shocks.shift(); post.shocks.push({ x, y, r: 0, s, s0: s, sp, t: 0, l }); },
  star(x, y, col = '#fff', r = 60, l = .28) { this.fx.push({ k: 'star', x, y, r, l, t: 0, c: col, a: rand(-.3, .3) }); },
  line(x1, y1, x2, y2, col = '#fff', w = 9, l = .3, hold = 0) { const o = { k: 'line', x: x1, y: y1, x2, y2, c: col, w, l, t: -hold, hold }; this.fx.push(o); return o; },
  crescent(o) { this.fx.push({ k: 'cres', t: 0, l: .24, ...o }); },
  kanji(ch, x, y, col = '#fff', size = 60, l = .8, vy = -40, glow = true) { this.fx.push({ k: 'kanji', ch, x, y, c: col, w: size, l, t: 0, vy, glow }); },
  bolt(x, y0, y1, col, w = 5, l = .28) { const pts = []; for (let i = 0; i <= 12; i++) pts.push([x + (i === 12 ? 0 : rand(-34, 34)), lerp(y0, y1, i / 12)]); this.fx.push({ k: 'bolt', x, y: y1, pts, c: col, w, l, t: 0 }); },
  splat(x, big) { if (this.decals.length > 90) this.decals.shift(); this.decals.push({ x, y: rand(2, 26), w: rand(8, big ? 70 : 24), h: rand(2, big ? 7 : 4), a: rand(.5, .85) }); },
  ghost(f, col, l = .28) { this.ghosts.push({ x: f.x, y: f.y, face: f.face, scale: f.scale, pose: { ...f.pose }, look: f.look, def: f.def, c: col, t: 0, l }); },
  update(dt) {
    const a = this.p; let j = 0; for (let i = 0; i < a.length; i++) { const p = a[i]; p.t += dt; if (p.t >= p.l) continue; const d = Math.exp(-p.dr * dt); p.vx *= d; p.vy = p.vy * d + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.va) p.a += p.va * dt; if (p.y > 4 && p.vy > 0) { if (p.k === 'blood') { this.splat(p.x); continue; } if (p.k === 'spark') { p.vy *= -.45; p.y = 3; } else if (p.k === 'leaf') { p.y = 4; p.vy = 0; p.vx = 0; p.va = 0; } } a[j++] = p; } a.length = j;
    for (const s of post.shocks) { s.t += dt; s.r = s.sp * E.out(Math.min(1, s.t / s.l)) * .7; s.s = s.s0 * (1 - s.t / s.l); } post.shocks = post.shocks.filter(s => s.t < s.l);
    for (const f of this.fx) { f.t += dt; if (f.vy) f.y += f.vy * dt; } this.fx = this.fx.filter(f => f.t < f.l); for (const g of this.ghosts) g.t += dt; this.ghosts = this.ghosts.filter(g => g.t < g.l);
  },
  drawDecals(c) { c.fillStyle = '#5e0610'; for (const d of this.decals) { c.globalAlpha = d.a; c.beginPath(); c.ellipse(d.x, d.y, d.w, d.h, 0, 0, TAU); c.fill(); } c.globalAlpha = 1; },
  draw(c, g) {
    g.globalCompositeOperation = 'lighter'; g.lineCap = c.lineCap = 'round';
    for (const p of this.p) {
      const k = 1 - p.t / p.l;
      if (p.k === 'spark') { g.strokeStyle = p.c; g.globalAlpha = Math.min(1, k * 1.6); g.lineWidth = p.w * k + .3; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * .028, p.y - p.vy * .028); g.stroke(); }
      else if (p.k === 'ember') dot(g, p.x, p.y, p.w * 2.4, p.c, k);
      else if (p.k === 'blood') { const v = Math.hypot(p.vx, p.vy) || 1, nx = -p.vy / v * p.w * .5, ny = p.vx / v * p.w * .5, m = Math.min(.03, 34 / v); c.fillStyle = this.bloodCol || p.c; c.beginPath(); c.arc(p.x, p.y, p.w * .5, 0, TAU); c.fill(); c.beginPath(); c.moveTo(p.x + nx, p.y + ny); c.lineTo(p.x - p.vx * m, p.y - p.vy * m); c.lineTo(p.x - nx, p.y - ny); c.fill(); }
      else if (p.k === 'dust') dot(c, p.x, p.y, p.w * (1.6 - k * .7), p.c, k * (p.al || .5));
      else if (p.k === 'leaf') { c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.scale(1, .35 + .3 * Math.sin(p.a * 2)); c.fillStyle = p.c; c.globalAlpha = Math.min(1, k * 2); c.beginPath(); c.ellipse(0, 0, p.w, p.w * .5, 0, 0, TAU); c.fill(); c.restore(); }
    }
    g.globalAlpha = c.globalAlpha = 1;
    for (const f of this.fx) {
      const k = clamp(f.t / f.l), q = 1 - k; g.globalAlpha = 1;
      if (f.k === 'ring') { g.strokeStyle = f.c; g.lineWidth = f.w * q; g.globalAlpha = q; g.beginPath(); g.ellipse(f.x, f.y, f.r * E.out(k), f.r * E.out(k) * f.ry, 0, 0, TAU); g.stroke(); }
      else if (f.k === 'star') { const r = f.r * (k < .25 ? k * 4 : q * 1.33); g.save(); g.translate(f.x, f.y); g.rotate(f.a); g.fillStyle = f.c; for (const [a, b] of [[r, r * .055], [r * .055, r * .62]]) { g.beginPath(); g.moveTo(-a, 0); g.quadraticCurveTo(0, 0, 0, -b); g.quadraticCurveTo(0, 0, a, 0); g.quadraticCurveTo(0, 0, 0, b); g.quadraticCurveTo(0, 0, -a, 0); g.fill(); g.beginPath(); g.ellipse(0, 0, a, b * .5, 0, 0, TAU); g.fill(); } g.restore(); dot(g, f.x, f.y, r * .7, f.c, q * .8); }
      else if (f.k === 'line') { if (f.t < 0) { const h = clamp((f.t + f.hold) / .05); this.lens(g, f.x, f.y, lerp(f.x, f.x2, h), lerp(f.y, f.y2, h), f.w * .4, f.c, .95); } else { this.lens(g, f.x, f.y, f.x2, f.y2, f.w * q * q * 2.4, f.c, q); this.lens(g, f.x, f.y, f.x2, f.y2, f.w * q, '#fff', q); } }
      else if (f.k === 'cres') this.drawCres(g, f, k);
      else if (f.k === 'drag') { // a dragon of light, coiling upward
        const hd = E.out(clamp(k * 1.5)), tl = clamp(k * 1.7 - .62); for (let i = 0; i <= 54; i++) { const u = lerp(tl, hd, i / 54), a = u * 13, w = (6 + 26 * Math.sin(Math.PI * i / 54)) * (.7 + .3 * q), x = f.x + Math.sin(a) * (86 - u * 30) * f.d, y = f.y - u * 640; dot(g, x, y, w * 1.7, f.c, .5 * Math.min(1, q * 2)); dot(g, x, y, w * .55, '#fff', .8 * Math.min(1, q * 2)); if (i % 6 === 0) this.lens(g, x, y, x + Math.cos(a) * 46, y + 30, 5, f.c, .7 * q); } g.globalAlpha = 1; const a = hd * 13, x = f.x + Math.sin(a) * (86 - hd * 30) * f.d, y = f.y - hd * 640; for (const s of [-1, 1]) this.lens(g, x, y, x + s * 60, y + 54, 9, '#fff', q); }
      else if (f.k === 'bolt') { g.strokeStyle = f.c; for (const [w, a] of [[f.w * 3, .3], [f.w, .9]]) { g.lineWidth = w * q; g.globalAlpha = a * q; g.beginPath(); f.pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); } dot(g, f.x, f.y, 120 * q, f.c, q); }
      else if (f.k === 'kanji') { const s = k < .15 ? 1.9 - k * 6 : 1, x = f.glow ? g : c; x.save(); x.translate(f.x, f.y); x.scale(s, s); x.globalAlpha = Math.min(1, q * 2.4) * (k < .08 ? k * 12 : 1); x.font = `${f.w}px "Yuji Boku","Noto Serif CJK JP",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = f.c; x.fillText(f.ch, 0, 0); x.restore(); }
    }
    g.globalAlpha = 1;
  },
  lens(g, x1, y1, x2, y2, w, col, a) { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w, mx = (x1 + x2) / 2, my = (y1 + y2) / 2; g.globalAlpha = clamp(a); g.fillStyle = col; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(mx + nx, my + ny, x2, y2); g.quadraticCurveTo(mx - nx, my - ny, x1, y1); g.fill(); },
  // sword arc: a tapering brush-stroke crescent whose head outruns its tail
  drawCres(g, f, k) {
    const head = E.out(clamp(k / .42)), tail = E.io(clamp((k - .18) / .82)), a0 = lerp(f.a0, f.a1, tail) * D2R, a1 = lerp(f.a0, f.a1, head) * D2R, q = 1 - k, ow = f.own; const ox = ow ? ow.x + f.ox * ow.scale * f.face : f.x, oy = ow ? ow.y + f.oy * ow.scale : f.y;
    g.save(); g.translate(ox, oy); g.scale(f.face, 1); g.rotate(f.tl || 0); g.scale(1, f.ry || 1); const n = 18;
    for (const [w, col, al] of [[1, f.c, .5 * q], [.5, f.c, .75 * q], [.17, '#ffffff', q]]) {
      g.globalAlpha = al; g.fillStyle = col; g.beginPath();
      for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); g.lineTo(Math.cos(a) * f.r, Math.sin(a) * f.r); }
      for (let i = n; i >= 0; i--) { const u = i / n, a = lerp(a0, a1, u), r = f.r - f.w * w * Math.sin(Math.PI * u ** 1.5) ** .8; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill();
    } g.restore();
  },
  speedLines(g, a, col = '#fff') { screenSpace(g); g.globalCompositeOperation = 'lighter'; g.fillStyle = col; for (let i = 0; i < 26; i++) { const t = rand(TAU), r0 = rand(.55, .8) * W * .6, c = Math.cos(t), s = Math.sin(t), w = rand(.002, .008); g.globalAlpha = a * rand(.1, .5); g.beginPath(); g.moveTo(W / 2 + c * r0, H / 2 + s * r0); g.lineTo(W / 2 + Math.cos(t - w) * W, H / 2 + Math.sin(t - w) * W); g.lineTo(W / 2 + Math.cos(t + w) * W, H / 2 + Math.sin(t + w) * W); g.fill(); } g.globalAlpha = 1; },
};
