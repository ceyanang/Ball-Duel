# Miner in Adventure

Miner is in `ADROSTER`, `DSHOP` (5 diamonds), Jester's pool and `RATE`. All numbers live in the `MNP` knob object, right after `mine()`. Outside Adventure he is unchanged (`regress.js` output is identical).

## Epics (pick one)
- **Motherlode** (`mnld`): the first gem, and every 6th gem after it (`ldN`), is at least a Diamond, with a 15% chance (`ldR`) of Rainbow. `mnRoll` bends the roll inside `mine()`. A blue ring and a floating gem show when the next gem is the big one. Without the free first gem it only won 53% (36 fights): a fight has too few gems for the counter to matter.
- **Cave-In** (`mncv`): each wall dig drops 2 rocks (`cvN`). The first lands where the enemy is heading, the rest beside it. A red dashed ring and a growing shadow warn for 0.8 s (`cvT`), then the rock deals 65% of his damage (`cvD`). At full damage it won 81%, at 75% it won 79%.
- **Runaway Cart** (`mnct`): a wall dig sends a cart at where the enemy is heading. It deals double damage (`ctD`), shoves the enemy (`ctP`) and spills its gems. Ready every 6 s (`ctC`); at 4 s it won 86%. A Shield can send it back.

## Rules worth knowing
- Rocks and carts go through `mnHit`: no gem is dug for them and they do not use up his pickaxe swing.
- Rocks sit in `sim.RKS` (max 24), carts in `sim.CRT` (max 6), loose gems in `sim.GSP` (looks only, max 36). They go away when their owner falls.
- Jester never rolls gems (flat +1 per hit or dig, see `up` and the wall dig), so no mining perk touches him. `gmN`, `mnG` and `mnCtC` are cleared on morph.
- A stunned or frozen Miner cannot dig. Before this, the Adventure stun froze his dig timer at zero, so a stun with the pickaxe on a wall dug a gem every tick.

## Support perks
Commons: Polished Gems, Strong Arms, Copper Sifter. Rares: Rich Seam, Rainbow Hunter (Motherlode); Loose Ceiling, Bonk (Cave-In); Bigger Load, Greased Rails (Runaway Cart).

## Sim results (`sword_test.js adv`)
RESULTS

Rainbow (+15 damage) swings single fights a lot, so use at least RUNS=30 before changing a knob.

Tests: `node tests/miner_test.js` (expect `failures 0`).
