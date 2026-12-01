# Ball Duel: relic system notes

Added in the relics build (patch applied to the pre-relic file, backup `index_pre_relics.html`). All relic code sits in one block just before `adSave()` (search `/* ---------- relics ---------- */`).

Note: the shared loadout change in `RELICS_AUTOEQUIP_NOTES.md` supersedes the "loadouts are per ball" lines below.

## Rules (as the user designed them)
- Every ball has 4 relic slots: weapon (w), armor (a), helmet (h), trinket (t). Relics do nothing visually. Loadouts are per ball, from one shared bag; a relic is equipped on one ball at a time (`AD.load[ballId] = {w,a,h,t}` of relic uids).
- Rarities common / rare / epic / legendary. Each boss you beat drops one relic; rarer the further you go (`BOSSDROP`, by how many bosses beaten this run: 1st boss never epic, 6th boss 30% legendary).
- Relics can only be picked on the Relics screen (select screen), never during a run. Applying happens in `adRelicStart(id)` from `adStartRun`.
- Wear: a relic is safe for its first worn run, then after run 2 it has a 50% chance to break, run 3 75%, run 4 100% (`rChance`). Rarity adds safe runs (`RBON`: c 0, r 1, e 2, l 3), set pieces +1, each reinforce +1 (max 3).
- Fix A: relics only wear if you beat at least one boss that run. Fix B: dying AT a boss (a real defeat, not a forfeit) gives a consolation common. Fix C: a broken relic stays in the bag as BROKEN and pays dust equal to its perk cost (c1 r2 e4 l8).
- Dust: reroll the latest boss drop (3), reinforce a relic (2 x perk cost, max 3 times).
- Diamond shop: repair a worn or broken relic (resets wear): common 1, rare 2, epic 4, legendary 6 diamonds (`RFIX`).
- Coin shop: relic caches, one random relic each: Relic cache 250 (mostly common), Fine cache 600, Royal cache 1500 (never common) (`RCACHE`).
- Sets (3, four pieces each, bonus at 2 and 4 pieces): Ironclad (rare pieces), Stormcaller (epic), Crown of Ages (legendary). Bonuses are built from existing mechanics (hp, damage, Bloodrush `bsk`, Rally, regen, lifesteal, Second wind `wind`).
- Trinkets mostly change the run: free perk rerolls (`R.frr`, spent before bought rerolls), score bonus (`R.rsc`), random common perks at start (`R.rsp`), revive once per fight (`p.wind`).
- Second chance (shop revive) undoes the wear and consolation of the death it cancels (`adWearUndo`, snapshot taken in `adRelicWear`).

## Screens
- Flow: pick a ball on the Adventure select screen, tap "Choose relics and start as X", which opens the Equipped / Backpack screen (`adRelicScreen(B,'loadout')`, phase `loadout`). Its Start run button calls `adStartRun`. The select screen Relics button opens the same screen in manage mode (phase `relics`, with prev/next ball buttons). Both have a Shop button (the shop returns to the screen you came from).
- Layout copies an inventory menu: left panel Equipped (ball, 4 slots, stat sheet from `adRelicStats`, set progress), right panel Backpack (details card on top, then a grid of every relic). Owned relics are coloured by rarity with a durability dot (green safe next run, orange risky, red broken) and a check mark if equipped on this ball; relics you have not found yet are greyed and tappable. Tapping a slot filters the grid to that slot (tap again for all). Equip, Unequip, Reinforce and Scrap live on the details card. Icons come from `RICON`.

## Scaling
- Relic effects mutate the run perk state `AD.p` like perks do. `AD.p.rp` is only a display total of relic points (`RV` by rarity c1 r2 e3 l5, `v` overrides, plus set bonus `v`).
- Opponent perk points per match (`ADT.rate`): green 1.5, yellow 2, red 3. (The pre-relic game was 1.5 / 2 / 3; the relics build raised red to 4, and the user lowered red back to 3 because red enemies scaled too fast.) Otherwise opponents keep the original scaling. Relic points never add to any opponent budget (cards, bosses, team fights, rival duel, Satsui fate fight). The user wants relics to make later runs easier and easier, so they are pure player power. (An earlier build copied 30/50/70/90% of relic points onto opponents; that was removed.)
- Depth ramp (`adDepth`, `RAMP`=.04) is the only relic-era change to opponents: after match 10 every card gets damage x(1 + 0.04 x (matches cleared - 9)) and HP bonus 80% of that, for every player whether or not they use relics. Applied in `adCards` via `adRampC`. Set `RAMP=0` to switch it off.
- `adProto` (Protagonist) skips `rp` so relic points are not multiplied.

## Save format
`bd_adv_v1` gained `rel` (array of `{u,id,age,rf,bk}`), `load`, `dust`, `rid`. Unknown relic ids are dropped on load. The in-run save (`bd_adv_run_v1`) keeps `AD.run.relics` (uids worn this run), `frr`, `rsc`, `bossN`, `last`, `drops`.
The Reset shop button does NOT touch relics.

Red-only bot (Sword, first epic, always picks red cards, 60 runs, no relics): red rate 4 mean 1.6 wins, reach match 5/10/15 13/2/0%; red rate 3 mean 2.5 wins, reach 13/3/2%.
Older numbers (rates g1.5 y2 r4, yellow cards, Sword, 60 runs): no relics mean 6.0 wins, reach 5/10/15 40/23/7%; eeee mean 21.2, reach 5/10/15/20 87/83/60/48%. Campaign 24x10: mean wins 5.9 on run 1 rising to about 25.8 on run 10, reach match 10 17% to 83%.

## Balance numbers (bot sims, Sword, yellow cards, 40-60 runs each, noisy; opponents do NOT copy relic points)
Fixed fresh loadout, runs reaching match 5 / 10 / 15 / 20: none 33/13/3/3%, rrrr 65/48/28/15%, eeee 75/63/50/40%, llll 85/75/63/48% (30% of llll runs hit the 40-win cap in the sim). Deaths still cluster on boss rounds.
Campaign (24 campaigns x 10 runs, bot equips best, buys caches, repairs): relic points rise from 0 to about 11.5 by run 10; mean wins about 6 on run 1 to about 17-19 on runs 7-10 (no-relic baseline stays about 7); reach match 10 goes 29% to 79%, match 15 8% to 50%. Relics make runs easier and easier, as designed; the depth ramp is the only brake.
Known soft spots: relics almost never break in the sim (about 0.15 per run) because wear needs a boss kill and rarity/set bonuses add safe runs, so the bag fills with spares (about 30 by run 10); a full epic or legendary loadout trivialises matches 1-15.
Levers if it is too easy: `RAMP`, relic numbers in `RLC`, `BOSSDROP` odds, `RCACHE` prices, `RBON` safe runs, or the break table `rChance`.

## Open items
- Tune knobs: `RV`, `RCOPY`, `RAMP`, `BOSSDROP`, `RCACHE` prices, relic numbers in `RLC`.
- Per-ball relics (ball-specific effects) were not added; all relics are universal.
- The Ball Duel artifact for this project was "Ball Duel (Relics build 2)"; updates went there and into the project file `ball-duel.html`.

## Relic icons
Relics are drawn as smooth vector SVG (not emoji, not pixel art): `RSVG` in relics_data.js (source in tests/relics_icons.js), one 32x32 drawing per relic id, empty-slot silhouettes in `RSLI`. `rEl(d,size)` and `rSlotEl(slot,size)` return a span with the svg. Test with `node gallery.js` (writes /tmp/gallery.png). Stat rows, shop messages, the repair rows and the over-screen log still use emoji text.
Each tile in the backpack grid has a slot badge at the bottom-left (`rBadge`: sword, armor, helmet, ring); the equipped check mark is bottom-right and the durability dot top-right.
