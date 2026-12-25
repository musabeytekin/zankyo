// ───────── ZANKYŌ · fighters: attacks, player, enemies, bosses ─────────
const GRAV = 2300;
// A = wind-up pose, B = strike pose; r = reach [back, front]; h = height band; l = lunge distance
const ATK = {
  // player
  l1: { A: { px: -6, py: -26, sa: -160, lean: -5, hx: -2, ax: 18, bx: -22 }, B: { px: 38, py: 18, sa: 48, lean: 20, hx: 12, hy: -56, ax: 40, bx: -26 }, wind: .075, act: .08, rec: .26, r: [30, 132], d: 10, p: 9, kb: 120, l: 46, next: 'l2', pitch: 1 },
  l2: { A: { px: -2, py: 36, sa: 150, lean: 16, hy: -54, ax: 28, bx: -28 }, B: { px: 36, py: -24, sa: -66, lean: 0, hx: 10, ax: 34, bx: -28 }, wind: .065, act: .08, rec: .27, r: [30, 134], d: 11, p: 9, kb: 120, l: 50, next: 'l3', pitch: 1.12 },
  l3: { A: { px: -22, py: 4, sa: -205, lean: 6, ax: 20, bx: -30 }, B: { px: 44, py: 6, sa: 26, lean: 18, hx: 18, hy: -54, ax: 50, bx: -36 }, wind: .085, act: .085, rec: .3, r: [50, 142], d: 14, p: 12, kb: 170, l: 74, next: 'l4', ry: .42, pitch: .95 },
  l4: { A: { px: 0, py: -42, sa: -182, lean: -14, hy: -72, ax: 12, ay: -18, bx: -18, by: -14, hd: -8 }, B: { px: 32, py: 36, sa: 64, lean: 36, hx: 20, hy: -42, ax: 52, bx: -38 }, wind: .15, act: .08, rec: .42, r: [40, 156], d: 27, p: 26, kb: 430, l: 90, heavy: 1, pitch: .72, fin: 1 },
  launch: { A: { px: -6, py: 42, sa: 138, lean: 30, hy: -42, ax: 34, bx: -34 }, B: { px: 24, py: -46, sa: -108, lean: -10, hx: 8, hy: -72, ax: 26, bx: -22 }, wind: .12, act: .1, rec: .3, r: [40, 138], h: [-220, 10], d: 17, p: 18, kb: 60, l: 56, launch: 1, heavy: 1, pitch: .85 },
  iai: { A: { ...POSE.sheath }, B: { px: 48, py: -4, sa: -16, lean: 26, hx: 22, hy: -42, ax: 56, bx: -48, g: 0, ox: -30, oy: 20 }, wind: .02, act: .15, rec: .34, r: [70, 150], d: 46, p: 44, kb: 360, l: 380, heavy: 1, pass: 1, iai: 1, ry: .3, pitch: .6 },
  a1: { A: { px: -4, py: -30, sa: -165, lean: 4, hy: -70, ax: 16, ay: -26, bx: -18, by: -14 }, B: { px: 38, py: 16, sa: 44, lean: 26, hy: -66, ax: 26, ay: -14, bx: -26, by: -28 }, wind: .05, act: .08, rec: .18, r: [40, 132], h: [-190, 70], d: 11, p: 8, kb: 50, l: 30, next: 'a2', air: 1, pitch: 1.1 },
  a2: { A: { px: -2, py: 34, sa: 150, lean: 20, hy: -68, ax: 22, ay: -22, bx: -20, by: -24 }, B: { px: 36, py: -26, sa: -70, lean: 0, hy: -70, ax: 20, ay: -20, bx: -20, by: -10 }, wind: .05, act: .08, rec: .18, r: [40, 132], h: [-190, 70], d: 11, p: 8, kb: 50, l: 30, next: 'a3', air: 1, pitch: 1.25 },
  a3: { A: { px: 0, py: -44, sa: -190, lean: -14, hy: -72, ax: 14, ay: -22, bx: -18, by: -18 }, B: { px: 32, py: 34, sa: 70, lean: 40, hy: -60, ax: 30, ay: -10, bx: -30, by: -30 }, wind: .08, act: .08, rec: .24, r: [40, 140], h: [-190, 100], d: 20, p: 16, kb: 320, l: 40, air: 1, heavy: 1, slamDown: 1, pitch: .8 },
  plunge: { A: { px: 8, py: -34, sa: -100, lean: 10, hy: -66, ax: 20, ay: -26, bx: -14, by: -26 }, B: { px: 22, py: 38, sa: 84, lean: 32, hy: -44, ax: 34, bx: -34 }, wind: .1, act: .1, rec: .32, r: [80, 130], h: [-150, 30], d: 24, p: 26, kb: 300, l: 0, plunge: 1, heavy: 1, pitch: .65 },
  dashcut: { A: { px: -22, py: 22, sa: 172, lean: 40, hy: -42, ax: 38, bx: -46 }, B: { px: 46, py: 0, sa: -24, lean: 26, hx: 18, hy: -46, ax: 54, bx: -44 }, wind: .04, act: .1, rec: .26, r: [40, 146], d: 16, p: 14, kb: 200, l: 130, next: 'l2', ry: .5, pitch: 1.05 },
  // foes
  cut: { like: 'l1', wind: .62, act: .09, rec: .55, r: [20, 122], d: 11, p: 24, kb: 160, l: 70, pitch: .85 },
  rise: { like: 'l2', wind: .4, act: .09, rec: .5, r: [20, 122], d: 11, p: 22, kb: 160, l: 70, pitch: .9 },
  flat: { like: 'l3', wind: .46, act: .09, rec: .6, r: [30, 130], d: 13, p: 26, kb: 200, l: 90, ry: .42, pitch: .8 },
  chop: { like: 'l4', wind: .72, act: .09, rec: .75, r: [30, 144], d: 20, p: 38, kb: 320, l: 100, heavy: 1, pitch: .65 },
  thrust: { A: { px: -14, py: 14, sa: -2, lean: 4, hx: -10, ax: 24, bx: -34, g: 1 }, B: { px: 48, py: 10, sa: 0, lean: 26, hx: 18, hy: -50, ax: 50, bx: -38, g: 1 }, wind: .62, act: .1, rec: .6, r: [10, 178], h: [-120, -20], d: 13, p: 26, kb: 200, l: 80, stab: 1, pitch: 1.2 },
  sweep: { A: { px: -16, py: 34, sa: 160, lean: 20, hy: -48, ax: 34, bx: -34 }, B: { px: 42, py: 36, sa: 14, lean: 24, hy: -44, ax: 44, bx: -38 }, wind: .8, act: .13, rec: .7, r: [60, 186], h: [-46, 10], d: 18, p: 30, kb: 320, l: 40, unb: 1, ry: .22, low: 1, pitch: .6 },
  shoot: { A: { ...POSE.bow, px: 48 }, B: { ...POSE.bow, ox: -22, oy: 4 }, wind: .95, act: .06, rec: .6, r: [0, 0], d: 0, p: 0, kb: 0, l: 0, range: 900, bow: 1, act0: f => G.shoot(f, 'arrow', 11, 1050) },
  shuri: { A: { px: -16, py: -14, sa: -140, lean: -6, g: 0, ox: 20, oy: 10 }, B: { px: 48, py: -4, sa: 4, lean: 18, g: 0, ox: -20, oy: 20 }, wind: .5, act: .07, rec: .4, r: [0, 0], d: 0, p: 0, kb: 0, l: 0, range: 520, act0: f => G.shoot(f, 'shuri', 8, 880) },
  dashstab: { A: { ...POSE.sheath, sa: 172 }, B: { px: 48, py: 2, sa: -10, lean: 28, hx: 18, hy: -44, ax: 54, bx: -46, g: 0, ox: -26, oy: 18 }, wind: .6, act: .17, rec: .5, r: [30, 100], d: 13, p: 26, kb: 140, l: 330, pass: 1, range: 290, ry: .35, pitch: 1.3 },
  smash: { A: { px: -4, py: -44, sa: -170, lean: -16, hy: -64, ax: 24, bx: -28, hd: -10 }, B: { px: 38, py: 38, sa: 44, lean: 42, hx: 16, hy: -42, ax: 52, bx: -38 }, wind: 1, act: .1, rec: 1, r: [30, 176], h: [-190, 12], d: 28, p: 50, kb: 520, l: 90, unb: 1, heavy: 1, quake: 1, pitch: .5 },
  swing: { A: { px: -26, py: 10, sa: -200, lean: 4, ax: 28, bx: -32 }, B: { px: 44, py: 10, sa: 30, lean: 20, hx: 14, ax: 46, bx: -38 }, wind: .8, act: .11, rec: .7, r: [40, 164], d: 20, p: 40, kb: 420, l: 110, heavy: 1, ry: .45, pitch: .55 },
  // bosses
  bcut: { like: 'l1', wind: .4, act: .08, rec: .42, r: [20, 136], d: 12, p: 20, kb: 120, l: 90, pitch: .95 }, brise: { like: 'l2', wind: .27, act: .08, rec: .42, r: [20, 136], d: 12, p: 20, kb: 120, l: 80, pitch: 1.02 }, bflat: { like: 'l3', wind: .33, act: .09, rec: .5, r: [30, 144], d: 14, p: 22, kb: 160, l: 110, ry: .42, pitch: .9 }, bchop: { like: 'l4', wind: .5, act: .09, rec: .7, r: [30, 158], d: 20, p: 32, kb: 320, l: 120, heavy: 1, pitch: .7 },
  biai: { like: 'iai', wind: .74, act: .15, rec: .7, r: [30, 130], d: 21, p: 36, kb: 260, l: 460, pass: 1, range: 420, heavy: 1, ry: .3, pitch: .6 },
  bleap: { A: { px: 0, py: -44, sa: -178, lean: -8, hy: -58, ax: 22, ay: -16, bx: -22, by: -14 }, B: { px: 34, py: 38, sa: 74, lean: 40, hx: 16, hy: -42, ax: 48, bx: -36 }, wind: .85, act: .1, rec: .85, r: [90, 160], h: [-160, 20], d: 25, p: 45, kb: 460, l: 0, unb: 1, heavy: 1, quake: 1, leap: 1, range: 560, pitch: .5 },
  bfire: { like: 'smash', wind: .8, act: .1, rec: .8, r: [30, 160], h: [-190, 12], d: 20, p: 40, kb: 380, l: 40, heavy: 1, quake: 1, range: 600, pitch: .5, act0: f => { for (const d of G.phase2 ? [-1, 1] : [f.face]) G.wave(f, d, 'fire'); } },
  bspin: { like: 'l3', wind: .55, act: .1, rec: .2, r: [130, 150], d: 13, p: 20, kb: 130, l: 90, ry: .3, pitch: .9, spin: 1 },
  bblink: { A: { ...POSE.sheath }, B: { px: 48, py: -4, sa: -16, lean: 26, hx: 22, hy: -42, ax: 56, bx: -48, g: 0 }, wind: .52, act: .1, rec: .55, r: [30, 144], d: 15, p: 26, kb: 200, l: 120, blink: 1, range: 900, ry: .35, pitch: 1.2 },
  bice: { A: { ...POSE.roar }, B: { px: 40, py: -20, sa: -40, lean: 8, g: 0, ox: -20, oy: 10 }, wind: .6, act: .1, rec: .8, r: [0, 0], d: 0, p: 0, kb: 0, l: 0, range: 900, act0: f => G.columns(f, f.kind === 'yuki' ? 'ice' : 'bolt', G.phase2 ? 7 : 5) },
  bwave: { like: 'iai', wind: .5, act: .09, rec: .5, r: [20, 120], d: 12, p: 20, kb: 150, l: 20, range: 700, ry: .5, pitch: 1.2, act0: f => G.shoot(f, 'wave', 12, 900) },
  bsweep: { like: 'sweep', wind: .72, act: .13, rec: .65, r: [70, 190], h: [-46, 10], d: 20, p: 30, kb: 320, l: 60, unb: 1, ry: .22, low: 1, pitch: .55 },
  bthrust: { like: 'thrust', wind: .55, act: .1, rec: .6, r: [10, 190], h: [-120, -20], d: 16, p: 30, kb: 240, l: 170, stab: 1, range: 260, pitch: 1.1 },
};
for (const k in ATK) { const a = ATK[k]; a.id = k; if (a.like) { a.A = ATK[a.like].A; a.B = ATK[a.like].B; } a.A = P(a.A); a.B = P(a.B); a.h = a.h || [-170, 6]; a.reach = a.range || a.r[1] * .8 + a.l * .75; }

const FOE = {
  ronin: { hp: 54, post: 52, spd: 215, atk: [['cut'], ['cut', 'rise'], ['flat'], ['cut', 'rise', 'flat']], guard: .3, pts: 100 },
  ash: { hp: 48, post: 46, spd: 190, atk: [['thrust'], ['thrust', 'thrust'], ['sweep']], guard: .12, pts: 110 },
  archer: { hp: 30, post: 30, spd: 200, atk: [['shoot']], ranged: [380, 560], guard: 0, pts: 90 },
  ninja: { hp: 40, post: 38, spd: 360, atk: [['dashstab'], ['dashstab', 'rise'], ['shuri'], ['shuri', 'dashstab']], guard: .05, evade: .35, pts: 140 },
  brute: { hp: 150, post: 95, spd: 135, scale: 1.24, atk: [['swing'], ['smash'], ['swing', 'smash']], guard: 0, armor: 1, pts: 260 },
  monk: { hp: 74, post: 70, spd: 200, scale: 1.04, atk: [['flat', 'rise'], ['sweep'], ['cut', 'flat', 'chop'], ['thrust', 'sweep']], guard: .38, pts: 190 },
  crow: { boss: 1, name: 'Kogarasu', title: 'The Crow Who Collects Swords', ch: '小烏', hp: 400, post: 185, spd: 290, scale: 1.05, pips: 2, guard: .4, pts: 2000, pat: [[['bcut', 'brise', 'bflat'], 0, 220], [['biai'], 200, 700, 1.4], [['bcut', 'bchop'], 0, 240], [['bthrust', 'bflat'], 90, 340], [['bcut', 'brise', 'bcut', 'brise', 'bchop'], 0, 220, 1.3, 1], [['biai', 'biai'], 150, 700, 1.6, 1], [['bsweep'], 0, 200, .8]] },
  enma: { boss: 1, name: 'Enma-bō', title: 'Abbot of the Burning Sutra', ch: '焔魔', hp: 540, post: 230, spd: 235, scale: 1.2, pips: 2, guard: .3, armor: 1, pts: 3000, pat: [[['bspin', 'bspin', 'bflat'], 0, 260], [['bfire'], 180, 800, 1.3], [['bleap'], 220, 800], [['bcut', 'brise', 'bchop'], 0, 230], [['bsweep', 'bfire'], 0, 300, 1.2, 1], [['bspin', 'bspin', 'bspin', 'bspin', 'bfire'], 0, 300, 1.4, 1], [['bsweep'], 0, 220, .8]] },
  yuki: { boss: 1, name: 'Shirayuki', title: 'Widow of the Ninth Winter', ch: '白雪', hp: 540, post: 215, spd: 330, pips: 2, guard: .45, evade: .3, pts: 4000, pat: [[['bblink', 'brise'], 120, 900, 1.3], [['bice'], 200, 900, 1.2], [['bcut', 'brise', 'bcut', 'bflat'], 0, 220], [['bthrust', 'bblink'], 60, 340], [['bblink', 'bblink', 'bblink'], 0, 900, 1.5, 1], [['bice', 'biai'], 150, 900, 1.4, 1], [['bsweep', 'brise'], 0, 200, .8]] },
  kage: { boss: 1, name: 'Kage', title: 'Your Own Reflection', ch: '影', hp: 600, post: 235, spd: 340, pips: 2, guard: .5, evade: .35, pts: 5000, pat: [[['bcut', 'brise', 'bflat', 'bchop'], 0, 230, 1.3], [['biai'], 180, 800, 1.2], [['bwave', 'bwave'], 220, 900, 1.2], [['bblink', 'bflat'], 100, 900], [['biai', 'bblink', 'biai'], 0, 900, 1.6, 1], [['bcut', 'brise', 'bcut', 'brise', 'bflat', 'bchop'], 0, 230, 1.5, 1], [['bwave', 'bwave', 'biai'], 200, 900, 1.2, 1]] },
  shogun: { boss: 1, name: 'Shuten Shōgun', title: 'The Oni Upon the Bone Throne', ch: '酒呑', hp: 680, post: 265, spd: 250, scale: 1.34, pips: 3, guard: .3, armor: 1, pts: 9000, pat: [[['bflat', 'brise', 'bchop'], 0, 270], [['bleap'], 240, 900, 1.1], [['bice'], 200, 900, 1.1], [['bsweep', 'bchop'], 0, 270], [['bthrust', 'bspin', 'bspin'], 100, 400], [['bspin', 'bspin', 'bspin', 'bleap'], 0, 400, 1.4, 1], [['biai', 'biai', 'bfire'], 150, 900, 1.5, 1], [['bfire', 'bleap'], 200, 900, 1.2, 1], [['bcut', 'brise', 'bcut', 'brise', 'bflat', 'bsweep'], 0, 280, 1.3, 1]] },
};

class Fighter {
  constructor(kind, x, face) {
    Object.assign(this, { kind, x, y: 0, vx: 0, vy: 0, face, state: 'idle', t: 0, hp: 1, post: 0, postT: 9, scale: 1, ph: rand(TAU), flash: 0, atk: null, at: 0, hits: new Set(), queue: [], inv: 0, look: LOOKS[kind], dead: false, fade: 1, alpha: 1 });
    this.pose = { ...IDLE }; this.from = { ...IDLE }; this.aim = { ...IDLE }; this.rope = this.look.scarf ? new Rope(11, 10, 5.5, this.look.scarf) : null; this.rope2 = this.look.scarf && kind !== 'ninja' ? new Rope(8, 10, 4.5, this.look.scarf) : null;
  }
  set(s) { this.state = s; this.t = 0; if (s !== 'attack') this.atk = null; }
  get grounded() { return this.y >= 0 && this.vy >= 0; }
  head() { return toWorld(this, ...solve(this.pose).head); }
  tip() { const J = solve(this.pose), l = WLEN[this.look.wpn] || 60; return toWorld(this, J.hand[0] + Math.cos(J.sa) * l, J.hand[1] + Math.sin(J.sa) * l); }
  physics(dt) {
    if (this.y < 0 || this.vy < 0) { this.vy += GRAV * dt * (this.float || 1); this.y += this.vy * dt; if (this.y >= 0 && this.vy > 0) { this.y = 0; const v = this.vy; this.vy = 0; this.land(v); } }
    this.x += this.vx * dt; if (this.state !== 'dash' && !(this.state === 'attack' && this.lungeT > 0)) this.vx = damp(this.vx, 0, this.y < 0 ? 1.4 : 9, dt);
  }
  land(v) { if (v > 500) FX.dust(this.x, 0, 5, G.stageDef.dust, 150, 30); }
  begin(id, wind) { this.set('attack'); const a = this.atk = ATK[id]; this.at = 0; this.stage = 0; this.hits.clear(); Object.assign(this.from, this.pose); this.windT = wind || a.wind; this.glinted = false; this.lungeT = 0; if (a.unb && this !== G.player) { AU.peril(); const [x, y] = this.head(); FX.kanji('危', x, y - 58, '#ff2a2a', 66, .9, -10); G.once('peril', '<b>危</b> cannot be deflected — <kbd>Shift</kbd> dash through it, or jump the low sweeps'); } }
  // wind-up → strike → recover
  runAttack(dt) {
    const a = this.atk, w = this.windT; this.at += dt * (this.aspd || 1); const t = this.at;
    if (t < w) {
      mix(this.aim, this.from, a.A, E.out(clamp(t / (w * .72)))); if (a.bow) { this.drawK = clamp(t / w); this.aim.ox = lerp(6, -22, this.drawK); }
      if (this !== G.player) { this.aim.hx += Math.sin(this.at * 60) * .5; if (!this.glinted && t > w - .2) { this.glinted = true; const [x, y] = this.tip(); FX.star(x, y, a.unb ? '#ff3b30' : '#ffffff', a.unb ? 74 : 56, .24); if (!a.unb) AU.glint(); }
        if (a.blink && !this.blinked && t > w * .35) { this.blinked = true; FX.smoke(this.x, this.y, 10); FX.ghost(this, this.look.eye || '#fff', .5); const p = G.player; this.x = G.clampX(p.x + (Math.random() < .5 ? -1 : 1) * 135); this.face = sgn(p.x - this.x); this.from = { ...a.A }; Object.assign(this.pose, a.A); FX.smoke(this.x, this.y, 8); AU.dash(); }
        if (a.leap && this.stage === 0) { const p = G.player, k = clamp((t - w * .35) / (w * .65)); if (k > 0) { if (!this.leapt) { this.leapt = 1; this.lx = this.x; this.tx = p.x - this.face * 70; AU.dash(); FX.dust(this.x, 0, 10, G.stageDef.dust); } if (k < .6) this.tx = damp(this.tx, p.x - this.face * 70, 5, dt); this.x = lerp(this.lx, this.tx, E.io(k)); this.y = -Math.sin(k * Math.PI * .94) * 270; this.vy = 0; } }
        if (!a.leap && !a.blink && t < w - .16 && Math.abs(G.player.x - this.x) > 20) this.face = sgn(G.player.x - this.x); }
    } else if (t < w + a.act) {
      if (this.stage === 0) { this.stage = 1; this.blinked = this.leapt = 0; if (a.leap) { this.y = 0; this.vy = 0; } this.strike(a); }
      mix(this.aim, a.A, a.B, E.out(clamp((t - w) / a.act * 1.25))); G.checkHits(this, a);
    } else {
      this.drawK = 0; if (a.pass && t < w + a.act + .03) G.checkHits(this, a); const k = clamp((t - w - a.act) / a.rec); mix(this.aim, a.B, this.y < 0 ? POSE.fall : IDLE, E.io(clamp((k - .4) / .6)));
      if (this.stage === 1) { this.stage = 2; } if (this.queue.length && k > .3) { const n = this.queue.shift(); this.face = sgn(G.player.x - this.x); return this.begin(n); } if (k >= 1) { this.set('idle'); this.onAtkEnd && this.onAtkEnd(); }
    }
    if (this.lungeT > 0) { this.lungeT -= dt; if (a.pass && Math.random() < dt * 60) FX.ghost(this, this === G.player ? G.bladeCol : (this.look.eye || '#ff8a7a'), .3); if (this.lungeT <= 0) this.vx *= .18; }
  }
  strike(a) {
    const s = this.scale, me = this === G.player, col = me ? G.bladeCol : a.unb ? '#ff4030' : (this.look.eye || '#ffd9b0'), J = solve(a.B), c = [J.sf[0] * .6 + 6, J.sf[1] + (a.low ? 40 : 6)], R = ((WLEN[this.look.wpn] || 80) + 44) * s * (a.fin || a.iai ? 1.16 : 1);
    if (a.stab) { const [x, y] = toWorld(this, 50, -78); FX.line(x - this.face * 40, y, x + this.face * (a.r[1] + 50) * s, y, col, 12, .2); } else if (a.r[1]) FX.crescent({ own: this, ox: c[0], oy: c[1], face: this.face, r: R, w: R * (a.heavy ? .62 : .46), a0: a.A.sa, a1: a.B.sa + (a.B.sa > a.A.sa ? 14 : -14), ry: a.ry || 1, tl: a.ry ? -.1 : 0, c: col, l: a.heavy ? .32 : .23 });
    if (a.bow) this.noArrow = 1; AU.swing(a.pitch || 1, a.heavy ? .42 : .28);
    if (a.l) { let l = a.l * (me ? 1 : s); if (me && !a.pass) { const e = G.nearest(this, 280, this.face); if (e) { const d = Math.abs(e.x - this.x) - 66 * e.scale; l = clamp(d, 0, a.l + 110); } } const T = a.act + .06; this.vx = this.face * l / T; this.lungeT = T; }
    if (a.quake) { FX.dust(this.x + this.face * 90, 0, 16, G.stageDef.dust, 330, 120); FX.shock(this.x + this.face * 90, -10, .035, 1.2); FX.ring(this.x + this.face * 90, 0, '#ffb09a', 190, .4, 9, .2); AU.thud(1); cam.shake(.55); }
    if (a.act0) a.act0(this); if (a.r[1] && this.y > -40) Scene.slash(this.x - 20 + Math.min(0, this.face * a.r[1]), this.x + 20 + Math.max(0, this.face * a.r[1]), this.y - 90, this.face);
  }
  locomotion(dt, max) {
    const v = Math.abs(this.vx), k = clamp(v / max);
    if (this.y < 0) Object.assign(this.aim, this.vy < 60 ? POSE.jump : POSE.fall);
    else if (v > 26) { const o = this.ph; this.ph += dt * (6 + v * .021) * sgn(this.vx * this.face); const s = Math.sin(this.ph), c = Math.cos(this.ph), A = lerp(16, 42, k); const run = k > .55 && this.vx * this.face > 0; Object.assign(this.aim, IDLE, { ax: s * A + 2, ay: -Math.max(0, c) * 24 * k, bx: -s * A - 2, by: -Math.max(0, -c) * 24 * k, hy: -62 - Math.abs(s) * 3 * k, lean: run ? 26 * k : 8, hd: run ? -10 : 0 }); if (run) Object.assign(this.aim, { px: -16 + s * 5, py: 32, sa: 160 + s * 5, g: 0, ox: 14 - s * 20, oy: 26 }); if (Math.floor(o / Math.PI) !== Math.floor(this.ph / Math.PI) && k > .4) { if (this === G.player) AU.step(); if (k > .7) FX.dust(this.x, 0, 1, G.stageDef.dust, 50, 20); } }
    else { const b = Math.sin(G.t * 2.4 + this.ph); Object.assign(this.aim, this.calm ? POSE.relax : IDLE); this.aim.hy += b * 1.3; this.aim.py += b * 1.4; this.aim.sa += b * 2; this.ph *= .95; }
  }
  finish(dt, k = 26) { mix(this.pose, this.pose, this.aim, 1 - Math.exp(-k * dt)); this.flash = Math.max(0, this.flash - dt); this.inv = Math.max(0, this.inv - dt); }
  cloth(dt) { if (!this.rope) return; const J = solve(this.pose), [x, y] = toWorld(this, J.ch[0] - 5, J.ch[1] - 3), w = G.stageDef.wind * 2 - this.vx * 3.4 - this.face * 950; this.rope.update(x, y, w, dt); if (this.rope2) this.rope2.update(x, y + 3, w * .8, dt); }
}

class Player extends Fighter {
  constructor(x) { super('player', x, 1); const p = Save.d.perm; this.maxHp = 100 + p.vit * 12; this.hp = this.maxHp; this.maxPost = 100 + p.calm * 8; this.echo = 0; this.dashCd = 0; this.dashN = 0; this.guardT = 9; this.combo = 0; this.jumps = 0; this.def = {}; this.m = { dmg: 1 + p.edge * .06, win: .15 + p.calm * .008, echo: 1 + p.echo * .08, dashes: 1, leech: 0, wave: 0, shockP: 0, bolt: 0, burn: 0, twin: 0, rage: 0, trail: 0, execHeal: 6, execBoom: 0, ultCost: 100, ultHits: 1, revive: 0, arrow: 1, crit: 0, aspd: 1, armor: 1 }; this.twin = []; }
  update(dt) {
    const m = this.m, ctl = G.control && !this.dead; this.dashCd -= dt; this.guardT += dt; this.postT += dt; if (this.postT > .9) this.post = Math.max(0, this.post - (this.state === 'guard' ? 34 : 24) * dt); if (this.dashCd < -.25) this.dashN = 0; this.t += dt; this.aspd = m.aspd;
    const ax = ctl ? Input.axis() : 0, s = this.state; let k = 26;
    const canAct = s === 'idle', rec = s === 'attack' && this.at > this.windT + this.atk.act + .03, any = canAct || s === 'attack' || s === 'guard' || (s === 'charge');
    if (ctl && any) {
      if (Input.hit('ult', .1) && this.echo >= m.ultCost) return G.cine(G.ultimate());
      const ex = Input.peek('atk') && (canAct || rec || s === 'guard') && G.execTarget(); if (ex) { Input.hit('atk', 9); return G.cine(G.execute(ex)); }
      if (this.dashN < m.dashes + (this.dashCd <= 0 ? 1 : 0) && Input.hit('dash')) this.dash(ax);
      else if (Input.hit('guard')) { if (ax && !G.nearest(this, 200, 0)) this.face = ax; this.guardT = 0; this.winK = G.t - (this.lastG || -9) < .42 ? Math.max(.3, (this.winK || 1) * .62) : 1; this.lastG = G.t; this.set('guard'); }
      else if ((canAct || rec) && Input.hit('jump')) { if (this.grounded) this.jump(); else if (this.jumps < 1) { this.jumps++; this.jump(.88); FX.ring(this.x, this.y, G.bladeCol, 60, .3, 4, .3); } }
      else if ((canAct || rec || s === 'guard') && Input.peek('heavy')) { Input.hit('heavy', 9); this.turn(ax); if (this.y < -30) this.begin('plunge'); else { this.set('charge'); this.lv = 0; } }
      else if (Input.peek('atk') && (canAct || s === 'guard' || (rec && this.at > this.windT + this.atk.act + .05))) { Input.hit('atk', 9); this.turn(ax); const n = rec && this.atk.next, air = this.y < -20; this.begin(air ? (n && ATK[n].air ? n : 'a1') : (n && !ATK[n].air ? n : 'l1')); if (air) { this.vy = Math.min(this.vy, -120); } }
    }
    switch (this.state) {
      case 'idle': { const sp = 400; if (ax) { this.vx = damp(this.vx, ax * sp, this.y < 0 ? 7 : 15, dt); this.face = ax; } this.locomotion(dt, sp); if (ctl && Input.down.guard && this.t > .05) { this.set('guard'); this.guardT = 9; } break; }
      case 'attack': { const a = this.atk; if (this.y < 0 && !a.plunge) { if (this.vy > 0) this.vy *= Math.exp(-9 * dt); } if (a.plunge && this.at >= this.windT * .9 && this.y < 0) { this.at = this.windT * .9; this.vy = 1500; this.vx *= .9; Object.assign(this.aim, a.B); if (Math.random() < .6) FX.ghost(this, G.bladeCol, .2); } else { this.runAttack(dt); } if (this.at > this.windT + (a.act || 0) + a.rec * .55 && ax && this.state === 'attack') this.set('idle'); k = 55; break; }
      case 'charge': { Object.assign(this.aim, POSE.sheath); const l = this.t > .85 ? 2 : this.t > .34 ? 1 : 0; if (l > this.lv) { this.lv = l; const [x, y] = toWorld(this, 0, -60); FX.star(x, y, l > 1 ? '#ffd873' : G.bladeCol, 60 + l * 40, .3); AU.tone({ f0: 500 * l, f1: 900 * l, d: .25, v: .12, rev: .5 }); FX.ring(x, y, G.bladeCol, 90, .3, 4); } if (this.lv && Math.random() < .5) FX.embers(this.x, -10, 1, this.lv > 1 ? '#ffd873' : G.bladeCol, 80); if (ax) this.face = ax; if (!ctl || !Input.down.heavy) { this.begin(this.lv ? 'iai' : 'launch'); this.power = this.lv > 1 ? 1.75 : 1; if (this.lv) { AU.draw(); cam.kick(this.face * 20, 0); FX.shock(this.x, -70, .02, 1); } } break; }
      case 'guard': { Object.assign(this.aim, this.defT > 0 ? this.defP : POSE.guard); this.vx = damp(this.vx, ax * 110, 12, dt); const e = G.nearest(this, 320, 0); if (e) this.face = sgn(e.x - this.x); if (this.t > .16 && !Input.down.guard && !(this.defT > 0)) this.set('idle'); k = 60; break; }
      case 'dash': { Object.assign(this.aim, POSE.dash); this.vx = this.dd * lerp(1150, 420, clamp(this.t / .22)); if (this.y < 0) this.vy = 0; if (Math.random() < dt * 70) { FX.ghost(this, G.bladeCol, .26); if (m.trail) G.hurtNear(this.x, 80, 7 * m.trail * m.dmg, 5, this.dashHits); } if (this.t > .05 && ctl && Input.peek('atk') && this.grounded && !G.execTarget()) { this.want = 1; } if (this.t > .2) { this.vx *= .5; if (this.want) { this.want = 0; Input.hit('atk', 9); this.turn(0); this.begin('dashcut'); } else this.set('idle'); } break; }
      case 'hurt': Object.assign(this.aim, this.y < 0 ? POSE.air : POSE.hurt); if (this.t > .3 && this.grounded) this.set('idle'); k = 40; break;
      case 'broken': Object.assign(this.aim, POSE.stagger); if (this.t > .95) this.set('idle'); break;
      case 'scene': break; // posed by a cinematic
      case 'dead': Object.assign(this.aim, this.t < .55 ? POSE.stagger : POSE.down); if (this.t > .55 && !this.fell) { this.fell = 1; AU.thud(.6); FX.dust(this.x, 0, 10, G.stageDef.dust); } k = 9; break;
    }
    this.defT = (this.defT || 0) - dt; if (this.state !== 'scene') { this.physics(dt); this.x = G.clampX(this.x); } this.finish(dt, k); this.cloth(dt);
    for (const w of this.twin) { w.t -= dt; if (w.t <= 0 && !w.done) { w.done = 1; FX.crescent({ x: w.x, y: w.y - 80, face: w.face, r: 130, w: 60, a0: w.a0, a1: w.a1, c: '#b57bff', ry: .8 }); G.enemies.forEach(e => { if (Math.abs(e.x - w.x - w.face * 60) < 110 && Math.abs(e.y - w.y) < 130) G.hitEnemy(e, w.d, 4, { kb: 30, twin: 1 }); }); } } this.twin = this.twin.filter(w => !w.done);
    if (this.echo >= m.ultCost && Math.random() < dt * 14) FX.embers(this.x, this.y - 10, 1, '#ff3b4a', 70); if (this.hp < this.maxHp * .3 && !this.dead && G.control) { this.beat = (this.beat || 0) - dt; if (this.beat < 0) { this.beat = 1; AU.heart(.45); } }
  }
  turn(ax) { const e = G.nearest(this, 230, ax); if (e) this.face = sgn(e.x - this.x); else if (ax) this.face = ax; }
  jump(k = 1) { this.set('idle'); this.vy = -830 * k; this.y = Math.min(this.y, -.1); AU.dash(); FX.dust(this.x, this.y, 5, G.stageDef.dust, 120, 30); }
  land(v) { super.land(v); this.jumps = 0; if (this.state === 'attack' && this.atk.air) this.set('idle'); if (this.state === 'attack' && this.atk.plunge) { const p = this.m.dmg; FX.ring(this.x, 0, G.bladeCol, 210, .4, 10, .22); FX.shock(this.x, -10, .04, 1.3); FX.dust(this.x, 0, 14, G.stageDef.dust, 320, 90); cam.shake(.5); AU.thud(); G.hurtNear(this.x, 150, 10 * p, 14); } }
  dash(ax) { this.set('dash'); this.dd = ax || this.face; this.face = this.dd; if (this.dashCd <= 0) this.dashN = 0; this.dashN++; this.dashCd = .42; this.inv = .23; this.dashAt = G.t; this.dodged = false; this.dashHits = new Set(); this.want = 0; AU.dash(); if (this.grounded) FX.dust(this.x, 0, 6, G.stageDef.dust, 180, 30); post.ca = Math.max(post.ca, .25); }
  strike(a) { super.strike(a); const m = this.m; if (m.wave && (a.fin || a.iai)) G.shoot(this, 'blade', 14 * m.wave * m.dmg, 1000); if (m.twin && a.d) this.twin.push({ t: .24, x: this.x, y: this.y, face: this.face, a0: a.A.sa, a1: a.B.sa, d: a.d * .35 * m.twin * m.dmg }); }
}

class Enemy extends Fighter {
  constructor(kind, x, face, lv) { super(kind, x, face); const d = this.def = FOE[kind]; this.scale = d.scale || rand(.96, 1.03); this.maxHp = Math.round(d.hp * lv.hp); this.hp = this.maxHp; this.maxPost = d.post * lv.post; this.dmg = lv.dmg; this.pips = d.pips || 1; this.cd = d.boss ? .7 : rand(.3, 1); this.hover = rand(190, 330); this.side = 0; this.combo = 0; this.aspd = lv.spd; }
  update(dt) {
    const p = G.player, d = this.def, dx = p.x - this.x, ad = Math.abs(dx); this.t += dt; this.cd -= dt; this.postT += dt; if (this.postT > 1.6 && this.state !== 'stagger') this.post = Math.max(0, this.post - (d.boss ? 5 + 6 * (this.hp / this.maxHp) : 7) * dt); let k = 22;
    switch (this.state) {
      case 'idle': this.think(dt, p, dx, ad); this.locomotion(dt, d.spd * 1.25); k = 18; break;
      case 'attack': this.runAttack(dt); k = this.at > this.windT ? 60 : 24; break;
      case 'guard': Object.assign(this.aim, this.gp || POSE.guard); this.face = sgn(dx); if (this.t > this.gt) { this.set('idle'); if (Math.random() < .5) this.cd = Math.min(this.cd, .1); } k = 50; break;
      case 'hurt': Object.assign(this.aim, this.y < 0 ? POSE.air : POSE.hurt); if (this.t > this.ht) this.set('idle'); k = 40; break;
      case 'recoil': Object.assign(this.aim, POSE.def3); this.aim.lean = -18; if (this.t > (d.boss ? .5 : .7)) this.set('idle'); k = 40; break;
      case 'air': Object.assign(this.aim, POSE.air); this.aim.rot = clamp(this.vy * .06 - 50, -88, -30); k = 16; break;
      case 'down': Object.assign(this.aim, POSE.down); if (this.t > .75) { this.set('idle'); this.inv = .25; } k = 24; break;
      case 'evade': Object.assign(this.aim, POSE.jump); this.vx = -this.face * 620 * (1 - this.t / .32); if (this.t > .3) { this.set('idle'); this.cd = Math.min(this.cd, .25); } break;
      case 'stagger': Object.assign(this.aim, POSE.stagger); this.aim.lean += Math.sin(G.t * 5) * 4; if (this.t > (this.doom ? 7 : d.boss ? 4 : 3.2)) { this.post = this.maxPost * .3; if (this.doom) { this.hp = this.maxHp * .2; this.doom = 0; } this.set('idle'); } break;
      case 'roar': Object.assign(this.aim, POSE.roar); if (this.t > 1.2) { this.set('idle'); this.cd = .2; } break;
      case 'scene': break;
      case 'dead': Object.assign(this.aim, this.y < 0 ? POSE.air : POSE.down); this.fade = clamp((2.6 - this.t) / .8); if (this.split) this.split.t += dt * 1.7; if (this.t > 1.8 && Math.random() < .5) FX.add({ k: 'dust', x: this.x + rand(-50, 50), y: -rand(20), vx: G.stageDef.wind * .3, vy: -rand(60), g: -40, l: 1, c: '#0d0a10', w: rand(6, 18), dr: 1, al: .7 }); if (this.t > 2.6) this.gone = true; k = this.split ? 3 : 13; break;
    }
    if (this.state !== 'scene') { this.physics(dt); if (!this.entering) this.x = clamp(this.x, G.lock[0] - 60, G.lock[1] + 60); } this.finish(dt, k); this.cloth(dt);
  }
  think(dt, p, dx, ad) {
    const d = this.def; if (this.entering) { this.vx = damp(this.vx, sgn(dx) * d.spd * 1.3, 10, dt); this.face = sgn(dx); if (this.x > G.lock[0] + 60 && this.x < G.lock[1] - 60) this.entering = false; return; }
    if (this.calm) return; this.face = sgn(dx); if (p.dead || !G.fight) { this.vx = damp(this.vx, 0, 6, dt); return; } if (this.y < 0) return;
    let mv = 0; const thr = p.state === 'attack' && p.stage === 0 && ad < 170;
    if (thr && !this.rolled) { this.rolled = 1; const r = Math.random(); if (d.evade && r < d.evade) { this.set('evade'); this.inv = .22; AU.dash(); return; } if (r < (d.evade || 0) + d.guard * G.lv.guard) { this.guard(rand(.35, .7)); return; } } if (!thr) this.rolled = 0;
    if (d.ranged) { const [a, b] = d.ranged; mv = ad < a ? -1 : ad > b ? 1 : 0; if (mv < 0 && (this.x < G.lock[0] + 50 || this.x > G.lock[1] - 50)) mv = 0; if (this.cd <= 0 && mv <= 0 && G.shooters() < 2) { this.go(d.atk[0]); return; } }
    else if (d.boss) {
      if (this.cd <= 0) { if (!this.plan) { const o = d.pat.filter(q => (!q[4] || G.phase2) && q !== this.last && ad > q[1] - 40 && ad < q[2] + 260); let r = rand(o.reduce((s, q) => s + (q[3] || 1), 0)); this.plan = o.find(q => (r -= q[3] || 1) <= 0) || d.pat[0]; this.last = this.plan; } const R = ATK[this.plan[0][0]].reach * this.scale; if (ad <= R) { const q = this.plan[0]; this.plan = null; this.go(q); return; } mv = 1.35; } else { mv = ad > 300 ? 1 : ad < 160 ? -.6 : Math.sin(G.t * .9 + this.ph) * .5; }
    } else if (this.token) { if (!this.plan) this.plan = pick(d.atk); const R = ATK[this.plan[0]].reach * this.scale; if (ad <= R) { const q = this.plan; this.plan = null; this.go(q); return; } mv = 1.3; }
    else { const w = this.hover; mv = ad > w + 30 ? .8 : ad < w - 40 ? -.75 : Math.sin(G.t + this.ph * 3) * .25; }
    this.vx = damp(this.vx, this.face * mv * d.spd * G.lv.move, 8, dt);
  }
  go(q) { this.queue = q.slice(1); this.begin(q[0]); }
  guard(t) { this.set('guard'); this.gt = t; this.gp = POSE.guard; }
  onAtkEnd() { this.token = false; const b = this.def.boss; this.cd = (b ? (G.phase2 ? rand(.25, .7) : rand(.5, 1.1)) : rand(.7, 1.7)) * G.lv.cd; }
  set(s) { super.set(s); if (s !== 'attack' && s !== 'idle') { this.queue = []; this.token = false; this.plan = null; this.drawK = 0; this.leapt = this.blinked = 0; } }
  land(v) { super.land(v); if (this.state === 'air') { this.set('down'); AU.thud(.35); if (this.slam) { this.slam = 0; FX.ring(this.x, 0, '#fff', 130, .3, 6, .22); cam.shake(.35); G.hurtNear(this.x, 130, 9, 10, new Set([this])); } } }
}
