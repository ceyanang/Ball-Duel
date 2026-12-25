# Sniper in Adventure

Sniper is in `ADROSTER`, the picker ids, `DSHOP` (5 diamonds), Jester's pool and `RATE`. All numbers live in the `SNP` knob object, next to `fireB`. Outside Adventure he is unchanged (`regress.js` output is identical).

## Epics (pick one)
- **Assault Rifle** (`snar`): bullets at 20% damage (`arK`), 5x fire rate (`arR`). Each hit still grows his damage by the usual +1 (so +0.2 per bullet), which is where the build gets its edge. Low knockback, small popups, thin tracers, magazine on the rifle.
- **Laser Sight** (`snls`): red dashed beam from the muzzle to the wall (`snBeam`). While an enemy touches it, the shot timer runs 1.6x as fast (`lsK` .6). It never aims for him.
- **Cripple Shot** (`sncr`): 3 s stun (`crT`), hits on a stunned enemy do not extend it, shots hit 25% harder (`crD`). The damage bonus was added because he misses so much that the stun alone (up about 20% of a fight) only reached about 65%.
- **Spy Gear** (`snsp`): every 8 s (`sgC`) `snSpy` reels him to a random corner, holds 0.2 s, then fires at where a random enemy is standing. Stuns, freezes and grabs cancel it. At a 4 s cooldown it won 91%.

`f.snK` is the shot damage multiplier; each bullet carries it as `p.mu`, plus `p.cr` (cripple) and `p.ar` (assault rifle look). Reflected bullets do not cripple.

## Support perks
Commons: Hollow Points, Quick Bolt. Rares: Hot Streak (any build); Full Metal Jacket, Drum Magazine (Assault Rifle); Steady Aim, Wide Beam (Laser Sight); Kneecapper, Finish Them (Cripple Shot); Fast Winch, Licence to Kill, Double Tap (Spy Gear).

## Sim results (`sword_test.js adv`, 180 to 200 fights each, about +-6%)
Epic alone: Assault Rifle 76, Laser Sight 74, Cripple Shot 76, Spy Gear 78. No epic 49.
Epic plus its rares: Assault Rifle 83, Laser Sight 73, Cripple Shot 67, Spy Gear 83.

Tests: `node tests/sniper_test.js` (expect `failures 0`).
