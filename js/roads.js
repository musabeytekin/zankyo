// ───────── ZANKYŌ · roads: run structure, encounters, the night ride, trials ─────────
const NUM = '〇一二三四五六七八九', kanjiNum = n => n < 10 ? NUM[n] : (n >= 20 ? NUM[Math.floor(n / 10)] : '') + '十' + (n % 10 ? NUM[n % 10] : '');
const COST = { ronin: 1, ash: 1, archer: 1, tate: 1.4, teppo: 1.4, ninja: 1.35, monk: 1.6, onmyo: 1.7, brute: 2.2 };
const POOL = [['ronin', 'ronin', 'ash', 'archer'], ['ronin', 'ash', 'archer', 'ninja', 'tate', 'brute'], ['monk', 'ronin', 'archer', 'ninja', 'tate', 'onmyo'], ['ninja', 'monk', 'onmyo', 'teppo', 'brute', 'ronin'], ['monk', 'teppo', 'tate', 'ninja', 'brute', 'ash', 'onmyo']];
const DUELISTS = ['hayate', 'goro', 'kuroha'];
const ROADS = {
  fight: { k: '戦', n: 'The open road', d: 'Foes bar the way.', g: 'An art', w: 3 },
  elite: { k: '猛', n: 'The bloodied road', d: 'A marked warrior leads them.', g: 'An art, rare or better', w: 2.4 },
  hundred: { k: '百', n: 'The red field', d: 'They come without end. Each falls to a single cut.', g: 'Many coins and an art', w: 1.6 },
  duel: { k: '決', n: 'The crossroads', d: 'A lone duelist waits for someone worth fighting.', g: 'A legendary art', w: 1.6 },
  shrine: { k: '社', n: 'The quiet road', d: 'An old shrine, untouched.', g: 'Healing or a bargain', w: 1.5 },
  shop: { k: '商', n: 'The lantern road', d: 'A trader who asks no questions.', g: 'Spend your coins', w: 1.5 },
};
const PRICE = [55, 100, 180, 35, 150];

// ───────── the horse ─────────
const newHorse = (col = '#2a1d1f', cloth = '#8f1420') => ({ x: 0, y: 0, vy: 0, ph: rand(TAU), col, cloth, off: 0, beat: 0 });
function stepHorse(h, w, v, loud) {
  h.ph += w * v / 880 * 14; if (h.y < 0 || h.vy < 0) { h.vy += 2600 * w; h.y += h.vy * w; if (h.y >= 0) { h.y = 0; h.vy = 0; FX.dust(h.x, 0, 8, G.stageDef.dust, 200, 60); if (loud) { AU.hoof(1.6); cam.shake(.18); } } }
  const b = Math.floor(h.ph / TAU * 2); if (b !== h.beat && h.y === 0) { h.beat = b; if (loud) AU.hoof(b % 2 ? .5 : .8); FX.dust(h.x - 60, 0, 1, G.stageDef.dust, 60, 50); }
}
const seat = h => h.y + (h.y < 0 ? 0 : Math.sin(h.ph + .6) * 5) - 54;
const SADDLE = { ax: 13, ay: -2, bx: 2, by: 2, hy: -60, hx: 0, rot: 0 };

Player.prototype.ride = function (dt) {
  const R = G.ride, h = this.mount, ctl = G.control, ax = ctl ? Input.axis() : 0, s = this.state; this.t += dt; this.dashCd -= dt; this.guardT += dt; this.postT += dt; this.defT = (this.defT || 0) - dt; this.aspd = this.m.aspd; if (this.postT > .9) this.post = Math.max(0, this.post - 24 * dt);
  const free = s === 'idle' || s === 'guard' || (s === 'attack' && this.at > this.windT + this.atk.act); let push = ax * 430;
  if (ctl && free) {
    if (Input.hit('dash') && this.dashCd <= 0) { this.set('dash'); this.dd = ax || 1; this.inv = .3; this.dashCd = .55; this.dodged = false; AU.dash(); post.ca = .3; }
    else if (Input.hit('jump') && h.y === 0) { h.vy = -900; h.y = -1; AU.dash(); FX.dust(this.x, 0, 8, G.stageDef.dust, 180, 60); }
    else if (this.kun > 0 && Input.hit('kunai')) { this.kunai(ax); const q = G.projs[G.projs.length - 1]; q.vx += R.v; q.d = 26 * this.m.dmg; }
    else if (Input.hit('guard')) { this.guardT = 0; this.winK = G.t - (this.lastG || -9) < .42 ? Math.max(.3, (this.winK || 1) * .62) : 1; this.lastG = G.t; this.set('guard'); }
    else if (Input.hit('atk') || Input.hit('heavy')) { const e = G.nearest(this, 330, ax) || G.nearest(this, 330, 0), n = s === 'attack' && this.atk.next || 'r1'; if (e) this.face = sgn(e.x - this.x); else if (ax) this.face = ax; this.begin(ATK[n] && n[0] === 'r' ? n : 'r1'); }
  }
  switch (this.state) {
    case 'idle': Object.assign(this.aim, IDLE); this.aim.lean = 16; this.aim.hd = -8; if (!G.nearest(this, 420, 0)) this.face = 1; if (ctl && Input.down.guard && this.t > .05) { this.set('guard'); this.guardT = 9; } break;
    case 'attack': this.runAttack(dt); break;
    case 'guard': { Object.assign(this.aim, this.defT > 0 ? this.defP : POSE.guard); const e = G.nearest(this, 700, 0); if (e) this.face = sgn(e.x - this.x); if (this.t > .16 && !Input.down.guard && !(this.defT > 0)) this.set('idle'); push *= .4; break; }
    case 'dash': Object.assign(this.aim, IDLE, { lean: 44, px: -10, py: 30, sa: 165, g: 0 }); push = this.dd * 900; if (Math.random() < dt * 60) FX.ghost(this, G.bladeCol, .2); if (this.t > .24) this.set('idle'); break;
    case 'throw': mix(this.aim, ATK.shuri.A, ATK.shuri.B, E.out(clamp(this.t / .09))); if (this.t > .19) this.set('idle'); break;
    case 'hurt': case 'broken': Object.assign(this.aim, POSE.hurt); if (this.t > (this.state === 'hurt' ? .32 : .8)) this.set('idle'); break;
    case 'scene': break;
  }
  if (!R.leap) R.off = clamp(R.off + push * dt, -W * .36, W * .27); else R.off = damp(R.off, -40, 2, dt);
  this.vx = R.v; h.x = this.x = R.x + R.off; this.y = seat(h); Object.assign(this.aim, SADDLE); this.finish(dt, 40); this.cloth(dt);
  for (const o of R.obs) if (!o.hit && Math.abs(o.x - this.x) < 44 && h.y > -56) { o.hit = 1; FX.dust(o.x, -20, 14, '#5a3a2a', 300, 160); if (G.struck(null, { d: 13, p: 10, kb: 0, unb: 1 }, -1) === 'hit') R.v *= .72; }
};
Enemy.prototype.rideOn = function (dt) {
  const R = G.ride, p = G.player, m = this.mount, d = this.def, dx = p.x - this.x; this.t += dt; this.cd -= dt; this.postT += dt;
  const gap = d.ranged ? 440 : this.token ? 112 : 290, want = R.off + this.rs * gap + (d.ranged ? 0 : Math.sin(G.t * .8 + this.ph) * 26), act = this.state === 'attack' && this.stage === 1;
  if (!act) m.off += clamp((want - m.off) * 2.4, -520, 520) * dt; for (const o of R.obs) if (m.y === 0 && o.x - m.x > 40 && o.x - m.x < 150) { m.vy = -820; m.y = -1; }
  stepHorse(m, dt, R.v); m.x = this.x = R.x + m.off; this.y = seat(m);
  switch (this.state) {
    case 'idle': this.face = sgn(dx); Object.assign(this.aim, d.ranged ? POSE.bow : IDLE); if (p.dead || !G.fight) break; if (d.ranged) { if (this.cd <= 0 && Math.abs(dx) < 620 && G.shooters() < 1) this.go(['shoot']); } else if (this.token && Math.abs(dx) < 150) this.go(pick(this.kind === 'ash' ? [['thrust'], ['thrust', 'thrust']] : [['cut'], ['cut', 'rise'], ['flat']])); break;
    case 'attack': this.runAttack(dt); break;
    case 'recoil': Object.assign(this.aim, POSE.def3); if (this.t > .7) this.set('idle'); break;
    case 'stagger': Object.assign(this.aim, POSE.stagger); if (this.t > .3) return G.kill(this, -sgn(dx), { kb: 260 }); break;
    default: Object.assign(this.aim, POSE.hurt); if (this.t > .28) this.set('idle');
  }
  this.vx = R.v; Object.assign(this.aim, SADDLE); this.finish(dt, act ? 60 : 24); this.cloth(dt);
};

Object.assign(G, {
  vowMul() { return 1 + (this.vows || []).reduce((s, v) => s + VOWS.find(q => q[0] === v)[4], 0); },
  clearField() { this.enemies = []; this.projs = []; this.haz = []; this.echoes = []; this.petals = []; this.loot = []; this.marked = null; this.npc = null; FX.clear(); },

  // ── combat extras ──
  nextExec() { const o = [0, 1, 2, 3, 4, 5].filter(v => !(this.lastEx || []).includes(v)), v = pick(o); this.lastEx = [v, ...(this.lastEx || [])].slice(0, 3); return v; },
  *executeMore(v, e, s, x0) {
    const p = this.player, cut = (n, a = -.1) => FX.line(e.x - Math.cos(a) * n, -84 - Math.sin(a) * n, e.x + Math.cos(a) * n, -84 + Math.sin(a) * n, '#fff', 13, .3, .08);
    if (v === 3) { // slip past, sheathe without looking back
      this.pose(p, POSE.def2); yield* wait(.12, k => p.x = lerp(x0, e.x - s * 74, E.out(k))); AU.swing(1.1, .4); this.pose(p, ATK.l3.B); yield* wait(.13, k => { p.x = lerp(e.x - s * 74, e.x + s * 58, k); p.aim.rot = p.pose.rot = 360 * E.io(k); }); p.pose.rot = p.aim.rot = 0; cut(330, .16); this.inkFrame('#e9e2d2', '#0a0507', '背', .13); AU.cut(true); cam.lock.x = e.x + s * 20; cam.lock.z = 1.95; this.pose(p, POSE.noto); yield* wait(.46); AU.click(); FX.star(...toWorld(p, 6, -58), '#fff', 50, .25); this.kill(e, s, { split: 1, a: .2, kb: 60 }); AU.cut(true); cam.shake(.5); yield* wait(.2);
    } else if (v === 4) { // two strokes, one cross
      this.pose(p, ATK.l1.A); yield* wait(.12, k => p.x = lerp(x0, e.x - s * 92, E.out(k))); this.pose(p, ATK.l1.B); cut(300, .75); AU.cut(false); FX.blood(e.x, -84, s, 16); this.pose(e, POSE.hurt); cam.shake(.3); yield* wait(.15); this.pose(p, ATK.l2.B); cut(300, -.75); AU.cut(true); this.inkFrame('#b01320', '#0a0507', '十', .15); cam.shake(.6); FX.shock(e.x, -84, .04, 1.3); yield* wait(.18); this.kill(e, s, { split: 1, a: .75, kb: 260 }); FX.blood(e.x, -84, -s, 24); yield* wait(.16);
    } else { // over the shoulder, then straight down
      this.pose(p, POSE.def1, { g: 0, ox: 34, oy: 8 }); yield* wait(.13, k => p.x = lerp(x0, e.x - s * 46, E.out(k))); AU.dash(); const ex = e.x; this.pose(p, POSE.stagger, { lean: 34 }); this.pose(e, POSE.air); yield* wait(.27, k => { e.x = lerp(ex, p.x - s * 78, k); e.y = -Math.sin(k * Math.PI) * 130; e.pose.rot = e.aim.rot = lerp(0, 268, k); }); e.y = 0; this.pose(e, POSE.down); Object.assign(e.pose, POSE.down); p.face = -s; AU.thud(1); FX.dust(e.x, 0, 14, this.stageDef.dust, 300, 90); cam.shake(.6); this.pose(p, ATK.plunge.A); yield* wait(.2); this.pose(p, ATK.plunge.B); Object.assign(p.pose, ATK.plunge.B); this.inkFrame('#b01320', '#0a0507', '伏', .13); AU.cut(true); FX.blood(e.x, -20, s, 34, 700); FX.line(e.x + s * 30, -190, e.x, 0, '#fff', 13, .3); this.kill(e, -s, { kb: 20 }); e.y = 0; e.vy = 0; Object.assign(e.pose, POSE.down); yield* wait(.36);
    }
  },
  // two blades meeting: both blows are spent, and the foe's posture pays for it
  clash(e, a) {
    const q = e.atk; if (e.state !== 'attack' || !q || q.unb || !q.r[1] || a.iai || a.multi || e.mount || e.fodder || e.at < e.windT - .08 || e.at > e.windT + q.act || e.face === this.player.face || e.hits.has(this.player)) return false;
    const p = this.player, x = (e.x + p.x) / 2, y = e.y - 92; e.hits.add(p); if (e.def.boss && !e.doom && this.t - this.lockT > 15 && p.y === 0) { this.lockT = this.t; this.cine(this.bladeLock(e)); return true; }
    FX.sparks(x, y, 40, '#ffe0a0', 0, 1000, TAU); FX.star(x, y, '#fff', 130, .28); FX.ring(x, y, '#ffe6b8', 150, .3, 7); FX.kanji('鍔', x, y - 86, '#ffe9b8', 40, .5, -60); FX.shock(x, y, .03, 1); AU.clang(true); this.hitstop(.1); cam.shake(.4); post.ca = .5; e.post += 10 + a.p * .7; e.postT = 0; e.vx = p.face * 200; this.echo(6); this.style('clash', 13); this.score(30); if (e.post >= e.maxPost) this.stagger(e); else if (!e.def.boss) e.set('recoil'); return true;
  },
  *bladeLock(b) {
    const p = this.player, s = p.face, mx = clamp((b.x + p.x) / 2, this.lock[0] + 90, this.lock[1] - 90), L = P({ px: 34, py: 2, sa: -70, lean: 22, hx: 10, hy: -52, ax: 40, bx: -40 }); this.wantBox = 1; p.set('scene'); b.set('scene'); p.y = b.y = 0; p.vx = b.vx = 0; b.face = -s; this.pose(p, L); this.pose(b, L, { sa: -58 }); cam.lock = { x: mx, y: -104, z: 1.95, k: 12, r: s * .03 }; AU.clang(true); FX.star(mx, -110, '#fff', 200, .35); FX.shock(mx, -100, .05, 1.3); UI.flashKanji('鍔', .6); cam.shake(.6); UI.duel(Input.touch ? 'Tap <b>斬</b> again and again' : 'Hammer <kbd>J</kbd>'); Input.clear();
    let m = .5, t = 0, g = 0; const pull = [.3, .4, .52][Save.d.diff] + Math.min(4, this.stage) * .025; UI.lock(m);
    while (t < 3.2 && m > 0 && m < 1) { const d = yield; t += d; m -= pull * d; g -= d; if (Input.hit('atk', .5) || Input.hit('heavy', .5)) { m += .085; AU.grind(); FX.sparks(mx, -112, 9, '#ffd68a', 0, 620, TAU); cam.kick(s * 5, 0); } if (g < 0) { g = .07; FX.sparks(mx, -112, 3, '#ffb45c', 0, 420, TAU); } UI.lock(m); const o = (m - .5) * 60; p.x = mx - s * 44 + s * o; b.x = mx + s * 46 * b.scale + s * o; p.aim.lean = 20 + (m - .5) * 16; b.aim.lean = 20 - (m - .5) * 20; cam.lock.z += d * .07; cam.shake(.02); post.ca = .12; }
    UI.lock(-1); UI.duel(''); const win = m > .5; AU.clang(true); AU.cut(win); FX.sparks(mx, -110, 50, '#ffe0a0', 0, 1100, TAU); FX.shock(mx, -100, .06, 1.6); this.flash(.35); cam.shake(.8);
    if (win) { this.pose(p, ATK.l2.B); Object.assign(p.pose, ATK.l2.B); this.pose(b, POSE.def3); FX.line(mx - s * 200, 10, mx + s * 210, -200, '#fff', 14, .3); FX.blood(b.x, -90, s, 24); b.hp = Math.max(1, b.hp - b.maxHp * .06); UI.verdict('Unmoved', 'Their guard is open'); this.stat('lock'); this.style('lock', 22); this.echo(18); this.score(300); yield* wait(.3); this.endCine(); b.post = Math.min(b.maxPost, b.post + b.maxPost * .42); if (b.post >= b.maxPost) this.stagger(b); else { b.set('recoil'); b.vx = s * 420; } }
    else { this.pose(p, POSE.def3); UI.verdict('Driven back', 'Their blade was heavier'); yield* wait(.25); this.endCine(); p.vx = -s * 760; p.post = Math.min(p.maxPost * .85, p.post + 45); p.postT = 0; p.inv = .4; b.set('idle'); b.cd = .35; }
  },
  moonCleave() { const p = this.player, f = p.face; FX.line(p.x, -86, p.x + f * 2600, -86, '#fff', 26, .45, .05); FX.line(p.x, -90, p.x + f * 2600, -90, this.bladeCol, 60, .5, .05); FX.kanji('月', p.x + f * 60, -240, this.bladeCol, 110, .9, -20); FX.shock(p.x, -80, .06, 2); this.flash(.3); AU.thunder(); cam.shake(.6); for (const e of this.enemies) if (!e.dead && (e.x - p.x) * f > 0 && Math.abs(e.x - p.x) < 1100) this.hitEnemy(e, 40 * p.m.dmg, 36, { kb: 260, heavy: 1, proj: 1, kind: 'moon' }); },
  dragon() { const p = this.player, x = p.x + p.face * 90; FX.fx.push({ k: 'drag', x, y: 0, t: 0, l: .8, c: this.bladeCol, d: p.face }); AU.roar(); cam.shake(.5); FX.shock(x, -100, .05, 1.6); for (const e of this.enemies) if (!e.dead && Math.abs(e.x - x) < 190) this.hitEnemy(e, 24 * p.m.dmg, 24, { kb: 40, heavy: 1, proj: 1, launch: 1, kind: 'dragon' }); },
  freeze(x, r) { FX.ring(x, -60, '#bfe6ff', r, .5, 10); for (let i = 0; i < 16; i++) FX.add({ k: 'ember', x: x + rand(-r, r) * .7, y: -rand(150), vx: 0, vy: -30, g: 60, l: rand(.5, 1.1), c: '#cfeaff', w: rand(1.5, 4), dr: 1 }); for (const e of this.enemies) if (!e.dead && Math.abs(e.x - x) < r) e.chill = 2.6; },
  wardable(f) { return this.enemies.find(e => e !== f && !e.dead && !e.ward && !e.fodder && !e.entering && !e.def.caster); },
  castWard(f) { const e = this.wardable(f); if (!e) return; e.ward = 1; FX.line(f.x, f.y - 110, e.x, e.y - 90, '#bfe6ff', 6, .4); FX.ring(e.x, e.y - 80, '#bfe6ff', 110, .5, 6); FX.kanji('護', e.x, e.y - 180, '#dff2ff', 40, .8, -20); AU.spirit(); this.once('ward', 'A <b>ward</b> swallows one blow. Cut down the seer who cast it'); },
  home(q, dt) { const tg = q.team ? this.player : q.k === 'wisp' ? (q.tg && !q.tg.dead ? q.tg : q.tg = this.nearest(this.player, 620, 0)) : null; if (!tg || q.t < .25) { q.vy += 260 * dt * (q.k === 'orb' && q.team ? 1 : 0); return; } const v = q.k === 'wisp' ? 620 : 300, a = Math.atan2(q.vy, q.vx), b = Math.atan2(tg.y - 82 - q.y, tg.x - q.x); let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI; const n = a + clamp(d, -1, 1) * Math.min(Math.abs(d), (q.k === 'wisp' ? 9 : 2.3) * dt); q.vx = Math.cos(n) * v; q.vy = Math.sin(n) * v; },

  // ── coins ──
  drop(e) {
    if (this.kind === 'dojo' || this.ride) { if (this.ride) this.mon += Math.round(6 * this.player.m.coin); return; } const n = e.fodder ? (Math.random() < .4 ? 1 : 0) : e.def.boss ? (e.def.duel ? 14 : 22) : Math.min(9, Math.ceil(e.def.pts / 70));
    for (let i = 0; i < n; i++) this.loot.push({ k: 'c', x: e.x + rand(-20, 20), y: e.y - rand(40, 110), vx: rand(-260, 260), vy: -rand(200, 620), t: rand(-.15, .1), v: 4 * this.player.m.coin }); if (e.elite) this.loot.push({ k: 'h', x: e.x, y: e.y - 90, vx: rand(-60, 60), vy: -420, t: -.2, v: 14 }); if (this.loot.length > 60) this.loot.splice(0, this.loot.length - 60);
  },
  extras(w, ew, dt) {
    const p = this.player, cg = this.cg;
    if (!cg) for (const q of this.echoes) { q.t -= ew; const a = q.a, R = a.r[1] * q.src.scale; if (q.t < .2 && !q.g) { q.g = 1; if (!this.vow('dark')) FX.star(q.x + q.face * 60, q.y - 110, '#e6d6ff', 40, .2); AU.tone({ f0: 2400, d: .2, v: .04, rev: .5 }); } if (q.t <= 0) { q.done = 1; FX.crescent({ x: q.x + q.face * 10, y: q.y - 84, face: q.face, r: R + 26, w: 56, a0: a.spin ? -190 : a.A.sa, a1: a.spin ? 190 : a.B.sa, ry: a.ry || 1, c: '#cdb4ff', l: .28 }); AU.swing((a.pitch || 1) * 1.3, .2); const d = (p.x - q.x) * q.face; if (!p.dead && (a.spin ? Math.abs(d) < R : d > -a.r[0] && d < R + 20) && p.y - 125 < q.y + a.h[1] && p.y > q.y + a.h[0]) { const r = this.struck(null, { d: q.d, p: a.p * .5, kb: 110, unb: a.unb }, q.face), e = q.src; if (r === 'deflect' && !e.dead && e.state !== 'stagger' && e.state !== 'scene') { e.post += 16; e.postT = 0; if (e.post >= e.maxPost) this.stagger(e); } } } }
    this.echoes = this.echoes.filter(q => !q.done && !q.src.dead);
    for (const q of this.petals) { q.t -= w; if (q.t <= 0) { q.done = 1; if (!q.e.dead) { for (let i = 0; i < 7; i++) FX.add({ k: 'leaf', x: q.e.x, y: q.y, vx: rand(-300, 300), vy: rand(-300, 60), g: 200, l: rand(.5, 1.1), c: pick(['#ffb7d0', '#ff8fb4', '#ffe0ea']), w: rand(4, 8), dr: 2, a: rand(TAU), va: rand(-9, 9) }); FX.ring(q.e.x, q.y, '#ff9fc0', 70, .25, 5); this.hitEnemy(q.e, q.d, 4, { kb: 20, twin: 1, proj: 1 }); } } } this.petals = this.petals.filter(q => !q.done);
    for (const q of this.loot) { q.t += w; if (q.t > .55) { const dx = p.x - q.x, dy = p.y - 70 - q.y, d = Math.hypot(dx, dy) || 1, v = 500 + q.t * 900; q.x += dx / d * v * w; q.y += dy / d * v * w; if (d < 34 && !p.dead) { q.done = 1; if (q.k === 'h') { this.heal(q.v); AU.spirit(); } else { this.mon += q.v; this.monAll += q.v; AU.coin(); FX.sparks(q.x, q.y, 3, '#ffe08a', 0, 200, TAU); } } } else { q.vy += 1500 * w; q.x += q.vx * w; q.y += q.vy * w; if (q.y > -6) { q.y = -6; q.vy *= -.5; q.vx *= .6; } } } this.loot = this.loot.filter(q => !q.done);
    if (p.m.wisp && this.fight && !cg && !p.dead && (p.wispT -= w) < 0) { const e = this.nearest(p, 460, 0); p.wispT = 1.5 / p.m.wisp; if (e) { const a = this.t * 3; this.projs.push({ k: 'wisp', x: p.x + Math.cos(a) * 50, y: p.y - 100, vx: Math.cos(a) * 300, vy: -300, d: 6 * p.m.dmg, t: 0, l: 1.7, team: 0, src: p, hits: new Set(), tg: e }); AU.tone({ f0: 900, f1: 1500, d: .15, v: .04, rev: .5 }); } }
    if (this.kind === 'dojo') { p.hp = Math.min(p.maxHp, p.hp + 22 * w); p.echo = Math.min(100, p.echo + 7 * w); } if (this.npc) { const f = this.npc.f; f.t += dt; Object.assign(f.aim, POSE.relax, { hy: -64 + Math.sin(this.t * 1.7) }); f.face = sgn(p.x - f.x); f.finish(dt, 8); }
    this.deedT = (this.deedT || 0) - dt; if (this.deedT < 0 && !cg && this.kind !== 'dojo') { this.deedT = .8; this.checkDeeds(); }
  },
  deedNow(id) { const d = Save.d; return id === 'kills2' ? d.s.kills || 0 : id === 'wins' ? d.wins : id === 'arms' ? d.won.length : id === 'vigil' ? d.vigil : id === 'rush' ? (d.rush ? 1 : 0) : d.s[id] || 0; },
  checkDeeds() { const d = Save.d; for (const q of DEEDS) if (!d.deeds[q[0]] && this.deedNow(q[0]) >= q[4]) { d.deeds[q[0]] = 1; d.honor += q[5]; if (q[6] && !d.fits.includes(q[6])) d.fits.push(q[6]); Save.save(); UI.toast(q); return; } },

  // ── drawing extras ──
  drawField(c, g) { // things that stand behind the fighters
    if (this.npc) { const n = this.npc, x = n.x; if (n.k === 'shrine') { c.fillStyle = shade('#5a4636'); c.fillRect(x - 44, -96, 88, 90); c.fillStyle = shade('#20161a'); c.fillRect(x - 24, -80, 48, 66); c.save(); c.translate(x, 0); roof(c, -92, 150, 46, shade('#33242a'), this.stageDef.rim); c.restore(); dot(g, x, -46, 90, '#ff9a3c', .6); dot(g, x, -46, 24, '#ffe6b0', .9); } else { c.fillStyle = shade('#4a3524'); c.fillRect(x - 150, -58, 92, 52); c.fillRect(x - 160, -64, 112, 8); c.fillStyle = shade('#7a2a2a'); c.fillRect(x - 150, -56, 92, 14); c.fillStyle = shade('#2a1a18'); c.fillRect(x - 104, -190, 5, 130); dot(g, x - 102, -186, 95, '#ffb45c', .75); dot(g, x - 102, -186, 26, '#fff0c8', 1); this.drawFighter(c, n.f); } }
    const R = this.ride; if (!R) return; if (R.gap) { const x = R.gap; c.fillStyle = '#07040c'; c.beginPath(); c.moveTo(x, -8); c.lineTo(x + 34, 90); c.lineTo(x + 20, 700); c.lineTo(x + 640, 700); c.lineTo(x + 606, 110); c.lineTo(x + 640, -8); c.fill(); dot(c, x + 320, 260, 420, '#6a5a8c', .5, 120); }
    for (const o of R.obs) { if (Math.abs(o.x - cam.x) > W) continue; c.save(); c.translate(o.x, 0); c.fillStyle = shade('#3a261c'); for (const [a, y, l] of [[-.5, -28, 76], [.5, -28, 76], [0, -34, 92]]) { c.save(); c.translate(0, y); c.rotate(a); c.fillRect(-l / 2, -6, l, 12); c.restore(); } c.restore(); for (let i = 0; i < 5; i++) dot(g, o.x - 30 + i * 15, -44 - Math.abs(Math.sin(this.t * 13 + i)) * 26, 26, i % 2 ? '#ffb040' : '#ff5a1c', .55); if (!o.hit && o.x > this.player.x) { g.fillStyle = '#ff4a40'; g.globalAlpha = .7 + .3 * Math.sin(this.t * 18); g.font = '46px "Yuji Boku",serif'; g.textAlign = 'center'; g.fillText('跳', o.x, -120); g.globalAlpha = 1; } }
    for (const h of R.loose) drawHorse(c, h);
  },
  drawExtras(c, g, vis) {
    const p = this.player, T = this.t; g.globalCompositeOperation = 'lighter';
    for (const q of this.echoes) { const k = 1 - clamp(q.t / .5); c.globalAlpha = .25 + k * .45; drawFigure(c, { x: q.x, y: q.y, face: q.face, scale: q.src.scale, look: q.src.look, vx: 0, pose: mix({}, q.a.A, q.a.B, clamp(k * 6 - 5)) }, '#b79aff'); c.globalAlpha = 1; }
    for (const e of vis) { if (e.dead || e === p) continue; const s = e.scale, y = e.y - 84 * s;
      if (e.elite) dot(g, e.x, y, 120 * s, ELITE[e.elite][2], .16 + .05 * Math.sin(T * 5)); if (e.chill > 0) dot(g, e.x, y, 90 * s, '#8fd4ff', .3);
      if (e.ward) { g.strokeStyle = '#bfe6ff'; g.lineWidth = 2.6; g.globalAlpha = .6 + .25 * Math.sin(T * 6); g.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * TAU + T * .5; g.lineTo(e.x + Math.cos(a) * 66 * s, y + Math.sin(a) * 84 * s); } g.stroke(); g.globalAlpha = 1; }
      if (e.mark > 0) { const r = 15 + 3 * Math.sin(T * 12), yy = y - 6; g.save(); g.translate(e.x, yy); g.rotate(T * 2); g.strokeStyle = this.bladeCol; g.lineWidth = 3; g.globalAlpha = clamp(e.mark); g.strokeRect(-r, -r, r * 2, r * 2); g.restore(); dot(g, e.x, yy, 20, this.bladeCol, clamp(e.mark)); }
      if (e.atk && e.atk.gun && e.stage === 0) { const J = solve(e.pose), [x, yy] = toWorld(e, J.hand[0] + 46, J.hand[1] - 4), a = e.aimA || 0, k = clamp(e.at / e.windT), hot = e.at > e.windT - .34; g.strokeStyle = hot ? '#fff' : '#ff3a30'; g.globalAlpha = hot ? .9 : .2 + k * .45; g.lineWidth = hot ? 3 : 1.4; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + Math.cos(a) * 1500, yy + Math.sin(a) * 1500); g.stroke(); g.globalAlpha = 1; } }
    for (const q of this.loot) if (q.k === 'h') { dot(g, q.x, q.y, 34, '#7dffae', .8); dot(g, q.x, q.y, 12, '#fff', 1); } else { const w = Math.abs(Math.cos(q.t * 9 + q.x)) * 6 + 1.5; c.fillStyle = '#e9b84a'; c.beginPath(); c.ellipse(q.x, q.y, w, 7, 0, 0, TAU); c.fill(); c.fillStyle = '#4a3010'; c.fillRect(q.x - w * .25, q.y - 2, w * .5, 4); dot(g, q.x, q.y, 14, '#ffcf6a', .35); }
    if (!p.dead && !this.hideP) for (let i = 0; i < p.m.wisp; i++) { const a = T * 2.6 + i * TAU / p.m.wisp; dot(g, p.x + Math.cos(a) * 52, p.y - 92 + Math.sin(a * 1.3) * 22, 20, this.bladeCol, .8); dot(g, p.x + Math.cos(a) * 52, p.y - 92 + Math.sin(a * 1.3) * 22, 7, '#fff', 1); }
  },
  // the red field: everything becomes shadow against a setting sun
  drawSil(c, g, all) {
    screenSpace(c); const s = this.silCv || (this.silCv = (() => { const v = mkCanvas(8, 720), x = v.getContext('2d'); x.fillStyle = lin(x, 0, 0, 0, 560, [[0, '#3d0509'], [.45, '#a3131b'], [.8, '#e2402a'], [1, '#ff8a4a']]); x.fillRect(0, 0, 8, 720); return v; })()); c.drawImage(s, 0, 0, W, H);
    const gy = H / 2 - (cam.y + cam.sy) * cam.z, sx = W * .5 - (cam.x % 4000) * .01, r = 232; c.fillStyle = '#ffe9c4'; c.beginPath(); c.arc(sx, gy - 205, r, 0, TAU); c.fill(); c.save(); c.globalAlpha = .13; c.fillStyle = '#7a0d10'; c.font = '330px "Yuji Boku","Noto Serif CJK JP",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const n = kanjiNum(Math.max(0, this.silN || 0)); c.font = `${n.length > 2 ? 150 : n.length > 1 ? 220 : 330}px "Yuji Boku","Noto Serif CJK JP",serif`; c.globalAlpha = .55; c.fillText(n, sx, gy - 235); c.restore(); g.globalCompositeOperation = 'lighter'; dot(g, sx, gy - 205, r * 2, '#ff7a3a', .16);
    c.fillStyle = '#4a070d'; for (let i = 0; i < 60; i++) { const x = ((i * 97.3 - cam.x * .55) % (W + 80) + W + 80) % (W + 80) - 40, h = 26 + (i * 37 % 40); c.beginPath(); c.moveTo(x - 3, gy); c.quadraticCurveTo(x + 4, gy - h * .6, x + 14 + Math.sin(this.t * 2 + i) * 6, gy - h); c.lineTo(x + 5, gy); c.fill(); }
    cam.apply(c); cam.apply(g); const K = '#080305', p = this.player; c.fillStyle = K; c.fillRect(cam.x - 2000, -5, 4000, 900); for (let i = Math.floor((cam.x - W) / 17); i < (cam.x + W) / 17; i++) { const h = 10 + (i * 7919 % 23 + 23) % 23; c.beginPath(); c.moveTo(i * 17 - 2, -3); c.lineTo(i * 17 + 5 + Math.sin(this.t * 2.4 + i) * 3, -h); c.lineTo(i * 17 + 3, -3); c.fill(); }
    for (const f of all) { if (Math.abs(f.x - cam.x) > W) continue; c.globalAlpha = f.fade; if (f === p) { if (p.rope) { p.rope2.draw(c, '#e9dcc0'); p.rope.draw(c, '#fff6e0'); } drawFigure(c, f, K); } else this.drawFighter(c, f, K); c.globalAlpha = 1; } g.globalCompositeOperation = 'source-over'; for (const f of all) if (f.fade > .9 && Math.abs(f.x - cam.x) < W) drawFigure(g, f, '#000'); g.globalCompositeOperation = 'lighter'; this.drawExtras(c, g, []); this.drawProjs(c, g); FX.draw(c, g);
  },

  // ── arts ──
  rollArts(n, luck = 0, min = 0) {
    const has = id => this.arts[id] > 0, wt = [60 - luck * 22, 28 + luck * 14, 5 + luck * 9, this.stage > 0 ? 6 : 0, 16], ok = m => ARTS.filter(a => (this.arts[a.id] || 0) < a.max && (!a.need || a.need.every(has)) && (a.r >= m || a.r > 2)); let pool = ok(min); if (pool.length < n) pool = ok(0); const out = [];
    while (out.length < n && pool.length) { const cnt = pool.reduce((s, a) => (s[a.r] = (s[a.r] || 0) + 1, s), {}), w = a => Math.max(1, wt[a.r]) / cnt[a.r]; let r = rand(pool.reduce((s, a) => s + w(a), 0)); const a = pool.find(q => (r -= w(q)) <= 0) || pool[0]; out.push(a); pool = pool.filter(q => q !== a); } return out;
  },
  takeArt(a, quiet) { const p = this.player; this.arts[a.id] = (this.arts[a.id] || 0) + 1; a.ap(p.m, p); UI.arts(this.arts); if (quiet) return; AU.gong(a.r === 2 ? .7 : .35); const col = ['#ffd98a', '#9fd0ff', '#ffb347', '#ff5a5a', '#d6a6ff'][a.r]; FX.ring(p.x, p.y - 70, col, 220, .6, 10); FX.embers(p.x, 0, a.r === 2 ? 60 : 26, col, 240); FX.kanji(a.k, p.x, p.y - 210, col, 90, 1.2, -20); if (a.r === 2) { FX.shock(p.x, p.y - 70, .06, 2); this.flash(.3, 1, .85, .5); } },
  *choose(luck = 0, min = 0) { this.control = false; let sel = null; const deal = () => { const c = this.rollArts(3, luck, min); if (!c.length) { sel = -1; return; } UI.upgrade(c, this.arts, this.rerolls, a => sel = a, () => { if (this.rerolls > 0) { this.rerolls--; deal(); } }); }; deal(); AU.koto(5, .3); while (!sel) yield; UI.show(null); if (sel !== -1) this.takeArt(sel); Input.clear(); yield* wait(.35); this.control = !this.noControl; },
  *ask(o) { this.control = false; let r = -1; Input.clear(); UI.choice(o, i => r = i); while (r < 0) yield; UI.show(null); Input.clear(); yield* wait(.2); this.control = !this.noControl; return r; },

  // ── a run ──
  waves(i, w) {
    if (!i && !w && !this.cyc && this.kind !== 'vigil') return STAGES[0].waves[0].map(g => [...g]); const s = Math.min(i, 4), out = [], n = w === 2 && i > 1 ? 3 : 2; for (let g = 0; g < n; g++) { let b = 2 + s * .72 + w * .35 + g * .45 + this.cyc * 1.4 - (n > 2 ? .8 : 0), far = 0; const l = []; while (b > .6 && l.length < 7) { const k = pick(POOL[s]), r = FOE[k].ranged ? 1 : 0; if (COST[k] > b + .5 || r && far > 1 || k === 'brute' && l.filter(q => q === 'brute').length > 1) { b -= .12; continue; } far += r; b -= COST[k]; l.push(k); } if (l.every(k => FOE[k].ranged)) l.push('ronin'); out.push(l); } return out;
  },
  *battle(gate, gs, elite) {
    const p = this.player; UI.go(true); while (p.x < gate - 80 || this.cg) yield; UI.go(false); this.lock = [gate - 760, gate + 760]; this.fight = true; AU.wantInten = 1; let q = 0; const mk = elite || this.vow('horde');
    for (let g = 0; g < gs.length; g++) {
      this.lastWave = g === gs.length - 1; const lead = mk && this.lastWave ? gs[g].findIndex(k => !FOE[k].ranged) : -1; for (const [j, k] of gs[g].entries()) { const e = this.spawn(k, q++, j === lead ? pick(Object.keys(ELITE)) : undefined); if (e.elite) { AU.roar(); UI.verdict(T('{0} foe', T(ELITE[e.elite][1])), T('Marked with {0}', ELITE[e.elite][0])); } if (k === 'archer') this.once('arrow', 'Deflect an arrow to send it back to its owner'); if (k === 'teppo') this.once('gun', 'The red line turns <b>white</b> just before the shot. Deflect it, or be elsewhere'); yield* wait(.28); }
      if (!this.stage && !g && gate < 900) this.once('parry', 'A <b>white glint</b> means a blade is coming. Tap <kbd>L</kbd> on the strike to deflect'); while (this.enemies.filter(e => !e.dead).length > (this.lastWave ? 0 : 1)) yield;
    } yield* this.calm(gate);
  },
  *calm(gate, heal = 11) { this.lastWave = false; this.fight = false; AU.wantInten = .15; yield* wait(1); while (this.cg) yield; this.heal(heal); this.lock = [gate - 760, gate + 2260]; },
  *fork(i) {
    const last = this.lastRoad, keys = Object.keys(ROADS).filter(k => k !== last && !(k === 'shop' && this.mon < 50) && !(k === 'duel' && !i && !this.cyc)), out = []; while (out.length < 3) { const l = keys.filter(k => !out.includes(k)); let r = rand(l.reduce((s, k) => s + ROADS[k].w, 0)); out.push(l.find(k => (r -= ROADS[k].w) <= 0) || l[0]); } if (!out.some(k => ['fight', 'elite', 'hundred', 'duel'].includes(k))) out[0] = 'elite';
    this.once('fork', 'Each road leads to the same master, by different company'); const r = yield* this.ask({ t: 'The road divides', o: out.map(k => ({ k: ROADS[k].k, n: ROADS[k].n, d: ROADS[k].d, s: ROADS[k].g })) }); return this.lastRoad = out[r];
  },
  *encounter(road, gate) {
    const i = this.stage, p = this.player;
    if (road === 'fight') { yield* this.battle(gate, this.waves(i, 1)); yield* this.choose(0); }
    else if (road === 'elite') { yield* this.battle(gate, this.waves(i, 1), true); yield* this.choose(1, 1); }
    else if (road === 'hundred') { yield* this.hundred(gate); yield* this.choose(.5); }
    else if (road === 'duel') { const k = pick(DUELISTS.filter(d => d !== this.lastDuel)); this.lastDuel = k; yield* this.master(k, gate + 200); yield* this.calm(gate, 18); yield* this.choose(2, 2); }
    else { const f = new Fighter('trader', gate + 40, -1); f.noWeapon = 1; this.npc = { k: road, x: gate + 40, f }; UI.go(true); while (p.x < gate - 90 || this.cg || p.y < 0) yield; UI.go(false); if (road === 'shop') yield* this.shop(); else yield* this.wayside(); this.lock = [gate - 760, gate + 2260]; }
  },
  *shop() {
    const st = 1 + this.stage * .12 + this.cyc * .5, arts = this.rollArts(3, 1).map(a => ({ a, c: Math.round(PRICE[a.r] * st / 5) * 5 })), items = [...arts, { n: 'Warm sake', k: '酒', d: 'Restore 45% of your health.', c: Math.round(45 * st / 5) * 5, f: () => this.heal(this.player.maxHp * .45) }, { n: 'Fortune slip', k: '運', d: 'One more chance to draw arts again.', c: 30, f: () => this.rerolls++ }];
    for (; ;) { const r = yield* this.ask({ t: 'The lantern trader', sub: T('You carry {0} 文', Math.floor(this.mon)), row: 1, o: [...items.map(q => ({ k: q.a ? q.a.k : q.k, n: q.a ? q.a.n : q.n, d: q.a ? q.a.d : q.d, s: q.sold ? 'Sold' : `${q.c} 文`, r: q.a && q.a.r, off: q.sold || this.mon < q.c })), { n: 'Walk on', leave: 1 }] }); const q = items[r]; if (!q) return; this.mon -= q.c; q.sold = 1; AU.coin(); if (q.a) this.takeArt(q.a); else { q.f(); AU.gong(.3); } }
  },
  *wayside() {
    const p = this.player, r = yield* this.ask({ t: 'An old shrine', sub: 'The candle has not gone out', o: [{ k: '水', n: 'Drink', d: 'Restore half of your health.', s: 'Healing' }, { k: '祈', n: 'Pray', d: 'Raise maximum health by 15 and fill your Echo.', s: 'Strength' }, { k: '血', n: 'Bleed on the stone', d: 'Give a third of your health for a legendary art.', s: 'A bargain' }] });
    if (r === 0) this.heal(p.maxHp * .5); if (r === 1) { p.maxHp += 15; p.hp += 15; this.echo(100); FX.ring(p.x, -70, '#ffe6b0', 220, .6, 8); AU.gong(.6); } if (r === 2) { p.hp = Math.max(1, p.hp - p.maxHp / 3); FX.blood(p.x, -80, 1, 30); AU.hurt(); this.flash(.3, .7, 0, 0); yield* wait(.5); yield* this.choose(2, 2); }
  },
  *hundred(gate) {
    const p = this.player; UI.go(true); while (p.x < gate - 80 || this.cg) yield; UI.go(false); const goal = [34, 40, 46, 52, 60][Math.min(4, this.stage)]; this.lock = [gate - 900, gate + 900]; this.silN = goal;
    yield* this.trans(() => { this.sil = 1; FX.clear(); FX.bloodCol = '#0a0406'; AU.gong(.9); }); UI.flashKanji('百', 1.2); UI.hint('Every blow kills. <b>Do not stop.</b>', 4); this.fight = true; AU.wantInten = 2; const k0 = this.n.kills; let nx = .5, q = 0;
    while (this.n.kills - k0 < goal) { const d = yield, left = goal - (this.n.kills - k0), al = this.enemies.filter(e => !e.dead).length; this.silN = left; nx -= d; if (nx < 0 && al < Math.min(12, left)) { nx = .16; const e = this.spawn(pick(['ronin', 'ronin', 'ash', 'ninja']), q++); e.fodder = 1; e.dmg *= .5; e.cd = rand(.2, .9); e.def = { ...e.def, guard: 0, evade: 0, spd: e.def.spd * 1.35 }; } }
    this.silN = 0; this.slowmo(.15, 1); AU.gong(1); this.stat('hund'); this.score(1200); this.mon += 40; yield* wait(1.3); while (this.cg) yield; yield* this.trans(() => { this.sil = 0; FX.bloodCol = null; this.enemies = []; FX.clear(); }); UI.verdict('The field is silent', T('{0} fell', goal)); yield* this.calm(gate, 16);
  },
  // a named opponent: standoff, fight, final cut
  *master(kind, bx) {
    const p = this.player; UI.go(true); this.lock = [this.lock[0], bx + 1250]; this.lastWave = false; this.bossDown = false; const b = new Enemy(kind, bx, -1, this.lv); b.calm = true; b.cd = 9; this.enemies.push(b); this.phase2 = false; b.set('scene'); this.pose(b, POSE.relax); while (p.x < bx - 640 || p.y < 0 || this.cg) yield; UI.go(false); this.lock = [bx - 850, bx + 850]; Input.clear(); this.cine(this.standoff(b)); while (!this.bossDown) yield;
    this.bossDown = false; UI.boss(null); this.fight = false; AU.wantInten = .1; this.enemies.forEach(e => { if (!e.dead) this.kill(e, 1); }); yield* wait(.5); return b;
  },
  *arrive() { const p = this.player; this.noControl = true; this.control = false; while (p.x < 60) { p.vx = 400; yield; } this.noControl = false; this.control = true; },
  *run(i) {
    for (; ; i++) {
      const S = STAGES[i], p = this.player, first = !i && !this.cyc; UI.card(S, i, this.cyc); yield* this.arrive(); if (first) this.once('move', Input.touch ? '<b>斬</b> cuts · hold <b>重</b> then release for a charged strike · <b>守</b> guards' : '<kbd>J</kbd> cut · <kbd>K</kbd> launch, or hold and release for a <b>charged strike</b> · <kbd>L</kbd> guard · <kbd>Shift</kbd> dash');
      if (i < 5) {
        yield* this.battle(760, this.waves(i, 0)); if (first) this.once('kun', 'Throw a kunai with <kbd>U</kbd>, then press again to appear beside whoever it struck'); yield* this.encounter(i === 4 ? 'hundred' : yield* this.fork(i), 2210); yield* this.battle(3660, this.waves(i, 2)); this.heal(9); yield* this.master(S.boss, 5350);
      } else { this.lock = [-600, 3200]; UI.go(true); while (p.x < 700) yield; UI.verdict('Every cut leaves an echo', ''); while (p.x < 1500) yield; UI.verdict('This is where they gather', ''); yield* this.master('zan', 2600); }
      UI.verdict(`${S.kanji} — ${T('cleansed')}`, T('{0} has fallen', T(FOE[S.boss].name))); this.heal(p.maxHp * .35); if (this.pts > Save.d.best && this.kind === 'road') Save.d.best = this.pts; Save.d.bestStage = Math.max(Save.d.bestStage, this.cyc * 5 + i + 1); yield* wait(2);
      const sixth = i === 4 && (Save.d.wins > 0 || this.cyc > 0); if (i === 4) { Save.d.wins++; if (!Save.d.won.includes(p.kitId)) Save.d.won.push(p.kitId); } if (i === 5) this.stat('sixth'); Save.save();
      if (i === 5 || i === 4 && !sixth) { this.control = false; this.noControl = true; this.bank(); if (this.kind === 'road') { Save.d.run = null; Save.save(); } UI.victory(i === 5 ? 'sixth' : 'road'); AU.gong(.8); while (!this.go) yield; const go = this.go; this.go = null; if (go === 'title') { yield* this.trans(() => this.title()); return; } this.cyc++; i = -1; }
      yield* this.choose(1); if (i === 1) { yield* this.leave(); yield* this.nightRide(); const n = i + 1; yield* this.trans(() => this.dismount(n)); continue; }
      yield* this.leave(); const n = i + 1; yield* this.trans(() => this.load(n));
    }
  },
  *leave() { const p = this.player; this.control = false; this.noControl = true; this.lock = [p.x - 900, 99999]; p.face = 1; let t = 0; while (t < 1.1) { p.vx = 430; t += yield; } },

  // ── the night ride ──
  unhorse(f) { const m = f.mount; f.mount = null; if (!m) return; m.v = this.ride ? this.ride.v * .62 : 0; this.ride && this.ride.loose.push(m); if (f === this.player && this.ride) { this.ride.stop = 1; f.vx = this.ride.v * .5; } f.vy = -340; f.y = Math.min(f.y, -40); },
  rideStep(w) {
    const R = this.ride, p = this.player; w *= this.cg ? this.cts : 1; R.t += w; R.v = damp(R.v, R.stop ? 0 : 880, R.stop ? .9 : 1.6, w); R.x += R.v * w; if (p.mount) stepHorse(R.h, w, R.v, 1); for (const h of R.loose) { h.x += h.v * w; stepHorse(h, w, h.v); } R.loose = R.loose.filter(h => Math.abs(h.x - cam.x) < W * 1.2);
    if (!R.stop && !R.gap && (R.next -= w) < 0) { R.next = rand(3.2, 5.4); R.obs.push({ x: R.x + W * .95 }); this.once('hurdle', 'Leap the barricades with <kbd>W</kbd>'); } R.obs = R.obs.filter(o => o.x > R.x - W); if (Math.random() < w * 26) FX.add({ k: 'leaf', x: R.x + rand(-W * .2, W * .8), y: -rand(10, 260), vx: 0, vy: -rand(40), g: 30, l: 1.4, c: pick(['#ffe9c8', '#e9c79a']), w: rand(2, 5), dr: .5, a: rand(TAU), va: rand(-6, 6) });
  },
  *nightRide() {
    const p = this.player; yield* this.trans(() => {
      this.clearField(); this.stageDef = RIDE; RIDE.build(); Scene.setup(RIDE, 100); AU.setSong(RIDE.song); AU.wantInten = 1.3; const h = newHorse(); this.ride = { t: 0, x: 0, off: -160, v: 560, obs: [], loose: [], next: 7, h }; p.mount = h; p.set('idle'); p.x = -160; p.y = -54; p.vx = 0; p.rope.p = p.rope2.p = null; this.lock = [-1e9, 1e9]; cam.x = 60; cam.y = -190; UI.boss(null); UI.go(false);
    });
    const R = this.ride, h0 = this.n.hits; UI.card(RIDE, -1, 0); this.noControl = false; this.control = true; this.fight = true; this.once('ride', 'Hold your seat: <kbd>A</kbd> <kbd>D</kbd> to close in, <kbd>J</kbd> to cut either side, <kbd>L</kbd> to deflect'); yield* wait(3.4);
    const gs = [['ronin', 'ronin'], ['ash', 'archer'], ['ronin', 'archer', 'ronin'], ['ash', 'ronin', 'archer', 'ash']]; let q = 0;
    for (let g = 0; g < gs.length; g++) { for (const k of gs[g]) { const e = new Enemy(k, 0, 1, this.lv); e.rs = q++ % 2 ? 1 : -1; e.mount = newHorse(pick(['#3a2a22', '#211a20', '#4a3a30']), e.look.obi); e.mount.off = e.rs * W * .75; e.maxHp = e.hp = Math.round(e.hp * .75); e.maxPost *= .8; this.enemies.push(e); yield* wait(.5); } while (this.enemies.filter(e => !e.dead).length > (g < gs.length - 1 ? 1 : 0)) yield; yield* wait(.5); }
    if (this.n.hits === h0) { this.stat('ride'); this.score(1500); } this.fight = false; AU.wantInten = .6; yield* wait(.8); R.obs = []; R.gap = R.x + W * 1.1; UI.duel(''); this.control = false; this.noControl = true; while (p.x < R.gap - 70) yield; // the broken bridge
    this.wantBox = 1; R.leap = 1; R.h.vy = -1130; R.h.y = -1; AU.gong(.9); AU.draw(); FX.shock(p.x, -100, .06, 2); FX.dust(p.x, 0, 20, RIDE.dust, 300, 160); this.slowmo(.2, 2.1); UI.flashKanji('跳', 1); AU.wantInten = 0; yield* wait(2.4); this.wantBox = 0; this.heal(p.maxHp * .15);
  },
  dismount(n) { const p = this.player; this.ride = null; p.mount = null; p.y = 0; p.vy = 0; p.face = 1; p.set('idle'); this.load(n); },

  // ── trials ──
  arena(i) { this.load(i); this.player.x = -320; },
  *vigil() {
    const p = this.player; let arena = this.stage; yield* this.arrive();
    for (let w = 1; ; w++) {
      if (w > 1 && w % 5 === 1) { yield* this.leave(); arena = pick([0, 1, 2, 3, 4].filter(q => q !== arena)); yield* this.trans(() => { this.stage = arena; this.arena(arena); }); yield* this.arrive(); }
      this.cyc = Math.floor(w / 12); this.stage = Math.min(4, Math.floor(w / 2.4)); this.level(); UI.verdict(T('Wave {0}', w), w % 5 === 0 ? 'Someone has come for you' : 'The moon does not set'); const gate = Math.max(300, p.x + 80); this.lock = [gate - 760, gate + 1500];
      if (w % 5 === 0) { yield* this.master(w % 10 ? pick(DUELISTS) : pick(['crow', 'enma', 'yuki', 'kage']), gate + 700); this.heal(p.maxHp * .3); } else yield* this.battle(gate, this.waves(this.stage, w % 3), w % 5 === 3);
      if (w > Save.d.vigil) Save.d.vigil = w; this.held = w; Save.save(); if (w % 2 === 0 || w % 5 === 0) yield* this.choose(w % 5 ? .3 : 1.6);
    }
  },
  *rush() {
    const p = this.player; yield* this.arrive(); for (let k = 0; k < 3; k++) yield* this.choose(1);
    for (let i = 0; i < 5; i++) { yield* this.master(STAGES[i].boss, 1300); this.heal(p.maxHp * .5); if (i === 4) break; UI.verdict(T('{0} remain', 5 - i - 1), T('{0} has fallen', T(FOE[STAGES[i].boss].name))); yield* wait(1.4); yield* this.choose(1.4); yield* this.leave(); const n = i + 1; yield* this.trans(() => this.load(n)); yield* this.arrive(); }
    const t = Math.round(this.time); this.record = !Save.d.rush || t < Save.d.rush; if (this.record) Save.d.rush = t; this.control = false; this.noControl = true; this.bank(); UI.victory('rush'); while (!this.go) yield; this.go = null; yield* this.trans(() => this.title());
  },
  *dojo() {
    const L = [['ronin', 'Watch for the <b>white glint</b>. Tap <kbd>L</kbd> as the blade lands to deflect'], ['ash', 'A thrust, or a low sweep marked <b>危</b>. Jump the sweep with <kbd>W</kbd>'], ['tate', 'His shield turns cuts. Throw <kbd>U</kbd>, press again to step behind him, or break it with <kbd>K</kbd>'], ['archer', 'Send his arrows back with <kbd>L</kbd>'], ['ninja', 'Dodge with <kbd>Shift</kbd> as he strikes, and time slows'], ['monk', 'He guards. Keep cutting to break his posture, then <kbd>J</kbd> beside him to execute'], ['brute', 'He ignores light cuts. Hold <kbd>K</kbd>, then release'], ['teppo', 'The line turns white, then he fires'], ['onmyo', 'Cut the spirit flames out of the air, then the seer']];
    this.lv = { hp: 1, post: 1, dmg: .8, guard: 1, move: 1, cd: 1.3, spd: .95 }; yield* this.arrive(); const g = 500; this.lock = [g - 760, g + 760]; this.fight = true; AU.wantInten = .6; for (let i = 0; ; i++) { const [k, h] = L[i % L.length]; UI.hint(h, 14); const e = this.spawn(k, i); while (!e.dead) yield; yield* wait(1.4); while (this.cg) yield; }
  },
  day() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; },
  omen() { const s = this.day(); let h = 7; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const r = seeded(h), take = (l, n) => { const c = [...l], o = []; while (o.length < n) o.push(c.splice(Math.floor(r() * c.length), 1)[0]); return o; }; return { day: s, arm: take(Object.keys(WEAPONS), 1)[0], arts: take(ARTS.filter(a => a.r < 3 && a.id !== 'revive'), 3), vows: take(VOWS.map(v => v[0]), 2) }; },

  // ── beginning, saving, resuming ──
  start(kind = 'road', resume) {
    AU.start(); UI.show(null); this.pending = () => {
      const R = resume && Save.d.run, o = kind === 'daily' ? this.omen() : null; if (kind === 'road' && !R && Save.d.run) { const q = Save.d.run; this.vows = q.vows; Save.d.honor += Math.round((q.pts - q.banked) / 80 * DIFF[q.diff][2] * this.vowMul()); Save.d.best = Math.max(Save.d.best, q.pts); Save.d.run = null; } this.kind = kind; this.vows = R ? R.vows : o ? o.vows : kind === 'road' ? [...Save.d.vows] : []; if (R) { Save.d.diff = R.diff; Save.d.arm = R.arm; } this.reset(); const p = this.player; Save.d.runs += R ? 0 : 1; this.lastRoad = null; this.held = 0; let n = this.testStage || 0;
      if (o) { p.arm(o.arm); o.arts.forEach(a => this.takeArt(a, 1)); } if (R) { for (const id in R.arts) for (let i = 0; i < R.arts[id]; i++) this.takeArt(ARTS.find(a => a.id === id), 1); Object.assign(this, { cyc: R.cyc, pts: R.pts, banked: R.banked, mon: R.mon, n: R.n, time: R.time, rerolls: R.rerolls, cmbBest: R.cmbBest }); p.m.revive = R.revive; p.maxHp = R.maxHp; p.hp = R.hp; p.echo = R.echo; n = R.stage; }
      if (kind === 'vigil') n = 3; if (kind === 'dojo') n = 2; this.load(n); this.mode = 'play'; UI.hud(true); this.flow = kind === 'vigil' ? this.vigil() : kind === 'rush' ? this.rush() : kind === 'dojo' ? this.dojo() : this.run(n);
    };
  },
  checkpoint() { const p = this.player; if (this.testing) return; Save.d.run = { stage: this.stage, cyc: this.cyc, pts: this.pts, banked: this.banked, mon: this.mon, arts: this.arts, n: this.n, time: this.time, rerolls: this.rerolls, cmbBest: this.cmbBest, arm: p.kitId, vows: this.vows, diff: Save.d.diff, hp: p.hp, maxHp: p.maxHp, echo: p.echo, revive: p.m.revive }; Save.save(); },
});
