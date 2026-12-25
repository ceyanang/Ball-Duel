# Bard: design and implementation notes

Base ball for Fight and Tournament, and an Adventure hero (12 diamonds in the shop). Added December 2026.

Hook: he plays real songs while he fights. Frequency is only his attack rate; pitch comes from the song.

- **Look**: teal ball, feathered cap (`bdCap`), lute on his back (`bdLute`). Smooth vector only.
- **Attack**: on a timer, a sound wave expands from him in all directions (`sim.BW`). Contact with his body does nothing. Waves cannot be parried or blocked; he has no weapon, so he cannot parry either. The owner wants to test whether unparryable is fair.
- **Growth**: each wave that hits adds 1 to `f.bdN`: the gap is `fcd * k^bdN` with no cap (owner request). A normal duel ends around 0.2 to 0.4 s; the step rate limits it to one wave per step. A wave that hits several enemies counts once. Damage stays flat (`dmg0` 3).
- **Power Chord**: after three hits the next wave to land (`bdN % 4 === 3`) has more reach, double damage and a big shove. A chord that misses stays charged, and only one chord can be in the air at a time. Three pips show the count.
- **Songs**: `BDS` holds ten chord progressions; one is picked at random per fight (or per Jester morph) and loops. Every normal wave plucks one note of the current chord (`bdNext`, a melody that moves to a nearby chord note and never repeats a note back to back). A charged wave strums the current chord, and when it lands the song moves to the next chord, which rings out in full (`bdVoice`). A miss does not move the song. To add a song, add a line to `BDS`; chord types are in `BDQ`.
- **Key**: songs are written in C major / A minor, which fits most battle tracks. The `battle`, `boss` and `final` tracks are in D minor, so `bdKey` moves him up a fourth to match. A new music track in another key needs an entry there.
- **Sound**: `sfx` has a third argument, a list of MIDI notes (`pluck`, `chord`). His generic hit sound is quieter so the music is heard.

Code: the Bard block (`BDX` constants, `bardStep`, `bardDraw`) sits just before the Druid block. Jester: in his pool automatically through `R`; `bdN`, `bdK`, `bdS`, `bdC`, `bdM`, `bdL` and `bdI` are in `JDYN`.

Balance: 64.5% average over all 37 other balls (24 fights each) with `fcd` 1.5 and no speed cap (62.8% with the old 0.4 s cap), buffed from 1.6 (about 53%) because the owner felt he struggled. The starting gap is extremely sensitive: `fcd` 1.4 gave 71%, 1.25 gave 81%, 1.1 gave 91%. Reach is just as sensitive (measured at `fcd` 1.6): `R` 120 gave 27%, 142 gave 51%, 150 gave 60%. Best matchups are Shield and Shinobi, worst are Spear, Rapier and Nunchuck.

## Adventure

Four colleges (`core:1`, one per run), each set off by a Power Chord that lands (`bdLand`). Numbers are in `BDP`.

- **Heavy Metal** (`bdhm`): red electric guitar, distorted sound (`mpluck`, `mchord`), darker songs (`BDSM`), spiky rings. A landed chord drops a solid speaker (`sim.SPK`, `bdSpkAdd`) where the enemy was hit, up to 3. A new one past the limit breaks the oldest, and one landing on another speaker replaces it. Speakers send a wave whenever he does, at half damage and half reach. A whole strum counts as one hit for growth. Both balls bounce off speakers; whoever overlaps one when it lands can walk off first, and dashing, grabbed or grappling balls pass through. Speakers snap to a nearby wall so nobody gets wedged. Rares: Road Crew, Turn It to Eleven, Bigger Cabinets.
- **College of Creation** (`bdcr`): a landed chord copies the enemy it hit, through the Photographer's `pgMakePrint` with its fourth argument. `bdCopy` copies are full size, 12 HP, 80% damage, and are drawn see-through blue (`tint(BDBLU)`, which also scales `globalAlpha`). Up to 2. Rares: Understudy, Sturdy Props, Method Acting.
- **College of Swords** (`bdsw`): the Rapier's own code (`d.rap`), with a timer that never runs out; a landed chord turns him to the enemy and starts the lunge. Blade hits deal `swD` times his damage (5 times that mid-lunge) and do not count as notes: when they did, the uncapped frequency snowballed to 98% wins. Waves and spells cancel the x5. Rares: Fencing Lessons, Longer Blade.
- **College of Lore** (`bdlo`): chord every 3 hits (`bdEv`), and a landed chord casts flames, lightning, then healing (`bdSpell`). Spells do not count as notes. Rares: Spell Savant, Fire and Storm.

General perks: Fortissimo, Quick Fingers, Great Acoustics, Encore, Accelerando.

Adventure sim (`BALL=bard node tests/sword_test.js adv <perk>`): no perk 67%, Heavy Metal 78%, Creation 78%, Swords 74%, Lore about 73%. `BDP.bm` cuts his damage by 30% in Adventure only: at full damage he won 75% with no epic, because the bigger HP pools give the uncapped frequency more time to snowball. The sims are noisy by about 3 points. The sim gives opponents a point for each of yours, so rares have to outrun that: epic plus one rare is 67 to 75%, epic plus two is 61 to 69% (Swords lowest, Creation 80%).

Speed: with no cap, against 300+ HP he usually ends the fight at one wave per step (120 a second). `bardDraw` thins the rings out past 10 at once so that this does not lag.

Tests: `node tests/bard_test.js` (expect `failures 0`).
