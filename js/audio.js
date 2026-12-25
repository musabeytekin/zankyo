// ───────── ZANKYŌ · audio: everything is synthesised, no samples ─────────
const AU = {
  ctx: null, notes: {}, pos: 0, next: 0, inten: 0, wantInten: 0, song: null, muffle: 1,
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.ctx = new AC();
    this.out = c.createGain(); this.out.gain.value = Save.d.vol;
    this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .003;
    this.lp.connect(comp); comp.connect(this.out); this.out.connect(c.destination);
    this.sfx = c.createGain(); this.sfx.connect(comp);              // impacts bypass the slow-motion filter
    this.mus = c.createGain(); this.mus.gain.value = Save.d.mus; this.mus.connect(this.lp);
    const len = c.sampleRate * 2.8, ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
    this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = .55; this.rev.connect(rg); rg.connect(comp);
    const nb = this.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.next = c.currentTime + .1;
    // stage wind
    const w = c.createBufferSource(); w.buffer = nb; w.loop = true; const wf = this.windF = c.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 400; wf.Q.value = .8;
    this.windG = c.createGain(); this.windG.gain.value = .035; w.connect(wf); wf.connect(this.windG); this.windG.connect(this.mus); w.start();
  },
  vol() { if (this.ctx) { this.out.gain.value = Save.d.vol; this.mus.gain.value = Save.d.mus; } },
  env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); },
  noise(o) { // {f0,f1,q,type,a,d,v,rev,t}
    const c = this.ctx; if (!c) return; const t = o.t || c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.nb; f.type = o.type || 'bandpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(o.f0, t); f.frequency.exponentialRampToValueAtTime(o.f1 || o.f0, t + (o.a || 0) + o.d);
    this.env(g, t, o.a || .002, o.v, o.d); s.connect(f); f.connect(g); g.connect(o.bus || this.sfx); if (o.rev) this.send(g, o.rev); s.start(t, Math.random()); s.stop(t + (o.a || 0) + o.d + .05);
  },
  tone(o) { // {f0,f1,type,a,d,v,rev,t}
    const c = this.ctx; if (!c) return; const t = o.t || c.currentTime, s = c.createOscillator(), g = c.createGain();
    s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f0, t); if (o.f1) s.frequency.exponentialRampToValueAtTime(o.f1, t + (o.g || o.d)); this.env(g, t, o.a || .002, o.v, o.d);
    s.connect(g); g.connect(o.bus || this.sfx); if (o.rev) this.send(g, o.rev); s.start(t); s.stop(t + (o.a || 0) + o.d + .05);
  },
  send(n, v) { const g = this.ctx.createGain(); g.gain.value = v; n.connect(g); g.connect(this.rev); },
  swing(p = 1, v = .3) { this.noise({ f0: 700 * p, f1: 3400 * p, q: 1.6, a: .035, d: .13, v }); this.noise({ f0: 5200 * p, f1: 1800 * p, q: 3, a: .02, d: .1, v: v * .35 }); },
  clang(perfect) {
    const b = rand(.94, 1.08) * (perfect ? 1180 : 860), P = [1, 1.52, 2.31, 2.76, 3.9, 5.4, 6.7];
    P.forEach((m, i) => this.tone({ f0: b * m, f1: b * m * .995, type: i < 2 ? 'triangle' : 'sine', d: (perfect ? 1.3 : .28) / (1 + i * .45), v: (perfect ? .13 : .09) / (1 + i * .35), rev: perfect ? .6 : .15 }));
    this.noise({ f0: 6500, f1: 3000, q: .7, d: .06, v: perfect ? .55 : .35 }); this.tone({ f0: 190, f1: 60, d: .12, v: perfect ? .5 : .3 });
  },
  cut(heavy) { this.noise({ f0: 4200, f1: 500, q: .8, d: heavy ? .26 : .15, v: heavy ? .6 : .4, rev: heavy ? .3 : .05 }); this.noise({ type: 'lowpass', f0: 900, f1: 120, d: .18, v: .5 }); this.tone({ f0: heavy ? 150 : 190, f1: 42, d: heavy ? .34 : .16, v: heavy ? .75 : .45 }); },
  hurt() { this.tone({ f0: 120, f1: 36, d: .4, v: .9 }); this.noise({ type: 'lowpass', f0: 1500, f1: 100, d: .25, v: .7 }); },
  thud(v = .7) { this.tone({ f0: 95, f1: 32, d: .5, v, rev: .3 }); this.noise({ type: 'lowpass', f0: 500, f1: 60, d: .4, v: v * .8, rev: .3 }); },
  dash() { this.noise({ f0: 400, f1: 2400, q: .9, a: .03, d: .2, v: .34 }); },
  step(v = .05) { this.noise({ type: 'lowpass', f0: 700, f1: 200, d: .05, v }); },
  glint() { this.tone({ f0: 3100, d: .3, v: .075, rev: .4 }); this.tone({ f0: 4650, d: .2, v: .045, rev: .4 }); },
  peril() { [440, 466, 622].forEach(f => this.tone({ f0: f, f1: f * 1.06, type: 'sawtooth', a: .01, d: .42, v: .07, rev: .5 })); this.tone({ f0: 70, f1: 40, d: .4, v: .5 }); },
  draw() { this.noise({ f0: 2500, f1: 9000, q: 5, a: .12, d: .5, v: .3, rev: .7 }); this.tone({ f0: 2700, f1: 3300, a: .1, d: .9, v: .04, rev: .8 }); },
  click() { this.noise({ f0: 2600, f1: 1800, q: 4, d: .03, v: .8, rev: .8 }); this.tone({ f0: 900, f1: 500, d: .05, v: .3, rev: .6 }); },
  heart(v = .7) { this.tone({ f0: 62, f1: 38, d: .16, v }); const t = this.ctx && this.ctx.currentTime + .17; if (t) this.tone({ f0: 55, f1: 34, d: .2, v: v * .7, t }); },
  gong(v = .5) { [98, 147.5, 203, 271, 366, 489].forEach((f, i) => this.tone({ f0: f, f1: f * .985, d: 4 / (1 + i * .3), v: v / (1.6 + i), rev: .8 })); },
  roar() { for (let i = 0; i < 4; i++) this.tone({ f0: 90 + i * 13, f1: 45 + i * 5, type: 'sawtooth', a: .1, d: 1.1, v: .16, rev: .6 }); this.noise({ type: 'lowpass', f0: 1200, f1: 150, a: .08, d: 1.2, v: .6, rev: .5 }); },
  thunder() { this.noise({ type: 'lowpass', f0: 2600, f1: 60, d: 1.8, v: .8, rev: .6 }); this.tone({ f0: 60, f1: 26, d: 1.3, v: .7 }); },
  kunai() { this.noise({ f0: 2200, f1: 6400, q: 2.4, a: .01, d: .13, v: .3 }); this.tone({ f0: 2100, f1: 2900, d: .09, v: .04 }); },
  flash() { this.noise({ f0: 6000, f1: 400, q: 1, d: .24, v: .4, rev: .3 }); this.tone({ f0: 1500, f1: 220, d: .2, v: .16, rev: .4 }); this.tone({ f0: 90, f1: 40, d: .2, v: .5 }); },
  gun() { this.noise({ type: 'lowpass', f0: 6000, f1: 200, d: .5, v: 1, rev: .6 }); this.tone({ f0: 150, f1: 34, d: .3, v: .9 }); },
  spirit() { [523, 622, 784].forEach((f, i) => this.tone({ f0: f, f1: f * 1.5, a: .05, d: .5, v: .045, rev: .8, t: this.ctx && this.ctx.currentTime + i * .05 })); },
  coin() { const f = pick([1318, 1568, 1760]); this.tone({ f0: f, d: .12, v: .05, rev: .2 }); this.tone({ f0: f * 1.5, d: .2, v: .035, rev: .2, t: this.ctx && this.ctx.currentTime + .04 }); },
  hoof(v = .6) { this.tone({ f0: 140, f1: 52, d: .07, v: v * .5 }); this.noise({ type: 'lowpass', f0: 900, f1: 160, d: .06, v: v * .4 }); },
  grind() { this.noise({ f0: 3800, f1: 5200, q: 6, a: .01, d: .1, v: .4, rev: .2 }); this.tone({ f0: rand(900, 1200), d: .09, v: .06, type: 'triangle' }); },
  ui(hi) { this.koto(hi ? 7 : 3, .25, 0, 440); },
  taiko(v, hi, t, bus) { this.tone({ f0: hi ? 190 : 105, f1: hi ? 90 : 44, g: .09, d: hi ? .2 : .5, v, t, bus: bus || this.mus, rev: .25 }); this.noise({ type: 'lowpass', f0: hi ? 2200 : 900, f1: 200, d: .05, v: v * .6, t, bus: bus || this.mus }); },
  // Karplus–Strong string, rendered once per pitch
  string(f) {
    const k = Math.round(f * 2); if (this.notes[k]) return this.notes[k];
    const c = this.ctx, sr = c.sampleRate, n = Math.floor(sr * 1.7), b = c.createBuffer(1, n, sr), d = b.getChannelData(0), N = Math.max(2, Math.round(sr / f));
    let lp = 0; for (let i = 0; i < N; i++) { lp = lp * .35 + (Math.random() * 2 - 1) * .65; d[i] = lp; } for (let i = N; i < n; i++) d[i] = (d[i - N] * .5 + d[i - N + 1 > i - 1 ? i - 1 : i - N + 1] * .5) * .9965;
    for (let i = 0; i < 400; i++) d[n - 1 - i] *= i / 400; return this.notes[k] = b;
  },
  koto(deg, v, t, root, scale) {
    const c = this.ctx; if (!c) return; const S = scale || [0, 1, 5, 7, 10], o = Math.floor(deg / 5), f = (root || 146.8) * 2 ** ((S[((deg % 5) + 5) % 5] + o * 12) / 12);
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.string(f); g.gain.value = v; s.connect(g); g.connect(this.mus); this.send(g, .45); s.start(t || c.currentTime);
  },
  flute(deg, dur, t, root, S, v = .07) {
    const c = this.ctx, f = root * 2 ** ((S[((deg % 5) + 5) % 5] + Math.floor(deg / 5) * 12) / 12), o = c.createOscillator(), g = c.createGain(), vb = c.createOscillator(), vg = c.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(f * .94, t); o.frequency.exponentialRampToValueAtTime(f, t + .14); vb.frequency.value = 5; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .013, t + dur * .7); vb.connect(vg); vg.connect(o.frequency);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .12); g.gain.setValueAtTime(v, t + dur * .7); g.gain.linearRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(this.mus); this.send(g, .8); o.start(t); vb.start(t); o.stop(t + dur + .05); vb.stop(t + dur + .05); this.noise({ f0: f * 2, f1: f * 2, q: 6, a: .08, d: dur * .8, v: v * .5, t, bus: this.mus });
  },
  setSong(s) { this.song = s; this.pos = 0; if (this.ctx && this.windF) this.windF.frequency.setTargetAtTime(s.wind || 400, this.ctx.currentTime, 1); },
  // lookahead sequencer; layers thicken as `inten` rises 0 (calm) → 1 (fight) → 2 (boss)
  tick(dt, slow) {
    const c = this.ctx; if (!c || !this.song) return; const s = this.song;
    this.inten = damp(this.inten, this.wantInten, this.wantInten > this.inten ? 4 : .8, dt);
    this.muffle = damp(this.muffle, slow, 12, dt); this.lp.frequency.setTargetAtTime(180 + 19000 * this.muffle ** 2.4, c.currentTime, .03);
    const spb = 60 / s.bpm / 4; if (this.next < c.currentTime - .3) this.next = c.currentTime + .05;
    while (this.next < c.currentTime + .14) {
      const i = this.pos % 16, bar = Math.floor(this.pos / 16), t = this.next, I = this.inten, R = s.root, S = s.scale;
      if (i === 0 && bar % 2 === 0) { for (const m of [.5, .503, .75]) { const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter(), L = spb * 34; o.type = 'sawtooth'; o.frequency.value = R * m; f.type = 'lowpass'; f.frequency.value = 220 + I * 260; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.045 + I * .015, t + L * .3); g.gain.linearRampToValueAtTime(.0001, t + L); o.connect(f); f.connect(g); g.connect(this.mus); o.start(t); o.stop(t + L); } }
      const pat = s.koto[bar % s.koto.length], n = pat[i];
      if (n !== null && n !== undefined && (I > .35 || i % 4 === 0)) this.koto(n, .15 + I * .05, t + rand(.008), R, S);
      if (I > 1.4 && i % 2 === 0) this.koto((n || 0) - 5, .16, t, R, S);
      if (i === 0 && bar % 4 === 1 && Math.random() < (I < .5 ? .9 : .45)) { let q = t; for (const [d, l] of pick([[[4, 5], [5, 3], [3, 8]], [[7, 4], [5, 4], [4, 8]], [[2, 6], [3, 2], [5, 10]]])) { this.flute(d, l * spb, q, R, S, I < .5 ? .08 : .06); q += l * spb; } }
      if (I > .3) {
        const lo = [1, 0, 0, 0, 0, 0, .7, 0, 1, 0, 0, .5, 0, 0, .6, 0][i], hi = [0, 0, .4, 0, .6, 0, 0, .3, 0, 0, .5, 0, .7, .3, 0, .5][i];
        if (lo) this.taiko(lo * .5 * Math.min(1, I), 0, t); if (hi && I > .8) this.taiko(hi * .28 * Math.min(1.3, I), 1, t);
        if (I > 1.4) { if (i % 4 === 0) this.taiko(.4, 0, t); this.noise({ type: 'highpass', f0: 7000, f1: 9000, d: .03, v: i % 4 === 2 ? .06 : .025, t, bus: this.mus }); }
      } else if (i === 0 && bar % 4 === 0) this.taiko(.25, 0, t);
      this.next += spb; this.pos++;
    }
  },
};
