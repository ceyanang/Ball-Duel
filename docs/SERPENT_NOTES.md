# Serpent: design and implementation notes

Hook: it is Snake, in a fistfight. The body behind the head is the weapon. Smooth vector only.

- **Body**: `srLay` records the head's path (`f.srP`, a point every 6 px) and lays segments along it (`f.srS`, 25 px apart, count `srLen(f)`). It follows sharp turns by itself, and a jump of more than 90 px restarts the trail.
- **Movement**: `srSteer` turns the head toward the nearest enemy from afar and sideways up close, so it circles. Speed is untouched, only the direction.
- **Hurting**: whoever touches a segment takes a hit (0.45 s cooldown) and bounces off the body. The bounce only flips speed, never position, so nobody is pushed through a wall. Every hit adds `SRX.g` damage and one segment, up to `SRX.cap`. The head does no damage and he cannot parry.
- **Getting hurt**: any weapon that crosses the body from segment `SRX.min` back chops the rest off (`srCut`, once per `SRX.cut` seconds). This includes the bows and guns shooters hold. Bodies cannot cut, but any blow of `SRX.pop` or more to the head knocks 2 segments off (`srPop`).
- **Apples**: every other lost segment lies there for 5 seconds (`sim.AP`). He eats them to grow back, enemies eat them for 1 HP.
- **Drawing**: `srBody` draws the whole body as one path of circles, filled three times (shadow, outline, colour), plus one path of diamonds and one highlight line. It is drawn under every ball, so it never covers an HP number. Snout and tongue (`srSnout`) go under his ball, eyes and scales (`srFace`) on top, before the number.
- **Jester and copies**: he is in Jester's pool through `R`; the state is in `JDYN`. Photo prints and Bard copies grow their own body.

## Adventure (10 diamonds)

Numbers are in `SRP`.

- **Constrictor** (`srco`): longer, circles tighter, and the trail creeps toward enemies near it. The share of an enemy that is surrounded (12 slices) becomes bonus damage, and from 4 slices up the enemy is slowed. Rares: Tight Grip, Suffocate.
- **Hydra** (`srhy`): lost pieces become small hunting heads (`sim.HY`), and one grows by itself when none has for 6 seconds. Their bites do not count for growth. Rares: Another Head, Vicious Heads.
- **Venom** (`srvn`): on a timer he strikes straight at the enemy. The bite poisons (through the bleed timer) and slows, and body hits refresh it. Rares: Potent Venom, Quick Strike.

General: Sharp Scales, Long Tail, Quick Slither (common), Big Appetite, Thick Hide (rare).

Tests: `node tests/serpent_test.js` (expect `failures 0`).
