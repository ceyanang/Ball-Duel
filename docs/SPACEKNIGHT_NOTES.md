# Ball Duel: Space Knight in Adventure + Madness rework

Backup before this work: `index_pre_skadv.html`. Space Knight is in `ADROSTER`, picker ids and `DSHOP` (12 diamonds). Jester pool already included him (JDYN clears `skGun skRpT skRpN skRpI pnc skPn`). Knobs: `SKP` (`tests/adv.js` takes `PGJ='{"SKP":{...}}'`, JSON needs leading zeros). `tests/foes.js` now also fights enemy Space Knights.

Code: Space Knight block (`SKP`, `skParry`, `skMad`, `fearTick`, `skDeflect`, `skTick`, `skGunDraw`, `skDraw`) sits just before the Sorcerer souls block. Hooks: `forcePush` (range x`f.skRg`, deflect), `forceWaves` (madness, wall damage mult `fp.m`), force timer (pull above 50% HP for `skDk`), `hit()` (`skDm` after-pull bonus, `skFr` fear damage factor), weapon clash loop (`skParry`), spin ramp (`skDf` proximity boost), `drawW` (`f.sbc` blade colour, gun draw when `skGun`).

## Base buff
`SKP.bm` 1.75 multiplies Adventure saber damage (no-style Space Knight was 10% at 1.0, ~48% at 1.75). Very steep: 1.5 gave 42%, 2.0 gave 60%, 2.5 gave 74%.

## The four styles (`core:1`, ids `skdf skdk sknh skrp`, flags `skDf skDk skNh skRp`)
- **Defensive Style**: blue ball and saber. Each parry (weapon clash) adds `dfF` .5 Force and `dfD` .3 damage permanently, with no cap on the number of parries. Saber spins at a flat `dfB` 2.1x base speed (the normal Space Knight swing ramp is removed for this style), plus up to `dfS` .8 faster the closer the enemy is (`dfR` 240). Force push deflects enemy arrows, warlock blasts, sorcerer flames and magic missiles in range (owner swaps, velocity reverses). ~68%.
- **Dark Arts Control**: dark ball, red saber, timer `dkC` 2.2. Above 50% HP it Force pulls and the saber hits for (5 + Force/2) x `dkM` 2.2 for .55 s after each pull; at or below 50% HP it Force pushes instead. Force is shared, so both scale together: pull reach is 130 + 20 per Force, and Dark Arts push reach is 181 + 20 per Force (other styles keep a fixed 181). Wide Wave applies to both. ~68%.
- **A New Hope**: keeps the green saber. Each push hit drives the enemy mad for `nhT` 1.1 s (`skMad`). ~73%.
- **Rebel Pilot**: orange ball. When the enemy is further than `rpR` 230 (hysteresis 40) the saber is hidden (`wHide`) and a pistol fires `rpN` 3 shot bursts every `rpC` 1.5 s (`s.RB`, bolts x`rpM` 1 of saber damage, each hit adds `rpF` .34 Force). Close range draws the saber again. A push throws the enemy back into blaster range. ~70%.

## Perks
Commons: Strong Force (+2 Force, max 3), Saber Training (+12% damage, max 4), Quick Meditation (8% faster Force, max 3). Rares: Wall Crusher (+50% wall damage), Wide Wave (+25% reach). Style rares: Riposte, Soresu (Defensive); Dark Surge, Siphon (Dark Arts); Mind Trick (+0.4 s madness), Fear Itself (+15% damage to mad enemies) (A New Hope); Rapid Fire (+1 shot), Hot Barrel (+25% blaster) (Rebel Pilot). All stackables have `sum` totals and caps.

## Madness rework (Warlock Great Old One + A New Hope)
Panic (`wlFearU`) now freezes the enemy like a stun that still lets it move: in the Adventure tick a panicked fighter gets `pnc` and a rolling `stn` of .2, so every stun-gated cooldown (`STUNK` timers, ball ability gates, `hit()` stun check) pauses and its weapon angle locks (`lockA`), while its velocity is NOT zeroed. `fearTick` steers it away from `e.fearS` (the source), replacing the old steering that lived in `wlTick`. Madness eyes and aura draw for any panicked fighter. Great Old One stayed ~71% after the change.
