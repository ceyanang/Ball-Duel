# Handoff, 26 December 2026 (three balls left for Adventure)

## Start here
The next job is **choosing** four Adventure subclasses each for **Axe, Shield and Six Paths Shinobi**. The owner wants a swarm of Opus agents to vote on the best ideas. Nothing is built for these three, and **the owner has not approved any of the 12 ideas below**; they are my pitch.

Read `CLAUDE.md`, then `docs/DESIGN_NOTES.md`. `docs/NINJA_NOTES.md` and `docs/RAPIER_NOTES.md` show what a finished ball looks like. `docs/SWARM_VOTES.md` shows how the last swarm voted (personalities, nobody votes on their own pitch, majority passes).

## State
- Everything is on `main` and pushed. Last game change: `17f7f88` (Shinobi and Kunoichi).
- Since the last handoff, these joined Adventure with four paths each: Dark Saber, Shuriken, Laser, Rapier, Shinobi, Kunoichi. Each has its own notes file in `docs/`, the last two share one.
- Adventure has 37 balls. `node tests/roster.js` lists the rest: these three, plus mace, brute and thorn, which are not in the random pool.

## The three balls today
No-epic Adventure win rates, 288 fights each (+-6%). My read: none needs a base buff.

| Ball | No epic | How it works |
|---|---|---|
| Axe (`axe`, `cmb:1`) | 56% | Each hit in a combo hits 1.5x harder (`axB * 1.5^axN`). 3 s without a hit (`axT`) drops the combo, and base damage grows by 0.75 per hit in it. |
| Shield (`shield`, `shd:1`) | 61% | Bashes for 1.5 damage with a wide flat shield. Parried weapons deal their damage back to the enemy, projectiles are returned. Parries widen it (`sw`). |
| Six Paths (`sixpaths`, `sp6:1`, a Special) | 65% | Staff hits keep up to 3 clones that get tougher. Every 4.5 s he charges a Rasengan and dashes, immune while dashing. Damage `2 + 1.5 * hits`. The 6 black orbs around him are only decoration. |

## The ballot (pitched, not voted on)
**Axe**
1. **Lumberjack**: every 3rd hit, a giant tree falls across the arena onto the enemy. *Beanie, plaid, big beard.*
2. **Guillotine**: at a 4 hit combo a giant blade drops and cashes in the whole combo for one massive hit. *Executioner hood.*
3. **Minotaur**: when his combo drops he charges headfirst; landing it brings the combo back. *Horns, nose ring.*
4. **Firefighter**: a hose between swings shoves the enemy and keeps the combo alive. *Red helmet.*

**Shield**
1. **Super Soldier**: throws the shield; it bounces off walls and the enemy, then flies back. *Star helmet, star on the shield.*
2. **Spartan**: every parry sets up a kick that launches the enemy; hitting a wall hurts extra. *Red crest, red cape.*
3. **Mirror Shield**: blocked damage is stored as light, then fired back as one giant beam. *Crystal crown.*
4. **Turtle**: a second shield on his back; every few seconds he ducks into the shell and spins around like a bowling ball. *Full turtle.*

**Six Paths**
1. **Rasenshuriken**: throws the Rasengan; it bursts into a wind dome that shreds everything inside. *White cloak, spiky hair.*
2. **Truth Orbs**: the 6 orbs come alive; each blocks a hit or shoots, then grows back. *Halo, staff.*
3. **Planetary Devastation**: rocks trap the enemy inside a moon, then it blows up. *Purple ring eyes.*
4. **Spirit Armor**: a giant ghost warrior forms around him, soaks up damage and swings a huge sword until it breaks. *Glowing armor.*

My favorites: Lumberjack, Turtle, Spirit Armor.

### Things voters should know
- Axe is the balance risk: his combo multiplies, so only real axe hits should build it. Trees, water and charges should not.
- Overlaps to weigh: Planetary Devastation and Dark Saber's Death Moon; Spartan's wall hit and the Wall Splat rare; Super Soldier and Boomerang; Mirror Shield's beam and Laser.
- Every idea must also work against projectile balls and balls without a weapon, because Shield gets few parries against those.
- Pixel art is only for Street Fighter and Road Rager. Temptation, Resist, Akuma, World Warrior and the Satsui score stay Street Fighter only.

## Decisions for the owner
- Which four paths each ball gets, after the vote.
- Prices. My suggestion: Axe 5, Shield 5, Six Paths 12 diamonds.
- Assassin (Kunoichi) with Backstab + Ambush wins 83%, above target, after both rares were already cut. Nerf more or leave it?

## What the owner liked for the last balls
A full outfit for each path that changes his look; 5 diamonds; 2 or 3 rares per path plus a few commons; every epic at 70 to 78% in the sim; Fight mode unchanged; Jester checked. I planned the same here.

## How to build one
1. Add a code block right before `/* ---------- Sniper, Adventure builds ---------- */`: knob object, `xxDef`, `xxApply`, `xxStat`, `xxStep`, `xxUnder`, `xxOver`. Search `njApply`, `njStep`, `njDef`, `niUnder`, `niOver`, `niBack` and `njStat` to find every place that calls them.
2. Perks go in `ADP`: four cores (`r:'e',core:1`), then supports with `ok` and a cap.
3. Outfits go in `DECO`; `ballDeco` picks one by `f.njHat` or similar.
4. Add the ball to `ADROSTER` and `DSHOP`. All three already have `RATE` stars and a basic outfit. `JDYN` clears per-fight fields when Jester changes form, `STUNK` pauses timers while stunned.
5. Before editing, save `node tests/regress.js` output. It must be identical afterwards, which shows Fight mode did not change.
6. Tune: `bash tests/tune.sh '{"NJP":{"tC":6}}' 12 "1 2 3" shinobi:njto shinobi:none`. It overrides numbers without editing the game. Four builds or balls with 3 seeds take about a minute.
7. Write `tests/<ball>_test.js`, notes, the README row and a step in `.github/workflows/tests.yml`. Run the README tests, look at screenshots, push to `main`.

Lessons from the last eight paths:
- Extra damage that also counts as a hit makes damage growth snowball. Use `mnHit` for effects (no growth).
- Free teleports and seconds of immunity win more fights than damage does. Assassin needed a 2.5 s limit, not weaker kunai.
- Card text must match the final numbers and say what a path costs.

## Still open
- Shinobi: Toad, Nine Tails and Paper Bombs fall to about 64 to 67% with two rares (+-9%), so those rares are a bit weak.
- From the 25 December handoff, **not rechecked since**: Eagle Eye below target; Groundhog Day, Pinball and Wizard Missile + Armor slightly above; Fight mode outliers Scythe 68 and Luchador 33; Doffed Hats (tall hats squash near the top wall) won its vote but is not built; reloading on the reward or opponent screen gives new choices for free; Wizard's +0.2 damage from ordinary lightning never sticks; a live 2v2 Phase Two, frame rate on a real phone, and matches 10 and up are untested.
- `CLAUDE.md` is out of date in two spots: the picker reads `ADROSTER` (it has no `ids` list of its own), and there is no `backups/` folder, git history does that job.
