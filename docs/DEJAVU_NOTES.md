# Deja Vu: design and implementation notes

Base ball for Fight and Tournament, and an Adventure hero (10 diamonds in the shop). Added December 2026.

Hook: his past self is still swinging. Echoes repeat his recorded position and aim, so where he has been matters as much as where he is.

- **Look**: pale cyan ball with a faint clock face, and a clock hand for a blade (`dvHand`). Smooth vector only. The twelve ticks on the rim are the paradox cooldown: they light up one by one and turn gold when it is ready (`dvFace`).
- **Blade**: 45 long, 3 damage, +0.4 per hit, can parry.
- **Echoes**: every step writes x, y, aim and HP into a ring buffer (`f.dvB`, 11 seconds). Echo number k replays the sample from 1.5 x k seconds ago. One echo at the start, a second at 4 hits, a third at 10 (`dvMax`). Their blades do 60% damage, give no growth, cannot parry, and each echo can hit the same target once every 0.6 seconds. A Shield facing the blade blocks it.
- **Paradox**: 6 second cooldown (first one after 3 seconds). When he touches an echo while it is ready, it blows up where the echo stands: 4 damage plus 0.5 per hit he has landed, radius 110.
- **Weakness**: short reach, and any parry removes his oldest echo for 3 seconds (`dvLose`, called from the def's `pr`).
- **Readability** (the reason some voted no): echoes are thin outlines with one hand, fading with age, drawn under every ball so they never cover an HP number. The dashed orange blast ring only shows when a paradox is ready and he is within 260 of an echo. Blasts are drawn under the balls too (`sim.DVP`), and the word sits outside the blast.

Code: the Deja Vu block (`DVX` base numbers, `DVP` Adventure numbers, `dvStep`, `dvDraw`) sits just before the Druid circles block. `dvStep` is called next to `bardStep`, `dvDraw` next to `bdSpkDraw`. `dvStrike` calls `hit()` as if he stood where the echo stands, so knockback comes from the right side.

Edge cases: Jester starts with an empty buffer (`dvB`, `dvE`, `dvH`, `dvP` are in `JDYN`). Photographer prints and Bard copies get their own empty buffer, because `pgMakePrint` only copies plain values. Stuns and freezes pause the whole timeline (nothing is recorded, echoes stand still), so his timers do not need `STUNK`. Time stops do not call `dvStep`. Echoes belong to the fighter, so they go when he goes.

## Adventure

Three epics (`core:1`, one per run). Numbers are in `DVP`.

- **Paradox Engine** (`dvpe`): while a paradox is ready he steers toward the first point where he can meet an echo (`dvSteer`; the echo's path is already in the buffer). RESULTPE Rares: Chain Reaction, Critical Mass.
- **Rewind** (`dvrw`): below 30% HP, once per fight, he goes back to where he was 5 seconds ago with the HP he had then, and a paradox goes off where he left. It also saves him from a killing blow by a melee hit. Prints and copies cannot use it. Rares: Second Loop, Long Memory.
- **Groundhog Day** (`dvgd`): an echo that hits jumps back 0.33 seconds and replays that swing (it glows green). If the repeat hits, it counts as a normal hit of his, growth included. The echo then plays at double speed until it has caught up. Rares: Stuck Record, Practice Makes Perfect.

General perks: Honed Hand, Vivid Memory, Wound Spring (commons), Fixed Point (rare).

RESULTS

Tests: `node tests/dejavu_test.js` (expect `failures 0`).
