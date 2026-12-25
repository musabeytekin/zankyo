// ───────── ZANKYŌ · game: rules, cinematics, flow, main loop ─────────
const BLADES = { moon: ['Moonlight', '#bfe0ff', 0], crimson: ['Crimson', '#ff5468', 250], jade: ['Jade', '#6dffc0', 250], gold: ['Sovereign', '#ffd35c', 500], violet: ['Void', '#b98aff', 800] };
const RANKS = [['鈍', 'Dull', 1, '#8d93a3'], ['技', 'Keen', 1.4, '#cfd8ea'], ['烈', 'Fierce', 1.9, '#ffd08a'], ['斬', 'Lethal', 2.5, '#ff9a4a'], ['鬼', 'Demonic', 3.3, '#ff4a4a'], ['神', 'Divine', 4.5, '#ffe27a']];
const ARTS = [
  { id: 'edge', k: '刃', n: 'Crimson Edge', d: 'Your blade deals 18% more damage.', max: 5, ap: m => m.dmg += .18 },
  { id: 'still', k: '静', n: 'Still Water', d: 'The deflect window widens by a third.', max: 2, ap: m => m.win += .05 },
  { id: 'steel', k: '響', n: 'Ringing Steel', d: 'Each deflect bursts outward, wounding all nearby.', max: 3, ap: m => m.shockP++ },
  { id: 'leech', k: '渇', n: 'Thirsting Blade', d: 'Every kill restores 4 health.', max: 3, ap: m => m.leech += 4 },
  { id: 'wave', k: '風', n: 'Severing Wind', d: 'Combo finishers and iai strikes release a flying cut.', max: 3, ap: m => m.wave++ },
  { id: 'bolt', k: '雷', n: 'Raijin’s Drum', d: 'Every sixth hit calls down lightning.', max: 3, ap: m => m.bolt++ },
  { id: 'burn', k: '火', n: 'Ember Oil', d: 'Hits set enemies alight for three seconds.', max: 3, ap: m => m.burn++ },
  { id: 'twin', k: '影', n: 'Shadow Twin', d: 'A shadow repeats each of your cuts for 35% damage.', max: 2, ap: m => m.twin++ },
  { id: 'step', k: '疾', n: 'Hare’s Step', d: 'Gain one more dash before you must rest.', max: 2, ap: m => m.dashes++ },
  { id: 'trail', k: '迅', n: 'Razor Gale', d: 'Dashing through enemies cuts them.', max: 3, ap: m => m.trail++ },
  { id: 'rage', k: '死', n: 'Death Before Dishonor', d: 'Below 35% health, deal 50% more damage.', max: 2, ap: m => m.rage += .5 },
  { id: 'vit', k: '命', n: 'Mountain Heart', d: 'Raise maximum health by 25 and heal 50.', max: 4, ap: (m, p) => { p.maxHp += 25; p.hp = Math.min(p.maxHp, p.hp + 50); } },
  { id: 'exec', k: '討', n: 'Executioner’s Rite', d: 'Executions restore 10 more health.', max: 2, ap: m => m.execHeal += 10 },
  { id: 'boom', k: '爆', n: 'Blossom of Blood', d: 'Executed enemies burst, staggering those around them.', max: 2, ap: m => m.execBoom++ },
  { id: 'cost', k: '空', n: 'Empty Mind', d: 'Zanshin needs 20 less Echo.', max: 2, ap: m => m.ultCost -= 20 },
  { id: 'ult', k: '千', n: 'Thousand Cuts', d: 'Zanshin deals 45% more damage.', max: 3, ap: m => m.ultHits += .45 },
  { id: 'echo', k: '鐘', n: 'Temple Bell', d: 'Gain Echo 30% faster.', max: 3, ap: m => m.echo += .3 },
  { id: 'crit', k: '眼', n: 'Hawk Eye', d: '14% chance for a cut to strike twice as deep.', max: 3, ap: m => m.crit += .14 },
  { id: 'aspd', k: '舞', n: 'Sword Dance', d: 'Attack 10% faster.', max: 3, ap: m => m.aspd += .1 },
  { id: 'armor', k: '鎧', n: 'Lacquered Mail', d: 'Take 14% less damage.', max: 3, ap: m => m.armor *= .86 },
  { id: 'revive', k: '蓮', n: 'Lotus Vow', d: 'Once, rise again from death with half health.', max: 1, ap: m => m.revive = 1 },
];
const DIFF = [['Wanderer', .6, .8], ['Rōnin', 1, 1], ['Demon', 1.5, 1.6]];

const G = {
  mode: 'title', t: 0, fdt: .016, stop: 0, slow: 1, slowT: 0, witch: 0, enemies: [], projs: [], haz: [], stageDef: STAGES[3], stage: 0, cyc: 0, lock: [-400, 400], control: false, fight: false, cts: 1, box: 0, wantBox: 0, ink: null, lv: { hp: 1, post: 1, dmg: 1, guard: 1, move: 1, cd: 1, spd: 1 },
  get bladeCol() { return (BLADES[Save.d.blade] || BLADES.moon)[1]; },
  clampX(x) { return clamp(x, this.lock[0], this.lock[1]); },
  nearest(f, r, dir) { let b = null, bd = r; for (const e of this.enemies) { if (e.dead || e.state === 'scene') continue; const d = e.x - f.x; if (dir && d * dir < -20) continue; const a = Math.abs(d) + Math.abs(e.y - f.y) * .4; if (a < bd) { bd = a; b = e; } } return b; },
  execTarget() { const p = this.player; let b = null, bd = 185; if (p.y < -30) return null; for (const e of this.enemies) if (!e.dead && e.state === 'stagger') { const d = Math.abs(e.x - p.x); if (d < bd) { bd = d; b = e; } } return b; },
  shooters() { return this.enemies.filter(e => !e.dead && e.atk && e.atk.bow).length; },
  hitstop(t) { this.stop = Math.max(this.stop, t); }, slowmo(s, t) { this.slow = s; this.slowT = Math.max(this.slowT, t); },
  flash(a, r = 1, g = 1, b = 1) { post.flash = Math.max(post.flash, a); post.fr = r; post.fg = g; post.fb = b; },
  once(k, html) { if (Save.d.seen[k]) return; Save.d.seen[k] = 1; Save.save(); UI.hint(html, 6); },

  // ── style & score ──
  style(kind, v) { const s = this.st, f = s.recent.filter(k => k === kind).length; s.v = clamp(s.v + v * .66 * Math.max(.2, 1 - f * .3), 0, 119.9); s.recent.push(kind); if (s.recent.length > 5) s.recent.shift(); s.hold = 2.2; const r = Math.floor(s.v / 20); if (r > s.r) { UI.rank(r); AU.koto(5 + r, .3, 0, 293); } s.r = r; s.best = Math.max(s.best, r); },
  score(v) { this.pts += Math.round(v * RANKS[this.st.r][2]); },
  combo() { this.cmb++; this.cmbT = 2.6; this.cmbBest = Math.max(this.cmbBest, this.cmb); },
  echo(v) { const p = this.player, was = p.echo >= p.m.ultCost; p.echo = Math.min(100, p.echo + v * p.m.echo); if (!was && p.echo >= p.m.ultCost) { AU.gong(.3); FX.ring(p.x, p.y - 80, '#ff4a5c', 170, .5, 6); this.once('ult', 'Your Echo is full — <kbd>I</kbd> or <kbd>Q</kbd> to unleash <b>Zanshin</b>'); } },

  // ── hits ──
  checkHits(f, a) {
    const p = this.player, reach = a.r[1] * (f === p ? 1 : f.scale), test = (e, s) => { const d = (e.x - f.x) * f.face; return (a.spin ? Math.abs(d) < reach : d > -a.r[0] && d < reach + 20 * s) && e.y - 125 * s < f.y + a.h[1] && e.y > f.y + a.h[0] * f.scale; };
    if (f === p) {
      if (!a.d) return; for (const e of this.enemies) if (!e.dead && !f.hits.has(e) && test(e, e.scale)) { f.hits.add(e); this.hitEnemy(e, a.d * p.m.dmg * (a.iai ? p.power : 1), a.p * (a.iai ? p.power : 1), { kb: a.kb, launch: a.launch, heavy: a.heavy, fin: a.fin, slam: a.slamDown, kind: a.id }); }
      for (const q of this.projs) if (q.team && q.k !== 'fire' && Math.abs(q.x - f.x - f.face * 60) < 90 && Math.abs(q.y - f.y + 80) < 90) { q.dead = 1; FX.sparks(q.x, q.y, 12, this.bladeCol); AU.clang(false); this.style('cutarrow', 6); }
    } else if (!f.hits.has(p) && a.d && !p.dead && test(p, 1)) { f.hits.add(p); this.struck(f, { d: a.d * f.dmg, p: a.p, kb: a.kb, unb: a.unb, heavy: a.heavy }, f.face); }
  },
  struck(src, a, dir) {
    const p = this.player; if (p.dead || this.cg || p.state === 'scene') return 'none';
    if (p.inv > 0) { if (p.state === 'dash' && !p.dodged) { p.dodged = true; this.perfectDodge(); } return 'dodge'; }
    const cx = p.x - dir * 30, cy = p.y - 88;
    if (p.state === 'guard' && !a.unb) {
      p.vx = dir * (a.heavy ? 300 : 150);
      if (p.guardT < p.m.win * (p.winK || 1)) { p.winK = 1; p.lastG = -9;
        p.defT = .2; p.defP = pick([POSE.def1, POSE.def2, POSE.def3]); p.post = Math.max(0, p.post - 8); p.guardT = Math.min(p.guardT, .06); FX.sparks(cx, cy, 34, '#ffd68a', 0, 950, TAU); FX.star(cx, cy, '#fff2cf', 110, .26); FX.ring(cx, cy, '#ffdf9a', 130, .3, 6); FX.shock(cx, cy, .03, 1); FX.kanji('弾', cx, cy - 78, '#ffe9b8', 40, .55, -60); AU.clang(true); this.hitstop(.085); this.slowmo(.35, .1); cam.shake(.32); cam.kick(dir * 9, 0); post.ca = .5; this.echo(11); this.style('deflect', 15); this.score(25); this.n.def++;
        if (src) { src.post += 20 + a.p * .75; src.postT = 0; if (p.m.shockP) { FX.ring(p.x, p.y - 70, this.bladeCol, 210, .35, 9); this.hurtNear(p.x, 190, 11 * p.m.shockP * p.m.dmg, 12); } if (!src.dead) { if (src.post >= src.maxPost) this.stagger(src); else if (!src.def.boss) { src.set('recoil'); src.vx = -src.face * 230; } else if (!src.queue.length) { src.set('recoil'); src.vx = -src.face * 170; } } }
        return 'deflect';
      }
      p.defT = .16; p.defP = POSE.def1; p.post += a.p; p.postT = 0; FX.sparks(cx, cy, 10, '#ffb45c', 0, 460, TAU); AU.clang(false); this.hitstop(.045); cam.shake(.2); this.once('block', 'Tap <kbd>L</kbd> just as the blade lands to <b>deflect</b> — it breaks their posture, not yours');
      if (p.post >= p.maxPost) { p.post = p.maxPost * .35; p.set('broken'); p.vx = dir * 420; AU.thud(1); this.flash(.25, 1, .7, .4); FX.star(cx, cy, '#ff8a4a', 150, .4); cam.shake(.6); } return 'block';
    }
    const dmg = a.d * DIFF[Save.d.diff][1] * p.m.armor; p.hp -= dmg; p.post = Math.min(p.maxPost * .9, p.post + a.p * .3); p.postT = 0; p.set('hurt'); p.vx = dir * a.kb * 1.3; if (a.heavy && p.y >= 0) p.vy = -260, p.y = -1; p.inv = .55; p.flash = .07; this.n.hits++; AU.hurt(); FX.blood(p.x, cy, dir, 14); this.hitstop(.09); cam.shake(.55); cam.kick(dir * 22, 0); this.flash(.22, .7, 0, .03); post.ca = .9; this.st.v *= .45; this.st.r = Math.floor(this.st.v / 20); this.cmb = 0;
    if (p.hp <= 0) this.die(dir); return 'hit';
  },
  perfectDodge() { const p = this.player; this.witch = 1.15; this.echo(14); this.style('dodge', 17); this.score(40); this.n.dodge++; FX.ghost(p, '#9fd0ff', .8); FX.kanji('見切', p.x, p.y - 180, '#cfe6ff', 46, .9, -30); FX.shock(p.x, p.y - 70, .025, 1.7, .8); AU.noise({ f0: 3000, f1: 200, q: 1, d: .7, v: .4, rev: .5 }); p.dashN = 0; },
  hitEnemy(e, dmg, pst, o = {}) {
    const p = this.player, m = p.m, dir = sgn(e.x - p.x) || p.face, cx = e.x - dir * 16, cy = e.y - 84 * e.scale; if (e.dead || e.inv > 0 || e.state === 'scene') return false;
    if (e.state === 'guard' && !o.heavy && !o.dot && !o.proj && !o.twin) { e.post += pst * 1.25; e.postT = 0; e.gp = pick([POSE.def1, POSE.def2]); e.gt = e.t + .3; e.vx = dir * 90; FX.sparks(cx, cy, 14, '#ffc46b', 0, 600, TAU); AU.clang(false); this.hitstop(.04); cam.shake(.13); this.style('press', 3); if (e.post >= e.maxPost) this.stagger(e); return true; }
    if (e.state === 'guard' && o.heavy) pst *= 1.6; if (m.rage && p.hp < p.maxHp * .35) dmg *= 1 + m.rage; const crit = !o.dot && Math.random() < m.crit; if (crit) dmg *= 2; if (e.state === 'stagger') dmg *= 1.25; dmg *= rand(.93, 1.07);
    e.hp -= dmg; e.post += pst * (e.def.boss ? .8 : 1); e.postT = 0; if (!o.dot) e.flash = .06; if (e.calm) e.calm = false;
    if (!o.dot) {
      const big = o.heavy || crit; FX.blood(cx, cy, dir, big ? 22 : 9, big ? 760 : 460); FX.sparks(cx, cy, big ? 14 : 6, this.bladeCol, dir > 0 ? 0 : Math.PI, 640); const a = rand(-.6, .6), l = big ? 130 : 78; FX.line(cx - Math.cos(a) * l, cy - Math.sin(a) * l, cx + Math.cos(a) * l, cy + Math.sin(a) * l, big ? this.bladeCol : '#fff', big ? 9 : 5, big ? .26 : .16);
      if (!o.twin) { AU.cut(big); this.hitstop(big ? .1 : .05); cam.shake(big ? .38 : .15); cam.kick(dir * (big ? 14 : 5), 0); if (big) { post.ca = .45; FX.shock(cx, cy, .02, .9, .4); } this.combo(); this.echo(big ? 2.4 : 1.3); this.style(o.kind || 'hit', o.heavy ? 9 : 4.5); this.score(6); }
      if (crit) FX.kanji('会心', cx, cy - 70, '#ffe27a', 30, .6, -70);
      if (m.burn) e.burn = 3; if (m.bolt && !o.bolt && ++this.boltN % 6 === 0) { FX.bolt(e.x, -760, e.y - 40, '#a9d4ff', 6); AU.thunder(); cam.shake(.35); this.hurtNear(e.x, 110, 22 * m.bolt * m.dmg, 12, null, { bolt: 1 }); }
    }
    if (e.hp <= 0) { if (e.def.boss) { e.hp = 1; e.doom = 1; if (e.state !== 'stagger') this.stagger(e); else e.t = Math.min(e.t, .1); } else this.kill(e, dir, o); return true; }
    if (e.post >= e.maxPost && e.state !== 'stagger') { this.stagger(e); return true; } if (o.dot || e.state === 'stagger') return true;
    const armored = e.state === 'attack' && (e.def.boss || e.def.armor || (!o.heavy && e.at > e.windT - .24 && e.at < e.windT + e.atk.act)); // once the glint shows, light cuts no longer stop the blow
    if (e.def.boss) { e.taken = (e.taken || 0) + 1; if (!armored) { if (e.taken >= 4) { e.taken = 0; if (Math.random() < .5) { e.guard(.6); } else { e.set('evade'); e.inv = .2; AU.dash(); } } else { e.set('hurt'); e.ht = .24; e.vx = dir * o.kb * .5; } } return true; }
    if (armored) return true; if (e.def.armor && !o.heavy) { e.vx = dir * 40; return true; }
    if (o.launch && !e.def.armor) { e.set('air'); e.vy = -900; e.y = Math.min(e.y, -2); e.vx = dir * 40; e.float = .8; if (p.grounded && Input.down.heavy === false) { /* stay grounded */ } } else if (e.y < 0 || e.state === 'air') { e.set('air'); if (o.slam || o.fin) { e.vy = 1300; e.slam = 1; e.vx = dir * 260; } else { e.vy = -250; e.vx = dir * o.kb * .35; } } else if (o.fin) { e.set('air'); e.vy = -330; e.y = -2; e.vx = dir * o.kb * 1.4; } else { e.set('hurt'); e.ht = o.heavy ? .5 : .34; e.vx = dir * (o.kb || 60) * 1.3; }
    return true;
  },
  hurtNear(x, r, d, pst, skip, o) { for (const e of this.enemies) if (!e.dead && Math.abs(e.x - x) < r && !(skip && skip.has(e))) { if (skip) skip.add(e); this.hitEnemy(e, d, pst, { kb: 90, twin: 1, proj: 1, ...o }); } },
  stagger(e) { e.post = e.maxPost; e.set('stagger'); e.vx = sgn(e.x - this.player.x) * 160; e.y < 0 && (e.vy = 200); const [x, y] = [e.x, e.y - 90 * e.scale]; AU.gong(.45); AU.clang(true); FX.star(x, y, '#ff3a3a', 170, .45); FX.ring(x, y, '#ff5a4a', 190, .45, 8); FX.sparks(x, y, 30, '#ff8a5c', 0, 900, TAU); this.slowmo(.25, .32); cam.shake(.5); post.ca = .8; this.style('break', 16); this.once('exec', 'Posture broken — press <kbd>J</kbd> beside them to <b>execute</b>'); },
  kill(e, dir, o = {}) {
    const p = this.player; e.dead = true; e.set('dead'); e.vx = dir * (o.kb || 200) * 1.5; if (o.heavy || o.fin || o.split) { if (o.split || Math.random() < .55) { e.split = { t: 0, a: (o.a !== undefined ? o.a : rand(-.7, .5)) * dir, d: dir }; e.vx *= .3; Object.assign(e.aim, e.pose); } else { e.vy = -380; e.y = Math.min(e.y, -2); } }
    FX.blood(e.x, e.y - 85, dir, 26, 820); FX.splat(e.x + dir * 30, true); FX.kanji(pick(['斬', '滅', '散', '断']), e.x, e.y - 170 * e.scale, '#ff4040', 54, .8, -36); this.score(e.def.pts); this.style('kill', 11); this.echo(4); this.n.kills++; Save.d.kills++; if (p.m.leech) this.heal(p.m.leech); FX.embers(e.x, e.y - 40, 8, '#ff5a3a');
    if (this.lastWave && !this.enemies.some(q => !q.dead)) { this.slowmo(.18, .85); this.focus = { x: e.x, t: .9 }; AU.thud(1); post.ca = 1; }
  },
  heal(v) { const p = this.player; if (p.dead) return; p.hp = Math.min(p.maxHp, p.hp + v); FX.embers(p.x, p.y - 30, 6, '#9dffbd', 90); },

  // ── projectiles & hazards ──
  shoot(f, k, d, spd) { const p = this.player, J = solve(f.aim), [x, y] = toWorld(f, J.hand[0] + 20, J.hand[1]); let vx = f.face * spd, vy = 0; if (k === 'arrow' || k === 'shuri') { const a = Math.atan2(p.y - 82 - y, p.x - x); vx = Math.cos(a) * spd; vy = Math.sin(a) * spd; } const n = k === 'shuri' ? 2 : 1; for (let i = 0; i < n; i++) this.projs.push({ k, x, y: k === 'wave' || k === 'blade' ? f.y - 78 : y, vx, vy: vy + (i ? 90 * (Math.random() < .5 ? -1 : 1) : 0), d: d * (f.dmg || 1), t: -i * .1, l: 2, team: f === p ? 0 : 1, src: f, hits: new Set() }); if (k === 'arrow') AU.noise({ f0: 1200, f1: 3500, q: 2, d: .12, v: .3 }); },
  wave(f, dir, k) { this.projs.push({ k, x: f.x + dir * 100, y: 0, vx: dir * 520, vy: 0, d: 14 * f.dmg, t: 0, l: 1.9, team: 1, src: f, hits: new Set() }); },
  columns(f, style, n) { const p = this.player, off = pick([[0, -150, 150, -300, 300, -450, 450], [-280, -140, 0, 140, 280, 420, -420]]); for (let i = 0; i < n; i++) this.haz.push({ x: this.clampX(p.x + off[i] + p.vx * .25), w: .75 + i * .11, t: 0, style, d: 16 * f.dmg, f }); AU.peril(); },
  projectiles(dt) {
    const p = this.player;
    for (const q of this.projs) {
      q.t += dt; if (q.t < 0) continue; q.x += q.vx * dt; q.y += q.vy * dt; if (q.t > q.l || q.y > 0 && q.k !== 'fire') q.dead = 1;
      if (q.k === 'fire') { if (Math.random() < dt * 50) FX.embers(q.x, 0, 2, '#ff7a2b', 120); }
      if (q.team) { const hx = q.k === 'fire' ? 34 : q.k === 'wave' ? 40 : 26; if (!p.dead && !this.cg && !q.hits.has(p) && Math.abs(q.x - p.x) < hx && (q.k === 'fire' ? p.y > -62 : q.y > p.y - 142 && q.y < p.y + 6)) { const r = this.struck(null, { d: q.d, p: 16, kb: 140, unb: q.k === 'fire' }, sgn(q.vx)); if (r === 'deflect') { q.team = 0; q.vx = sgn(q.src.x - q.x) * 1500; q.vy = clamp((q.src.y - 80 - q.y) / Math.max(60, Math.abs(q.src.x - q.x)) * 1500, -700, 700); q.d = q.d * 3; q.t = 0; q.hits.clear(); this.style('return', 14); } else if (r !== 'none') { q.hits.add(p); if (r !== 'dodge' && q.k !== 'fire') q.dead = 1; } } }
      else for (const e of this.enemies) if (!e.dead && !q.hits.has(e) && Math.abs(e.x - q.x) < 34 * e.scale + 10 && q.y > e.y - 150 * e.scale && q.y < e.y + 10) { q.hits.add(e); this.hitEnemy(e, q.d, 18, { kb: 160, proj: 1, kind: 'proj' }); if (q.k !== 'blade') q.dead = 1; }
    } this.projs = this.projs.filter(q => !q.dead);
    for (const h of this.haz) { h.t += dt; if (h.t >= h.w && !h.hit) { h.hit = 1; cam.shake(.28); if (h.style === 'bolt') { FX.bolt(h.x, -760, 0, '#ff8a7a', 8, .35); AU.thunder(); } else { AU.noise({ f0: 5200, f1: 1500, q: 2, d: .2, v: .4 }); FX.sparks(h.x, -40, 16, '#cfeaff', -1.2, 700, 2); } FX.dust(h.x, 0, 6, this.stageDef.dust, 140, 90); if (Math.abs(p.x - h.x) < 50 && p.y > -210) this.struck(null, { d: h.d, p: 20, kb: 160, unb: 1 }, sgn(p.x - h.x)); } } this.haz = this.haz.filter(h => h.t < h.w + .45);
  },
  drawProjs(c, g) {
    g.globalCompositeOperation = 'lighter';
    for (const h of this.haz) { const k = clamp(h.t / h.w), col = h.style === 'bolt' ? '#ff3a2c' : '#8fd4ff'; if (!h.hit) { g.globalAlpha = .25 + k * .6; g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); g.ellipse(h.x, 0, 50 * (1.5 - k * .5), 9, 0, 0, TAU); g.stroke(); g.fillStyle = col; g.globalAlpha = .1 + k * .14; g.fillRect(h.x - 1.5 - k * 9, -620, 3 + k * 18, 620); g.globalAlpha = 1; } else if (h.style === 'ice') { const q = 1 - (h.t - h.w) / .45; for (const [dx, hh, w] of [[0, 190, 17], [-22, 120, 12], [20, 140, 12]]) { c.fillStyle = '#cfe9ff'; c.globalAlpha = clamp(q * 2); c.beginPath(); c.moveTo(h.x + dx - w, 4); c.lineTo(h.x + dx * 1.5, -hh * Math.min(1, (1 - q) * 9)); c.lineTo(h.x + dx + w, 4); c.fill(); } c.globalAlpha = 1; dot(g, h.x, -70, 120, '#8fd4ff', q * .5); } }
    for (const q of this.projs) { if (q.t < 0) continue; const s = sgn(q.vx);
      if (q.k === 'arrow') { const a = Math.atan2(q.vy, q.vx); c.save(); c.translate(q.x, q.y); c.rotate(a); c.strokeStyle = '#d8c8a8'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-34, 0); c.lineTo(22, 0); c.stroke(); c.fillStyle = '#e8eefc'; c.beginPath(); c.moveTo(20, -4); c.lineTo(32, 0); c.lineTo(20, 4); c.fill(); c.restore(); FX.lens(g, q.x - Math.cos(a) * 130, q.y - Math.sin(a) * 130, q.x, q.y, 3, q.team ? '#ffd0a0' : this.bladeCol, .6); }
      else if (q.k === 'shuri') { c.save(); c.translate(q.x, q.y); c.rotate(q.t * 40); c.fillStyle = '#dfe6f5'; for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(0, -4); c.lineTo(13, 0); c.lineTo(0, 4); c.fill(); } c.restore(); dot(g, q.x, q.y, 24, '#b59aff', .6); }
      else if (q.k === 'fire') { for (let i = 0; i < 7; i++) dot(g, q.x - s * i * 12, -14 - Math.abs(Math.sin(this.t * 18 + i)) * 34 * (1 - i / 9), 40 - i * 3, i < 3 ? '#ffc04a' : '#ff4a12', .5); }
      else { const col = q.team ? (q.src.look.eye || '#fff') : this.bladeCol, k = clamp((q.l - q.t) * 2); FX.drawCres(g, { x: q.x - s * 70, y: q.y, face: s, a0: -62, a1: 62, r: 92, w: 46, c: col, ry: 1.1 }, .42); FX.drawCres(g, { x: q.x - s * 90, y: q.y, face: s, a0: -50, a1: 50, r: 92, w: 30, c: col, ry: 1.1 }, .5); dot(g, q.x, q.y, 80, col, .3 * k); }
    } g.globalAlpha = 1;
  },

  // ── cinematics ──
  cine(gen) { if (this.cg) return; this.cg = gen; this.control = false; this.projs = this.projs.filter(q => !q.team); this.haz.length = 0; },
  endCine() { this.cg = null; this.cts = 1; cam.lock = null; this.wantBox = 0; this.ink = null; const p = this.player; if (p.state === 'scene') p.set('idle'); if (this.mode === 'play' && !p.dead && !this.noControl) this.control = true; Input.clear(); },
  pose(f, ps, o) { Object.assign(f.aim, ps, o); },
  *execute(e) {
    const p = this.player, s = sgn(e.x - p.x) || p.face, boss = e.def.boss, last = boss && e.pips <= 1, v = boss ? 0 : pick([0, 1, 2]), x0 = p.x, H0 = e.y; p.set('scene'); e.set('scene'); p.face = s; e.face = -s; e.y = 0; p.y = 0; p.vx = e.vx = e.vy = p.vy = 0; p.inv = 1; this.cts = boss ? .04 : .1; this.wantBox = 1; e.pose.rot = 0; this.pose(e, POSE.stagger); cam.lock = { x: e.x - s * 30, y: -92, z: boss ? 1.95 : 1.7, k: 11, r: s * -.03 }; if (boss) { AU.heart(1); AU.wantInten = 0; }
    this.score(150); this.n.exec++;
    if (v === 1) { // thrust through, then kick free
      this.pose(p, ATK.thrust.A); yield* wait(.17, k => p.x = lerp(x0, e.x - s * 86, E.out(k))); this.pose(p, ATK.thrust.B); Object.assign(p.pose, ATK.thrust.B); this.inkFrame('#b01320', '#0a0507', '貫', .13); FX.line(e.x - s * 160, -78, e.x + s * 260, -84, '#fff', 14, .3); AU.cut(true); AU.draw(); FX.blood(e.x + s * 20, -82, s, 36, 900); cam.shake(.6); this.hitstop(.05); this.pose(e, POSE.hurt); yield* wait(.36); this.pose(p, POSE.dash, { lean: -14, px: 20, sa: 30, ax: 48, ay: -56, hy: -60 }); yield* wait(.07); AU.thud(.8); this.kill(e, s, { kb: 520 }); e.vy = -260; e.y = -2; FX.blood(e.x, -80, -s, 18);
    } else if (v === 2) { // leap over and cut from above
      this.pose(p, POSE.jump, { px: -4, py: -40, sa: -170 }); AU.dash(); yield* wait(.26, k => { p.x = lerp(x0, e.x + s * 88, k); p.y = -Math.sin(k * Math.PI) * 175; p.aim.rot = p.pose.rot = 360 * E.io(k); }); p.pose.rot = p.aim.rot = 0; p.y = 0; p.face = -s; this.pose(p, ATK.l4.B); Object.assign(p.pose, ATK.l4.B); this.inkFrame('#e9e2d2', '#0a0507', '落', .13); FX.line(e.x + s * 40, -240, e.x - s * 30, 0, '#fff', 14, .3); AU.cut(true); cam.shake(.7); FX.shock(e.x, -60, .035, 1.2); this.kill(e, -s, { split: 1, a: 1.35, kb: 60 }); e.split.low = 0; yield* wait(.34);
    } else { // iai: pass through, silence, then the cut arrives
      this.pose(p, POSE.sheath); if (boss) UI.flashKanji(last ? '終' : '討'); let hb = 0; yield* wait(boss ? .85 : .2, (k, d) => { p.x = lerp(x0, e.x - s * 118, E.out(clamp(k * 1.6))); hb += d; if (boss && hb > .4) { hb = -9; AU.heart(1); } if (boss) cam.lock.z += d * .25; }); AU.draw(); AU.swing(.6, .5); p.x = e.x + s * 128; this.pose(p, ATK.iai.B); Object.assign(p.pose, p.aim); this.inkFrame(boss ? '#c0141f' : '#b01320', '#080406', boss ? '斬' : '一閃', boss ? .3 : .13); for (let i = 0; i < (boss ? 5 : 1); i++) { const a = i ? rand(-.8, .8) : -.12; FX.line(e.x - Math.cos(a) * 420, -86 - Math.sin(a) * 420, e.x + Math.cos(a) * 420, -86 + Math.sin(a) * 420, '#fff', boss ? 15 : 8, .3, boss ? .28 : .1); } cam.lock.x = e.x + s * 40; cam.lock.r = s * .025; yield* wait(boss ? .5 : .16); this.pose(p, POSE.noto); yield* wait(boss ? .75 : .2); AU.click(); FX.star(...toWorld(p, 6, -58), '#fff', 50, .25);
      if (boss && !last) { yield* this.phaseShift(e, s); return; } this.kill(e, s, { split: 1, a: -.12, kb: 90 }); FX.blood(e.x, -90, -s, boss ? 60 : 20, 900); AU.cut(true); cam.shake(boss ? 1 : .5); FX.shock(e.x, -80, boss ? .07 : .03, 1.6); if (boss) { this.flash(.85); AU.gong(.9); AU.thud(1); for (let i = 0; i < 4; i++) { yield* wait(.28); FX.blood(e.x, -90, pick([-1, 1]), 26, 900); } } else yield* wait(.16);
    }
    this.heal(p.m.execHeal); this.echo(10); this.style('execute', 24); if (p.m.execBoom) { FX.ring(e.x, -60, '#ff4a5a', 260, .45, 12); this.hurtNear(e.x, 230, 26 * p.m.execBoom, 40); } p.inv = .5; p.x = this.clampX(p.x); this.endCine(); if (last) this.bossDown = true;
  },
  *phaseShift(e, s) {
    const p = this.player; e.pips--; FX.blood(e.x, -90, -s, 40, 900); AU.cut(true); cam.shake(.8); this.pose(e, POSE.stagger, { hy: -34, lean: 50 }); yield* wait(.9); e.face = sgn(p.x - e.x); this.pose(e, POSE.roar); this.phase2 = true; AU.roar(); this.flash(.5, 1, .25, .15); cam.lock = { x: e.x, y: -105, z: 1.6, k: 8, r: 0 }; cam.shake(1); const c = e.look.eye || '#ff5a3a'; FX.shock(e.x, -80, .08, 2, .9); FX.ring(e.x, -70, c, 480, .7, 16); FX.embers(e.x, 0, 50, c, 420); UI.flashKanji('怒'); const px = p.x; this.pose(p, POSE.def1); yield* wait(.95, k => { p.x = this.clampX(lerp(px, e.x + sgn(px - e.x) * 330, E.out(k))); p.face = sgn(e.x - p.x); if (Math.random() < .4) cam.shake(.12); }); e.hp = e.maxHp; e.post = 0; e.doom = 0; e.aspd = this.lv.spd * 1.1; e.set('idle'); e.cd = .5; e.inv = .3; AU.wantInten = 2; this.heal(20); this.echo(10); this.style('execute', 24); this.endCine();
  },
  *ultimate() {
    const p = this.player, m = p.m; p.echo -= m.ultCost; p.set('scene'); p.inv = 2; this.cts = 0; this.wantBox = 1; this.zan = 1; this.n.ult++; p.y = Math.min(p.y, 0); this.pose(p, POSE.sheath); const x0 = p.x; cam.lock = { x: p.x + p.face * 20, y: p.y - 88, z: 2.1, k: 16, r: p.face * -.05 }; AU.gong(.7); AU.heart(1); UI.flashKanji('残心'); FX.ring(p.x, p.y - 70, '#ff3b4a', 260, .5, 10); yield* wait(.55);
    const tg = this.enemies.filter(e => !e.dead); const mid = tg.length ? tg.reduce((s, e) => s + e.x, 0) / tg.length : p.x + p.face * 200; cam.lock = { x: mid, y: -190, z: 1.02, k: 20, r: 0 }; this.hideP = 1; const n = 12;
    for (let i = 0; i < n; i++) { const e = tg.length ? tg[i % tg.length] : null, cx = e ? e.x + rand(-26, 26) : mid + rand(-300, 300), cy = (e ? e.y : 0) - 85, a = rand(-.85, .85), l = rand(480, 820), d = i % 2 ? 1 : -1; FX.line(cx - Math.cos(a) * l * d, cy - Math.sin(a) * l * d, cx + Math.cos(a) * l * d, cy + Math.sin(a) * l * d, i % 3 ? '#fff' : '#ff4a5a', 11, .45, (n - i) * .062 + .85); p.x = cx - Math.cos(a) * 60 * d; p.y = cy + 60; p.face = d; Object.assign(p.pose, pick([ATK.iai.B, ATK.l2.B, ATK.l1.B])); FX.ghost(p, '#ff5a6a', 1.1); AU.swing(.8 + i * .1, .32); cam.kick(rand(-12, 12), rand(-8, 8)); post.rb = .25; yield* wait(.062); }
    this.hideP = 0; const land = tg.length ? this.clampX(Math.max(...tg.map(e => e.x)) + 150) : this.clampX(x0 + p.face * 260); p.x = land; p.y = 0; p.face = 1; Object.assign(p.pose, POSE.noto); this.pose(p, POSE.kneel); cam.lock = { x: (land + mid) / 2, y: -150, z: 1.2, k: 5, r: 0 }; yield* wait(.72); AU.click(); FX.star(...toWorld(p, 4, -40), '#fff', 90, .3); yield* wait(.12);
    this.zan = 0; this.flash(1); AU.cut(true); AU.thud(1); AU.gong(.6); cam.shake(1.1); this.cts = 1; for (const e of tg) { FX.shock(e.x, e.y - 80, .05, 1.4); e.state === 'scene' && e.set('idle'); e.inv = 0; if (!e.dead) { const d = 92 * m.dmg * m.ultHits; if (!e.def.boss && e.hp <= d * 1.1) { this.kill(e, pick([-1, 1]), { split: 1, a: rand(-.8, .8), kb: 80 }); this.combo(); } else this.hitEnemy(e, d, 70, { kb: 200, heavy: 1, fin: 1, kind: 'ult' }); } } this.slowmo(.22, .55); this.style('ult', 22); yield* wait(.3); this.endCine();
  },
  inkFrame(bg, fg, ch, t) { this.ink = { bg, fg, ch, t, a: rand(-.12, .12) }; },
  // the iai duel that opens every boss fight: patience, then one stroke
  *standoff(b) {
    const p = this.player, S = this.stageDef; this.wantBox = 1; AU.wantInten = 0; const px = p.x; p.set('idle'); while (p.x < b.x - 330) { p.vx = 330; yield; } p.vx = 0; p.set('scene'); p.face = 1; this.pose(p, POSE.relax); b.face = -1; b.set('scene'); this.pose(b, POSE.relax); cam.lock = { x: b.x - 40, y: -100, z: 1.75, k: 2.6, r: .015 }; AU.gong(.7); UI.bossCard(b.def); yield* wait(2.5);
    cam.lock = { x: b.x - 165, y: -118, z: 1.42, k: 3, r: 0 }; this.pose(p, POSE.sheath); this.pose(b, POSE.sheath, { sa: 172 }); AU.draw(); UI.duel(Input.touch ? 'Wait for the flash, then tap <b>斬</b>' : 'Wait for the flash, then <kbd>J</kbd>'); yield* wait(.8); Input.clear(); let res = null, T = rand(1.2, 3.4), t = 0, hb = 0, fake = this.stage > 0 && Math.random() < .55 ? T * rand(.35, .7) : 99;
    while (t < T && !res) { const d = yield; t += d; hb -= d; cam.lock.z += d * .05; if (hb < 0) { hb = .85 - t * .09; AU.heart(.9); } if (t > fake) { fake = 99; FX.star(...b.head(), '#8b93a8', 34, .16); AU.step(.2); } if (Input.hit('atk', .5) || Input.hit('heavy', .5)) res = 'early'; }
    let rt = 0; const lim = [.62, .5, .42][Save.d.diff] - this.stage * .012; if (!res) { FX.star(...b.tip(), '#ff2a2a', 260, .4); FX.star(...b.head(), '#fff', 200, .3); AU.peril(); AU.glint(); UI.flashKanji('斬', .4); while (rt < lim && !res) { const d = yield; rt += d; if (Input.hit('atk', .5) || Input.hit('heavy', .5)) res = rt < .24 ? 'divine' : 'win'; } if (!res) res = 'late'; }
    UI.duel(''); const win = res === 'win' || res === 'divine', x1 = p.x, x2 = b.x; AU.draw(); AU.swing(.6, .5); this.inkFrame(win ? '#c0141f' : '#0a0507', win ? '#080406' : '#c0141f', win ? '斬' : '死', .34); this.pose(p, ATK.iai.B); this.pose(b, ATK.iai.B); Object.assign(p.pose, p.aim); Object.assign(b.pose, b.aim); p.x = x2 + 60; b.x = x1 - 20; const mx = (x1 + x2) / 2; FX.line(mx - 700, -95, mx + 700, -78, '#fff', 20, .35, .3); AU.cut(true); cam.lock = { x: mx + 20, y: -118, z: 1.25, k: 9, r: 0 }; yield* wait(.55); this.pose(p, POSE.noto); this.pose(b, POSE.noto); yield* wait(.55); AU.click(); const ms = Math.round(rt * 1000);
    if (win) { if (!Save.d.reflex || ms < Save.d.reflex) { Save.d.reflex = ms; Save.save(); } FX.blood(b.x, -90, -1, 46, 900); AU.cut(true); cam.shake(.7); b.hp -= b.maxHp * (res === 'divine' ? .3 : .18); b.post = b.maxPost * (res === 'divine' ? .5 : .25); this.pose(b, POSE.hurt); UI.verdict(res === 'divine' ? 'Godspeed' : 'First blood', `${ms} ms`); this.echo(res === 'divine' ? 60 : 30); this.score(res === 'divine' ? 1500 : 700); } else { FX.blood(p.x, -90, 1, 36, 800); AU.hurt(); cam.shake(.7); this.flash(.3, .7, 0, 0); p.hp = Math.max(1, p.hp - p.maxHp * .16); this.pose(p, POSE.hurt); UI.verdict(res === 'early' ? 'Too soon' : 'Too slow', res === 'early' ? 'An impatient blade cuts only air' : 'The crow had already flown'); }
    yield* wait(.9); p.face = -1; b.face = 1; b.set('idle'); b.cd = .6; b.calm = false; UI.boss(b); AU.wantInten = 2; this.fight = true; this.endCine();
  },

  // ── stage flow ──
  level() { const i = this.stage, c = this.cyc; this.lv = { hp: 1 + i * .22 + c * .85, post: 1 + i * .09 + c * .25, dmg: 1 + i * .1 + c * .35, guard: 1 + i * .06, move: 1 + i * .03 + c * .05, cd: Math.max(.5, 1.12 - i * .09 - c * .15) * [1.35, 1, .8][Save.d.diff], spd: Math.min(1.25, .94 + i * .025 + c * .05) }; },
  load(i) { this.stage = i; const S = this.stageDef = STAGES[i]; S.build(); this.enemies = []; this.projs = []; this.haz = []; FX.clear(); this.level(); this.fight = false; this.phase2 = false; this.bossDown = false; Scene.setup(S, 7200); AU.setSong(S.song); AU.wantInten = .1; const p = this.player; p.x = -320; p.y = 0; if (p.rope) p.rope.p = p.rope2.p = null; this.lock = [-600, 1500]; cam.x = p.x + 260; UI.boss(null); },
  spawn(k, i) { const side = i % 2 ? -1 : 1; let e; if (k === 'ninja') { const x = clamp(this.player.x + side * rand(220, 420), this.lock[0] + 60, this.lock[1] - 60); e = new Enemy(k, x, -side, this.lv); e.y = -340 - i * 30; e.vy = 100; FX.smoke(x, e.y, 12); AU.noise({ f0: 900, f1: 200, d: .3, v: .3 }); } else { e = new Enemy(k, side > 0 ? this.lock[1] + 120 + i * 60 : this.lock[0] - 120 - i * 60, -side, this.lv); e.entering = true; } this.enemies.push(e); return e; },
  *trans(fn) { let done = false; this.pending = () => { fn(); done = true; }; while (!done) yield; },
  *run(i) {
    for (; ; i++) {
      const S = STAGES[i], p = this.player; this.noControl = true; this.control = false; UI.card(S, i, this.cyc); while (p.x < 60) { p.vx = 400; yield; } this.noControl = false; this.control = true;
      if (!i && !this.cyc) this.once('move', Input.touch ? '<b>斬</b> cuts · hold <b>重</b> then release for an iai strike · <b>守</b> guards' : '<kbd>J</kbd> cut · <kbd>K</kbd> launch, or hold and release for an <b>iai strike</b> · <kbd>L</kbd> guard · <kbd>Shift</kbd> dash');
      for (let w = 0; w < 3; w++) {
        const gate = 760 + w * 1450; UI.go(true); while (p.x < gate - 80 || this.cg) yield; UI.go(false); this.lock = [gate - 760, gate + 760]; this.fight = true; AU.wantInten = 1; const gs = S.waves[w]; let q = 0;
        for (let g = 0; g < gs.length; g++) { this.lastWave = g === gs.length - 1; const list = gs[g].concat(this.cyc ? [pick(['ninja', 'monk', 'archer'])] : []); for (const k of list) { this.spawn(k, q++); if (k === 'archer') this.once('arrow', 'Deflect an arrow to send it back to its owner'); yield* wait(.28); } if (w === 0 && g === 0 && !i) this.once('parry', 'A <b>white glint</b> means a blade is coming — tap <kbd>L</kbd> on the strike to deflect'); while (this.enemies.filter(e => !e.dead).length > (this.lastWave ? 0 : 1)) yield; }
        this.lastWave = false; this.fight = false; AU.wantInten = .15; yield* wait(1); while (this.cg) yield; if (p.dead) return; this.heal(w === 2 ? 20 : 11); this.lock = [gate - 760, gate + 760 + 1500]; if (w === 1) yield* this.choose();
      }
      // boss
      const bx = 5350; UI.go(true); this.lock = [3700, 6600]; this.lastWave = false; const b = new Enemy(S.boss, bx, -1, this.lv); b.calm = true; b.cd = 9; this.enemies.push(b); this.phase2 = false; b.set('scene'); this.pose(b, POSE.relax); while (p.x < bx - 640 || p.y < 0 || this.cg) yield; UI.go(false); this.lock = [bx - 850, bx + 850]; Input.clear(); this.cine(this.standoff(b)); while (!this.bossDown) yield;
      UI.boss(null); this.fight = false; AU.wantInten = .1; this.enemies.forEach(e => { if (!e.dead) e.set('idle'); }); yield* wait(.5); UI.verdict(S.kanji + ' — cleansed', b.def.name + ' has fallen'); this.heal(p.maxHp * .35); if (this.pts > Save.d.best) { Save.d.best = this.pts; } Save.d.bestStage = Math.max(Save.d.bestStage, this.cyc * 5 + i + 1); Save.save(); yield* wait(2);
      if (i === 4) { this.control = false; this.noControl = true; Save.d.wins++; this.bank(); UI.victory(); AU.gong(.8); while (!this.go) yield; const go = this.go; this.go = null; if (go === 'title') { yield* this.trans(() => this.title()); return; } this.cyc++; i = -1; }
      yield* this.choose(); this.control = false; this.noControl = true; let t = 0; this.lock = [bx - 850, 99999]; p.face = 1; while (t < 1.1) { p.vx = 430; t += yield; } const n = i + 1; yield* this.trans(() => this.load(n));
    }
  },
  *choose() {
    const p = this.player; this.control = false; const pool = ARTS.filter(a => (this.arts[a.id] || 0) < a.max); let sel = null; const deal = () => { const c = [...pool].sort(() => Math.random() - .5).slice(0, 3); UI.upgrade(c, this.arts, this.rerolls, a => sel = a, () => { if (this.rerolls > 0) { this.rerolls--; deal(); } }); }; deal(); AU.koto(5, .3); while (!sel) yield; this.arts[sel.id] = (this.arts[sel.id] || 0) + 1; sel.ap(p.m, p); UI.show(null); UI.arts(this.arts); AU.gong(.35); FX.ring(p.x, p.y - 70, '#ffd98a', 220, .6, 10); FX.embers(p.x, 0, 26, '#ffd98a', 200); FX.kanji(sel.k, p.x, p.y - 210, '#ffd98a', 90, 1.2, -20); Input.clear(); yield* wait(.35); this.control = !this.noControl;
  },
  start() { AU.start(); UI.show(null); this.pending = () => { this.reset(); this.load(this.testStage || 0); this.mode = 'play'; UI.hud(true); this.flow = this.run(this.testStage || 0); }; },
  reset() { this.player = new Player(-320); this.cyc = 0; this.pts = 0; this.arts = {}; this.rerolls = Save.d.perm.fate; this.st = { v: 0, r: 0, best: 0, recent: [], hold: 0 }; this.n = { kills: 0, def: 0, dodge: 0, exec: 0, hits: 0, ult: 0 }; this.cmb = this.cmbBest = this.cmbT = this.boltN = 0; this.cg = null; this.cts = 1; this.zan = 0; this.hideP = 0; this.witch = 0; this.banked = 0; this.earned = 0; this.oldBest = Save.d.best; this.time = 0; this.box = this.wantBox = 0; cam.lock = null; this.go = null; this.slowT = 0; this.focus = null; this.noControl = false; Save.d.runs++; UI.arts({}); Input.clear(); },
  bank() { const h = Math.round((this.pts - this.banked) / 80 * DIFF[Save.d.diff][2]); this.banked = this.pts; Save.d.honor += h; this.earned = (this.earned || 0) + h; this.record = this.pts > (this.oldBest || 0); Save.d.best = Math.max(Save.d.best, this.pts); Save.save(); return h; },
  die(dir) {
    const p = this.player; p.hp = 0; if (p.m.revive) { p.m.revive = 0; p.hp = p.maxHp * .5; p.inv = 2; p.set('idle'); this.flash(1, 1, .9, .7); AU.gong(1); FX.kanji('蓮', p.x, p.y - 200, '#ffd0dc', 120, 1.6, -20); FX.shock(p.x, p.y - 70, .08, 2); this.slowmo(.2, .7); this.hurtNear(p.x, 320, 30, 60); return; }
    p.dead = true; this.control = false; p.set('dead'); p.vx = dir * 160; this.slowmo(.16, 1.5); this.focus = { x: p.x, t: 3 }; AU.wantInten = 0; AU.gong(.9); FX.blood(p.x, p.y - 85, dir, 50, 800); cam.shake(1); this.deadT = 0; this.bank(); this.flow = null; UI.boss(null); UI.go(false);
  },
  title() { this.mode = 'title'; this.stage = 3; this.stageDef = STAGES[3]; STAGES[3].build(); Scene.setup(STAGES[3], 1200); this.enemies = []; this.projs = []; this.haz = []; FX.clear(); this.cg = this.flow = null; this.cts = 1; this.zan = 0; this.wantBox = 0; this.box = 0; this.player = new Player(170); this.player.calm = true; this.player.face = -1; this.control = false; this.fight = false; this.lock = [-9999, 9999]; cam.x = 0; cam.lock = null; AU.setSong(STAGES[3].song); AU.wantInten = 0; UI.hud(false); UI.show('title'); },
  pause(on) { if (this.mode === 'play' && on && !UI.open) { this.mode = 'pause'; Input.release(); UI.show('pause'); } else if (this.mode === 'pause' && !on) { this.mode = 'play'; UI.show(null); Input.clear(); } },

  // ── simulation step ──
  step(dt) {
    Input.tick(dt); if (this.mode === 'pause') { AU.tick(dt, .25); return; }
    if (Input.hit('pause', .1)) { this.pause(true); return; }
    this.stop -= dt; this.slowT -= dt; if (this.slowT <= 0) this.slow = damp(this.slow, 1, 9, dt); const ts = this.stop > 0 ? .03 : this.slow, w = dt * ts; this.fdt = dt * Math.max(ts, .12) * (this.cg ? Math.max(this.cts, .3) : 1); this.t += w; if (this.mode === 'play' && !UI.open) this.time += dt;
    if (this.cg) { const g = this.cg; if (g.next(dt).done && this.cg === g) this.cg = null; } if (this.flow && this.flow.next(dt).done) this.flow = null; if (this.ink && (this.ink.t -= dt) <= 0) this.ink = null;
    this.witch -= dt; const wk = this.witch > 0 ? .22 : 1, p = this.player, ew = w * this.cts * wk; p.update(p.state === 'scene' ? dt : w * (this.cg ? this.cts : 1));
    for (const e of this.enemies) { if (e.burn > 0) { e.burn -= ew; e.bt = (e.bt || 0) - ew; if (e.bt < 0 && !e.dead) { e.bt = .4; this.hitEnemy(e, 2.4 * p.m.burn, 0, { dot: 1 }); } if (Math.random() < .4) FX.embers(e.x, e.y - 40, 1, '#ff8a2b', 70); } e.update(e.state === 'scene' ? dt : ew); }
    this.enemies = this.enemies.filter(e => !e.gone); const al = this.enemies.filter(e => !e.dead); for (let i = 0; i < al.length; i++) { const a = al[i]; for (let j = i + 1; j < al.length; j++) { const b = al[j], d = b.x - a.x, m = 58 * (a.scale + b.scale) / 2; if (Math.abs(d) < m && a.state !== 'scene' && b.state !== 'scene') { const q = (m - Math.abs(d)) * .5 * Math.min(1, ew * 9) * (sgn(d)); a.x -= q; b.x += q; } } const d = a.x - p.x, m = 46 * a.scale; if (!this.cg && Math.abs(d) < m && p.y > -60 && a.y > -60 && p.state !== 'dash' && !(p.atk && p.atk.pass) && !(a.atk && (a.atk.pass || a.atk.leap)) && !p.dead) { const q = (m - Math.abs(d)) * Math.min(1, w * 14) * sgn(d); a.x += q * .6; p.x -= q * .4; } }
    if (this.fight && !p.dead) { this.tkT = (this.tkT || 0) - w; const act = al.filter(e => e.token).length, max = (this.stage > 1 || this.cyc ? 2 : 1) + (Save.d.diff > 1 ? 1 : 0); if (this.tkT <= 0 && act < max) { const c = al.filter(e => !e.token && !e.def.boss && !e.def.ranged && e.state === 'idle' && e.cd <= 0 && !e.entering); if (c.length) { pick(c).token = true; this.tkT = rand(.25, .7) * this.lv.cd; } } }
    this.projectiles(ew); FX.update(this.fdt); Scene.update(w);
    if (this.st) { this.st.hold -= w; if (this.st.hold < 0) { this.st.v = Math.max(0, this.st.v - 11 * w); this.st.r = Math.floor(this.st.v / 20); } this.cmbT -= w; if (this.cmbT < 0) this.cmb = 0; }
    this.camera(dt); post.trans = Math.min(1, post.trans + dt / 1.35); post.ca = damp(post.ca, 0, 7, dt); post.flash = post.flash > .01 ? damp(post.flash, 0, 7, dt) : 0; post.rb = damp(post.rb, p.state === 'dash' ? .12 : 0, 9, dt); post.haze = this.stageDef.haze || 0; const wt = this.witch > 0 && !this.cg; post.sat = damp(post.sat, p.dead ? .05 : this.zan ? 0 : wt ? .3 : 1, 9, dt); post.red = damp(post.red, p.dead || this.zan || wt ? 1 : 0, 9, dt); post.dark = damp(post.dark, this.zan ? 1 : 0, 9, dt); post.vig = damp(post.vig, 1 + (p.dead ? .5 : 0) + (p.hp < p.maxHp * .3 && this.mode === 'play' ? .2 : 0), 4, dt); this.box = damp(this.box, this.wantBox, 9, dt);
    if (p.dead && this.mode === 'play') { this.deadT += dt; if (this.deadT > 2.1 && !UI.open) UI.dead(); } document.body.classList.toggle('cine', this.wantBox > .5); AU.tick(dt, this.stop > 0 ? this.slow : this.slow * (wt ? .45 : 1) * (this.cg && this.cts < .2 ? .4 : 1)); if (this.mode === 'play' || this.mode === 'title') UI.tick(dt);
  },
  camera(dt) {
    const p = this.player; if (this.focus && (this.focus.t -= dt) <= 0) this.focus = null; let x, y, z, k = 5, r = 0; const l = cam.lock;
    if (this.mode === 'title') { x = Math.sin(this.t * .12) * 30 - 60; z = 1.3; y = -150 + Math.sin(this.t * .2) * 5; k = 2; }
    else if (l) { ({ x, y, z } = l); k = l.k || 8; r = l.r || 0; } else if (this.focus) { x = lerp(p.x, this.focus.x, .6); z = 1.42; y = -135; k = 5; }
    else { x = p.x + p.face * 50; z = 1.06; const al = this.enemies.filter(e => !e.dead && Math.abs(e.x - p.x) < 760 && !e.entering && !e.calm); if (al.length) { let lo = p.x, hi = p.x; for (const e of al) { lo = Math.min(lo, e.x); hi = Math.max(hi, e.x); } x = lerp(p.x + p.face * 24, (lo + hi) / 2, .55); z = clamp((W - 330) / (hi - lo + 330), .9, 1.24); } if (this.fight) x = clamp(x, this.lock[0] + W / z / 2 - 130, Math.max(this.lock[0] + W / z / 2 - 130, this.lock[1] - W / z / 2 + 130)); y = -(H * .3) / z + Math.min(0, p.y + 110) * .45; if (this.witch > 0) z *= 1.09; }
    cam.x = damp(cam.x, x, k, dt); cam.y = damp(cam.y, y, k, dt); cam.z = damp(cam.z, z, k * .8, dt); cam.r = damp(cam.r, r, k, dt); cam.update(dt);
  },

  // ── drawing ──
  drawFighter(c, f, flat) { if (f.rope) { if (f.rope2) f.rope2.draw(c, flat || shade('#8f1420')); f.rope.draw(c, flat); } f.split ? drawSplit(c, f, flat) : drawFigure(c, f, flat); },
  draw() {
    const c = C, g = L, p = this.player; c.globalAlpha = g.globalAlpha = 1; c.globalCompositeOperation = g.globalCompositeOperation = 'source-over'; screenSpace(g); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const all = [...this.enemies.filter(e => e.dead), ...this.enemies.filter(e => !e.dead)]; if (!this.hideP) all.push(p);
    if (this.ink) { // a single frame of ink on silk
      const k = this.ink; screenSpace(c); c.fillStyle = k.bg; c.fillRect(0, 0, W, H); c.save(); c.translate(W * .5, H * .46); c.rotate(k.a); c.globalAlpha = .2; c.fillStyle = k.fg; c.font = `${k.ch.length > 1 ? 400 : 640}px "Yuji Boku","Noto Serif CJK JP",serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k.ch, 0, 0); c.restore(); c.globalAlpha = 1; cam.apply(c); cam.apply(g); c.fillStyle = k.fg; c.fillRect(cam.x - 2000, -4, 4000, 900); for (const f of all) this.drawFighter(c, f, k.fg); FX.draw(c, g);
    } else {
      Scene.back(c, g); const S = this.stageDef; FX.drawDecals(c); const vis = all.filter(f => Math.abs(f.x - cam.x) < W / cam.z / 2 + 200);
      if (S.refl) { c.save(); c.transform(1, 0, 0, -1, 0, 2); for (const f of vis) if (f.fade > .9) this.drawFighter(c, f); c.restore(); c.fillStyle = S.storm ? 'rgba(34,8,14,.72)' : 'rgba(30,29,78,.6)'; c.fillRect(cam.x - W, 5, W * 2, 260); }
      for (const f of vis) dot(c, f.x, 2, 58 * f.scale * clamp(1 + f.y / 500, .3), '#000', .6 * f.fade, 9);
      g.globalCompositeOperation = 'lighter'; for (const q of FX.ghosts) { c.globalAlpha = (1 - q.t / q.l) * .4; drawFigure(c, q, q.c); } c.globalAlpha = 1;
      for (const f of vis) { c.globalAlpha = f.fade; this.drawFighter(c, f, f.flash > 0 ? '#fff' : null); c.globalAlpha = 1; } g.globalCompositeOperation = 'source-over'; for (const f of vis) if (f.fade > .9) this.drawFighter(g, f, '#000'); g.globalCompositeOperation = 'lighter';
      for (const f of vis) { if (f.look.eye && !f.dead) { const J = solve(f.pose), [x, y] = toWorld(f, J.head[0] + Math.cos(J.ha) * 7, J.head[1] - 2 + Math.sin(J.ha) * 7); dot(g, x, y, 13 * f.scale, f.look.eye, this.phase2 ? 1 : .7); dot(g, x, y, 5 * f.scale, '#fff', .8); } if (!f.dead && (f === p ? p.echo >= p.m.ultCost || p.state === 'charge' : f.def.boss && this.phase2)) { const J = solve(f.pose), l = WLEN[f.look.wpn], a = toWorld(f, J.hand[0] + Math.cos(J.sa) * 10, J.hand[1] + Math.sin(J.sa) * 10), b = f.tip(); FX.lens(g, a[0], a[1], b[0], b[1], 5, f === p ? this.bladeCol : f.look.eye, .5 + .2 * Math.sin(this.t * 12)); } }
      this.drawProjs(c, g); FX.draw(c, g); if (this.fight && !this.cg) this.bars(c, g); Scene.front(c, g);
    }
    if (this.zan || (this.cg && post.rb > .1)) FX.speedLines(g, .35, this.zan ? '#ff5a6a' : '#fff'); post.box = this.box * .105;
    GLX.render(performance.now() / 1000, this.stageDef.tint); if (this.pending) { const f = this.pending; this.pending = null; GLX.snapshot(); f(); post.trans = 0; }
  },
  bars(c, g) { for (const e of this.enemies) { if (e.dead) continue; const y = e.y - 168 * e.scale; if (e.state === 'stagger') { const s = 1 + Math.sin(this.t * 14) * .12; dot(g, e.x, e.y - 82 * e.scale, 46 * s, '#ff2020', .9); dot(g, e.x, e.y - 82 * e.scale, 14 * s, '#fff', .9); g.fillStyle = '#ff4a40'; g.font = '40px "Yuji Boku",serif'; g.textAlign = 'center'; g.fillText('討', e.x, y); continue; } if (e.def.boss || e.entering) continue; const w = 32 * e.scale; c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(e.x - w - 1, y - 1, w * 2 + 2, 5); c.fillStyle = '#d8323c'; c.fillRect(e.x - w, y, w * 2 * clamp(e.hp / e.maxHp), 3); const k = clamp(e.post / e.maxPost); if (k > .02) { g.fillStyle = k > .75 ? '#ff7a2a' : '#c9962f'; g.fillRect(e.x - w * k, y + 6, w * 2 * k, 2.6); } } },
};
