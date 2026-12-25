// ───────── ZANKYŌ · interface: HUD, menus, boot ─────────
const PERM = [['vit', '命', 'Vitality', '+12 health'], ['edge', '刃', 'Edge', '+6% damage'], ['echo', '響', 'Echo', '+8% Echo gain'], ['calm', '静', 'Calm', 'Wider deflect, more posture'], ['fate', '運', 'Fate', '+1 reroll each run']];
const permCost = l => 60 + l * 70 + l * l * 25;
const UI = {
  open: null, hintT: 0, last: {}, armAt: 0,
  show(id) { for (const e of document.querySelectorAll('.panel')) e.classList.toggle('on', e.id === id); this.open = id; document.body.classList.toggle('menu', !!id); this.armAt = performance.now(); if (id === 'title') this.titleStats(); if (id) { const b = $(id).querySelector('[data-first]') || $(id).querySelector('button'); if (b) b.focus({ preventScroll: true }); } else if (document.activeElement) document.activeElement.blur(); },
  nav(a, code) {
    if (!this.open) return; const box = $(this.open), items = [...box.querySelectorAll('button,input')].filter(b => !b.disabled && b.offsetParent), i = items.indexOf(document.activeElement);
    if (a === 'pause') { if (this.open === 'pause') G.pause(false); else if (['how', 'shrine', 'opts'].includes(this.open)) this.back(); return; }
    const cur = document.activeElement, range = cur && cur.type === 'range';
    if (range && (a === 'left' || a === 'right') && code && code.startsWith('Arrow')) { cur.value = +cur.value + (a === 'left' ? -5 : 5); cur.dispatchEvent(new Event('input')); return; }
    const d = { left: -1, jump: code === 'Space' ? 0 : -1, up: -1, right: 1, down: 1 }[a]; if (d && items.length) { items[(Math.max(i, d < 0 ? 0 : -1) + d + items.length) % items.length].focus(); AU.ui(); return; }
    if (((a === 'atk' && code) || (a === 'ok' && !code) || code === 'Space') && i >= 0 && performance.now() - this.armAt > 450) items[i].click();
  },
  back() { this.show(G.mode === 'pause' ? 'pause' : 'title'); },
  set(id, k, v) { const n = id + k; if (this.last[n] === v) return; this.last[n] = v; if (k === 'text') $(id).textContent = v; else $(id).style.setProperty(k, v); },
  hud(on) { document.body.classList.toggle('playing', on); $('hint').classList.remove('on'); },
  hint(h, t) { if (Input.touch) h = h.replace(/<kbd>J<\/kbd>/g, '<b>斬</b>').replace(/<kbd>L<\/kbd>/g, '<b>守</b>').replace(/<kbd>Shift<\/kbd>/g, '<b>疾</b>').replace(/<kbd>I<\/kbd> or <kbd>Q<\/kbd>/, '<b>響</b>'); $('hint').innerHTML = h; $('hint').classList.add('on'); this.hintT = t; },
  go(on) { $('go').classList.toggle('on', on); },
  replay(e, c = 'on') { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); },
  rank(r) { const e = $('rank'); e.style.color = RANKS[r][3]; this.replay(e, 'pop'); },
  card(S, i, c) { $('ck').textContent = S.kanji; $('cn').textContent = S.name; $('cv').innerHTML = S.verse.split(' / ').map(x => `<span>${x}</span>`).join(''); $('cc').textContent = c ? `Cycle ${c + 1}, road ${i + 1} of 5` : `Road ${i + 1} of 5`; this.replay($('card')); },
  bossCard(d) { $('bk').textContent = d.ch; $('bn').textContent = d.name; $('bt').textContent = d.title; this.replay($('bcard')); },
  duel(h) { $('duel').innerHTML = h; $('duel').classList.toggle('on', !!h); },
  verdict(a, b) { $('va').textContent = a; $('vb').textContent = b; this.replay($('verdict')); },
  flashKanji(k, t = .9) { const e = $('fk'); e.textContent = k; e.style.animationDuration = t + 's'; this.replay(e); },
  boss(b) { this.b = b; $('boss').classList.toggle('on', !!b); if (b) { $('bossn').textContent = b.def.name; } },
  arts(a) { $('arts').innerHTML = ARTS.filter(x => a[x.id]).map(x => `<i title="${x.n}">${x.k}${a[x.id] > 1 ? `<sub>${a[x.id]}</sub>` : ''}</i>`).join(''); },
  tick(dt) {
    if (this.hintT > 0 && (this.hintT -= dt) <= 0) $('hint').classList.remove('on'); if (G.mode !== 'play') return; const p = G.player, pc = v => (clamp(v) * 100).toFixed(1) + '%';
    this.lag = this.lag === undefined || p.hp > this.lag ? p.hp : damp(this.lag, p.hp, 2.5, dt); this.set('hpv', 'width', pc(p.hp / p.maxHp)); this.set('hpl', 'width', pc(this.lag / p.maxHp)); this.set('hp', 'width', (13 + p.maxHp * .08).toFixed(1) + 'em'); this.set('ecv', 'width', pc(p.echo / p.m.ultCost)); $('echo').classList.toggle('full', p.echo >= p.m.ultCost); $('tult').classList.toggle('full', p.echo >= p.m.ultCost);
    const k = p.post / p.maxPost; this.set('posv', 'width', pc(k)); this.set('pos', 'opacity', k > .02 ? '1' : '0'); $('pos').classList.toggle('hot', k > .7); this.shown = damp(this.shown || 0, G.pts, 9, dt); if (G.pts < this.shown) this.shown = G.pts; this.set('score', 'text', Math.round(this.shown).toLocaleString('en-US'));
    const r = RANKS[G.st.r]; this.set('rk', 'text', r[0]); this.set('rn', 'text', r[1]); this.set('rank', 'color', r[3]); this.set('rkv', 'width', pc(G.st.v % 20 / 20)); this.set('rank', 'opacity', G.st.v > 2 ? '1' : '0'); this.set('combo', 'opacity', G.cmb > 2 ? '1' : '0'); if (G.cmb > 2 && this.last.cmb !== G.cmb) { $('cnum').textContent = G.cmb; this.replay($('cnum'), 'pop'); this.last.cmb = G.cmb; }
    const b = this.b; if (b) { b.lag = b.lag === undefined || b.hp > b.lag ? b.hp : damp(b.lag, b.hp, 2.5, dt); this.set('bhv', 'width', pc(b.doom ? 0 : b.hp / b.maxHp)); this.set('bhl', 'width', pc(b.lag / b.maxHp)); this.set('bpv', 'width', pc(b.post / b.maxPost)); const q = '●'.repeat(Math.max(0, b.pips)) + '○'.repeat(b.def.pips - b.pips); this.set('pips', 'text', q); $('boss').classList.toggle('hot', b.post > b.maxPost * .7); }
  },
  upgrade(cs, own, rr, cb, re) { $('cards').innerHTML = cs.map((a, i) => `<button class="scroll" style="--i:${i}" ${i ? '' : 'data-first'}><span class="k">${a.k}</span><b>${a.n}</b><span>${a.d}</span><small>${own[a.id] ? `Held ${own[a.id]} of ${a.max}` : 'New art'}</small></button>`).join(''); [...$('cards').children].forEach((b, i) => b.onclick = () => { if (performance.now() - this.armAt > 450) cb(cs[i]); }); $('reroll').hidden = !rr; $('reroll').textContent = `Draw again (${rr})`; $('reroll').onclick = () => { AU.ui(); re(); }; this.show('upgrade'); },
  stats() { const n = G.n, m = Math.floor(G.time / 60), s = String(Math.floor(G.time % 60)).padStart(2, '0'); return [['Score', G.pts.toLocaleString('en-US')], ['Fallen foes', n.kills], ['Deflects', n.def], ['Perfect dodges', n.dodge], ['Executions', n.exec], ['Longest chain', G.cmbBest], ['Finest style', RANKS[G.st.best][1]], ['Time', `${m}:${s}`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join(''); },
  dead() { $('dstats').innerHTML = this.stats(); $('dhonor').textContent = `+${G.earned} honor`; $('drec').textContent = G.record ? 'A new best score.' : `You reached ${G.stageDef.name}${G.cyc ? `, cycle ${G.cyc + 1}` : ''}.`; this.show('dead'); },
  victory() { $('vstats').innerHTML = this.stats(); this.show('victory'); },
  titleStats() { const d = Save.d; $('tstats').innerHTML = d.runs ? `Best score <b>${d.best.toLocaleString('en-US')}</b>${d.reflex ? ` · Fastest draw <b>${d.reflex} ms</b>` : ''}` : 'Five roads. Five masters. One blade.'; $('hon1').textContent = d.honor; $('diff').innerHTML = DIFF.map((x, i) => `<button aria-pressed="${i === d.diff}" data-d="${i}">${x[0]}</button>`).join(''); },
  shrine() { const d = Save.d; $('hon2').textContent = d.honor; $('perms').innerHTML = PERM.map(([id, k, n, t]) => { const l = d.perm[id], c = permCost(l), mx = l >= 5; return `<button data-p="${id}" ${mx || d.honor < c ? 'data-poor' : ''}><span class="k">${k}</span><span><b>${n}</b><span>${t}</span></span><span class="lv">${'●'.repeat(l)}${'○'.repeat(5 - l)}</span><em>${mx ? 'Mastered' : c + ' honor'}</em></button>`; }).join(''); $('blades').innerHTML = Object.entries(BLADES).map(([id, [n, c, h]]) => `<button data-b="${id}" style="--c:${c}" aria-pressed="${d.blade === id}"><i></i><b>${n}</b><em>${d.blades.includes(id) ? (d.blade === id ? 'Worn' : 'Wear') : h + ' honor'}</em></button>`).join(''); },
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; AU.start(); const a = b.dataset.a, d = Save.d;
  if (a) AU.ui(1); if (a === 'play' || a === 'again') G.start(); if (a === 'shrine') { UI.shrine(); UI.show('shrine'); } if (a === 'how') UI.show('how'); if (a === 'opts') UI.show('opts'); if (a === 'back') UI.back(); if (a === 'resume') G.pause(false); if (a === 'title') { G.mode = 'play'; UI.show(null); G.pending = () => G.title(); } if (a === 'walk') { UI.show(null); G.go = 'on'; } if (a === 'home') { UI.show(null); G.go = 'title'; }
  if (a === 'full') { const r = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (r && r.catch) r.catch(() => { }); }
  if (b.dataset.d) { d.diff = +b.dataset.d; Save.save(); UI.titleStats(); const n = $('diff').children[d.diff]; if (n) n.focus(); }
  if (b.dataset.p) { const id = b.dataset.p, l = d.perm[id], c = permCost(l); if (l < 5 && d.honor >= c) { d.honor -= c; d.perm[id]++; AU.gong(.3); Save.save(); UI.shrine(); $('perms').querySelector(`[data-p=${id}]`).focus(); } else AU.click(); }
  if (b.dataset.b) { const id = b.dataset.b; if (!d.blades.includes(id) && d.honor >= BLADES[id][2]) { d.honor -= BLADES[id][2]; d.blades.push(id); } if (d.blades.includes(id)) { d.blade = id; AU.draw(); Save.save(); UI.shrine(); $('blades').querySelector(`[data-b=${id}]`).focus(); } else AU.click(); }
});
for (const [id, k] of [['svol', 'vol'], ['smus', 'mus'], ['sshk', 'shake']]) { $(id).value = Save.d[k] * 100; $(id).oninput = e => { Save.d[k] = e.target.value / 100; AU.vol(); Save.save(); }; }
for (const b of document.querySelectorAll('[data-t]')) { const a = b.dataset.t; b.addEventListener('pointerdown', e => { e.preventDefault(); AU.start(); Input.set(a, true, 't' + a); b.classList.add('dn'); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => { Input.set(a, false, 't' + a); b.classList.remove('dn'); }); }
$('pbtn').addEventListener('click', () => G.pause(true));

// ───────── boot & loop ─────────
let prevT = 0; const perf = { n: 0, sum: 0, before: 0, off: false };
// lower the resolution if frames run long, and undo it if that did not help
function adapt(raw) {
  if (perf.off || raw > .2) return; perf.sum += raw; if (++perf.n < 150) return; const avg = perf.sum / perf.n; perf.n = perf.sum = 0;
  if (perf.before) { if (avg > perf.before * .85) { resize.cap = perf.cap; resize(); perf.off = true; } perf.before = 0; return; }
  if (avg > .022 && RS > .9) { perf.before = avg; perf.cap = resize.cap; resize.cap = Math.max(.85, RS - .3); resize(); }
}
function frame(now) {
  requestAnimationFrame(frame); const raw = (now - prevT) / 1000; prevT = now; if (G.testing) return; if (G.mode === 'play') adapt(raw);
  let left = clamp(raw, .001, .1); while (left > 0) { const d = Math.min(left, 1 / 40); G.step(d); left -= d; if (left < .002) break; }
  G.draw(); if (G.mode === 'title') STAGES.some(s => s.buildStep());
}
(async () => {
  try { GLX.init(); } catch (e) { console.error(e); }
  resize(); const f = document.fonts; if (f && f.load) await Promise.race([Promise.all([f.load('40px "Yuji Boku"', '斬危弾見切討残心鬼滅散断会一閃貫落終怒死蓮'), f.load('16px "Shippori Mincho B1"')]).catch(() => { }), new Promise(r => setTimeout(r, 2500))]);
  G.reset(); Save.d.runs--; G.title(); document.body.classList.add('ready'); prevT = performance.now(); requestAnimationFrame(frame);
})();
