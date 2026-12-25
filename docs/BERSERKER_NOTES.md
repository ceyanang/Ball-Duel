# Berserker in Adventure

Berserker is in `ADROSTER`, `DSHOP` (5 diamonds), Jester's pool and `RATE`. All numbers live in the `BKP` knob object, above the Sniper block. Outside Adventure he is unchanged (`regress.js` output is identical).

His damage is recomputed every step by `bkDmg` (1 at full HP, 15 at 50 HP missing, 20 at 99 HP missing), so ball bonuses go into `f.bkA` and `f.bkMs` instead of `f.dmg`. Max HP perks are extra good on him: missing HP is counted in points, so a bigger pool means more time spent at full damage.

## Epics (pick one)
- **Blood Pact** (`bkpact`): starts at 70% HP (`pS`), missing HP counts 1.5x (`pM`). At 65% and 1.4x it won 67% (48 fights). Look: blood-red rim that beats like a heart, faster as he gets hurt.
- **Deathless Rage** (`bkrage`): the first killing blow leaves him at 1 HP and unkillable for 3.5 s (`rT`) while hitting 25% harder (`rD`). 3 hits in that time (`rN`) heal 40% of max HP when it ends (`rH`). Stuns and freezes pause the countdown. Second Wind, if he has it, fires first. In a No heals arena he stays at 1 HP. Look: flames, a countdown ring and one pip per hit owed.
- **Rampage** (`bkquake`): from 1.6x speed (`qT`, 6 hits) every hit and every wall bounce sends a shockwave (`bkWave`) that hits each enemy once for 30% of his damage (`qK`), at most one every 0.3 s (`qI`), 8 on the field. At 1.5x and 40% it won 85%.

`bkTick` runs at the very end of `step`, right before the fallen are counted, so bleeding, spikes and storms cannot slip past the Rage. Photo prints and Bard copies never copy the Rage (`PGSKIP`).

## Support perks
Commons: Heavy Club, Frenzy, Long Handle. Rares: Red Mist (any build); Old Scars (+15% damage, missing HP counts 0.2x more) and Blood Feast (5 HP per hit below half HP) for Blood Pact; Refuse to Die (+1 s, 40% harder hits while raging) and Blood Price (heal +25%) for Deathless Rage; Earthshaker (+25% reach, +35% damage) and Short Fuse (starts at 1.3x speed) for Rampage.

## Sim results
`sword_test.js adv`, error about +-10% at 72 to 84 fights, +-8% at 120.
- Epic alone: Blood Pact 72 (120 fights), Deathless Rage 71 (72), Rampage 77 (120). No epic 64 (84).
- Epic plus its two rares (84 fights each): Blood Pact 80, Rampage 86, Deathless Rage not measured yet after the change. The first version of the rares scored 57, 63 and 60, worse than the epic alone, because the enemy gets the same number of points, so they were strengthened. Rampage with both rares is above the 70-78% target.

Fight mode: 51% over the whole roster (740 fights), so he got no base buff.

Tests: `node tests/berserker_test.js` (expect `failures 0`).
