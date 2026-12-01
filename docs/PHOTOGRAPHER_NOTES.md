# Ball Duel: Photographer notes

Backups: `index_pre_photo.html` (before the ball), `index_pre_pgadv.html` (before Adventure), `index_pre_printmono.html`, `index_pre_printbuff.html`.

## Base ball (`pg:1`, weapon `camera`)
- Camera does no damage (`dmg0` 1e-6) but can parry, like Druid's staff. Lens drawn centred on the body (smooth vector).
- Viewfinder box in `sim.PB` (one per photographer, spawned lazily in `pgStep`, removed when the owner dies or Jester morphs away). Bounces off walls. Focus `fc` fills while an enemy's bounding square overlaps the box by at least `PGX.in` (35%); full overlap at `PGX.full` (60%). Drains at `PGX.dr` when nobody is framed.
- Full focus = SNAP: `hit(o,t,sd,1,1,pgDmg)` + stun `PGX.st` (0.6 s), then `PGX.cd` 1 s cooldown. Each photo: `pgN++` (photo damage +`dg`, box +`gs`, cap `sMax`).
- `PGX={full:.6,s0:170,gs:10,sMax:250,v:235,fT:.55,in:.35,dr:.12,d0:7.5,dg:1.4,st:.6,cd:1}`. Fight sim about 57% overall, fights about 44 s.
- Stun outside Adventure: nothing else ticks `stn` in Fight/Tournament, so `pgStep` runs its own countdown for targets marked `pgSt` (freezes velocity, locks angle). Adventure uses its normal `s.tick` stun handling.
- Code: `PGX`, `pgDmg`, `pgHS`, `pgFocus`, `pgFrac`, `pgMakePrint`, `pgFilt`, `pgBack`, `pgStep`, `pgDraw` just above `function warStep`; `pgStep` called from `warStep`, `pgDraw` from `warDraw`. Box freezes during Delinquent/Clockwork time stops. RATE `[3,2,3,3]`, JDYN includes `pgN`.

## Adventure (in ADROSTER, picker ids, DSHOP 10 diamonds)
Four core epics (flags applied in `adBallApply` id `photographer`):
- **Videographer** `pvid` (`P.pgV`): no photos. Framed enemies take `pgDmg*PGV.k` every `PGV.iv` s (`PGV={iv:.5,k:.84,g:1.3}`); every `PGV.g` s of footage = `pgN++`. Hit flash is suppressed on ticks. REC label, red brackets. ~75%.
- **Photo Print** `pprt` (`P.pgP`): each photo spawns a copy of the subject on your team (copies primitive/function fields, skips `PGSKIP`). Prints are black and white (`ctx.filter` grayscale via `pgFilt` in both fighter draw loops), half size (r, len, sk x0.5), sit on a solid white polaroid card (`pgBack`), 1 HP, full damage (`PGP.dm` 1), max `PGP.n` 3 alive, and cannot be hurt for `PGP.inv` 2 s while developing (`pgInv`, early return at the top of `hit`; drawn washed out/brightened while developing). Pushed to `sim.F` but not `sim.ALL` (no HUD panel), die when the owner dies, ignored by the win check (`pgPrint`). ~78% (yellow, N=200). Before the buff prints lived ~4 s and dealt ~5.6 damage each.
- **Become My Model** `pmod` (`P.pgM`): framed enemies slowed (`slwK` 1-`PGM.k`, k .62). ~73%.
- **Autofocus** `paf` (`P.pgA`): box steers toward the nearest enemy at `PGA.tr` .9 rad/s, speed `PGA.v` 120. ~75%.
- No-epic baseline ~64% (Sword control ~65%).

Support perks: Fast Shutter, Wide Angle, Darkroom, Dolly Track (commons); Blinding Flash, Focus Lock (rares, photo builds); 4K Footage, Long Take (Videographer); Double Exposure (+1 print), Laminated (+8 print HP), Glossy Finish (Photo Print); Hold That Pose, Spotlight (Model; Spotlight = `pgSpU` damage multiplier in `hit`); Eye Tracking (Autofocus).

Tests: `tests/pgdbg.js`, `tests/pgstun.js`, `tests/pgjest.js` (Jester morphs), `tests/pgprint.js` (print cap/owner death/win), `tests/pgprint2.js` (print lifetime and damage), `tests/adv.js` accepts `PGJ='{"PGP":{...}}'` overrides. (These scripts were not in the project docs when the repo was created, so they are not in `tests/` yet.)
