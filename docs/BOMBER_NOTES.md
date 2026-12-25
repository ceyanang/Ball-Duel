# Bomber in Adventure

Bomber is in `ADROSTER` (the picker reads it), `DSHOP` (5 diamonds), Jester's pool and `RATE`. All numbers live in the `BMP` knob object, right after `explode`. Outside Adventure he is unchanged (`regress.js` output is identical).

## Epics (pick one)
- **Hot Potato** (`bmhp`): a direct hit still explodes, and also sticks dynamite to the enemy (`sim.BP`, one per Bomber). 2.5 s fuse (`hpT`), 5.5x damage (`hpD`). Every bump between enemies passes it (`bmBump`): +30% damage (`hpP`), 0.3 s less fuse (`hpF`). Blowing on an enemy counts as a hit and grows him. Blowing on his own side deals half (`hpS`). At 2x damage with no growth it won only about 55%, because he ends up holding it about half the time.
- **Human Cannonball** (`bmhc`): his own blasts launch him 60% harder (`hcV`). Ramming while `f.bs>0` deals 2x damage (`hcD`), once a second (`hcC`), and does not grow him. With growth and a 0.35 s gap it won about 94%.
- **Chain Letter** (`bmcl`): every blast mails out 3 bomblets (`clN`) at 45% damage (`clK`) and half radius (`clR`). They never grow him, launch him or split, and at most 12 per Bomber are alive (`clM`). They live in `sim.D` with `bl:1` and are moved by `bmLet`.

## Support perks
Commons: Black Powder, Short Wick, Big Bada Boom. Rares: Long Fuse, Interest (Hot Potato); Crash Helmet, Afterburner (Human Cannonball); Extra Postage, Return to Sender (Chain Letter).

Crash Helmet works through `f.tk`, set every step from the starting value `f.bmT0`. The potato disappears if its Bomber or its holder dies.

## Looks
Hot Potato is a steaming potato and the stuck dynamite shows a big countdown, a fuse ring and its damage multiplier. Human Cannonball has a helmet, goggles and a flame trail. Chain Letter is an airmail stamp and its bomblets are little envelopes. All smooth vector shapes, with no `Math.random` in the drawing.

## Sim results (same setup as `sword_test.js adv`, small samples)
Epic alone: Hot Potato 70 (96 fights), Human Cannonball 74 (96 fights), Chain Letter 76 (90 fights). No epic 64 (72 fights). About +-9%. Epics with their rares were not measured.

Tests: `node tests/bomber_test.js` (expect `failures 0`).
