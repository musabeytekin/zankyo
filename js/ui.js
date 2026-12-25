// ───────── ZANKYŌ · interface: HUD, menus, boot ─────────
const PERM = [['vit', '命', 'Vitality', '+12 health'], ['edge', '刃', 'Edge', '+6% damage'], ['echo', '響', 'Echo', '+8% Echo gain'], ['calm', '静', 'Calm', 'Wider deflect, more posture'], ['fate', '運', 'Fate', '+1 reroll each run']];
const permCost = l => 60 + l * 70 + l * l * 25;
const UI = {
  open: null, hintT: 0, last: {}, armAt: 0,
  show(id) { for (const e of document.querySelectorAll('.panel')) e.classList.toggle('on', e.id === id); this.open = id; document.body.classList.toggle('menu', !!id); this.armAt = performance.now(); if (id === 'title') this.titleStats(); if (id) { const b = $(id).querySelector('[data-first]') || $(id).querySelector('button'); if (b) b.focus({ preventScroll: true }); } else if (document.activeElement) document.activeElement.blur(); },
  nav(a, code) {
    if (!this.open) return; const box = $(this.open), items = [...box.querySelectorAll('button,input')].filter(b => !b.disabled && b.offsetParent), i = items.indexOf(document.activeElement);
    if (a === 'pause') { if (this.open === 'pause') G.pause(false); else if (['how', 'shrine', 'opts', 'load', 'trials', 'deeds'].includes(this.open)) this.back(); return; }
    const cur = document.activeElement, range = cur && cur.type === 'range';
    if (range && (a === 'left' || a === 'right') && code && code.startsWith('Arrow')) { cur.value = +cur.value + (a === 'left' ? -5 : 5); cur.dispatchEvent(new Event('input')); return; }
    const d = { left: -1, jump: code === 'Space' ? 0 : -1, up: -1, right: 1, down: 1 }[a]; if (d && items.length) { items[(Math.max(i, d < 0 ? 0 : -1) + d + items.length) % items.length].focus(); AU.ui(); return; }
    if (((a === 'atk' && code) || (a === 'ok' && !code) || code === 'Space') && i >= 0 && performance.now() - this.armAt > 450) items[i].click();
  },
  back() { this.show(G.mode === 'pause' ? 'pause' : 'title'); },
  set(id, k, v) { const n = id + k; if (this.last[n] === v) return; this.last[n] = v; if (k === 'text') $(id).textContent = v; else $(id).style.setProperty(k, v); },
  hud(on) { document.body.classList.toggle('playing', on); $('hint').classList.remove('on'); },
  hint(h, t) { if (Input.touch) h = h.replace(/<kbd>J<\/kbd>/g, '<b>斬</b>').replace(/<kbd>L<\/kbd>/g, '<b>守</b>').replace(/<kbd>Shift<\/kbd>/g, '<b>疾</b>').replace(/<kbd>I<\/kbd> or <kbd>Q<\/kbd>/, '<b>響</b>').replace(/<kbd>U<\/kbd>/g, '<b>飛</b>').replace(/<kbd>K<\/kbd>/g, '<b>重</b>').replace(/<kbd>W<\/kbd>/g, '<b>跳</b>').replace(/<kbd>A<\/kbd> <kbd>D<\/kbd>/g, '<b>◀ ▶</b>'); $('hint').innerHTML = h; $('hint').classList.add('on'); this.hintT = t; },
  go(on) { $('go').classList.toggle('on', on); },
  replay(e, c = 'on') { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); },
  rank(r) { const e = $('rank'); e.style.color = RANKS[r][3]; this.replay(e, 'pop'); },
  card(S, i, c) { $('ck').textContent = S.kanji; $('cn').textContent = S.name; $('cv').innerHTML = S.verse.split(' / ').map(x => `<span>${x}</span>`).join(''); $('cc').textContent = i < 0 ? 'Between the roads' : i === 5 ? 'The sixth road' : G.kind === 'dojo' ? 'The dojo' : G.kind === 'vigil' ? 'Blood Moon Vigil' : c ? `Cycle ${c + 1}, road ${i + 1} of 5` : `Road ${i + 1} of 5`; this.replay($('card')); },
  bossCard(d) { $('bk').textContent = d.ch; $('bn').textContent = d.name; $('bt').textContent = d.title; this.replay($('bcard')); },
  duel(h) { $('duel').innerHTML = h; $('duel').classList.toggle('on', !!h); },
  verdict(a, b) { $('va').textContent = a; $('vb').textContent = b; this.replay($('verdict')); },
  flashKanji(k, t = .9) { const e = $('fk'); e.textContent = k; e.style.animationDuration = t + 's'; this.replay(e); },
  boss(b) { this.b = b; $('boss').classList.toggle('on', !!b); if (b) { $('bossn').textContent = b.def.name; } },
  arts(a) { $('arts').innerHTML = ARTS.filter(x => a[x.id]).map(x => `<i title="${x.n}">${x.k}${a[x.id] > 1 ? `<sub>${a[x.id]}</sub>` : ''}</i>`).join(''); },
  lock(m) { $('lockb').classList.toggle('on', m >= 0); if (m >= 0) $('lockv').style.width = clamp(m) * 100 + '%'; },
  toast(q) { $('tk').textContent = q[1]; $('tn').textContent = q[2]; $('tr').textContent = `+${q[5]} honor${q[6] ? `, and the ${OUTFITS[q[6]][0]} outfit` : ''}`; this.replay($('toast')); AU.koto(7, .3, 0, 293); AU.koto(9, .3, AU.ctx && AU.ctx.currentTime + .12, 293); },
  // a question with several answers: forks in the road, shrines, traders
  choice(o, cb) { $('ct').textContent = o.t; $('cs').textContent = o.sub || ''; const E = $('copts'); E.className = o.row ? 'shop' : ''; E.innerHTML = o.o.map((q, i) => q.leave ? `<button class="leave" data-first>${q.n}</button>` : `<button class="sign${q.r !== undefined ? ' r' + q.r : ''}" style="--i:${i}" ${q.off ? 'disabled' : ''} ${i || o.row ? '' : 'data-first'}><span class="k">${q.k}</span><b>${q.n}</b><span>${q.d}</span><small>${q.s}</small></button>`).join(''); [...E.children].forEach((b, i) => b.onclick = () => { if (performance.now() - this.armAt > 450) cb(i); }); this.show('fork'); },
  loadout() {
    const d = Save.d; $('hon3').textContent = d.honor; $('wpns').innerHTML = Object.entries(WEAPONS).map(([id, w]) => { const own = d.arms.includes(id); return `<button data-w="${id}" aria-pressed="${d.arm === id}" ${!own && d.honor < w.cost ? 'data-poor' : ''}><span class="k">${w.k}</span><b>${w.n}</b><span>${w.t}</span><em>${own ? (d.arm === id ? 'In hand' : 'Take up') : w.cost + ' honor'}</em></button>`; }).join('');
    $('fits').innerHTML = Object.entries(OUTFITS).map(([id, [n, c]]) => { const own = d.fits.includes(id), q = DEEDS.find(x => x[6] === id); return `<button data-f="${id}" aria-pressed="${d.fit === id}" ${own ? '' : 'disabled'}><i style="background:linear-gradient(115deg,${c.kim || LOOKS.player.kim} 45%,${c.scarf || LOOKS.player.scarf} 46% 62%,${c.hak || LOOKS.player.hak} 63%)"></i><b>${n}</b><em>${own ? (d.fit === id ? 'Worn' : 'Wear') : q[3]}</em></button>`; }).join('');
    $('vows').innerHTML = VOWS.map(([id, k, n, t, h]) => `<button data-v="${id}" aria-pressed="${d.vows.includes(id)}"><span class="k">${k}</span><span><b>${n}</b><span>${t}</span></span><em>+${Math.round(h * 100)}% honor</em></button>`).join('');
  },
  deeds() { const d = Save.d, done = DEEDS.filter(q => d.deeds[q[0]]).length; $('dcount').textContent = `${done} of ${DEEDS.length}`; $('dlist').innerHTML = DEEDS.map(([id, k, n, h, g, r, f]) => { const v = Math.min(g, G.deedNow(id)), ok = d.deeds[id]; return `<li class="${ok ? 'ok' : ''}"><span class="k">${k}</span><span><b>${n}</b><span>${h}</span>${g > 1 && !ok ? `<u><i style="width:${v / g * 100}%"></i></u>` : ''}</span><em>${ok ? 'Done' : g > 1 ? `${v.toLocaleString('en-US')} / ${g.toLocaleString('en-US')}` : r + ' honor'}</em></li>`; }).join(''); },
  trials() { const d = Save.d, o = G.omen(), b = d.daily.day === o.day ? d.daily.best : 0, mm = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; $('dtext').innerHTML = `${WEAPONS[o.arm].n}, with ${o.arts.map(a => a.n).join(', ')}. ${o.vows.map(v => VOWS.find(q => q[0] === v)[2]).join(' and ')}.${b ? ` Best today: <b>${b.toLocaleString('en-US')}</b>` : ''}`; $('vtext').textContent = d.vigil ? `Your longest: wave ${d.vigil}` : 'Never yet attempted'; $('rtext').textContent = d.rush ? `Your fastest: ${mm(d.rush)}` : 'Never yet finished'; },
  tick(dt) {
    if (this.hintT > 0 && (this.hintT -= dt) <= 0) $('hint').classList.remove('on'); if (G.mode !== 'play') return; const p = G.player, pc = v => (clamp(v) * 100).toFixed(1) + '%';
    this.lag = this.lag === undefined || p.hp > this.lag ? p.hp : damp(this.lag, p.hp, 2.5, dt); this.set('hpv', 'width', pc(p.hp / p.maxHp)); this.set('hpl', 'width', pc(this.lag / p.maxHp)); this.set('hp', 'width', (13 + p.maxHp * .08).toFixed(1) + 'em'); this.set('ecv', 'width', pc(p.echo / p.m.ultCost)); $('echo').classList.toggle('full', p.echo >= p.m.ultCost); $('tult').classList.toggle('full', p.echo >= p.m.ultCost);
    const k = p.post / p.maxPost; this.set('posv', 'width', pc(k)); this.set('pos', 'opacity', k > .02 ? '1' : '0'); $('pos').classList.toggle('hot', k > .7); this.shown = damp(this.shown || 0, G.pts, 9, dt); if (G.pts < this.shown) this.shown = G.pts; this.set('score', 'text', Math.round(this.shown).toLocaleString('en-US'));
    const r = RANKS[G.st.r]; this.set('rk', 'text', r[0]); this.set('rn', 'text', r[1]); this.set('rank', 'color', r[3]); this.set('rkv', 'width', pc(G.st.v % 20 / 20)); this.set('rank', 'opacity', G.st.v > 2 ? '1' : '0'); this.set('combo', 'opacity', G.cmb > 2 ? '1' : '0'); if (G.cmb > 2 && this.last.cmb !== G.cmb) { $('cnum').textContent = G.cmb; this.replay($('cnum'), 'pop'); this.last.cmb = G.cmb; }
    this.set('mon', 'text', Math.floor(G.mon) + ' 文'); this.set('mon', 'opacity', G.mon > 0 ? '1' : '0'); const ks = '◆'.repeat(p.kun) + '◇'.repeat(Math.max(0, p.m.kun - p.kun)); this.set('kun', 'text', ks);
    const b = this.b; if (b) { b.lag = b.lag === undefined || b.hp > b.lag ? b.hp : damp(b.lag, b.hp, 2.5, dt); this.set('bhv', 'width', pc(b.doom ? 0 : b.hp / b.maxHp)); this.set('bhl', 'width', pc(b.lag / b.maxHp)); this.set('bpv', 'width', pc(b.post / b.maxPost)); const q = '●'.repeat(Math.max(0, b.pips)) + '○'.repeat(b.def.pips - b.pips); this.set('pips', 'text', q); $('boss').classList.toggle('hot', b.post > b.maxPost * .7); }
  },
  upgrade(cs, own, rr, cb, re) { $('cards').innerHTML = cs.map((a, i) => `<button class="scroll r${a.r}" style="--i:${i}" ${i ? '' : 'data-first'}><span class="k">${a.k}</span><b>${a.n}</b><span>${a.d}</span><small>${own[a.id] ? `Held ${own[a.id]} of ${a.max}` : RARE[a.r]}</small></button>`).join(''); [...$('cards').children].forEach((b, i) => b.onclick = () => { if (performance.now() - this.armAt > 450) cb(cs[i]); }); $('reroll').hidden = !rr; $('reroll').textContent = `Draw again (${rr})`; $('reroll').onclick = () => { AU.ui(); re(); }; this.show('upgrade'); },
  stats() { const n = G.n, m = Math.floor(G.time / 60), s = String(Math.floor(G.time % 60)).padStart(2, '0'); return [['Score', G.pts.toLocaleString('en-US')], ['Fallen foes', n.kills], ['Deflects', n.def], ['Perfect dodges', n.dodge], ['Executions', n.exec], ['Longest chain', G.cmbBest], ['Finest style', RANKS[G.st.best][1]], ['Time', `${m}:${s}`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join(''); },
  dead() { $('dstats').innerHTML = this.stats(); $('dhonor').textContent = `+${G.earned} honor`; $('drec').textContent = G.kind === 'vigil' ? `You held for ${G.held} wave${G.held === 1 ? '' : 's'}.${G.record ? ' Your longest vigil.' : ''}` : G.record ? (G.kind === 'daily' ? 'Your best today.' : 'A new best score.') : `You reached ${G.stageDef.name}${G.cyc ? `, cycle ${G.cyc + 1}` : ''}.`; this.show('dead'); },
  victory(k) { const T = { road: ['The red moon sets', Save.d.wins === 1 ? 'The throne is empty. Walk again, and a sixth road will be waiting.' : 'The throne is empty. The road is not.'], sixth: ['The bell falls silent', 'Every echo has been answered. For now, there is only wind.'], rush: ['Five masters, one breath', G.record ? 'Your fastest yet.' : 'They bow, and are gone.'] }[k]; $('vh').textContent = T[0]; $('vp').textContent = T[1]; $('vstats').innerHTML = this.stats(); $('walk').hidden = k === 'rush'; this.show('victory'); if (k === 'rush') $('home').focus(); },
  titleStats() { const d = Save.d; $('tstats').innerHTML = d.runs ? `Best score <b>${d.best.toLocaleString('en-US')}</b>${d.reflex ? ` · Fastest draw <b>${d.reflex} ms</b>` : ''}` : 'Five roads. Five masters. One blade.'; $('hon1').textContent = d.honor; const R = d.run; $('cont').hidden = !R; if (R) $('contt').textContent = `${STAGES[R.stage].name}${R.cyc ? `, cycle ${R.cyc + 1}` : ''}`; $('diff').innerHTML = DIFF.map((x, i) => `<button aria-pressed="${i === d.diff}" data-d="${i}">${x[0]}</button>`).join(''); },
  shrine() { const d = Save.d; $('hon2').textContent = d.honor; $('perms').innerHTML = PERM.map(([id, k, n, t]) => { const l = d.perm[id], c = permCost(l), mx = l >= 5; return `<button data-p="${id}" ${mx || d.honor < c ? 'data-poor' : ''}><span class="k">${k}</span><span><b>${n}</b><span>${t}</span></span><span class="lv">${'●'.repeat(l)}${'○'.repeat(5 - l)}</span><em>${mx ? 'Mastered' : c + ' honor'}</em></button>`; }).join(''); $('blades').innerHTML = Object.entries(BLADES).map(([id, [n, c, h]]) => `<button data-b="${id}" style="--c:${c}" aria-pressed="${d.blade === id}"><i></i><b>${n}</b><em>${d.blades.includes(id) ? (d.blade === id ? 'Worn' : 'Wear') : h + ' honor'}</em></button>`).join(''); },
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; AU.start(); const a = b.dataset.a, d = Save.d;
  if (a) AU.ui(1); if (a === 'play') { UI.loadout(); UI.show('load'); } if (a === 'go') G.start('road'); if (a === 'again') G.start(G.kind); if (a === 'cont') G.start('road', true); if (a === 'trials') { UI.trials(); UI.show('trials'); } if (['daily', 'vigil', 'rush', 'dojo'].includes(a)) G.start(a); if (a === 'deeds') { UI.deeds(); UI.show('deeds'); } if (a === 'shrine') { UI.shrine(); UI.show('shrine'); } if (a === 'how') UI.show('how'); if (a === 'opts') UI.show('opts'); if (a === 'back') UI.back(); if (a === 'resume') G.pause(false); if (a === 'title') { if (G.kind !== 'road') G.bank(); G.mode = 'play'; UI.show(null); G.pending = () => G.title(); } if (a === 'walk') { UI.show(null); G.go = 'on'; } if (a === 'home') { UI.show(null); G.go = 'title'; }
  if (a === 'full') { const r = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (r && r.catch) r.catch(() => { }); }
  if (b.dataset.w) { const id = b.dataset.w; if (!d.arms.includes(id) && d.honor >= WEAPONS[id].cost) { d.honor -= WEAPONS[id].cost; d.arms.push(id); AU.gong(.4); } if (d.arms.includes(id)) { d.arm = id; AU.draw(); Save.save(); if (G.mode === 'title') G.player.arm(id); UI.loadout(); $('wpns').querySelector(`[data-w=${id}]`).focus(); } else AU.click(); }
  if (b.dataset.f) { d.fit = b.dataset.f; AU.ui(1); Save.save(); if (G.mode === 'title') G.player.arm(d.arm); UI.loadout(); $('fits').querySelector(`[data-f=${d.fit}]`).focus(); }
  if (b.dataset.v) { const id = b.dataset.v; d.vows = d.vows.includes(id) ? d.vows.filter(v => v !== id) : [...d.vows, id]; AU.click(); Save.save(); UI.loadout(); $('vows').querySelector(`[data-v=${id}]`).focus(); }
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
  G.draw(); if (G.mode === 'title' && !Input.touch) STAGES.concat(RIDE).some(s => s.buildStep());
}
(async () => {
  try { GLX.init(); } catch (e) { console.error(e); }
  resize(); const f = document.fonts; if (f && f.load) await Promise.race([Promise.all([f.load('40px "Yuji Boku"', '斬危弾見切討残心鬼滅散断会一閃貫落終怒死蓮鍔月護破背十伏跳百二三四五六七八九迅鋼炎響文' + ARTS.map(a => a.k).join('')), f.load('16px "Shippori Mincho B1"')]).catch(() => { }), new Promise(r => setTimeout(r, 2500))]);
  G.reset(); G.title(); document.body.classList.add('ready'); prevT = performance.now(); requestAnimationFrame(frame);
})();
