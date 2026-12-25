# Bard: design and implementation notes

Base ball for Fight and Tournament (added December 2026). Not playable in Adventure yet: he is deliberately missing from `ADROSTER`, `DSHOP` and the picker `ids`. Like every non-special ball he can show up as an Adventure opponent.

Hook: he plays real songs while he fights. Frequency is only his attack rate; pitch comes from the song.

- **Look**: teal ball, feathered cap (`bdCap`), lute on his back (`bdLute`). Smooth vector only.
- **Attack**: on a timer, a sound wave expands from him in all directions (`sim.BW`). Contact with his body does nothing. Waves cannot be parried or blocked; he has no weapon, so he cannot parry either. The owner wants to test whether unparryable is fair.
- **Growth**: each wave that hits adds 1 to `f.bdN`: the gap is `fcd * k^bdN`, down to `min`. A wave that hits several enemies counts once. Damage stays flat (`dmg0` 3).
- **Power Chord**: after three hits the next wave to land (`bdN % 4 === 3`) has more reach, double damage and a big shove. A chord that misses stays charged. Three pips show the count.
- **Songs**: `BDS` holds ten chord progressions; one is picked at random per fight (or per Jester morph) and loops. Every normal wave plucks one note of the current chord (`bdNext`, a melody that moves to a nearby chord note and never repeats a note back to back). A charged wave strums the current chord, and when it lands the song moves to the next chord, which rings out in full (`bdVoice`). A miss does not move the song. To add a song, add a line to `BDS`; chord types are in `BDQ`.
- **Key**: songs are written in C major / A minor, which fits most battle tracks. The `battle`, `boss` and `final` tracks are in D minor, so `bdKey` moves him up a fourth to match. A new music track in another key needs an entry there.
- **Sound**: `sfx` has a third argument, a list of MIDI notes (`pluck`, `chord`). His generic hit sound is quieter so the music is heard.

Code: the Bard block (`BDX` constants, `bardStep`, `bardDraw`) sits just before the Druid block. Jester: in his pool automatically through `R`; `bdN`, `bdK`, `bdS`, `bdC` and `bdM` are in `JDYN`.

Balance: 62.8% average over all 37 other balls (24 fights each) with `fcd` 1.5, buffed from 1.6 (about 53%) because the owner felt he struggled. The starting gap is extremely sensitive: `fcd` 1.4 gave 71%, 1.25 gave 81%, 1.1 gave 91%. Reach is just as sensitive (measured at `fcd` 1.6): `R` 120 gave 27%, 142 gave 51%, 150 gave 60%. Best matchups are Shield and Shinobi, worst are Scythe, Rapier and Spear.

Idea for Adventure: songs as build-defining epics (war song, lullaby, healing ballad).
