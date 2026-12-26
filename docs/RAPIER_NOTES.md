# Rapier in Adventure

Rapier is in `ADROSTER`, `DSHOP` (5 diamonds), Jester's pool and `RATE`. All numbers live in the `RPP` knob object, in the Rapier block right before the Sniper builds (`rp*` functions). Outside Adventure he is unchanged (`regress.js` output is identical).

His base lunge is not aimed, so each path fixes or uses that in a different way.

## Paths (pick one)
- **Mark of the Z** (`rpzo`): every 3rd lunge (`zN`) he runs to a corner (that run does almost no damage) and carves three strokes around the enemy (`rpCarve`, `rpStroke`), 35% of a lunge each (`zS`). After 0.4 s (`zT`) the mark (`sim.RPZ`) cuts everyone touching it for 32% of a lunge (`zD`). The whole Z grows him once. He cannot be hurt while carving, and that, not the damage, is what wins: halving the damage changed nothing. So his lunge timer pauses during a Z and gets 1 s (`zP`) on top.
- **Matador** (`rpma`): each lunge leaves a cape (`sim.RPC`, one per Rapier) at the takeoff spot. Free enemies turn toward it at 1.8 rad/s (`mT`). The next lunge goes straight at the cape for half damage (`mM`).
- **Shish Kebab** (`rpsk`): lunges bend up to 0.13 rad toward the enemy (`kA`; very sensitive, 0.45 gave 93%). One that lands skewers it (`rpCarry`), and the wall hits for 1.2 lunges (`kD`) and stuns for 0.7 s (`kS`). The same enemy can be skewered every 2.5 s (`kC`).
- **En Garde** (`rpen`): a parry fires a lunge aimed at the enemy for half damage (`eM`), at most every 0.5 s (`eC`). Each one in a row adds 20% (`eG`), up to 5. Being hit resets the streak (`rpOuch`). Enemies with nothing to parry leave him with his plain lunge.

## Looks
Each path has a full outfit in `DECO`, chosen by `f.rpHat`: `rpzorro` (hat, mask, and a black cape drawn by `lzCape`), `rpmatador` (montera and gold shoulders), `rpchef` (toque, moustache, and food on the blade from `rpFood`), `rpfence` (fencing mask).

## Rules worth knowing
- In Adventure `rpDef` slows his growth: 0.68 times the damage per hit (`bm`) and 0.2 lunge rate per hit instead of 0.3 (`lG`). With full lunge growth he snowballed, and cutting only his starting damage did little.
- Marks and wall hits go through `rpHit`, so the mid-lunge x5 is not applied twice and they do not grow him. `f.rpM` scales the x5 of the current lunge.
- A stunned, frozen or grabbed Rapier drops his lunge, Z or skewer.
- Jester as Rapier has the plain lunge and Fight mode growth, no paths.

## Support perks
Commons: Sharp Point, Quick Feet, Long Blade. Rares: Pierced; Deep Cut, Swift Signature (Z); Olé!, Angry Bull (Matador); Well Done, Stuck Fast, Extra Spicy (Kebab); Perfect Form, Cool Head (En Garde).

## Sim results (`sword_test.js adv` setup over 2 seeds; path alone 240 fights each, +-6%; the rest 96 fights each, +-9%)
| Build | Path alone | With two of its rares |
|---|---|---|
| No path | 49 | |
| Mark of the Z | 72 | 80 (Deep Cut + Swift Signature) |
| Matador | 76 | 82 (Olé! + Angry Bull) |
| Shish Kebab | 71 | 65 (Well Done + Stuck Fast) |
| En Garde | 75 | 65 (Perfect Form + Cool Head) |

Tests: `node tests/rapier_test.js` (expect `failures 0`).
