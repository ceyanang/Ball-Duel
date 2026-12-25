# Sniper in Adventure

Sniper is in `ADROSTER`, the picker ids, `DSHOP` (5 diamonds), Jester's pool and `RATE`. All numbers live in the `SNP` knob object, next to `fireB`. Outside Adventure he is unchanged (`regress.js` output is identical).

## Epics (pick one)
- **Assault Rifle** (`snar`): bullets at 10% damage (`arK`), 10x fire rate (`arR`), by the owner's request. Each hit still grows his damage by the usual +1 (so +0.1 per bullet, landing about twice as often), which is where the build gets its edge. Low knockback, small popups, thin tracers, magazine on the rifle.
- **Laser Sight** (`snls`): red dashed beam from the muzzle to the wall (`snBeam`). While an enemy touches it, he turns at 60% speed (`lsS`, like Laser) and the shot timer runs 1.2x as fast (`lsK` .2). Laser-strength slowing (10% speed) locked on forever and won about 99%.
- **Cripple Shot** (`sncr`): 3 s stun (`crT`), hits on a stunned enemy do not extend it, shots hit 25% harder (`crD`). The damage bonus was added because he misses so much that the stun alone (up about 20% of a fight) only reached about 65%.
- **Spy Gear** (`snsp`): every 8 s (`sgC`) `snSpy` reels him to a random corner, holds 0.2 s, then fires at where a random enemy is standing. Stuns, freezes and grabs cancel it. At a 4 s cooldown it won 91%.

`f.snK` is the shot damage multiplier; each bullet carries it as `p.mu`, plus `p.cr` (cripple) and `p.ar` (assault rifle look). Reflected bullets do not cripple.

## Support perks
Commons: Hollow Points, Quick Bolt. Rares: Hot Streak (any build); Full Metal Jacket, Drum Magazine (Assault Rifle); Steady Aim, Wide Beam (Laser Sight); Kneecapper, Finish Them (Cripple Shot); Fast Winch, Licence to Kill, Double Tap (Spy Gear).

## Sim results (`sword_test.js adv`, 180 to 200 fights each, about +-6%)
Epic alone: Assault Rifle 88 (above target, shipped as requested; it was 72 at 20% damage and 5x), Laser Sight 70, Cripple Shot 71, Spy Gear 80 (after the 16 universal perks were merged in; Spy Gear averaged 78 over three runs). No epic 49 (before that merge).
Epic plus its rares (before that merge, except Assault Rifle): Assault Rifle 86, Laser Sight 73, Cripple Shot 67, Spy Gear 83.

Tests: `node tests/sniper_test.js` (expect `failures 0`).
