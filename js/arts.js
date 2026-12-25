// ───────── ZANKYŌ · tables: weapons, arts, vows, outfits, deeds ─────────
const WEAPONS = {
  katana: { k: '刀', n: 'Katana', t: 'Balanced. Four cuts, then a dash strike that crosses the field.', cost: 0, wpn: 'katana', l: 'l1', air: 'a1', dash: 'dashcut', rise: 'launch', chg: 'iai' },
  nodachi: { k: '山', n: 'Nodachi', t: 'Slow and vast. Its swings shrug off light blows; its charge splits the earth.', cost: 300, wpn: 'odachi', l: 'n1', air: 'na1', dash: 'ndash', rise: 'nrise', chg: 'nquake' },
  twin: { k: '燕', n: 'Swallow Pair', t: 'Two short blades. A six-cut flurry, and a storm of steel when charged.', cost: 300, wpn: 'twin', l: 't1', air: 'ta1', dash: 'tdash', rise: 'trise', chg: 'tstorm' },
  naginata: { k: '鶴', n: 'Naginata', t: 'Long reach. Wide arcs strike both sides, and the charge becomes a whirlwind.', cost: 450, wpn: 'nagi', l: 'g1', air: 'ga1', dash: 'gpierce', rise: 'grise', chg: 'gwhirl' },
};
const BLADES = { moon: ['Moonlight', '#bfe0ff', 0], crimson: ['Crimson', '#ff5468', 250], jade: ['Jade', '#6dffc0', 250], gold: ['Sovereign', '#ffd35c', 500], violet: ['Void', '#b98aff', 800] };
// outfits are never sold: each one is the reward for a deed
const OUTFITS = {
  indigo: ['Indigo', {}],
  ash: ['Pilgrim White', { kim: '#cfcabd', coat: '#a9a498', hak: '#4a4a52', trim: '#ffffff', scarf: '#d8262f' }],
  crimson: ['Autumn Blood', { kim: '#6b1a22', coat: '#4a0f18', hak: '#1c1014', trim: '#e9c46a', obi: '#e9c46a', scarf: '#f0c35a' }],
  shadow: ['Night Crow', { kim: '#191a22', coat: '#0f1016', hak: '#0b0b10', trim: '#7c4dff', obi: '#7c4dff', scarf: '#7c4dff' }],
  jade: ['Pine Wind', { kim: '#1f4a40', coat: '#15342e', hak: '#101d1b', trim: '#d8f0dc', obi: '#d8f0dc', scarf: '#5fd6a4' }],
  sun: ['Sovereign Gold', { kim: '#8a6a24', coat: '#5a4214', hak: '#20180c', trim: '#fff2c4', obi: '#b3121f', scarf: '#fff0c0' }],
};
const RANKS = [['鈍', 'Dull', 1, '#8d93a3'], ['技', 'Keen', 1.4, '#cfd8ea'], ['烈', 'Fierce', 1.9, '#ffd08a'], ['斬', 'Lethal', 2.5, '#ff9a4a'], ['鬼', 'Demonic', 3.3, '#ff4a4a'], ['神', 'Divine', 4.5, '#ffe27a']];
const DIFF = [['Wanderer', .6, .8], ['Rōnin', 1, 1], ['Demon', 1.65, 1.6]];
const RARE = ['Common', 'Rare', 'Legendary', 'Pact', 'Duo'];
// r: rarity 0 common · 1 rare · 2 legendary · 3 pact (a gift with a price) · 4 duo (needs two other arts)
const ARTS = [
  { id: 'edge', r: 0, k: '刃', n: 'Crimson Edge', d: 'Your blade deals 18% more damage.', max: 5, ap: m => m.dmg += .18 },
  { id: 'still', r: 0, k: '静', n: 'Still Water', d: 'The deflect window widens by a third.', max: 2, ap: m => m.win += .05 },
  { id: 'steel', r: 0, k: '響', n: 'Ringing Steel', d: 'Each deflect bursts outward, wounding all nearby.', max: 3, ap: m => m.shockP++ },
  { id: 'leech', r: 0, k: '渇', n: 'Thirsting Blade', d: 'Every kill restores 4 health.', max: 3, ap: m => m.leech += 4 },
  { id: 'wave', r: 1, k: '風', n: 'Severing Wind', d: 'Combo finishers and charged strikes release a flying cut.', max: 3, ap: m => m.wave++ },
  { id: 'bolt', r: 1, k: '雷', n: 'Raijin’s Drum', d: 'Every sixth hit calls down lightning.', max: 3, ap: m => m.bolt++ },
  { id: 'burn', r: 0, k: '火', n: 'Ember Oil', d: 'Hits set enemies alight for three seconds.', max: 3, ap: m => m.burn++ },
  { id: 'twin', r: 1, k: '影', n: 'Shadow Twin', d: 'A shadow repeats each of your cuts for 35% damage.', max: 2, ap: m => m.twin++ },
  { id: 'step', r: 0, k: '疾', n: 'Hare’s Step', d: 'Gain one more dash before you must rest.', max: 2, ap: m => m.dashes++ },
  { id: 'trail', r: 0, k: '迅', n: 'Razor Gale', d: 'Dashing through enemies cuts them.', max: 3, ap: m => m.trail++ },
  { id: 'rage', r: 0, k: '死', n: 'Death Before Dishonor', d: 'Below 35% health, deal 50% more damage.', max: 2, ap: m => m.rage += .5 },
  { id: 'vit', r: 0, k: '命', n: 'Mountain Heart', d: 'Raise maximum health by 25 and heal 50.', max: 4, ap: (m, p) => { p.maxHp += 25; p.hp = Math.min(p.maxHp, p.hp + 50); } },
  { id: 'exec', r: 0, k: '討', n: 'Executioner’s Rite', d: 'Executions restore 10 more health.', max: 2, ap: m => m.execHeal += 10 },
  { id: 'boom', r: 1, k: '爆', n: 'Blossom of Blood', d: 'Executed enemies burst, staggering those around them.', max: 2, ap: m => m.execBoom++ },
  { id: 'cost', r: 1, k: '空', n: 'Empty Mind', d: 'Zanshin needs 20 less Echo.', max: 2, ap: m => m.ultCost -= 20 },
  { id: 'ult', r: 1, k: '千', n: 'Thousand Cuts', d: 'Zanshin deals 45% more damage.', max: 3, ap: m => m.ultHits += .45 },
  { id: 'echo', r: 0, k: '鐘', n: 'Temple Bell', d: 'Gain Echo 30% faster.', max: 3, ap: m => m.echo += .3 },
  { id: 'crit', r: 1, k: '眼', n: 'Hawk Eye', d: '14% chance for a cut to strike twice as deep.', max: 3, ap: m => m.crit += .14 },
  { id: 'aspd', r: 1, k: '舞', n: 'Sword Dance', d: 'Attack 10% faster.', max: 3, ap: m => m.aspd += .1 },
  { id: 'armor', r: 0, k: '鎧', n: 'Lacquered Mail', d: 'Take 14% less damage.', max: 3, ap: m => m.armor *= .86 },
  { id: 'fang', r: 0, k: '牙', n: 'Second Fang', d: 'Carry one more kunai, and recover them faster.', max: 2, ap: (m, p) => { m.kun++; p.kun++; } },
  { id: 'flash', r: 1, k: '瞬', n: 'Lightning Step', d: 'The strike after a flash step deals 60% more damage.', max: 2, ap: m => m.flash += .6 },
  { id: 'coin', r: 0, k: '金', n: 'Golden Palm', d: 'Foes drop 50% more coins.', max: 2, ap: m => m.coin += .5 },
  { id: 'chain', r: 0, k: '連', n: 'Unbroken Chain', d: 'Every tenth cut in a chain restores 4 health.', max: 2, ap: m => m.chain += 4 },
  { id: 'frost', r: 1, k: '氷', n: 'Winter’s Breath', d: 'Deflects freeze the air: foes nearby move at half speed.', max: 2, ap: m => m.frost++ },
  { id: 'mirror', r: 1, k: '鏡', n: 'Mirror Guard', d: 'Projectiles you deflect return as three.', max: 1, ap: m => m.mirror++ },
  { id: 'immov', r: 1, k: '不', n: 'Immovable', d: 'Light blows no longer interrupt your attacks, and hurt 30% less.', max: 1, ap: m => m.immov = 1 },
  { id: 'wisp', r: 1, k: '魂', n: 'Will-o’-the-Wisps', d: 'Spirit flames circle you and hunt nearby foes.', max: 3, ap: m => m.wisp++ },
  { id: 'dragon', r: 2, k: '龍', n: 'Ascending Dragon', d: 'Your rising cut wakes a dragon that lifts and tears all before you.', max: 1, ap: m => m.dragon = 1 },
  { id: 'petal', r: 2, k: '桜', n: 'Thousand Petals', d: 'Every cut leaves petals that burst a moment later.', max: 1, ap: m => m.petal = 1 },
  { id: 'asura', r: 2, k: '羅', n: 'Asura', d: 'Each cut in a chain adds 1.5% damage, up to 90%.', max: 1, ap: m => m.asura = 1 },
  { id: 'bell', r: 2, k: '刻', n: 'The Stopped Bell', d: 'Perfect dodges hold time twice as long, and your next cut always strikes deep.', max: 1, ap: m => m.bell = 1 },
  { id: 'moon', r: 2, k: '月', n: 'Moon-Cleaver', d: 'A fully charged strike cuts everything ahead, as far as the eye can see.', max: 1, ap: m => m.moon = 1 },
  { id: 'revive', r: 2, k: '蓮', n: 'Lotus Vow', d: 'Once, rise again from death with half health.', max: 1, ap: m => m.revive = 1 },
  { id: 'blood', r: 3, k: '血', n: 'Pact of Blood', d: 'Deal 60% more damage. Lose 30 maximum health.', max: 1, ap: (m, p) => { m.dmg += .6; p.maxHp = Math.max(30, p.maxHp - 30); p.hp = Math.min(p.hp, p.maxHp); } },
  { id: 'mad', r: 3, k: '狂', n: 'Pact of Madness', d: 'Posture damage is doubled. You can deflect, but never block.', max: 1, ap: m => { m.postD *= 2; m.noBlock = 1; } },
  { id: 'hollow', r: 3, k: '虚', n: 'Pact of the Hollow', d: 'Echo fills twice as fast. Nothing you slay heals you.', max: 1, ap: m => { m.echo += 1; m.noLeech = 1; } },
  { id: 'storm', r: 4, k: '嵐', n: 'Storm of Embers', d: 'Lightning falls every third hit, over twice the ground.', max: 1, need: ['burn', 'bolt'], ap: m => m.storm = 1 },
  { id: 'fmoon', r: 4, k: '凍', n: 'Frozen Moon', d: 'Flying cuts chill all they touch and strike half again as hard.', max: 1, need: ['frost', 'wave'], ap: m => m.fmoon = 1 },
  { id: 'pack', r: 4, k: '群', n: 'Pack of Shadows', d: 'A flash step leaves three shadows, each cutting in turn.', max: 1, need: ['flash', 'twin'], ap: m => m.pack = 1 },
];
const baseMods = q => ({ dmg: 1 + q.edge * .06, win: .15 + q.calm * .008, echo: 1 + q.echo * .08, dashes: 1, leech: 0, wave: 0, shockP: 0, bolt: 0, burn: 0, twin: 0, rage: 0, trail: 0, execHeal: 6, execBoom: 0, ultCost: 100, ultHits: 1, revive: 0, crit: 0, aspd: 1, armor: 1, kun: 2, flash: 0, coin: 1, chain: 0, frost: 0, mirror: 0, immov: 0, wisp: 0, dragon: 0, petal: 0, asura: 0, bell: 0, moon: 0, postD: 1, noBlock: 0, noLeech: 0, storm: 0, fmoon: 0, pack: 0 });

// vows make a run harder and its honor richer
const VOWS = [
  ['frail', '儚', 'Vow of Frailty', 'Every wound you take is 40% deeper.', .2],
  ['haste', '速', 'Vow of Haste', 'Foes strike 15% faster.', .2],
  ['famine', '飢', 'Vow of Famine', 'All healing is halved.', .15],
  ['horde', '群', 'Vow of the Horde', 'An elite leads every wave.', .25],
  ['dark', '闇', 'Vow of Darkness', 'No glint warns you of a blade.', .2],
  ['silence', '黙', 'Vow of Silence', 'Zanshin is forbidden.', .15],
];
// elite marks: [kanji, name, aura]
const ELITE = { swift: ['迅', 'Swift', '#8affc8'], iron: ['鋼', 'Iron', '#ffd27a'], ember: ['炎', 'Ember', '#ff7a2b'], echo: ['響', 'Echoing', '#c9a6ff'] };

// deeds: [id, kanji, name, how, goal, honor, outfit?]; progress lives in Save.d.s[id]
const DEEDS = [
  ['kills', '斬', 'The First Hundred', 'Defeat 100 foes', 100, 60],
  ['kills2', '滅', 'River of Swords', 'Defeat 1,000 foes', 1000, 250, 'crimson'],
  ['def', '弾', 'Ringing Steel', 'Deflect 150 blows', 150, 120, 'ash'],
  ['dodge', '見', 'Moon Behind Clouds', 'Perfectly dodge 60 blows', 60, 120],
  ['exec', '討', 'Clean Endings', 'Execute 75 foes', 75, 120],
  ['flash', '瞬', 'Between Heartbeats', 'Flash step 100 times', 100, 120, 'jade'],
  ['lock', '鍔', 'Unmoved', 'Win 5 blade locks', 5, 100],
  ['divine', '神', 'Godspeed', 'Win a standoff in under 240 ms', 1, 100],
  ['duel', '決', 'No Name Left', 'Defeat 5 wandering duelists', 5, 150],
  ['hund', '百', 'Hundred Cuts', 'Survive a hundred-cut battle', 1, 80],
  ['ride', '騎', 'Untouched Rider', 'Finish the night ride unharmed', 1, 120],
  ['clean', '無', 'Flawless Master', 'Defeat a master without being hit in the fight', 1, 200, 'shadow'],
  ['chain', '連', 'Unbroken', 'Reach a chain of 100 cuts', 100, 120],
  ['wins', '勝', 'The Red Moon Sets', 'Defeat the Shōgun', 1, 200],
  ['sixth', '響', 'The First Echo', 'Walk the sixth road to its end', 1, 400, 'sun'],
  ['arms', '武', 'Master of Arms', 'Win with all four weapons', 4, 400],
  ['vigil', '夜', 'The Long Vigil', 'Hold the Blood Moon Vigil for 15 waves', 15, 200],
  ['rush', '五', 'Five Masters', 'Finish the trial of the Five Masters', 1, 200],
];
