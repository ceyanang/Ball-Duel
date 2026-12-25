# Handoff, 25 December 2026 (after the two-wave swarm)

State: everything below is on `main`. The last commit before the swarm is `97294bb`. Votes and rejected ideas are in `docs/SWARM_VOTES.md`, code notes in `docs/DESIGN_NOTES.md` section 5b.

## Shipped
- New balls: Serpent and Deja Vu (Fight and Adventure). Miner, Bomber and Berserker joined Adventure.
- Wizard: every 4th cast is a Wild Magic surge.
- Costumes for every ball, K.O. show, Skip to K.O., winner card, faster phone drawing, popups that stay off the balls.
- Boss Phase Two (with visible cracks), Nemesis, Wall Splat, four Duo epics, shorter boss cards, reload rule, Grudge Ledger.

## Win rates (simulated)
- Fight mode, about 230 fights each (+-6%): Berserker 53, Serpent 55 (156 fights), Bomber 51, Miner 49, Deja Vu 47, Wizard 47 (468 fights, was 8.5 in the same test).
- Adventure epics, 48 to 120 fights each (+-8 to 12%): Constrictor 74, Hydra 72, Venom 77, Paradox Engine 69, Rewind 76, Groundhog Day 80, Motherlode 77, Cave-In 77, Cart 79, Hot Potato 72, Cannonball 71, Chain Letter 74, Blood Pact 75, Deathless Rage 73, Rampage 75, Eagle Eye 61, Encore 73, Pinball 79, Sword crit control 63. Wizard spell pairs 75 to 85.

## After the swarm
- Buffed Deathless Rage (60 to 73) and Hot Potato (66 to 72).
- Fourth subclass for the five new Adventure balls (120 fights each, +-8%): Basilisk 74, Borrowed Time 70, Crystal Garden 80, Minefield 78, Club Toss 73. Code: `S4` and `s4*`, test: `tests/sub4_test.js`.

## Open
- Below the 70 to 78 target: Eagle Eye. Slightly above: Groundhog Day, Pinball, Wizard Missile + Armor.
- Fight mode outliers nobody touched: Scythe 68, Luchador 33.
- Doffed Hats (tall hats squash near the top wall) won its vote and is not built.
- Reloading on the reward or opponent screens still gives new choices for free.
- Wizard's +0.2 damage from ordinary lightning hits never sticks (old bug, the text now says giant bolts only).
- Not checked: a live 2v2 Phase Two, phone frame rate on a real phone, matches 10 and up after the boss change.
- `CLAUDE.md` still says the ball picker has its own `ids` list. It reads `ADROSTER` now.
