# Bard: design and implementation notes

Base ball for Fight and Tournament (added December 2026). Not playable in Adventure yet: he is deliberately missing from `ADROSTER`, `DSHOP` and the picker `ids`. Like every non-special ball he can show up as an Adventure opponent.

Hook: "frequency" is both attack rate and pitch. Every hit makes him play faster and higher.

- **Look**: teal ball, feathered cap (`bdCap`), lute on his back (`bdLute`). Smooth vector only.
- **Attack**: on a timer, a sound wave expands from him in all directions (`sim.BW`). Contact with his body does nothing. Waves cannot be parried or blocked; he has no weapon, so he cannot parry either. The owner wants to test whether unparryable is fair.
- **Growth**: each wave that hits adds 1 to `f.bdN`: the gap is `fcd * k^bdN`, down to `min`. A wave that hits several enemies counts once. Damage stays flat (`dmg0` 3).
- **Power Chord**: after three hits the next wave to land (`bdN % 4 === 3`) has more reach, double damage and a big shove. A chord that misses stays charged. Three pips show the count.
- **Pitch**: `bdPitch` climbs a minor pentatonic scale from 110 to 880 Hz; `sfx` has a third argument for it (`strum`, `chord`).

Code: the Bard block (`BDX` constants, `bardStep`, `bardDraw`) sits just before the Druid block. Jester: in his pool automatically through `R`; `bdN` and `bdK` are in `JDYN`.

Balance: 51.0% average over all 37 other balls (24 fights each). Reach is by far the most sensitive knob: `R` 120 gave 27%, 142 gave 51%, 150 gave 60%. Best matchups are Shield and Shinobi, worst are Rapier and Spear.

Idea for Adventure: songs as build-defining epics (war song, lullaby, healing ballad).
