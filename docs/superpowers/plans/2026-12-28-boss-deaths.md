# Boss deaths: implementation plan

**Goal:** a special, draw-only death for each of the 8 Boss Balls that plays in full before the victory screen when it ends the fight.
**Spec:** `docs/superpowers/specs/2026-12-28-boss-deaths-design.md`

**Interfaces:** `s.BDY` list of deaths; `bdyAdd(s,f)` true when it takes over from `boom`; `bdyTick(s,h)` from `fx`; `bdyHold(s,h)` from `loop`, true while the final death plays; `bdyDraw(s)` from `bossUnder`; `BDY[id]={T,ev,draw}` per boss.

- [x] 1. `tests/boss_death_test.js` first: all 8 have a death, last enemy holds then finishes, brawl does not hold, copies and boss wins are untouched, skip, a won Adventure fight is saved at once, every frame draws.
- [x] 2. Engine and hooks (both knockout branches, `fx`, `loop`, `flPre`, Skip, `koHold`, `hpPut`).
- [x] 3. Eight painters, checked with screenshots.
- [x] 4. Full tests, notes, push to `main`.

**Review focus:** boss dies outside the arena (mid dive), both die at once, two bosses at once, Skip in the middle of a death, reload during a won death.
