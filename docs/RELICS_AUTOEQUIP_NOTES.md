# Relics: shared loadout and Auto equip (supersedes the "loadouts are per ball" lines in RELICS_NOTES.md)

## Shared loadout
- There is now ONE loadout of 4 slots for every ball: `AD.load = {all:{w,a,h,t}}` (relic uids). `adLoadout(id)`, `adEquip(id,x)`, `adUnequip(id,s)` and `adWhere(u)` keep their old signatures but ignore the ball id. The prev/next ball buttons on the Relics screen only change which ball the stat sheet is previewed on.
- Old saves with per-ball loadouts are merged on load: for each slot the first relic found across balls wins.
- Admin Reset relics clears `AD.load` as before.

## Auto equip (button on the Relics and loadout screens)
`adAutoEquip()` tries every combination of unbroken relics (per slot: the 6 strongest plus every set piece, at most a few thousand combos, about 25 ms for a full bag) and keeps the highest `adRelPower(L)`.
`adRelPower` applies the real relic and set effects to a fresh perk state, then scores damage x effective HP: HP with hp/hpk and damage reduction, revive x1.3, regen, rally, thorns; damage with lifesteal, Bloodrush, finisher, low HP rage, grow, size, move; small bonus for free rerolls, start perks and score. Each relic about to break loses up to 6% (`1 - .06 * rNext`). It is not relic points: points undervalue Ironclad and Stormcaller sets.

## Calibration sims (`tests/relsim.js`, Sword + Critical edge + 8 points at match 14, average of green/yellow/red win rate, N=60, noisy +-7%)
none 2%, 4 rare 12%, 4 epic 52%, 4 legendary 48%, Ironclad 4/4 38%, Stormcaller 4/4 38%, Crown of Ages 4/4 65%, 2 Ironclad + epic + legendary 45%.
So only Crown of Ages beats a full set of random legendaries; Ironclad and Stormcaller beat same-rarity random relics by a lot (38 vs 12 for rares) but not legendaries. The auto equip power score orders them the same way (none 1.0, rares 1.6, Ironclad 2.6, epics 3.0, mixed 3.2, Stormcaller 3.8, legends 4.1, Crown 6.5).
