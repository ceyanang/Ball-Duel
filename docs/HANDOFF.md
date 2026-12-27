# Handoff, 26 December 2026 (Axe, Shield and Six Paths are in Adventure)

Read `CLAUDE.md`, then `docs/DESIGN_NOTES.md`. `docs/AXE_SHIELD_SIX_NOTES.md` covers the latest work.

## State
- Everything is on `main`. Axe, Shield and Six Paths Shinobi joined Adventure with four paths each. The owner approved all 12 after a swarm vote (`docs/SWARM_VOTES.md`).
- Adventure has 40 balls. Only Mace, Brute and Thorn are left out; they are not in the random pool either.
- The Six Paths Adventure paths are now four different characters: own weapon, special, clones and outfit each (see the notes).
- Fight mode did not change.

## Decisions for the owner
- Subclass swarm (26 December): APPROVED by the owner and fully built in six batches. The list, the council changes (they win) and the build log with win rates are in `docs/SUBCLASS_SWARM.md`; raw votes with colors and outfits are in `docs/subclass_swarm/`. Done: Sword, Bow, Scallywag, Unarmed, Hammer, Sniper, Spear, Boomerang, Dagger, Luchador, Nunchuck, Vampire, Street Fighter, Jester, Samurai, Scythe, Wizard, Sorcerer, Photographer, Warlock, Druid, and the five too-strong builds were nerfed. The approved list is FINISHED (all balls done, six batches). Plain Hammer still sims at 83-88 with any core (flagged, not touched).
- Speedster now has full Unarmed speed at half damage (owner's ask, 27 December). It sims at 81-82, above target. A softer thunderclap (0.9x instead of 1.3x, every 8th hit instead of 6th) gives about 77. Trim or leave it?
- Six Paths of Pain with Black Rods + World Shaker wins about 79%, a touch above target. Trim or leave it?
- Assassin (Kunoichi) with Backstab + Ambush wins 83%, above target. Nerf or leave it?

## How to build a new Adventure ball
1. Save `node tests/regress.js` output first. It must be identical afterwards.
2. Add a code block right before `/* ---------- Sniper, Adventure builds ---------- */`: knob object, `xxDef`, `xxApply`, `xxStat`, `xxStep`, `xxUnder`, `xxOver`. Search `sxApply`, `sxStep`, `sxStat`, `sxBack`, `gdUnder` and `gdOver` to find every place that calls them.
3. Perks go in `ADP`: four cores (`r:'e',core:1`), then supports with `ok` and a cap. Outfits go in `DECO`.
4. Add it to `ADROSTER` and `DSHOP`. `JDYN` clears per-fight fields when Jester changes form, `STUNK` pauses timers while stunned.
5. Tune with `tests/tune.sh`, write the test, notes, README row and a step in `.github/workflows/tests.yml`. Run the README tests, look at screenshots, push to `main`.

Lessons:
- Damage that also counts as a hit snowballs. Use `mnHit` for effects.
- Free teleports and seconds of immunity win more fights than damage does.
- Count how often a path fires before touching its damage. Three Axe paths looked weak because combos dropped too early.
- Card text must match the final numbers and say what a path costs.
