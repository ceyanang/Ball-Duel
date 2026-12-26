# Shinobi and Kunoichi in Adventure

Both are in `ADROSTER`, `DSHOP` (5 diamonds each), Jester's pool and `RATE`. Numbers live in `NJP` (Shinobi) and `KZP` (Kunoichi), in one block right before the Sniper builds (`nj*`, `kz*` and shared `ni*` functions). Outside Adventure both are unchanged (`regress.js` output is identical).

## Shinobi paths (pick one)
- **Summoning Jutsu** (`njto`): every 6 s (`tC`) a toad (`sim.TOD`) follows the enemy as a shadow, then lands for 1 scroll hit (`tD`) plus 0.05 per hit he has landed (`tG`), radius 95.
- **Nine Tails** (`njfx`): each popped clone is a tail; 9 start 5 s of fox mode: 1.7x speed, he steers at the enemy, claws hit for 0.6 of a scroll hit every 0.4 s. Pops during fox mode do not count.
- **Paper Bomb Clones** (`njbo`): `njPop` explodes for 65% of a scroll hit, radius 85.
- **One Big Clone** (`njbg`): `njGiant` keeps a single clone (`c.njBig`), fed by every clone he would have made (`f.njG`). His next hit rebuilds a fallen one at full size.

## Kunoichi: more offense, less dodge
The owner wanted her more offensive. `kzDef`: kunai gain 0.13 damage per hit (0.08 in Fight mode) and dodge stops at 28% (45% in Fight mode).
- **Assassin** (`kzas`): `kzBehind` puts her behind the enemy (away from its weapon) and throws at once for 1.2x damage (`aK` is the share of the x2 counter). All three kunai always land there, so only one counts for growth. At most every 2.5 s (`aC`); other dodges are normal. Without that gap she won about 80% even with very weak kunai.
- **Wire Trap** (`kzwi`): stuck kunai are kept in `f.kzWs`; at 10 the yank deals 1.15x kunai damage for each and pulls the enemy in.
- **Sakura Storm** (`kzsa`): each dodge leaves a tornado (`sim.TRN`), 4 s, at most 3, 0.42x kunai damage every 0.25 s.
- **Thousand Kunai** (`kzth`): 1.2x kunai damage that never grows; 0.25 kunai more per hit up to 18. The spread widens with the count until 18 make an even ring.

## Looks
Every path has an outfit in `DECO`, picked by `f.njHat` / `f.kzHat`. Tails, fox glow and the big scroll are drawn by `niBack`; toad, wires, tornadoes and bomb tags by `niUnder` and `niOver`. The big clone wears its own oni mask (`ballDeco` lets a clone through if it has `njHat`).

## Rules worth knowing
- Toad, claws, blasts, yanks and tornadoes go through `mnHit`: no clones, no growth.
- Jester as either has the plain Fight mode form, no paths.

## Sim results (`sword_test.js adv` setup; path alone 216 fights each, +-6%; with rares 96 fights each, +-9%)
| Build | Path alone | With two of its rares |
|---|---|---|
| Shinobi, no path | 53 | |
| Summoning Jutsu | 76 | 64 (Heavy Toad + Hungry Toad) |
| Nine Tails | 73 | 64 (Sharp Claws + Old Fox) |
| Paper Bomb Clones | 71 | 67 (Extra Powder + Big Tags) |
| One Big Clone | 77 | 75 (Big Appetite + Bodyguard) |
| Kunoichi, no path | 60 | |
| Assassin | 75 | 83 (Backstab + Ambush), 79 (Backstab + Smoke Bomb), 216 fights each |
| Wire Trap | 73 | 78 (Razor Wire + Short Wire) |
| Sakura Storm | 70 | 75 (Razor Petals + Long Spring) |
| Thousand Kunai | 72 | 76 (Heavy Steel + Quick Refill, before kunai damage went up 20%) |

Tests: `node tests/ninja_test.js` (expect `failures 0`).
