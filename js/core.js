// ───────── ZANKYŌ · core: maths, input, save ─────────
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, k) => a + (b - a) * k;
const damp = (a, b, k, dt) => lerp(b, a, Math.exp(-k * dt));
const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const sgn = v => v < 0 ? -1 : 1;
const E = {
  out: k => 1 - (1 - k) ** 3, out5: k => 1 - (1 - k) ** 5, in: k => k * k * k,
  io: k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2,
  back: k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2,
};
// seeded RNG so scenery is identical every visit
function seeded(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const $ = id => document.getElementById(id);

// coroutine helper used by every cinematic: yield* wait(seconds, perFrame)
function* wait(t, f) { let e = 0; while (e < t) { const d = yield; e += d; if (f) f(Math.min(1, e / t), d); } }

// ───────── save ─────────
const SAVE_KEY = 'zankyo-save-1';
const Save = {
  d: { honor: 0, best: 0, bestStage: 0, wins: 0, runs: 0, kills: 0, reflex: 0, perm: { vit: 0, edge: 0, echo: 0, calm: 0, fate: 0 }, blades: ['moon'], blade: 'moon', arms: ['katana'], arm: 'katana', fits: ['indigo'], fit: 'indigo', vows: [], s: {}, deeds: {}, won: [], run: null, vigil: 0, rush: 0, daily: { day: '', best: 0 }, seen: {}, lang: '', diff: 1, vol: .8, mus: .7, shake: 1 },
  load() { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s) { const p = { ...this.d.perm, ...s.perm }; Object.assign(this.d, s); this.d.perm = p; } } catch (e) { /* storage unavailable: play without saving */ } },
  save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.d)); } catch (e) { /* ignore */ } },
};
Save.load();

// ───────── input: keyboard, mouse, gamepad, touch → actions ─────────
const KEYMAP = {
  KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', KeyW: 'jump', Space: 'jump', ArrowUp: 'jump', KeyS: 'down', ArrowDown: 'down',
  KeyJ: 'atk', KeyZ: 'atk', KeyK: 'heavy', KeyX: 'heavy', KeyE: 'heavy', KeyL: 'guard', KeyC: 'guard', ShiftLeft: 'dash', ShiftRight: 'dash', KeyV: 'dash',
  KeyU: 'kunai', KeyF: 'kunai', KeyI: 'ult', KeyQ: 'ult', KeyR: 'ult', Escape: 'pause', KeyP: 'pause', Enter: 'ok',
};
const Input = {
  src: {}, down: {}, buf: {}, now: 0, pad: {}, any: 0, touch: false,
  set(a, on, s) {
    const m = this.src[a] || (this.src[a] = new Set());
    if (on) { if (!m.has(s)) { m.add(s); if (m.size === 1) this.buf[a] = this.now; this.any = this.now; } } else m.delete(s);
    this.down[a] = m.size > 0;
  },
  hit(a, w = .17) { const t = this.buf[a]; if (t !== undefined && this.now - t <= w) { this.buf[a] = undefined; return true; } return false; },
  peek(a, w = .17) { const t = this.buf[a]; return t !== undefined && this.now - t <= w; },
  clear() { this.buf = {}; },
  release() { for (const a in this.src) this.src[a].clear(); this.down = {}; },
  axis() { return (this.down.right ? 1 : 0) - (this.down.left ? 1 : 0); },
  tick(dt) {
    this.now += dt;
    const gp = navigator.getGamepads ? [...navigator.getGamepads()].find(g => g && g.connected) : null;
    if (!gp) return;
    const b = i => !!(gp.buttons[i] && gp.buttons[i].pressed), x = gp.axes[0] || 0, y = gp.axes[1] || 0;
    const m = { left: b(14) || x < -.4, right: b(15) || x > .4, down: b(13) || y > .6, up: b(12) || y < -.6, jump: b(0), atk: b(2), heavy: b(3), guard: b(4), kunai: b(6), dash: b(1) || b(7), ult: b(5), pause: b(9), ok: b(0) };
    for (const k in m) if (m[k] !== this.pad[k]) { this.pad[k] = m[k]; this.set(k, m[k], 'pad'); if (m[k]) UI.nav(k); }
  },
};
addEventListener('keydown', e => {
  const a = KEYMAP[e.code]; if (!a) return;
  if (e.target.tagName === 'INPUT' && a !== 'pause') return;
  if (!e.ctrlKey && !e.metaKey) { if (!UI.open || a !== 'ok') e.preventDefault(); if (!e.repeat) { AU.start(); Input.set(a, true, e.code); UI.nav(a, e.code); } }
});
addEventListener('keyup', e => { const a = KEYMAP[e.code]; if (a) Input.set(a, false, e.code); });
addEventListener('blur', () => { Input.release(); if (typeof G !== 'undefined' && G.mode === 'play' && !G.testing) G.pause(true); });
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('pointerdown', e => {
  AU.start();
  if (e.pointerType === 'touch') { if (!Input.touch) { Input.touch = true; document.body.classList.add('touch'); } return; }
  if (e.target.closest('button,input,.panel')) return;
  Input.set(['atk', 'heavy', 'guard'][e.button] || 'atk', true, 'm' + e.button); UI.nav('click');
});
addEventListener('pointerup', e => { if (e.pointerType !== 'touch') Input.set(['atk', 'heavy', 'guard'][e.button] || 'atk', false, 'm' + e.button); });
