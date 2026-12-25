# Shuriken in Adventure

Shuriken is in `ADROSTER`, `DSHOP` (5 diamonds), Jester's pool and `RATE`. All numbers live in the `SUP` knob object, in the Shuriken block right before the Sniper builds (`su*` functions). Outside Adventure he is unchanged (`regress.js` output is identical).

## Paths (pick one)
- **Shuriken of Ice** (`suice`): every shuriken bursts when it hits, bounces or runs out (`suBurst`). A burst deals 25% damage and adds 1 Frost (`f.suCh`, 5% slower each, one melts every 3 s). 10 Frost freezes for 0.5 s. Sword's Icy Blade needs 5 and lasts 1.5 s; Frost is a separate counter from its Chill.
- **Caltrops** (`suca`): hits add only a third of a bounce (`f.suBn`), and a shuriken that runs out of bounces drops a caltrop (`sim.CLT`). They stay for the fight and poke for 1.2x damage, once a second each, and at most one poke every 0.25 s per enemy. The oldest goes when a Shuriken has 30 (`caM`), for phones. At 0.8x damage it won 54%.
- **Fuuma Shuriken** (`sufu`): one giant shuriken (`sim.FUM`) from the first moment, bouncing until he falls. The owner wants it comically big and fast: radius 100, speed 520 (it was 44 and 330). Flat 3 damage; to hit the same enemy again it must leave it first and 2.2 s must pass (`fuC`), and it is drawn see-through meanwhile. At that size with a 0.9 s gap it won 92%.
- **Wind Style** (`suwi`): each wall bounce adds 25% damage (first 5 bounces), 7% speed, and turns the shuriken 45% of the way toward the enemy.

## Rules worth knowing
- Bursts, pokes and the Fuuma Shuriken go through `mnHit`: they add no bounces. Only a normal shuriken hit does.
- `f.bn` can be a fraction; throws use the whole part.
- A stunned or frozen Shuriken's caltrops and Fuuma Shuriken do nothing until he recovers (`hit` ignores stunned attackers).
- A shuriken reflected by Shield loses every perk effect.
- Jester as Shuriken has the base throw, no paths. `suN`, `suCh`, `suChT` and `suPk` are cleared on morph.

## Support perks
Commons: Honed Edges, Quick Wrist, Extra Spin. Rares: Big Star, Triple Star; Biting Cold, Snowstorm, Black Ice (Ice); Sharpened Spikes, Fistful, Poison Tips, Sticky Tar, Paper Bombs (Caltrops); Heavy Steel, Giant Windmill, Demon Wind (Fuuma); Razor Wind, Jet Stream (Wind).

## Sim results (`sword_test.js adv` setup, 288 fights each over 4 seeds, +-6%)
| Build | Path alone | With two of its rares |
|---|---|---|
| No path | 44 | |
| Shuriken of Ice | 73 | 67 |
| Caltrops | 66 | 76 (Spikes + Fistful), 70 (Paper Bombs + Poison) |
| Fuuma Shuriken (216 fights) | 76 | 76 |
| Wind Style | 69 | 68 |

Tests: `node tests/shuriken_test.js` (expect `failures 0`).
