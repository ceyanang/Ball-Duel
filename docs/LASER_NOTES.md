# Laser in Adventure

Laser is in `ADROSTER`, `DSHOP` (5 diamonds), Jester's pool and `RATE`. All numbers live in the `LZP` knob object, in the Laser block right before the Sniper builds (`lz*` functions). Outside Adventure he is unchanged (`regress.js` output is identical).

## Paths (pick one)
- **Inferno Beam** (`lzin`): damage grows as e^(`inG` x seconds on that enemy), up to 8x (`inM`). Heat is kept per enemy (`lzHeat`) and drains 2 seconds per second off target (`inC`), so it can carry over to the next beam.
- **Electric Tesla** (`lzte`): one beam that never ends, 270 px reach (`teR`). It re-aims every 0.1 s (`teT`) up to 0.42 rad off the gun line (`teA`). Each second of contact counts as one growth hit, and growth raises damage instead of length.
- **Super Hero** (`lzsh`): `lzHeroDef` swaps his definition for one with a body and a ramp and without the gun. He turns his flight toward the enemy (`shT`), ignores gravity mode, and takes 0.7 s (`shF`) to swoop past after a punch. Attacks alternate: eye lasers, then a frost ray (250 px, 45% slow, never freezes) if the enemy is close enough. Punches grow the punch, beams grow the beam (`lzBm` tells `up` which one it was).
- **Prismatic Crystals** (`lzpr`): 2 crystals (`sim.PRZ`) stay 7 s, and the next pair comes 2.5 s after. A beam that meets one stops there and fans into 3 (`lzTrace`), each at 80% damage; the fan bends up to 1.1 rad (`prH`) toward the enemy. At 0.7 rad the slowdown on crystals was a nerf (64%). Each crystal splits a beam once. A crystal counts as a target: the gun slows to a crawl while its beam is on one (`q.cat`). The rainbow beam itself deals 30% more.

## Rules worth knowing
- In Adventure every tick goes through `hit` (`lzTick`), so Power, crits and armor count. The base beam subtracts HP directly. Only the first touch of a beam is a full hit (growth, knockback, thorns, heal per hit, dodge roll).
- A shield that stops an Adventure beam covers its owner. In Fight mode the base beam can still graze a Shield ball behind its shield (old behavior, not touched).
- Jester as Laser has the plain beam, no paths. `lzN`, `lzFb`, `lzCt` and `lzBm` are cleared on morph.

## Support perks
Commons: Focused Lens, Fast Capacitor, Big Battery. Rares: Wide Aperture, Afterglow; Accelerant, Hot Embers, White Hot (Inferno); Long Arc, Steady Coil, Overload (Tesla); Super Strength, Absolute Zero, Up Up and Away (Hero); Crystal Cluster, Brilliant Cut, Pure Refraction (Prism).

## Sim results (`sword_test.js adv` setup over 4 seeds; path alone 384 fights each, +-5%; with rares 144 fights each, +-8%)
| Build | Path alone | With two of its rares |
|---|---|---|
| No path (144 fights) | 48 | |
| Inferno Beam | 71 | 65 (Accelerant + Embers), 79 (White Hot + Afterglow) |
| Electric Tesla | 73 | 61 (Long Arc + Steady Coil), 77 (Overload + Wide Aperture) |
| Super Hero | 73 | 59 (Strength + Up Up), 65 (Absolute Zero + Strength), 84 (Absolute Zero + Afterglow) |
| Prismatic Crystals (264 fights each) | 75 | 79 (Cluster + Cut), 60 (Refraction + Wide Aperture) |

The Inferno rare pairs were measured shortly before the last small tuning pass.

Tests: `node tests/laser_test.js` (expect `failures 0`).
