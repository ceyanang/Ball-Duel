# Ball Duel: Warlock, Sorcerer and Druid notes

Added on top of Relics build 2 (backups `index_pre_warlock_sorcerer.html`, `index_pre_druid.html`, `index_pre_sorc_adv.html`, `index_pre_divtweak.html`, `index_pre_wladv.html`, `index_pre_dradv.html`, `index_pre_drmax.html`). All three balls are in the roster (Fight, Tournament, Jester pool, random enemies). **Sorcerer, Warlock and Druid are all playable in Adventure** (see below).

Code: Warlock/Sorcerer block just before `function wizStep` (search `Warlock and Sorcerer`), Druid block before `function warStep`, Druid circles block (`DRP`, `drTick`, `drOnHit`, `drCircleDraw`) just before the Sorcerer souls block, Sorcerer souls block (`SOX`, `soStep`, `soDraw`, `scSpirit`, `scBolt`) also just before `function warStep`. Constants: `WLX`, `WLP`, `WLPAL`, `SCX`, `DRX`, `DRP`, `SOX`. Per-frame logic: `warStep` (called right after `wizStep`), `wlTick`, `scTick`, `drStep`, `drTick`, `soStep`. Drawing: `warDraw` (blasts, flames, shockwave, `wlMarks`, calls `drDraw`, `drCircleDraw` and `soDraw`), `wlDraw`, `scDragon`, weapon drawings `wlrod` (Hexblade variant when `f.wlHx`), `sorc`, `druidstaff` in `drawW`.

## Warlock (normal ball, `wl:1`, `nm:1`)
- State `f.wlS`: 0 recovering (`WLX.cd` 2 s, half speed via `f.hsp`), 1 charging (0.55 s, turns to face the enemy), 2 firing (aim locked).
- Reworked burst: fixed duration `WLX.d0` 1 s. Fire rate ramps with landed blasts: interval `WLX.iv` .16 / `wlRate(f)`, `wlRate = min(WLX.rc 3 + f.wlrc, 1 + WLX.rk .04 * f.wlh)`. Starts about 6 blasts/s, caps near 19/s. Damage per blast `dmg x WLX.mu` (2) x `f.wlmu`.
- Fight sim about 61% overall (was 55-57% before the rework).

### Warlock in Adventure (shop 12 diamonds; in ADROSTER, picker ids, DSHOP)
- Adventure base buff: blasts x`WLP.bm` 1.5 (no-epic Warlock was 45%, now ~67%).
- Four patrons (`core:1`, flags applied in `adBallApply` id `warlock`; each sets a ball colour and blast palette `P.wlPal` from `WLPAL`, drawn with normal blending so colours show on light arenas):
  - **The Fiend** `wlfi`: each burst costs `WLP.fc` 4% max HP (never below 1), blasts x`WLP.fmu` 1.45, landed blasts heal `WLP.fls` 35% of damage dealt. Red. ~72%.
  - **The Archfey** `wlaf`: after each burst `wlBlink` teleports to the farthest of 14 random points from the enemy (fey petal fx), recovery at full speed (`wlhs` 1) and `WLP.acd` .8x recovery time. Teal and pink. ~72%.
  - **The Great Old One** `wloo`: landed blasts add `t.wlMad`; at `WLP.on` 12 the enemy panics for `WLP.ot` 2 s (`wlFearU`): it steers away from the Warlock (in `wlTick`) and `hit()` returns early for a panicked attacker. Madness eyes orbit the enemy, wavy aura while panicked, MADNESS! text. Green. ~71%.
  - **Hexblade** `wlhx`: `P.d` copied with `nm:0` so the blade deals melee damage (`P.dmg x WLP.bd` 1.5), blasts x`WLP.hbm` .8 (and /bd). Blade hits (any `hit` while `wlBlastNow` is not set) Hex the target for `WLP.ht` 3 s: a hexed attacker deals `WLP.hk` 15% less (`hd` factor in `hit`). Dark cursed blade drawing, dashed rune ring on hexed enemies. ~75%.
- Invocations: Agonizing Blast (c, +12% blast dmg, max 4), Eldritch Spear (c, +15% blast speed, max 2), Quickened Ritual (c, 15% faster charge, max 3), Repelling Blast / Grasp of Hadar (r, push or pull `WLP.push` 260, mutually exclusive), Lance of Lethargy (r, 30% slow for 1 s), Relentless Hex (r, fire rate cap +0.5, max 2). Patron rares: Dark Blessing (Fiend, +15% heal), Fey Ward (Archfey, 40% less damage for 1.5 s after blinking, `wlWardU`), Mind Flay (Old One, +0.75 s panic), Hex Warrior (Hexblade, +25% blade), Deepening Curse (Hexblade, +5% hex weakness).
- Balance (`tests/adv.js`, yellow card match 6, N=150-250): Fiend 72, Archfey 72, Old One 71, Hexblade 75 (Hexblade sat at 79-83% until its blasts were weakened; most of its power is having a blade that hits at all). `tests/adv.js` accepts `PGJ='{"WLP":{...}}'`.

## Sorcerer (special, `sp:1`, `sc:1`)
- Dragon orbits the ball (visual, `scDragon`). One timer (`f.scT`, `SCX.cd` 1.7 s). When it hits zero he does the attack for the range at that moment (centre distance: under 200 close, over 330 long, else mid), then the timer restarts.
- Long: 3 flames in a spread (`scVolley`, `s.SF`, x1.5 dmg each). Mid: thunder shockwave (`s.SW`, hits once, x3 dmg, pushes 900). Close: green flame blade out for `SCX.bT` 3.5 s (`f.scB`), dagger style. Blade hidden and no melee or parry otherwise (`f.wHide`).
- dmg0 1.8, every hit adds 0.03. Fight sim about 44% overall.

### Sorcerer in Adventure (shop price 15 diamonds, in `ADROSTER`, `DSHOP`, picker ids)
Four epic souls (`core:1`, perk ids `sdiv`, `sstm`, `sclk`, `sdrc`, applied in `adBallApply` as `P.scDiv/scStm/scClk/scDrc`). Ball colour changes with the soul (Divine pale gold, Storm blue, Clockwork bronze; Draconic keeps the orange):
- **Divine Soul**: celestial spirit (`scSpirit`); long-range volley is ONE big guiding bolt (`SOX.dvMu` 4.8) with slight homing (`SOX.ho` 1.1) that marks vulnerability (`vln` 4 s, `vlk`). ~70%.
- **Storm Soul**: thunderbolt dragon (`scBolt`), aura, stunning shockwave, lightning blade. ~73-77%.
- **Clockwork Soul**: no dragon; two rotating clock hands that parry (`scHandSegs` in `segsOf`). The minute hand is the close-range blade (`seg` returns it; the green blade is not drawn). No shockwave (mid range fires bolts). Real global time stop every `SOX.cwC` 11 s for 3 s (`sim.cs`, `csStep`): everything except the Clockwork ball and its bolts is frozen, the ball keeps moving, bolts fire as a rotating ring (`cwN` 8, every `cwV` .4 s); each ring can hit each target once (`csRgH`). Damage dealt during the stop is banked (`csB`) and bursts when time resumes. Delinquent-style circle effect in gold. ~76%.
- **Draconic Soul**: exploding bolts; wall burns from bolts and from his own body touching a wall (`soBurn(...,nx)`, `bnMax` 12). ~76%.

## Druid (normal ball, `dr:1`) - THORNS version
- Staff does no damage. Each wall bounce grows a permanent cluster of wooden vines with green thorns (`s.VN`, `drDraw`), max `DRX.max` **20** per Druid (was 15; in Adventure `f.drMax`, Overgrowth adds 3). Thorns hit for flat 1 x `f.drDm` (Adventure only), no hit-stop; thorn damage already scales with the generic `udm`. Fight sim about 51% overall.

### Druid in Adventure (shop 10 diamonds; in `ADROSTER`, picker ids, `DSHOP`; Jester pool includes him automatically; backup `index_pre_dradv.html`)
- Knobs: `DRP` (`tests/adv.js` takes `PGJ='{"DRP":{...}}'`, with leading zeros in the JSON). Base Adventure thorn buff `DRP.bm` 1.3 (no-epic Druid ~48% yellow; very sensitive: bm 1.0 gave 26%, 1.5 gave 65%).
- Per-frame logic `drTick` (called with `drStep`), hit riders `drOnHit`, drawing `drCircleDraw`. Four circles (`core:1`, ids `dcsp dcmn dcwf dcsh`, applied in `adBallApply` id `druid`; each sets a ball colour):
  - **Spores** `dcsp`: each thorn hit adds poison stacks (1 + clusters/`DRP.spA` 6, max `spM` 6): `spD` .13 dps per stack and `spS` 2% slow per stack, 3 s since last hit. Orbiting spore dots and a halo. ~70%.
  - **Moon** `dcmn`: Wild Shape every `bC` 8 s for `bT` 6 s: bigger (+14), `bS` .85 speed, `bDr` 15% less damage taken, staff becomes claws (dmg `bD` 6 + .015 x thorn height, spin x1.8, hit cooldown .22), bear ears drawn. ~76%.
  - **Wildfire** `dcwf`: thorn hits ignite (`wD` .56 dps x height factor, 3 s) and leave a floor fire (`s.DF`, radius 42, 2.5 s, max 5) that keeps igniting. ~67%.
  - **Shepherd** `dcsh`: every 3rd cluster sprouts a walking treant sapling (`s.TR`, max 3, 7 s, hits through a proxy attacker `Object.create(owner)`, `tD` .24 + .008 x height). ~63% (bump if it feels weak).
- Universal Druid perks: Overgrowth (c, +3 clusters, max 3), Deep Roots (c, +25% height gain), Sharp Thorns (c, +12% thorn damage), Entangle (r, 0.6 s root, 3.5 s cooldown), Briar Armor (r, 3% less damage per 5 clusters). Circle rares: Virulence, Choking Spores, Rend, Primal Surge, Kindling, Scorched Earth, Heartwood, Grove (all with `sum` totals and caps).
- Stat panel shows the Wild Shape timer, saplings and Briar Armor.

## Hooks touched
`seg` and `drawW` skip when `f.wHide`; speed settle multiplies `f.hsp`; `JDYN` clears new state on Jester morph; `hit()` has the `vlk` vulnerability factor, the photo-print `pgInv` early return, the panic early return (`wlFearU`), Hexblade hex application and the hex/ward damage factors.
