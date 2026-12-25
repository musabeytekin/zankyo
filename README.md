# Zankyō (残響), Echo of the Blade

**[Play it in your browser](https://musabeytekin.github.io/zankyo/)**

A side-on samurai action game. Open `index.html` in any modern browser. No build step or install.

| Input | Action |
|---|---|
| A / D | Move |
| W / Space | Jump, double jump |
| J / left click | Your weapon's chain (also in the air) |
| K | Rising cut; hold and release for a charged strike; plunge in the air |
| L / right click | Guard; tap at impact to deflect |
| Shift | Dash; a last-instant dodge slows time |
| U / F | Throw a kunai; press again to flash step to whoever it struck |
| I / Q | Zanshin, when Echo is full |
| Esc | Pause |

Playable in English and Turkish: switch at the top right of the title screen or in Settings. Gamepad and touch are supported. Progress is stored in the browser's local storage, and a road can be continued later.

## What's on the road

- Five roads and five masters, then a sixth road for those who have finished once.
- After the first fight on each road you choose your way: marked warriors, wandering duelists, a hundred-cut battle in silhouette, shrines and a trader.
- A night ride on horseback between roads.
- Four weapons: katana, nodachi, twin blades and naginata.
- 40 arts from common to legendary, with pacts and pairs that combine.
- Blade clashes that lead to blade locks.
- Trials: a daily omen, an endless vigil, all five masters against the clock, and a dojo.
- Vows that raise the difficulty and the reward, and deeds that unlock outfits.

## Files

| File | Holds |
|---|---|
| `js/core.js` | Input, saving, helpers |
| `js/lang.js` | Turkish text and the language switch |
| `js/audio.js` | Synthesised sound and music |
| `js/gfx.js` | WebGL post-processing, camera, particles |
| `js/figure.js` | Skeletal characters and horses |
| `js/stages.js` | Scenery |
| `js/arts.js` | Weapons, arts, vows, deeds, outfits |
| `js/fighters.js` | Attacks, player, enemies |
| `js/game.js` | Combat rules, cinematics, drawing |
| `js/roads.js` | Road flow, encounters, the ride, trials, checkpoints |
| `js/ui.js` | Menus, HUD, main loop |
| `stamp.py` | Version tags for the files above |

Before publishing a change, run `python3 stamp.py`. It updates the version tags in `index.html`, so a player's browser always loads files that belong together.
