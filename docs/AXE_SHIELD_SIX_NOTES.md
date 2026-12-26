# Axe, Shield and Six Paths Shinobi in Adventure

All three are in `ADROSTER`, `DSHOP` (5, 5 and 12 diamonds), Jester's pool and `RATE`. Numbers live in `AXP` (Axe), `GDP` (Shield) and `SXP` (Six Paths), each at the top of its own block right before the Sniper builds (`ae*`, `gd*` and `sx*` functions). A comment next to each says what every knob does. Outside Adventure all three are unchanged (`regress.js` output is identical). The vote is in `SWARM_VOTES.md`.

## Axe
Path damage is flat, in base axe hits: it never builds combo and is never multiplied by one. The three combo paths give 3.5 s more combo time (`cT`); without it they fired less than once per fight.
- **Headless Horseman** (`axhh`): at combo 3 the pumpkin head (`sim.PMK`) hunts for 4 s. The combo cannot drop until it is back.
- **Rip and Tear** (`axrt`): at combo 3 the next hit latches on for 1 s, then kicks the enemy away. Half damage taken meanwhile, 3.5 s cooldown.
- **Lumberjack** (`axlj`): every 3rd hit drops a tree (`sim.TRE`). It turns after the enemy for most of the fall; without that it missed half the time.
- **Guillotine** (`axgu`): at combo 4 a blade (`sim.GLT`) hits for 3.5x the combo damage, capped at 50 (`gM`), and the combo resets. Base damage grows 1.5 per combo hit (0.75 for a dropped combo).

## Shield
- **Super Soldier** (`shcp`): every 4 s the shield flies (`sim.CSH`), aims at the enemy after each wall, then returns. He cannot block while it is out.
- **Turtle** (`shtu`): a second shield on his back (`segsOf` returns both), and a 1.6 s shell spin every 5 s: 2.4x speed, 25% less damage taken, projectiles bounce off.
- **You Shall Not Pass** (`shgw`): every 6 s a STILL wall of light (`sim.WLL`) for 3 s. Enemies and their projectiles bounce off; a parry adds 0.5 s.
- **Riot Cop** (`shrl`): bashes, parries, returned projectiles and time add stars. At 5 a MARCHING line of cops (`sim.RIO`) crushes the enemy into the far wall, with one gap to slip through.

## Six Paths
Path damage is a share of his Rasengan, so it grows with the fight. Each path is its own character with its own weapon and special (`sxDef` swaps the weapon). Only the plain Shinobi and Giant Rasengan keep the staff, the black orbs and the Rasengan; `sxNb` on the def hides the orbs and the back staff.
- **Eight Gates** (`spei`): bare handed like Unarmed (punches wind up, no weapon, no parry). Clones are flying fists (`sxFist`), the Rasengan is a charged kick (`sxLeg`). 5% speed and 6% damage per gate. At 8 the next kick is a red dragon for 4x damage that costs 5% max HP. `sxLook` changes skin and hair with the gates, `sxCrack` draws one crack per gate. A hit grows the kick by half (`gP`), because he lands far more hits than a staff; without that and the lower gate damage he won 88%.
- **Spirit Armor** (`spsu`): katana, Chidori (`sxChid`) and a team of three clones (`extaka0` to `extaka2`, looks only). The armor soaks 14 damage plus 0.8 per hit landed, swings a sword every 1.4 s, forms again 8 s after it breaks.
- **Giant Rasengan** (`spgr`): starts with 3 clones; each one spent makes the Rasengan 45% bigger and 70% stronger. Each hit earns 2 back.
- **Six Paths of Pain** (`sppa`): kunai, no Rasengan. Starts with 3 bodies (missiles, rhino, one that eats a hit). Almighty Push comes on the timer and waits until all three are out. One hit brings all of them back.

## Sim results (`sword_test.js adv` setup, 216 fights each, +-6%)
| Build | Path alone | With two of its rares |
|---|---|---|
| Axe, no path | 56 | |
| Headless Horseman | 71 | 71 (Prize Pumpkin + Long Candle) |
| Rip and Tear | 65 (74 on other seeds) | 72 (Carbide Teeth + Full Tank) |
| Lumberjack | 74 | 68 (Old Growth + Log Jam) |
| Guillotine | 70 | 66 (Heavy Blade + Cheering Crowd) |
| Shield, no path | 61 | |
| Super Soldier | 77 | 74 (Vibranium + Ricochet) |
| Turtle | 72 | 70 |
| You Shall Not Pass | 74 | 74 (Secret Fire + Hold the Bridge) |
| Riot Cop | 72 | 74 (Backup + Close Ranks) |
| Six Paths, no path | 65 | |
| Eight Gates | 71 | 74 (Hidden Lotus + Power of Youth) |
| Spirit Armor | 76 | 71 (Ancient Plates + Blade of Spirits) |
| Giant Rasengan | 73 | 67 (Bigger is Better + Sage Mode) |
| Six Paths of Pain | 76 | 79 (Black Rods + World Shaker) |

Tests: `node tests/axe_shield_six_test.js` (expect `failures 0`).
