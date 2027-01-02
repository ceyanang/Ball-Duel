# Ball Duel tests

Headless tests that run the game's real `step()` and `draw()` code under Node. Nothing needs installing (Node only); `shots.js` and `flow.js` also need Playwright + Chromium.

`harness.js` loads the script out of `../index.html` (override with `BD_HTML=/path/to/file.html`), stubs the DOM, seeds `Math.random`, and is required by every other test.

## Always after a change
```
node tests/compat2.js | tail -1   # opponent perk sanity, expect "nbad":0
node tests/allperk.js | tail -1   # crash test with draw(), expect "errs":0
node tests/deadperk.js | tail -1  # perks that do nothing, Jester leaks, expect "failures 0"
node tests/blue_count.js          # build-defining epics with fewer than 2 supporting rares (see note below)
```
Then a win-rate sim for any number change, and report the win rate (target 70-78% for a balanced epic build):
```
BALL=wizard RUNS=40 node tests/sword_test.js adv msl+arm
```

## Scripts
| Script | What it does |
|---|---|
| `compat2.js` | Opponents never get two core epics; gated perks only appear with their core. |
| `allperk.js` | 25 Adventure fights with perks, calling `step` and `draw`. |
| `deadperk.js` | Dead-perk alarm, driven by `ALL`, `ADROSTER` and the perk list: every perk (and every stack) must change the fight on every ball it is offered to, universal perks must survive a Jester morph, no form may stack up across morphs (missing `JDYN` entry), and no stat from `adBallApply` may go unread. Expect `failures 0`. Perks that are meant to leave the fighter alone go in `ALLOW` with a reason. It proves a perk is wired up, not that its text or balance is right. |
| `paladin.js` | Paladin oath rules (King share, Intervene, madness, pillars) and crash runs with `draw()`. Expect `failures 0`. |
| `blue_count.js` | Design check: each core epic needs at least 2 supporting rares. Akuma, World Warrior and wizard spells are exempt. |
| `sword_test.js` | Adventure win-rate sim: `BALL=<ball> RUNS=<n> node sword_test.js adv <perk+perk> ...` (also `probe`, `base` modes). |
| `tune.sh` | Runs `sword_test.js adv` for many builds and seeds, 4 at a time: `bash tests/tune.sh '<knobs or {}>' <RUNS> "<seeds>" ball:perk+perk ball:none ...`. Each run is RUNS x 6 fights. |
| `regress.js` | Deterministic 1v1 regression run; diff the output before and after a change. |
| `crash.js` | Draw-loop crash test for one ball and perk (edit ids inside). |
| `sub4_test.js` | The fourth subclasses of Serpent, Deja Vu, Miner, Bomber and Berserker: effects, rares, Jester, team fights with `draw()`. Expect `failures 0`. |
| `duo_test.js` | Wall Splat and the four Duo epics: each effect fires for both sides, gates need both ingredients, stacked fights with `draw()`. Expect `failures 0`. |
| `bard_test.js` | Bard: the four Adventure colleges, songs staying on their chords, Jester morphing into Bard, and stacked fights with `draw()`. Expect `failures 0`. |
| `bomber_test.js` | Bomber Adventure builds, Jester morphing into Bomber, and stacked and team fights with `draw()`. Expect `failures 0`. |
| `sniper_test.js` | Sniper Adventure builds, Jester morphing into Sniper, and stacked fights with `draw()`. Expect `failures 0`. |
| `miner_test.js` | Miner Adventure builds (gem counting, rocks, cart), Jester morphing into Miner, and stacked fights with `draw()`. Expect `failures 0`. |
| `darksaber_test.js` | Dark Saber Adventure paths (second blade, lightning, choke, Death Moon), Jester morphing into him, and stacked and team fights with `draw()`. Expect `failures 0`. |
| `shuriken_test.js` | Shuriken Adventure paths (ice bursts, caltrops, Fuuma Shuriken, Wind Style), Jester morphing into him, and stacked and team fights with `draw()`. Expect `failures 0`. |
| `laser_test.js` | Laser Adventure paths (heat, Tesla, hero flight and frost ray, crystal splits), shields, Jester morphing into him, and stacked and team fights with `draw()`. Expect `failures 0`. |
| `rapier_test.js` | Rapier Adventure paths (Z strokes and mark, cape, skewer, ripostes), Jester morphing into him, and stacked and team fights with `draw()`. Expect `failures 0`. |
| `axe_shield_six_test.js` | Axe, Shield and Six Paths Adventure paths (all 12), Jester morphing into them, and stacked and team fights with `draw()`. `PART=axe`, `shield` or `sixpaths` runs the stacked fights of one ball only. Expect `failures 0`. |
| `ninja_test.js` | Shinobi and Kunoichi Adventure paths (toad, fox mode, clone bombs, big clone; teleport, wires, tornadoes, kunai ring), Jester morphing into them, and stacked and team fights with `draw()`. Expect `failures 0`. |
| `dejavu_test.js` | Deja Vu: echoes, parries and paradoxes, the three Adventure epics, Jester, prints and brawls with `draw()`. Expect `failures 0`. |
| `delinquent_test.js` | Delinquent Adventure paths (Judge beatdown, heavy breath and finger swipe, Jailbird with her ropes, rage and perk shares), time stops in the middle of a move, old saves, Jester, and stacked fights with `draw()`. Expect `failures 0`. |
| `berserker_test.js` | Berserker Adventure builds, Jester and photo prints dropping his state, stacked fights and brawls with `draw()`. Expect `failures 0`. |
| `tint.js` | Lag guard: golden Jester forms and photo prints recolor through `tint()`, never a live `ctx.filter`. Expect `tint ok` (Playwright). |
| `picker.js` | Lag guard: tapping a ball card does not redraw every other card, and no card loses its picture. Expect `picker ok` (Playwright). |
| `roster.js` | Prints balls not yet in `ADROSTER`. |
| `rival_test.js` | Rival Duel / Street Fighter route: `BALL=sf RUNS=12 node rival_test.js <perk+perk>`. |
| `ak6.js` | Akuma and World Warrior vs an epic + 8 points build (`ONLY=`, `RUNS=`, `WINS=`). |
| `tiertest.js` | Samples every opponent tier at every stage: `node tiertest.js <ball> <runs> <seed>`. |
| `relic_unit.js` | Relic rules: break table, wear, drops, repair, sets, caches, scaling, save/load. Expect `failures 0`. |
| `relic_crash.js` | Every relic on every Adventure ball plus every set, with `draw()`. Expect `errs 0` (about 6-9% unfinished is normal). Slow: runs more than 5 minutes. |
| `runsim.js` | Full-run bot with a fixed relic loadout: `BALL=sword RUNS=60 RELICS=rrrr node runsim.js`. |
| `campaign.js` | Multi-run campaign with the real relic economy: `CAMP=24 RUNS=10 node campaign.js` (`NOREL=1` for the baseline). |
| `fightflow.js` | Browser click-through of skip to KO, winner card, random fights, tournament autoplay, Adventure auto-advance, forfeit confirm and Run it back (Playwright). `VP=desk` or `VP=phone` runs one size, about 1 to 2 minutes each. Expect `failures 0`. |
| `reload_test.js` | No take-backs: reloading during an Adventure fight (same opponent once, then a loss), Second chance, draws, old and broken saves (Playwright, about 40 seconds). Expect `failures 0`. |
| `ledger_test.js` | Grudge ledger: first meeting, rematch, tie, streaks, draws, mirror matches, Skip, broken, full and blocked storage, and brawls, Tournament and Adventure not counting (Playwright, `SHOTS=<dir>` writes screenshots). Expect `failures 0`. |
| `subpath_test.js` | Subpath Battle: every subpath builds, does something and finishes a fight with `draw()`, partners join the right side, brawls. Expect `failures 0`. `RUNS=16 SEED=11` prints win rates against random subpaths instead; add `BALL=wizard` to test one ball only (much faster). |
| `boss_test.js` | Boss Balls (The Sword King, Archangel, Archdemon, Eclipse Empress, Kaiju Koi, The Drowned Queen, Grandmaster Wizard, One Ball Army, Gangstar Delinquent and Chess King): attacks, dark form, true form, portals, healing, lists they must stay out of, Adventure card, reload, fights against every ball with `draw()`. Expect `failures 0`. Takes about 3 minutes; `PART=0/4` to `3/4` side by side is faster. `SECS=60 SEED=1` prints the Subpath Battle win rate instead (`BOSS=archangel`, `archdemon`, `eclipse`, `koi`, `kraken`, `grandmaster`, `onearmy`, `maffia` or `chessking` picks the boss); add `ADV=1` to compare it with normal bosses per boss round. |
| `boss_death_test.js` | Boss Ball death animations: all 10 play in full before the K.O. (both forms), a running fight does not wait, copies and boss wins are untouched, an Adventure win is saved at once, every frame draws. Expect `failures 0`. |
| `timestop_test.js` | Time stops never freeze the game: Adventure fights with every time stop perk on both sides, drawn on a real browser canvas (the Node tests use a fake one that never throws). Playwright, about 35 seconds, `N=<fights per build>`. Expect `failures 0`. |
| `subpick_test.js` | Adventure start: every ball offers all its subpaths, the choice survives a reload, old Lucky starts are paid back (Playwright, `SHOTS=<dir>` writes screenshots). Expect `failures 0`. |
| `subpath_ui.js` | Click-through of Subpath Battle on desktop and phone (Playwright, `SHOTS=<dir>` writes screenshots). Expect `failures 0`. |
| `shots.js`, `flow.js` | Playwright screenshots and click-through of the relic screens (write to `/tmp`). |

## Screenshot / draw check (Playwright)
Use this pattern to look at an effect (it also catches draw-loop errors through `pageerror`):
```js
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:900,height:1000},deviceScaleFactor:1.3})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file:///PATH/index.html');await p.waitForTimeout(400);
await p.evaluate(()=>{pick=[ALL.find(r=>r.id==='wizard'),ALL.find(r=>r.id==='sword')];document.getElementById('fightBtn').click();});await p.waitForTimeout(300);await p.click('#go').catch(()=>{});
await p.evaluate(()=>{const a=sim.F[0];Object.assign(a,{/* set perk state flags here */})});
await p.waitForTimeout(1200);await p.screenshot({path:'shot.png',clip:{x:60,y:130,width:700,height:500}});
console.log('errs',errs.join('|'));await b.close()})();
```
If `ALL` is not defined in `page.evaluate`, the game script threw while loading (usually an apostrophe inside a single-quoted string): check `pageerror`.

## Notes
- The design notes mention more scripts that were not in the project docs when this repo was created and are therefore missing here: `adv.js` (Adventure win-rate sim with `PGJ` knob overrides), `foes.js`, `relsim.js`, `pgdbg.js`, `pgstun.js`, `pgjest.js`, `pgprint.js`, `pgprint2.js`, `relics_icons.js`, `gallery.js`. If you have them, drop them in this folder. `sword_test.js adv` covers the main win-rate job in the meantime.
- Patch style for editing the game: exact string replacement with a match-count assertion, for example
  ```js
  const once=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('match '+n+' for: '+a.slice(0,80));s=s.replace(a,()=>b)};
  ```
- `blue_count.js` currently flags a few epics with only 1 supporting rare (Warlock Fiend, Archfey and Old One, Photographer Autofocus, Street Fighter Temptation). The Temptation case is likely intended; the others were added after the rule was written, so check whether they need a second rare.
- `swarm_test.js`: subclass swarm checks (Sword, Bow, Scallywag, Unarmed, Hammer, Sniper, Spear, Boomerang, Dagger and later batches), expect "failures 0". `PART=<ball>` limits the stacked fights.
