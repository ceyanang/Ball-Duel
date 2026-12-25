# Ball Duel: design notes and handoff

Single-file HTML canvas game (`index.html`, about 5,300 lines and 715 KB as of December 2026; roughly 170 KB of that is base64 audio). Everything lives in one `<script>` block. Line numbers below are approximate and drift as the file changes, so search for the names instead. (The original notes said 3,780 lines / 545 KB / v387; the numbers here were refreshed when the repo was created, the rest of the file is unchanged.)

## 1. What the game is
Weapon balls fight automatically on a 600 x 600 arena. The player picks fighters and watches. Four modes from the start menu:
1. **Fight**: pick 2 to 6 fighters (optionally on teams), arena, sudden death after 40 s (damage ramps and both drain), gravity mode (gimmick), sound and music toggles. Has Rematch and Change fighters.
2. **Tournament**: bracket of 4 to 32 fighters, rules chosen up front and locked for the whole tournament (sudden death, gravity, arena), optional best-of-3 series. You can watch the next match or sim it instantly (`simFight` runs the real sim in slices). Finished seasons can be added to the **Hall of Fame** (seasons live in the artifact database; only the owner can add or remove them). Saved in `localStorage` key `bd_tour_v1`.
3. **Adventure**: one-life roguelike (see section 5).
4. **Hall of Fame**: past champions (static `HOF` list plus `HOFX` entries from the database).

The fighter select screen shows four star grades per fighter (offense, defense, speed, consistency) from the `RATE` table; keep it clean because the roster is large. Search, filter and sort exist.

## 2. Engine (the core you must understand)
- **Fixed timestep** `H = 1/120`. `step(h)` advances the whole sim. `draw()` renders. `loop()` runs both with an accumulator. Headless tests call `step(H)` directly.
- **Globals**: `W = 600` arena size, `RB = 54` base ball radius, `HP0 = 100`, `PXS = 4` (pixel-art grid), `sim` (the current fight state), `ctx` (canvas).
- **sim state**: `sim.F` fighters, `sim.t` time, `sim.over`, `sim.win`, plus effect lists: `sim.W` rings/discs (disc effects: the draw code uses `p = 1 - l/.3`, so **a ring's lifetime `l` must be 0.3 or less** or the radius goes negative and `arc` throws), `sim.T` floating text, `sim.P` particles, `sim.D` thrown dynamite/fireballs, `sim.A` arrows/javelins, `sim.LB` beams, `sim.MM` wizard missiles, `sim.fl` fireball flares, `sim.TU` repairman turrets, `sim.X` punch bursts, `sim.G` ghost trails.
- **Fighter object** (`mk(def, x, y, team)`): `hp max dmg hcd spin len r sk x y vx vy ang dir team`, plus per-ball state. `f.d` is the ball definition. `sk(f)` is the size scale (`f.r / RB`).
- **Ball definitions** live in the `ALL` array (about line 314). A def has `id name col spin len spd w (weapon drawing) dmg0 up (per-hit growth function) st (stat text) grow (description)`, and flags like `sp:1` (special, sorted last in the roster) and one flag per signature mechanic. `R` = `ALL` minus mace, brute and thorn (those exist but are not in the random pools), sorted specials last. `RATE` holds star grades.
- **`hit(a, b, sd, nu, mu, fx, big)`** is the single damage function. `a` attacker, `b` victim, `sd` sudden-death multiplier, `nu` truthy means **no growth** (does not call the attacker's `up()`), `mu` damage multiplier, `fx` flat damage override, `big` popup colour. It handles stun/invulnerability, Kunoichi dodge, crits, armor, Mage Armor absorption, lifesteal, bleed, gold stun, impale slow, ice chill, reflect (thorns) and calls `a.d.up(a)` for growth. **Mage Armor**: if the victim has armor left (`b.maB > 0`), the hit sets `arAbs`, and growth is skipped (the attacker does not scale from hits the ward absorbs).
- **Helpers**: `tg(o)` enemies of o (including clones), `foe(o)`, `spark(x,y,col,n)` particles (square by default; `wzFx` makes round ones), `sfx(name,vol)`, `shieldTry`/`reflectP` (shield parries projectiles), `explode(p,sd)` (bomb/fireball blast), `bolt(f,sd)` (wizard lightning), `morph(f,d,n)` (Jester).
- **Drawing**: `drawW(f)` weapon, `drawBall(f)`, `pxBall(f)` pixel ball for the two retro balls. `isRetro(f)` is true for Street Fighter and Road Rager only. Arenas are painted by `ARENAS`/`ARENA_ANIM` (keys: classic, dojo, space, volcano, ice, neon, meadow; plus a `golden` arena used for finals and boss fights).
- **Audio**: procedural music in `TRK` (tracks `select`, `battle`, `japan`, `boss`, `rock`, `chip`, `synth`, `final`), sfx via `sfx()`, a few base64 clips (`PUNCH`, Delinquent time-stop clips).
- **Pixel art** (`spr`, `blit`, `pxSq`, `pxSprite`, `pxOrb`, `pxRing`, `pxText`, `FIST`, `WFIST`, `wfSpr`, `pxShinku`, `pxBeam`): hard-edged sprites on a 4 px grid. `pxSprite` caches by `rows[0] + rows.length`, so the palette is not part of the cache key. **Pixel art is only for Street Fighter and Road Rager** (user rule).

## 3. The roster (`ALL`, 36 balls at the time these notes were written; Warlock, Sorcerer, Druid, Photographer and others were added later, see the other notes)
Normal balls: Sword, Dagger, Spear, Axe, Mace\*, Scythe, Brute\*, Thorn\*, Unarmed, Bow, Shuriken, Hammer, Sniper, Shinobi, Kunoichi, Bomber, Vampire, Nunchuck, Samurai, Rapier, Luchador, Miner, Berserker, Boomerang, Laser, Scallywag, Shield, Bard (see `BARD_NOTES.md`), Deja Vu (see `DEJAVU_NOTES.md`). (\* = not in the random pools.)
Special balls (`sp:1`): Street Fighter, Road Rager, Delinquent, Wizard, Space Knight, Dark Saber, Paladin, Jester, Six Paths Shinobi.

Notable mechanics (grep the id): Scythe (weaken debuff, Kusarigama chain, `SKT`/`HW` constants), Road Rager (Shinryuken, Hell Wheel `hwTick`, pixel fist `FIST`), Street Fighter (alternates rising uppercut and a charged Hadouken, Focus Attack, Satsui, Akuma/World Warrior), Delinquent (time stop `tsStep`, banks hits), Hammer (God of Thunder, Ground Crusher `CRR`, Repairman cannons), Paladin/Space Knight/Dark Saber (lightsaber, Force push/pull), Jester (morphs on each hit), Scallywag (treasure X, Pirate Fruit), Samurai (flurry, grows by parrying, Buster Samurai limit gauge), Luchador (grab and suplex), Miner (gems `GEMS`), Shield (flat 1 damage bashes, parries), Wizard (below).

### Wizard (added this session)
Base def: fires a lightning bolt on a timer (`fcd: 1.9`) that bounces off walls (`bb` bounces) and pierces enemies; every hit adds +1 bounce and **+0.2 damage** (`dmg0: 3`); its staff can parry. Each hit also counts `f.wzH` (used by Fireball scaling).
In Adventure, Wizard has **four epic spells but can only learn two** (spells use `ok: p => !p.<flag> && (p.spells||[]).length < 2`, not `core:1`). `wizStep(s, h, sd)` runs all spell logic each frame; `adBallApply` (the `id==='wizard'` block) turns perk flags into fighter stats.
- **Magic Missile**: every 3.4 s, 3 homing missiles (damage 0.68 x dmg each, speed 420, turn 5 rad/s, life 3.2 s). Rares: Missile Volley (+2 missiles, max 2), Arcane Barbs (+30% damage, max 3), Hexing Missiles (slow 1.5 s).
- **Fireball**: every 5.5 s, thrown along aim into `s.D` (`fb:1`). Flat 5 damage, radius 130, both multiplied by `min(2, 1 + 0.04 x wzH)` (so up to 2x after 25 bolt hits), blast has fire flare effects. Explodes on the enemy, after flying half the arena (300 px), or at a 62 px standoff from a wall (`FBM`); it bounces off walls `ceil(bb/2)` times first, resetting its travel distance each bounce. No self-knockback. Rares: Wide Blast (+20% radius, max 3), Hotter Flame (+30% damage, max 3), Wildfire (burn 3 s).
- **Mage Armor**: ward absorbs 9 damage (+6 per Hardened Ward), returns after 8 s unhit; **hits it absorbs give the attacker no growth** (see `hit`). Rares: Hardened Ward, Quick Weave (25% faster return, max 3), Arcane Thorns (shatter blast and knockback).
- **Teleport**: when the enemy is within about 190 px, warps to the farthest of 8 border spots, leaves a small blast behind (4 s cooldown base, 1.8 s minimum). Rares: Quick Step (-0.6 s, max 3), Arrival Bolt (double-damage bolt on arrival), Parting Gift (big explosion at the old spot), Phase Out (0.5 s invulnerable per stack, max 2).
- **General wizard perks**: Arcane Focus (+15% bolt damage, c), Rapid Casting (bolts 8% faster, c), Ricochet Charge (+1 bounce, c), Spell Power (+15% spell damage, c), Mana Well (spells recharge 12% faster, c), Arcane Surge (r: next bolt x2 after a spell), Spellweaver (r: each bolt shaves 0.6 s off spell timers).
- UI: smooth vector effects only (no pixels). Gradient fireball with flame trail and flare burst, ring for armor, glowing missile trails, and slim cooldown bars under his ball (`spDraw`) plus text lines in the Adventure info panel.
- Win-rate sim (Adventure, bot player): Missile + Armor about 83%, Teleport + Armor 74%, Missile + Fireball about 75-80%, Fireball + Teleport 57-86% (the sim lands more hits than real play).
- Jester: Wizard is in his pool. A Jester morphed into Wizard only has the base bolt (no spells), because spells come from perks.

## 4. Per-ball Adventure unlocks and roster
`ADROSTER` (balls playable in Adventure): sword, bow, unarmed, spear, boomerang, dagger, luchador, nunchuck, vampire, sf, jester, samurai, hammer, scallywag, scythe, roadrager, wizard (plus later additions: paladin, delinquent, space knight, warlock, sorcerer, druid, photographer; check `ADROSTER` in `index.html` for the current list).
Diamond shop `DSHOP` (balls you unlock with diamonds, price): luchador 2, nunchuck 2, samurai 2, vampire 5, sf 10, jester 10, hammer 5, scallywag 15, roadrager 10, wizard 10. Sword, bow, unarmed, spear, boomerang, dagger, scythe are free. `adHas(id)`. Swarm additions (December 2026): miner 5, bomber 5, berserker 5, dejavu 10, serpent 10. **Two lists must be updated for a new Adventure ball**: `ADROSTER` and `DSHOP` (if gated). The ball picker now reads `ADROSTER` itself, so the old hardcoded `ids` array is gone. New balls are registered with one-line pushes after each constant (`RATE.x=`, `JDYN.push`, `STUNK.push`, `ADROSTER.push`, `DSHOP.push`). Also add the ball to Jester's pool and the `RATE` star grades.

## 5. Adventure mode (the big system)
**Loop**: select a ball, then a free pick of one of **three random epics** (counts toward perk points; "Lucky start" shop item gives five). Each match you see **three opponent cards** (green Easy, yellow Medium, red Hard) with different rewards. Beat one, get perk offers, repeat. One life; a lost match ends the run (a shop "Second chance" can revive once). Every 5th match (`wins % 5 === 4`) is a **boss** with two boss cards.
**Score, coins, diamonds**: a run's score turns into coins; coins buy perk rerolls, epic rerolls, Second chance, Head start (2 random commons), Lucky start, Fortune charm (+50% score), Diamond exchange (600 coins per diamond). Saved in `localStorage` key `bd_adv_v1`; a saved run (`bd_adv_run_v1`) is written at the perk and card screens and can resume after reload. Admin code 999 gives unlimited coins and diamonds.
**Perks** (`ADP`, about 370 entries): `{id, r:'c'|'r'|'e', core?, b: ballId, po?, nb?, n, t (text), a: p => {...}, ok: p => bool, sum}`. Rarities: common 1 point, rare 2, epic 4, legendary 8 (`COST`). `p` is the run's perk state (`AD.p`, created by `adFresh()`), and `p.bp` is how much a ball-only perk is worth in damage so mirrored opponents keep pace. `core:1` marks a **build-defining epic**: you can hold only one per run (gating: `!(x.core && p.core)` in `adOffer`, `adOppPerks`, `adNobGift`). Wizard spells are epics WITHOUT `core` (so two can be learned). `ok` gates perks that depend on others (and perks with an `ok` are drawn five times as often, `adWeighted`). `po:1` marks perk-only entries (Temptation, Resist, Akuma, World Warrior, Noble's Favors).
Universal perks: 24 (Power, Vitality, Big boned, Tough skin, Fleet foot, Regeneration, Keen edge, Heavy crits, Thorns, Adrenaline, Stoneskin, Fortify, Executioner, Rally, Bloodrush, Growth spurt, Vampiric, Swell, Second wind, Juggernaut, Overdrive, Lifeblood, Colossus, Titan). Ball-specific perks per ball: sword 27, bow 25, sf 34, roadrager 12, unarmed 21, luchador 21, vampire 21, samurai 19, scallywag 18, spear 17, boomerang 20, jester 21, nunchuck 18, dagger 21, scythe 16, hammer 12, wizard 24. Rule: every build-defining epic (core) needs at least 2 rares that develop it (the `blue_count` test checks this; Akuma, World Warrior and wizard spells are exempt).
**Empowered perks**: a common or rare can be offered as an Epic (4 pts) or Legendary (8 pts) at that multiple (`EMPP`, `LEGP`, `EMPR`). Rarity odds per card tier: `ADRAR` (green mostly common; boss never common). HP perks count at 65% (`HPS`). Hero HP bonus per ball in `ADT`.
**Opponents** (`adOpp`, `adOppPerks`): opponents earn perk points per match: Easy 1.5 x match number, Medium 2 x, Hard 3 x; bosses get 90% of your points (never less than the Medium pace). Opponents get real perks of the right tier; ball-only perks they cannot use are swapped for universals. Tier multipliers: green 0.8 damage, yellow 1.0, red 1.15, boss 1.3.
**Special fights**: from win 3 a red card can be a **2v2** (you plus an ally against a Titan boss) or **1v2** (two 50 HP fighters), 25% of the time. **Rival Duel** (`adRival`): when you play Street Fighter or Road Rager, 45% of the time the red card is the *other* one with your build mirrored (`RIVQ/RIVR` perk mapping), not back to back. Red and boss cards carry **mutations** (`ADMUT`: Blinker, Slammer, Phasing, Magnetic, Chrono field, Static, Satellites, Copycat) and **match conditions** (`ADCOND`: Gravity, Sudden death, Hazardous walls, No heals, Glass arena, Storm). Shown as badges over the health bars.
**Street Fighter route (SF only)**: `Satsui no Hado` is a core epic that offers **Temptation** (+1 Satsui, +50% damage and damage taken) and **Resist** (skip, -1 Satsui). At +4 you face a fated **Road Rager** ("I can not let this go on, brother..."; after that, Rival Duels with Road Rager stop for the run) and winning makes you **Akuma** (dark red, black flame aura, 3 purple Hadoukens, built-in Dragon Kick, Shinryuken; the Satsui rares refund as random points). At -4 you face **Akuma** ("I will make you regret not embracing your true power.") and winning makes you the **World Warrior** (Denjin Hadouken, always max speed and damage, Denjin Renki aura, Shin Shoryuken: a big blue fire fist, 2 hits). Fate opponents get your perk points plus 30% of what they spend on other things (minus 4 for Road Rager's Shinryuken, minus 12 for Akuma's package). Akuma and World Warrior have their own rares. Balance targets reached: World Warrior about 76%, Akuma about 71% (stronger than an epic + 8 points, since they cost 12 points). Pixel art here is correct (SF and Road Rager only).
**Noble's Favors** (Samurai): offers include a mystery legendary card worth 6 to 8 points. **Jester**: Chaos timer, Encore, Joker of Crime, Stacked Deck pool (`JLS`), gold forms (`GOLDF`). Jester's pool is `R` (all special/normal balls except mace, brute, thorn), and `morph(f,d,n)` replays `d.up(f)` n times for scaling (`JDYN` lists per-ball state cleared on morph).

## 5b. What the December 2026 swarm added
Votes and rejected ideas: `docs/SWARM_VOTES.md`. Per-ball numbers: `SERPENT_NOTES.md`, `DEJAVU_NOTES.md`, `MINER_NOTES.md`, `BOMBER_NOTES.md`, `BERSERKER_NOTES.md`.
- **Draw order in `draw()`**: camera, arena, wall cracks (`duoDraw`), K.O. wash, ball parts, `drawParts`, impact stars (`imDraw`), then HP numbers (`hpPut` queues them, `hpFlush` paints them), crit popups, K.O. text. Anything drawn after `hpFlush` covers the numbers.
- **K.O. show**: `koHold`, `camera`, `koWash`, `koBreak`, `koText`. It lives in `loop()` and `draw()` only; `step()` never waits for it. Reduced motion turns it off.
- **Costumes**: `DECO` tables drawn by `ballDeco`. A new ball needs a `DECO.x=[...]` line or its own face (Serpent `srFace`, Deja Vu `dvFace`).
- **Fight flow**: `fl*` functions and `FL` (winner card, Skip to K.O., Another one, tournament autoplay, two-tap forfeit).
- **Phone speed**: canvas pixel ratio capped at 2, painted arenas cached at canvas size (`arenaFit`), theme colors cached in `ARCOL`.
- **Bosses**: Phase Two below half HP (`PH2`, `ph2*`), Nemesis (`AD.nem`, `adNem*`).
- **Duo epics and Wall Splat**: `DUO`, `WSP`, `duo*`. A duo needs both ingredients (`ok`), and `tests/deadperk.js` proves it can be reached.
- **`tests/regress.js`** pairs balls by roster size, so a new ball changes every line. Compare with `SKIP=<new ball ids>`.

## 6. Conventions, pitfalls and decisions
- Edit with exact string replacement + assertions. Never retype big blocks from memory.
- **Apostrophes in single-quoted strings break the whole script** (blank page). Use double quotes or rephrase.
- Disc rings in `sim.W` need `l <= 0.3`.
- `hit()` with `nu` set means no growth. Spells, mutations and AoE use it deliberately.
- Opponent perk state is built by `adOppPerks`; `adBallApply(P, g, id)` converts perk flags into fighter stats for both the player and opponents, so a new perk must work for opponents too.
- Win-rate targets: balanced epics about 70-78% in the Adventure sim; Sword + build-defining epic + 8 points control is about 65%.
- Sandbox: no package installs, Playwright + Chromium + Node available. Screenshots: viewport 900 wide, arena clip about x 60, y 130.
- Ball ids to remember: `sf`, `roadrager`, `denjin` (World Warrior), `akuma`, `tempt`, `resist`, `sats`.
- User style: hype voice, say what changed in a few sentences, "one" for the broken 1 key, flag ambiguity briefly.

## 7. Open items from earlier conversations (no answer yet)
- Which perk still appeared after a stack cap was hit (cap audit).
- Retro popup text for Road Rager.
- Ricochet perk trim.
- Optional World Warrior perks: Chain lightning Hadouken, Perfect Focus.
- Wizard balance: Fireball + Teleport is the weakest pair in the sim; Fireball cooldown 5.5 s (user wanted 2 s, which was far too strong with flat damage, see Fireball above).
- A new idea list for more Adventure balls: any existing ball not yet in `ADROSTER` (shuriken, kunoichi, rapier, laser, shield, axe, shinobi, dark saber, six paths shinobi). `tests/roster.js` prints the current list.

## 8. Where things are in this repo
- `index.html`: the game (source of truth).
- `docs/DESIGN_NOTES.md`: this file. Other `docs/*_NOTES.md` cover the relic system, Sniper, Miner, Deja Vu, Serpent, Bomber, Berserker, Delinquent, Space Knight, Photographer, Paladin, Bard and Warlock/Sorcerer/Druid.
- `tests/`: the headless harness and test scripts (see `tests/README.md`).
- `CLAUDE.md`: working rules for Claude Code sessions.
