// ───────── ZANKYŌ · figures: IK skeletons, poses, cloth, drawing ─────────
// Pose space faces right, feet at y=0, up is negative. Angles in degrees; sword angle 0 = forward, -90 = up.
const IDLE = { hx: 0, hy: -62, lean: 7, hd: 0, ax: 21, ay: 0, bx: -21, by: 0, px: 24, py: 25, ox: 10, oy: 40, g: 1, sa: -34, rot: 0, pv: -45 };
const PK = Object.keys(IDLE);
const P = o => ({ ...IDLE, ...o });
const mix = (o, a, b, k) => { for (const n of PK) o[n] = a[n] + (b[n] - a[n]) * k; return o; };
const POSE = {
  idle: IDLE,
  relax: P({ px: 16, py: 40, sa: 62, g: 0, ox: -8, oy: 44, lean: 1, hy: -66, ax: 12, bx: -12 }),
  guard: P({ px: 30, py: 13, sa: -72, lean: 2, hy: -59, ax: 26, bx: -24 }),
  def1: P({ px: 27, py: 4, sa: -108, lean: -7, hy: -58, ax: 28, bx: -28 }), def2: P({ px: 34, py: 14, sa: -18, lean: 10, hy: -56, ax: 32, bx: -26 }), def3: P({ px: 30, py: -20, sa: -158, lean: -2, hy: -60 }),
  hurt: P({ lean: -20, hd: -16, px: 8, py: 32, sa: 24, g: 0, ox: -26, oy: 22, hx: -8, hy: -58, ax: 26, bx: -30 }),
  stagger: P({ lean: 40, hd: 24, px: 20, py: 42, sa: 66, g: 0, ox: 8, oy: 46, hx: -4, hy: -42, ax: 30, bx: -30 }),
  dash: P({ lean: 46, hy: -42, hx: 6, ax: 40, bx: -46, ay: -4, px: -20, py: 26, sa: 168, g: 0, ox: 28, oy: 24 }),
  jump: P({ hy: -74, ax: 18, ay: -26, bx: -16, by: -14, lean: 8, px: 16, py: 22, sa: -58 }), fall: P({ hy: -70, ax: 14, ay: -10, bx: -22, by: -22, lean: 14, px: 20, py: 6, sa: -70 }),
  sheath: P({ px: -6, py: 32, sa: 166, lean: 30, hd: -12, hy: -46, ax: 36, bx: -38, g: 0, ox: -10, oy: 38 }),
  noto: P({ px: 4, py: 32, sa: 158, lean: 10, hd: 10, hy: -60, ax: 18, bx: -20, g: 0, ox: -10, oy: 38 }),
  kneel: P({ px: 2, py: 34, sa: 160, lean: 16, hd: 14, hy: -36, ax: 26, bx: -34, g: 0, ox: -8, oy: 36 }),
  air: P({ hy: -62, lean: -24, rot: -58, ax: 16, ay: -14, bx: -20, by: -4, px: 26, py: -10, sa: -30, g: 0, ox: -28, oy: -12 }),
  down: P({ hy: -62, lean: -4, rot: -88, pv: -7, ax: 10, bx: -8, px: 12, py: 34, sa: 70, g: 0, ox: -14, oy: 32 }),
  roar: P({ lean: -16, hd: -26, px: 34, py: 4, sa: -120, g: 0, ox: -34, oy: 6, hy: -58, ax: 32, bx: -32 }),
  bow: P({ px: 48, py: 0, sa: 0, g: 0, ox: 6, oy: 2, lean: -3, ax: 26, bx: -26, hy: -60 }),
};
const LOOKS = {
  player: { kim: '#36405c', hak: '#1b1f31', obi: '#c02030', skin: '#d3a483', hair: '#101018', head: 'tail', scarf: '#e0202e', trim: '#dfe6f5', wpn: 'katana', saya: 1, coat: '#262d45' },
  ronin: { kim: '#5b4a3c', hak: '#2c2620', obi: '#8a6b3c', skin: '#b48a6a', hair: '#15110e', head: 'kasa', wpn: 'katana', saya: 1 },
  ash: { kim: '#4d2f2b', hak: '#2a2222', obi: '#1c1716', skin: '#b48a6a', hair: '#15110e', head: 'jingasa', wpn: 'yari', armor: '#352a2a', slim: 1 },
  archer: { kim: '#45503a', hak: '#262b22', obi: '#8c7a40', skin: '#b48a6a', hair: '#15110e', head: 'knot', wpn: 'bow', quiver: 1 },
  ninja: { kim: '#262a38', hak: '#191c26', obi: '#5a3f7c', skin: '#b48a6a', hair: '#1a1d29', head: 'ninja', wpn: 'short', slim: 1, scarf: '#5a3f7c' },
  brute: { kim: '#5a2c24', hak: '#2b1d1a', obi: '#a08040', skin: '#a06a50', hair: '#1a100d', head: 'beard', wpn: 'club', armor: '#3b2a22', wide: 1.35 },
  monk: { kim: '#6b5330', hak: '#38302a', obi: '#d8c9a0', skin: '#b08562', hair: '#ddd3bd', head: 'cowl', wpn: 'nagi' },
  crow: { kim: '#20242c', hak: '#14161c', obi: '#c8b070', skin: '#c49a7c', hair: '#0c0c10', head: 'kasa', wpn: 'katana', saya: 1, coat: '#12141a', feather: 1, eye: '#ffcf6a', trim: '#c8b070' },
  enma: { kim: '#8a3a1c', hak: '#3a1f18', obi: '#ffb347', skin: '#b07a58', hair: '#efe3cb', head: 'cowl', wpn: 'nagi', wide: 1.2, eye: '#ff8a3a', trim: '#ffb347', beads: 1 },
  yuki: { kim: '#cfdaf0', hak: '#8fa3c8', obi: '#5b77b8', skin: '#eaf0fb', hair: '#e9eef8', head: 'long', wpn: 'katana', eye: '#8fd4ff', trim: '#ffffff', coat: '#a9bade', slim: 1 },
  kage: { kim: '#0d0a18', hak: '#07060d', obi: '#7c4dff', skin: '#15101f', hair: '#07060d', head: 'tail', scarf: '#6a35ff', wpn: 'katana', coat: '#0a0813', saya: 1, eye: '#b69aff', trim: '#5a3bc0' },
  shogun: { kim: '#4a0f12', hak: '#1d0d10', obi: '#d8a540', skin: '#7d1a1a', hair: '#e8e0d2', head: 'oni', wpn: 'odachi', armor: '#2a1216', wide: 1.25, eye: '#ffdd55', trim: '#d8a540', coat: '#2a0a0e' },
  tate: { kim: '#4a4638', hak: '#26231d', obi: '#9a7b3a', skin: '#b48a6a', hair: '#15110e', head: 'jingasa', wpn: 'short', armor: '#33302a', shield: 1 },
  teppo: { kim: '#3a4250', hak: '#20242c', obi: '#a08a4a', skin: '#b48a6a', hair: '#15110e', head: 'jingasa', wpn: 'gun', armor: '#2a2e38' },
  onmyo: { kim: '#d9d4e4', hak: '#6a4a8c', obi: '#7fe0d0', skin: '#e0cdbd', hair: '#15131c', head: 'eboshi', wpn: 'gohei', eye: '#7fe0d0', trim: '#7fe0d0' },
  hayate: { kim: '#3f7fa0', hak: '#1c2a38', obi: '#f0f4ff', skin: '#d3a483', hair: '#2a1a14', head: 'tail', wpn: 'twin', scarf: '#dff2ff', eye: '#a8f0ff', trim: '#f0f4ff', slim: 1 },
  goro: { kim: '#6a5a48', hak: '#2f2822', obi: '#c8a868', skin: '#b08562', hair: '#cfc8bc', head: 'kasa', wpn: 'odachi', coat: '#4a3e32', beads: 1, wide: 1.12, eye: '#ffe0a0', trim: '#c8a868' },
  kuroha: { kim: '#2a1a34', hak: '#17101f', obi: '#d84a8c', skin: '#e0c0a8', hair: '#120c18', head: 'long', wpn: 'short', scarf: '#d84a8c', eye: '#ff8ac0', trim: '#d84a8c', slim: 1 },
  zan: { kim: '#0c0c10', hak: '#060608', obi: '#f4f0e6', skin: '#e9e6de', hair: '#f4f0e6', head: 'long', scarf: '#f4f0e6', wpn: 'katana', coat: '#101014', saya: 1, eye: '#ffffff', trim: '#f4f0e6' },
  trader: { kim: '#6a4a34', hak: '#2f2620', obi: '#d8a540', skin: '#c49a7c', hair: '#15110e', head: 'kasa', wpn: 'short', coat: '#3f3a4a', trim: '#d8a540' },
};
const WLEN = { katana: 84, short: 52, yari: 104, nagi: 96, club: 88, bow: 60, odachi: 116, twin: 62, gun: 70, gohei: 40 };
const ik = (a, b, l1, l2, s) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = clamp(Math.hypot(dx, dy), 4, l1 + l2 - .3), t = Math.atan2(dy, dx) + s * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [a[0] + Math.cos(t) * l1, a[1] + Math.sin(t) * l1]; };
function solve(p, w = 1) {
  const la = p.lean * D2R, hip = [p.hx, p.hy], ch = [hip[0] + Math.sin(la) * 45, hip[1] - Math.cos(la) * 45], ha = (p.lean * .45 + p.hd) * D2R, head = [ch[0] + Math.sin(ha) * 21 + 2, ch[1] - Math.cos(ha) * 21];
  const reach = (x, y) => { const d = Math.hypot(x, y); return d > 51 ? [x * 51 / d, y * 51 / d] : [x, y]; }, sf = [ch[0] + 4 * w, ch[1] + 5], sb = [ch[0] - 5 * w, ch[1] + 5];
  const r = reach(p.px, p.py), hand = [sf[0] + r[0], sf[1] + r[1]], sa = p.sa * D2R, o = reach(p.ox, p.oy); let off = [sb[0] + o[0], sb[1] + o[1]];
  if (p.g > .01) { const gx = hand[0] - Math.cos(sa) * 14, gy = hand[1] - Math.sin(sa) * 14; off = [lerp(off[0], gx, p.g), lerp(off[1], gy, p.g)]; }
  const fa = [p.ax, p.ay], fb = [p.bx, p.by];
  return { hip, ch, head, ha, sf, sb, hand, off, sa, fa, fb, ka: ik(hip, fa, 35, 36, -1), kb: ik(hip, fb, 35, 36, -1), ef: ik(sf, hand, 27, 27, 1), eb: ik(sb, off, 27, 27, 1) };
}
// local pose point → world
function toWorld(f, x, y) { const r = f.pose.rot * D2R, c = Math.cos(r), s = Math.sin(r), dy = y - f.pose.pv; return [f.x + (x * c - dy * s) * f.face * f.scale, f.y + (x * s + dy * c + f.pose.pv) * f.scale]; }

class Rope {
  constructor(n, seg, w, col) { this.n = n; this.seg = seg; this.w = w; this.col = col; this.p = null; }
  update(x, y, wx, dt, floor = 0) {
    if (!this.p || Math.abs(this.p[0].x - x) > 260 || Math.abs(this.p[0].y - y) > 260) this.p = Array.from({ length: this.n }, (_, i) => ({ x: x + Math.sign(wx || 1) * i * this.seg * .7, y: y + i * 4, ox: x, oy: y + i * 4 })).map(q => (q.ox = q.x, q.oy = q.y, q));
    const P0 = this.p; P0[0].x = x; P0[0].y = y; if (dt <= 0) return; const T = performance.now() / 1000, d = Math.min(dt, 1 / 40);
    for (let i = 1; i < this.n; i++) { const q = P0[i], vx = (q.x - q.ox) * .94, vy = (q.y - q.oy) * .94; q.ox = q.x; q.oy = q.y; q.x += vx + (wx + Math.sin(T * 5 + i * .7 + x * .01) * 260) * d * d; q.y += vy + (520 + Math.sin(T * 7 + i * .9) * 620) * d * d; if (q.y > floor - 2) q.y = floor - 2; }
    for (let k = 0; k < 3; k++) for (let i = 1; i < this.n; i++) { const a = P0[i - 1], b = P0[i], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, m = (l - this.seg) / l; if (i === 1) { b.x -= dx * m; b.y -= dy * m; } else { a.x += dx * m * .5; a.y += dy * m * .5; b.x -= dx * m * .5; b.y -= dy * m * .5; } }
  }
  draw(c, col) {
    const p = this.p; if (!p) return; c.fillStyle = col || this.col; c.beginPath(); const N = this.n - 1, L1 = [], L2 = [];
    for (let i = 0; i <= N; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(N, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, w = this.w * (.55 + .6 * i / N) * (i === N ? .7 : 1); L1.push([p[i].x - dy / l * w, p[i].y + dx / l * w]); L2.push([p[i].x + dy / l * w, p[i].y - dx / l * w]); }
    c.moveTo(...L1[0]); for (let i = 1; i <= N; i++) c.quadraticCurveTo(...L1[i - 1], (L1[i - 1][0] + L1[i][0]) / 2, (L1[i - 1][1] + L1[i][1]) / 2); c.lineTo(...L1[N]); c.lineTo(...L2[N]); for (let i = N; i > 0; i--) c.quadraticCurveTo(...L2[i], (L2[i - 1][0] + L2[i][0]) / 2, (L2[i - 1][1] + L2[i][1]) / 2); c.lineTo(...L2[0]); c.fill();
  }
}

// colour helpers: characters are pulled toward the stage's ambient shade
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const shadeCache = {};
function shade(col) { const S = G.stageDef || STAGES[3], k = col + S.shade + S.shk; if (shadeCache[k]) return shadeCache[k]; const a = hex(col), b = hex(S.shade), m = S.shk; return shadeCache[k] = `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], m))).join()})`; }

function drawFigure(c, f, flat) {
  let p = f.pose; if (f.look.wpn === 'twin' && p.g > .3) p = { ...p, g: 0, ox: 20, oy: clamp(44 - p.py, 4, 44) }; const w = f.look.wide || 1, J = solve(p, w), dir = G.stageDef.light * f.face;
  const body = m => { c.save(); c.translate(f.x, f.y); c.scale(f.scale * f.face, f.scale); c.translate(0, p.pv); c.rotate(p.rot * D2R); c.translate(0, -p.pv); if (m === 'rim') { const a = -p.rot * D2R, x = 1.9 * dir, y = -1.7; c.translate(x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)); } paintBody(c, f, J, w, m); c.restore(); };
  if (flat) return body(flat); body('rim'); body(null);
}
function paintBody(c, f, J, w, mode) {
  const K = f.look, rim = mode === 'rim', col = n => mode ? (rim ? G.stageDef.rim : mode) : shade(n);
  const poly = (pts, cl) => { c.fillStyle = cl; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); };
  const seg = (a, b, wd, cl) => { c.strokeStyle = cl; c.lineWidth = wd; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
  c.lineCap = 'round'; c.lineJoin = 'round';
  const nrm = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [-y / l, x / l]; };
  const leg = (k, ft, cl, dk) => {
    const h = J.hip, n1 = nrm(h, k), n2 = nrm(k, ft), a = 10 * w, b = (K.slim ? 9 : 13) * w, e = (K.slim ? 6 : 15) * w, an = [lerp(k[0], ft[0], .86), lerp(k[1], ft[1], .86)];
    seg([an[0], an[1]], [ft[0], ft[1] - 3], 6 * w, col(K.skin)); c.fillStyle = col('#17131a'); c.beginPath(); const fd = Math.atan2(n2[1], n2[0]) + Math.PI; c.save(); c.translate(ft[0], ft[1] - 3); c.rotate(clamp(fd, -1.2, 1.2)); c.ellipse(4, 0, 10, 3.6, 0, 0, TAU); c.fill(); c.restore();
    c.fillStyle = cl; c.beginPath(); c.moveTo(h[0] - n1[0] * -a, h[1] - 6); c.lineTo(h[0] + n1[0] * a, h[1] - 6);
    c.quadraticCurveTo(k[0] + n1[0] * b, k[1] + n1[1] * b, an[0] + n2[0] * e, an[1] + n2[1] * e); c.lineTo(an[0] - n2[0] * e, an[1] - n2[1] * e); c.quadraticCurveTo(k[0] - n1[0] * b, k[1] - n1[1] * b, h[0] - n1[0] * a, h[1] - 4); c.closePath(); c.fill();
    if (!mode && !K.slim) { c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1.2; for (const s of [-.4, .2]) { c.beginPath(); c.moveTo(h[0] + n1[0] * a * s, h[1]); c.quadraticCurveTo(k[0] + n1[0] * b * s, k[1] + n1[1] * b * s, an[0] + n2[0] * e * s * 1.4, an[1] + n2[1] * e * s * 1.4); c.stroke(); } }
    if (dk && !mode) { c.fillStyle = 'rgba(0,0,0,.28)'; c.fill(); }
  };
  const arm = (s, e, h, cl) => { // kimono sleeve with a hanging flare
    seg(s, e, 14 * w, cl); const n = nrm(e, h), m = [lerp(e[0], h[0], .62), lerp(e[1], h[1], .62)]; if (!K.slim) poly([[e[0] + n[0] * 6, e[1] + n[1] * 6], [m[0] + n[0] * 6, m[1] + n[1] * 6], [m[0] - n[0] * 6, m[1] - n[1] * 6 + 0], [m[0] - 5, m[1] + 15 * w], [e[0] - 3, e[1] + 12 * w]], cl);
    seg(e, m, 10 * w, cl); seg(m, h, 5.5 * w, col(K.skin)); c.fillStyle = col(K.skin); c.beginPath(); c.arc(h[0], h[1], 4.4 * w, 0, TAU); c.fill();
  };
  const ca = J.ch, hp = J.hip, ln = Math.atan2(ca[0] - hp[0], hp[1] - ca[1]);
  if (K.quiver) { seg([ca[0] - 14, ca[1] + 22], [ca[0] - 20, ca[1] - 14], 8, col('#3a2a1c')); for (let i = -1; i < 2; i++) seg([ca[0] - 20 + i * 3, ca[1] - 14], [ca[0] - 22 + i * 4, ca[1] - 26], 1.6, col('#d9cfb8')); }
  if (K.saya) { c.strokeStyle = col('#0d0d14'); c.lineWidth = 4.5; c.beginPath(); c.moveTo(hp[0] + 12, hp[1] - 4); c.quadraticCurveTo(hp[0] - 20, hp[1] + 4, hp[0] - 58, hp[1] + 24); c.stroke(); }
  arm(J.sb, J.eb, J.off, col(K.coat || K.kim)); if (!mode) { c.globalAlpha = .3; seg(J.sb, J.eb, 14 * w, '#000'); c.globalAlpha = 1; }
  leg(J.kb, J.fb, col(K.hak), true); leg(J.ka, J.fa, col(K.hak), false);
  // coat tails sway against motion
  if (K.coat) { const sw = clamp(-(f.vx || 0) * f.face * .045, -26, 20) + Math.sin(performance.now() / 300 + f.x) * 2; poly([[hp[0] - 11 * w, hp[1] - 14], [hp[0] + 6 * w, hp[1] - 12], [hp[0] + 2 + sw * .4, hp[1] + 26], [hp[0] - 24 * w + sw, hp[1] + 32]], col(K.coat)); }
  // torso
  c.save(); c.translate(hp[0], hp[1]); c.rotate(ln); const T = -45;
  c.fillStyle = col(K.coat || K.kim); c.beginPath(); c.moveTo(-10 * w, 4); c.quadraticCurveTo(-15 * w, -22, -14 * w, T + 6); c.quadraticCurveTo(-12 * w, T - 3, -3, T - 5); c.lineTo(5, T - 4); c.quadraticCurveTo(14 * w, T, 13 * w, T + 14); c.quadraticCurveTo(14 * w, -18, 10 * w, 4); c.closePath(); c.fill();
  if (!mode) {
    if (K.coat) poly([[1, T - 2], [12 * w, T + 6], [11 * w, 0], [2, 0]], col(K.kim)); c.strokeStyle = col(K.trim || K.obi); c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, T - 3); c.lineTo(8, T + 22); c.moveTo(7, T - 2); c.lineTo(5, T + 18); c.stroke();
    if (K.armor) { c.fillStyle = col(K.armor); c.fillRect(-12 * w, T + 8, 25 * w, 30); c.strokeStyle = col(K.obi); c.lineWidth = 1.3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-12 * w, T + 14 + i * 7); c.lineTo(13 * w, T + 14 + i * 7); c.stroke(); } }
    if (K.beads) { c.fillStyle = col('#ffe2a8'); for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-9 + i * 2.6, T + 6 + Math.sin(i / 8 * Math.PI) * 24, 3, 0, TAU); c.fill(); } }
  }
  c.fillStyle = col(K.obi); c.fillRect(-11 * w, -9, 22 * w, 9); if (K.coat || K.armor) poly([[-4, 0], [5, 0], [8, 18], [0, 20]], col(K.obi)); c.restore();
  if (K.wpn === 'twin' && !f.noWeapon) { c.save(); c.translate(J.off[0], J.off[1]); c.rotate((70 - f.pose.sa * .75) * D2R); c.strokeStyle = col('#1a1016'); c.lineWidth = 5; c.beginPath(); c.moveTo(-14, 0); c.lineTo(5, 0); c.stroke(); c.fillStyle = mode === 'rim' ? G.stageDef.rim : mode || '#c9d3e2'; c.beginPath(); c.moveTo(6, -2.6); c.quadraticCurveTo(40, -4, 68, -8); c.quadraticCurveTo(40, 3, 6, 2.6); c.fill(); c.restore(); }
  paintHead(c, J, K, col, mode, poly, seg); paintWeapon(c, J, K, col, mode, f, poly, seg);
  if (K.armor || K.feather) { const s = J.sf; if (K.feather) for (let i = 0; i < 6; i++) poly([[s[0] - 14 + i * 4, s[1] - 9], [s[0] - 9 + i * 4, s[1] - 9], [s[0] - 24 + i * 5, s[1] + 16 - i]], col('#0b0c11')); }
  arm(J.sf, J.ef, J.hand, col(K.coat || K.kim)); if (K.armor) { c.save(); c.translate(J.sf[0], J.sf[1]); c.rotate(Math.atan2(J.ef[1] - J.sf[1], J.ef[0] - J.sf[0]) - Math.PI / 2); poly([[-10 * w, -8], [10 * w, -8], [12 * w, 18], [-12 * w, 18]], col(K.armor)); if (!mode) for (let i = 0; i < 3; i++) seg([-10 * w, i * 7], [10 * w, i * 7], 1.4, col(K.obi)); c.restore(); }
  if (K.shield && !f.dead) { const x = Math.max(J.off[0], J.ch[0] + 10) + 10, y = J.ch[1] + 26; c.save(); c.translate(x, y); c.rotate(.05); c.fillStyle = col('#4a3222'); c.fillRect(-6, -52, 13, 112); c.fillStyle = col('#8a6a3a'); c.fillRect(5, -52, 3, 112); if (!mode) { c.fillStyle = col('#a8352c'); c.beginPath(); c.arc(1, -4, 6, 0, TAU); c.fill(); c.fillStyle = 'rgba(0,0,0,.35)'; for (const q of [-34, 24, 44]) c.fillRect(-6, q, 13, 3); } c.restore(); }
}
function paintHead(c, J, K, col, mode, poly, seg) {
  const h = J.head; seg([J.ch[0] + 1, J.ch[1] - 2], [h[0], h[1] + 4], 8, col(K.skin)); c.save(); c.translate(h[0], h[1]); c.rotate(J.ha); const hair = col(K.hair), arc = (x, y, r, a = 0, b = TAU) => { c.beginPath(); c.arc(x, y, r, a, b); c.fill(); };
  c.fillStyle = col(K.skin); c.beginPath(); c.moveTo(-8, -9); c.quadraticCurveTo(9, -12, 10, -2); c.lineTo(11.5, 1.5); c.lineTo(9.5, 3); c.lineTo(8.5, 9); c.quadraticCurveTo(3, 13, -4, 8); c.closePath(); c.fill();
  if (!mode) { c.fillStyle = 'rgba(0,0,0,.65)'; c.fillRect(5, -3, 4.5, 1.8); }
  c.fillStyle = hair;
  if (K.head === 'tail' || K.head === 'knot') { c.beginPath(); c.moveTo(8, -8); c.quadraticCurveTo(2, -15, -8, -10); c.quadraticCurveTo(-13, -2, -9, 7); c.lineTo(-3, 3); c.quadraticCurveTo(-1, -5, 8, -7); c.closePath(); c.fill(); if (K.head === 'knot') arc(-6, -14, 5); else { const t = Math.sin(performance.now() / 260) * 3; c.beginPath(); c.moveTo(-6, -11); c.quadraticCurveTo(-18, -22, -26, -9 + t); c.quadraticCurveTo(-34, 6, -40, 11 + t * 2); c.quadraticCurveTo(-26, 8, -20, -4 + t); c.quadraticCurveTo(-15, -11, -8, -5); c.closePath(); c.fill(); c.fillStyle = col(K.obi); c.fillRect(-10, -13, 5, 5); poly([[7, -8], [12, -2], [5, -5]], hair); } }
  else if (K.head === 'kasa') { arc(-3, -2, 9, 2, 5.2); c.fillStyle = col('#8a744c'); c.beginPath(); c.moveTo(-27, 1); c.quadraticCurveTo(-8, -8, 1, -21); c.quadraticCurveTo(10, -9, 28, -1); c.quadraticCurveTo(2, 5, -27, 1); c.fill(); if (!mode) { c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(1, -20); c.lineTo(i * 11, 0); c.stroke(); } } }
  else if (K.head === 'jingasa') { arc(-3, -2, 9, 2, 5.2); poly([[-20, -3], [1, -18], [21, -4]], col('#2b2a30')); if (!mode) { c.fillStyle = col('#a8352c'); arc(4, -8, 2.6); } }
  else if (K.head === 'ninja') { c.beginPath(); c.arc(0, -2, 11.5, 0, TAU); c.fill(); poly([[3, -5], [11.5, -5], [11.5, -.5], [3, -.5]], col(K.skin)); poly([[-9, -4], [-24, 0], [-21, 6], [-9, 0]], hair); }
  else if (K.head === 'beard') { c.beginPath(); c.moveTo(8, -8); c.quadraticCurveTo(0, -17, -10, -9); c.quadraticCurveTo(-16, 4, -8, 11); c.lineTo(-3, 3); c.closePath(); c.fill(); poly([[10, 4], [0, 5], [-4, 9], [4, 20], [12, 12]], hair); poly([[-10, -9], [10, -9], [10, -5], [-11, -4]], col(K.obi)); }
  else if (K.head === 'cowl') { c.beginPath(); c.moveTo(8, -10); c.quadraticCurveTo(0, -18, -10, -10); c.quadraticCurveTo(-18, 6, -15, 19); c.lineTo(9, 14); c.lineTo(9, 5); c.lineTo(3, 3); c.lineTo(3, -6); c.closePath(); c.fill(); }
  else if (K.head === 'eboshi') { c.beginPath(); c.moveTo(9, -8); c.quadraticCurveTo(0, -13, -10, -8); c.quadraticCurveTo(-13, 0, -9, 9); c.lineTo(-3, 3); c.lineTo(4, -5); c.closePath(); c.fill(); poly([[-9, -9], [8, -11], [5, -40], [-6, -46], [-13, -30]], col('#15131c')); if (!mode) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-7, -38, 3, 26); } }
  else if (K.head === 'long') { const t = Math.sin(performance.now() / 420) * 3; c.beginPath(); c.moveTo(9, -8); c.quadraticCurveTo(0, -18, -10, -10); c.quadraticCurveTo(-18, 12, -24 + t, 46); c.quadraticCurveTo(-14, 52, -10 + t, 44); c.quadraticCurveTo(-4, 20, -3, 3); c.quadraticCurveTo(0, -6, 9, -6); c.closePath(); c.fill(); poly([[-7, -13], [-17, -23], [-4, -16]], col('#5b77b8')); }
  else if (K.head === 'oni') { // mane + horned menpō
    const t = Math.sin(performance.now() / 300) * 3; c.beginPath(); c.moveTo(6, -14); c.quadraticCurveTo(-16, -24, -26, 0); c.quadraticCurveTo(-36, 24, -34 + t, 48); c.lineTo(-22 + t, 36); c.lineTo(-16, 46); c.lineTo(-10, 28); c.lineTo(-4, 4); c.closePath(); c.fill();
    poly([[-9, -7], [12, -9], [14, 2], [9, 12], [-2, 11], [-8, 4]], col('#8a1518')); poly([[-10, -7], [-7, -15], [6, -16], [13, -8]], col('#2a1216')); poly([[2, -13], [5, -34], [14, -44], [12, -28], [10, -12]], col('#e9d9a8')); poly([[-7, -13], [-9, -32], [-2, -44], [-1, -28], [0, -14]], col('#cdb987')); if (!mode) poly([[10, 5], [13, 11], [8, 7]], '#efe6d0');
  }
  c.restore();
}
function paintWeapon(c, J, K, col, mode, f, poly, seg) {
  const w = K.wpn; if (f.noWeapon) return; c.save(); c.translate(J.hand[0], J.hand[1]); c.rotate(J.sa); const steel = mode && mode !== 'rim' ? mode : mode === 'rim' ? G.stageDef.rim : '#c9d3e2';
  if (w === 'katana' || w === 'odachi' || w === 'short' || w === 'twin') { const l = WLEN[w], b = w === 'odachi' ? 4.6 : 2.7; c.strokeStyle = col('#1a1016'); c.lineWidth = 5; c.beginPath(); c.moveTo(-19, 1); c.lineTo(5, 0); c.stroke(); c.fillStyle = col('#b08d4a'); c.fillRect(5, -6, 3, 12); c.fillStyle = steel; c.beginPath(); c.moveTo(8, -b); c.quadraticCurveTo(l * .6, -b * 1.6 + 1, l + 6, -9); c.quadraticCurveTo(l * .6, b * .7 + 2, 8, b); c.closePath(); c.fill(); if (!mode) { c.strokeStyle = 'rgba(40,48,70,.55)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(9, 0); c.quadraticCurveTo(l * .6, 0, l - 2, -6.5); c.stroke(); } }
  else if (w === 'yari' || w === 'nagi') { seg([-74, 0], [WLEN[w] - 24, 0], 4.4, col('#3b2418')); c.fillStyle = steel; const l = WLEN[w]; c.beginPath(); if (w === 'yari') { c.moveTo(l - 26, -4); c.lineTo(l + 10, 0); c.lineTo(l - 26, 4); } else { c.moveTo(l - 26, 4); c.quadraticCurveTo(l + 4, 6, l + 22, -14); c.quadraticCurveTo(l - 2, -8, l - 26, -4); } c.fill(); poly([[l - 27, -5], [l - 34, 0], [l - 27, 5]], col('#a8352c')); }
  else if (w === 'gun') { c.strokeStyle = col('#3b2418'); c.lineWidth = 6; c.beginPath(); c.moveTo(-34, 10); c.lineTo(-12, 1); c.lineTo(26, 0); c.stroke(); c.strokeStyle = steel; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-8, -3); c.lineTo(62, -3); c.stroke(); c.fillStyle = col('#b08d4a'); c.fillRect(4, -6, 5, 7); if (!mode) { c.fillStyle = '#ff9a3c'; c.fillRect(-4, -9, 3, 4); } }
  else if (w === 'gohei') { seg([-14, 0], [40, 0], 3, col('#6a4a2a')); for (const s of [-1, 1]) poly([[38, 0], [46, s * 8], [40, s * 10], [50, s * 18], [42, s * 20], [52, s * 30], [46, s * 14], [52, s * 10]], col('#f4f0ff')); }
  else if (w === 'club') { seg([-16, 0], [20, 0], 6, col('#2a1a14')); poly([[18, -6], [84, -13], [92, 0], [84, 13], [18, 6]], col('#4a3a34')); if (!mode) for (let i = 0; i < 4; i++) for (const s of [-1, 1]) poly([[32 + i * 14, s * (6 + i * 1.4)], [37 + i * 14, s * (14 + i * 1.6)], [42 + i * 14, s * (6 + i * 1.4)]], col('#b9b1a4')); }
  else if (w === 'bow') { c.strokeStyle = col('#4a2c18'); c.lineWidth = 4; c.beginPath(); c.moveTo(-14, -64); c.quadraticCurveTo(16, -30, 0, 0); c.quadraticCurveTo(14, 24, -12, 46); c.stroke(); const dr = f.drawK || 0, bx = -14 - dr * 32; c.strokeStyle = col('#d8d0c0'); c.lineWidth = 1.1; c.beginPath(); c.moveTo(-14, -64); c.lineTo(bx, 0); c.lineTo(-12, 46); c.stroke(); if (dr > .05) seg([bx, 0], [bx + 66, 0], 2.2, col('#d8d0c0')); }
  c.restore();
}
// cleaved bodies: draw both halves through opposing clip planes
function drawSplit(c, f, flat) {
  const k = f.split.t, a = f.split.a, cx = f.x, cy = f.y - 78 * f.scale * (f.split.low ? .2 : 1), S = 420, ca = Math.cos(a), sa = Math.sin(a), n = [-sa, ca];
  for (const s of [-1, 1]) { c.save(); const m = s < 0 ? E.in(clamp(k / .7)) : 0; c.translate(ca * f.split.d * k * 46 * (s < 0 ? 1 : -.25), sa * f.split.d * k * 40 * (s < 0 ? 1 : 0) + m * 62); c.translate(cx, cy); c.rotate(s < 0 ? f.split.d * m * .7 : 0); c.translate(-cx, -cy); c.beginPath(); c.moveTo(cx - ca * S, cy - sa * S); c.lineTo(cx + ca * S, cy + sa * S); c.lineTo(cx + ca * S + n[0] * S * s, cy + sa * S + n[1] * S * s); c.lineTo(cx - ca * S + n[0] * S * s, cy - sa * S + n[1] * S * s); c.closePath(); c.clip(); drawFigure(c, f, flat); c.restore(); }
}

// a galloping horse, legs solved with the same IK as the fighters
function drawHorse(c, h, flat) {
  const lift = h.y < 0, ph = h.ph, bob = lift ? 0 : Math.sin(ph + .6) * 5, pitch = lift ? clamp(-h.vy / 2600, -.22, .3) * -1 : Math.sin(ph + 1.5) * .05, T = performance.now() / 1000;
  const paint = (dx, dy, m) => {
    const col = n => m || shade(n); c.save(); c.translate(h.x + dx, h.y + dy); c.scale(1.15, 1.15); c.lineCap = 'round'; c.lineJoin = 'round';
    const leg = (hx, hy, p0, front, dark) => {
      const p = ph + p0, ft = lift ? [hx + (front ? 40 : -44), front ? -30 : -22] : [hx - Math.cos(p) * 44, -Math.max(0, Math.sin(p)) * 34], k = ik([hx, hy + bob], ft, 38, 42, front ? -1 : 1); c.strokeStyle = col(dark ? '#140d10' : h.col);
      c.lineWidth = 15; c.beginPath(); c.moveTo(hx, hy + bob); c.lineTo(lerp(hx, k[0], .6), lerp(hy + bob, k[1], .6)); c.stroke(); c.lineWidth = 9; c.beginPath(); c.moveTo(hx, hy + bob); c.lineTo(k[0], k[1]); c.stroke(); c.lineWidth = 5.5; c.beginPath(); c.moveTo(k[0], k[1]); c.lineTo(ft[0], ft[1] - 3); c.stroke(); c.fillStyle = col('#0c080a'); c.beginPath(); c.ellipse(ft[0] + 3, ft[1] - 3, 6.5, 4, 0, 0, TAU); c.fill();
    };
    leg(-44, -72, .55, 0, 1); leg(40, -70, 3.7, 1, 1); c.save(); c.translate(0, -84 + bob); c.rotate(pitch); c.translate(0, 84);
    c.fillStyle = col('#0f0a0d'); c.beginPath(); c.moveTo(-60, -98); for (const [x, y, k] of [[-92, -108, 0], [-124, -84, 1], [-150, -58, 2]]) c.lineTo(x, y + Math.sin(T * 9 + k) * 7); c.lineTo(-112, -76); c.lineTo(-64, -84); c.fill(); // tail
    c.fillStyle = col(h.col); c.beginPath(); c.moveTo(-66, -84); c.quadraticCurveTo(-66, -110, -36, -106); c.quadraticCurveTo(0, -98, 34, -110); c.quadraticCurveTo(58, -128, 76, -156); c.lineTo(82, -168); c.lineTo(88, -157); c.quadraticCurveTo(104, -150, 120, -128); c.quadraticCurveTo(122, -118, 112, -118); c.quadraticCurveTo(98, -124, 90, -128); c.quadraticCurveTo(78, -108, 66, -84); c.quadraticCurveTo(52, -56, 20, -58); c.quadraticCurveTo(-20, -52, -42, -62); c.quadraticCurveTo(-64, -66, -66, -84); c.fill();
    c.fillStyle = col('#0f0a0d'); c.beginPath(); c.moveTo(84, -162); for (let i = 0; i < 6; i++) { const u = i / 5, x = lerp(76, 30, u), y = lerp(-158, -110, u); c.lineTo(x - 22, y - 8 + Math.sin(T * 11 + i) * 6); c.lineTo(x - 2, y + 6); } c.closePath(); c.fill(); // mane
    c.fillStyle = col(h.cloth); c.beginPath(); c.moveTo(-26, -106); c.lineTo(22, -107); c.lineTo(28, -70); c.lineTo(-30, -68); c.fill(); c.strokeStyle = col('#d8a540'); c.lineWidth = 2; c.beginPath(); c.moveTo(96, -146); c.lineTo(92, -128); c.moveTo(108, -130); c.quadraticCurveTo(60, -104, 24, -112); c.stroke(); c.restore();
    leg(-48, -74, 0, 0, 0); leg(44, -72, 3.15, 1, 0); c.restore();
  };
  if (!flat) paint(1.9 * G.stageDef.light, -1.8, G.stageDef.rim); paint(0, 0, flat || null);
}
