# Dark Saber in Adventure

Dark Saber is in `ADROSTER`, `DSHOP` (12 diamonds), Jester's pool and `RATE`. All numbers live in the `DSP` knob object, in the Dark Saber block right before the Sniper builds (`ds*` functions). Outside Adventure he is unchanged (`regress.js` output is identical).

A "pull hit" is what his saber does right after a pull: (5 + Force/2) x saber upgrades (`dsPw`). Every path scales from it.

## Paths (pick one)
- **Phantom Menace** (`dspm`): a full-length second blade (`dbl`, `dblL`). The owner wants both blades equal, so each deals 75% damage (`pmK`), parries and builds Force. Halving both was a nerf (46% against 53% with no path in the same test); 70% each won 63%, 80% each won 74%.
- **Force Lightning** (`dslt`): a pull that ends without a saber hit (`dsW`) fires a cone at the nearest enemy, reach `ltR`, 55% of a pull hit (`ltD`). At 70% it won 83%. It builds no Force without Feed on Pain.
- **Force Choke** (`dsch`): whoever the pull catches is stunned for 0.4 s (`chT`) while still sliding in (`dsCkU`, see the stun block in `adSim`), then slowed by 40% for 1 s.
- **Death Moon** (`dsmo`): each saber hit marks that spot. After 1 s (`moT`) a beam hits it for 3 pull hits (`moD`). It does not track, so moving out of the circle dodges it.

## Rules worth knowing
- Lightning, choke and moon damage goes through `dsBlow` (`dsx`), so the after-pull bonus does not overwrite it, it builds no Force, does not use up the swing and cannot trigger another moon.
- Lightning and moon shots live in `sim.DL` and `sim.DM` (max 8) and go away when their owner falls.
- Jester as Dark Saber has the base saber and pull, no paths. `dsW` and `dsCkU` are cleared on morph.

## Support perks
Commons: Dark Side, Dark Training, Impatience. Rares: Long Arm of the Dark, Anger; Duel of Fates, Acrobat (Phantom Menace); Unlimited Power, Feed on Pain (Force Lightning); Tight Grip, Crushing Grip (Force Choke); Overcharge, Wide Beam (Death Moon).

## Sim results (`sword_test.js adv`, 144 fights each over 3 seeds, +-8%)
| Build | Path alone | With both its rares |
|---|---|---|
| No path | 51 | |
| Phantom Menace | 76 | 70 |
| Force Lightning | 78 | 70 |
| Force Choke | 75 | 76 |
| Death Moon | 74 | 78 |

Tests: `node tests/darksaber_test.js` (expect `failures 0`).
