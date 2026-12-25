# Ball Duel: Paladin in Adventure

Paladin costs 12 diamonds. He is in `ADROSTER`, `DSHOP` and the picker `ids`; Jester's pool and `RATE` already had him (`JDYN` clears `palSmN palSoak`). The git tag `pre-paladin-adv` marks the code before this work (local only). Knobs: `PLP`. Code: the block starting at `holyBoom`. Hooks: `hit()` (King share, Intervene shield, rage through `adK`), the `hram` swing ramp, the spin and speed settle lines (`palFrU`), `palLink` at the start of the Adventure tick, `adBallApply` id `paladin`, `adSim` (the King), `drawW`.

No-epic Paladin is about 56% in the sim (Sword without an epic: 65%), so he has no base buff.

## The four oaths (`core:1`)
Win rates: epic only, opponents with the same points, 168 fights each (about +-7 points).
- **Vengeance** `pvng` (~70%): silver and dark red, innate lifesteal removed (universal healing perks still work). Damage up to x(1+`vD`), move speed `vM` and swing speed `vS`, all by missing HP. Cannot be combined with Lay on Hands.
- **Devotion** `pdev` (~76%): smites are floor-to-ceiling pillars (`sim.PL`) that hit x`dvM` 1.2 and tick every 0.2 s for `dvT`; a direct hammer hit adds `dvH` on top. Very sensitive to the pillar width `dvW` (105 gave 92%). Smooth vector art, because pixel art is SF and Road Rager only.
- **Oathbreaker** `pbrk` (~75%): black and red sword with red lightning. Keeps the explosions, drawn as red crackling shatters (`sim.PS`). Fear aura slows by `bS`; every 3rd smite on a target causes the shared madness (`wlFearU`) for `bT`.
- **Crown** `pcrn` (~74%, `po:1`, so opponents never roll it): the King is a small golden sword ally who copies universal perks. The Paladin takes half of every hit the King takes (`palShare`; bleed and burn are not shared) and stores it. Intervene (`palGuard`, every `iC` s): when an enemy closes in on the King he leaps between them, shields both and smites for the soaked damage. If the King falls the Paladin falls too (this decides only about 1% of sim fights). If the Paladin falls first, the King fights on.

## Perks
Commons: Blessed Hammer, Radiant Smite, Zeal, Royal Armor (Crown). Rares: Divine Smite, Lay on Hands, and per oath: No Mercy, Relentless Avenger / Wide Radiance, Lingering Light, Sacred Weapon / Aura of Dread, Dreadful Oath, Cruelty / Kingsguard, Royal Edge, Righteous Wrath.

Test: `node tests/paladin.js` (expect `failures 0`).

No-epic relic fights often outlast the 90 s cap in `relic_crash.js` (8 of 40 unfinished) because he heals.
