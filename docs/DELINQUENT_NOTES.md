# Delinquent in Adventure (Star Platinum builds)

Delinquent is in the Adventure roster, shop (12 coins), picker, enemy pool, Jester pool and RATE grades. It has four epic subclasses (pick one) plus common and rare perks that sharpen them. Everything is tuned with the `DLP` knob object (`PGJ='{"DLP":{...}}'` in tests/adv.js).

## Base
- Body fists, time stop on a timer (`TSI` 9 s, first one at 60% of that, `TSD` 4 s), stand ghost bounces around the frozen arena banking blows, they land when time resumes at 1.5x damage (`TSM`). Normal hits make the stand faster (`f.tsh`).
- Adventure base buff `DLP.bm` = 1.2 damage.

## Star Platinum (the stand)
- A purple ball with a dark mane, gold headband and star (`spStand`, fists `spFist`, barrage `spFlurry`). He floats behind Delinquent, steps in front and punches when an enemy is close (`SPS.in`/`SPS.out`), and flies to the target for the ORA barrage after a time stop. State `f.dlS`, moved in `spTick`.
- In stopped time and during the Judge beatdown he replaces the old flying fist (`spFly`).
- Vampire's The World (`f.tw`) uses the same code with `tw` set: a golden stand with a pointed helmet, two back tanks and a green heart. It floats behind him and only punches in stopped time and in the MUDA barrage, because it does no damage outside of those.
- The World also has a **stop sign** (`twSign`, drawn instead of the stake; looks only, because 14 px more reach was worth about 17 points of win rate) and **knives** (`TWP`, list `sim.TWK`). In stopped time the stand throws a knife at the enemy every 0.45 s with a random spread (`twThrow`); it glides a little and hangs (`twHang`), then flies straight where it points when time resumes (`twFly`). A knife deals half a stand blow, heals half of that, hits once, does not home and can be deflected. Stand Rush throws them 24% faster. Adventure sim: World 61-64% before, about 75% now; with Stand Rush + Time Skip about 69%, with Muda Muda + Za Warudo + Time Skip about 82%.
- Looks only: damage still comes from body hits and banked blows, and `spTick` uses no `Math.random`, so `tests/regress.js` output did not change.

## Epics
- **Next Generation** (`dlor`, was Ora Rush; `po:1`, so Adventure opponents never roll it): an ally, Jailbird Delinquent (`JBD`, flag `f.jb`, links `jbO` / `jbK`, knobs `JBP`), built by `jbMate` in `adSim` and `sbSim`. She is the strong one of the pair (owner's wish): he starts with 60% health (`oh`) and 55% damage (`od`). She is an Unarmed def, so she ramps up. Rope attacks take turns in `jbStep` (Swing along `jbArc`, Snare, Zip) and count her damage ceiling `dmgMax`. He keeps 80% of every perk number (`dlWash`), she gets 100% (`jbSet`, plus Knuckle Up); on/off perks count fully for both. When one falls the other rages (`jbRage`) for the rest of the fight. She does not move in stopped time because only `tsStep` runs then. Her stand Rock Clear is `rcStand` (stand style 2 in `spStand`, `spFist`, `spFlurry`). Both deal 80% damage in Subpath Battle (`sb`).
- **My Stand Will Be The Judge** (`dljg`): every `jgH` = 3 punches, `dlJudge` starts the beatdown `f.dlJ` (stand in `dlJ.G`, run by `dlBeat`): he flies over, pushes the enemy to the wall under a storm of fists and ends with one giant punch. In stopped time he stays on the enemy and banks a blow every `jgB` s. A beatdown that is cut by a time stop goes on afterwards; a stun on Delinquent ends it. Black and maroon outfit.
- **Niche Abilities** (`dlsf`, was Star Finger): `dlNiche`, state `f.dlN`. Every 4 s a heavy breath pulls the enemy in (`p` 0) for a burst of punches (`p` 1); if they are not there in `nbT` s he swipes a long finger around (`p` 2), which hurts and stuns. The time stop barrage does 60% damage here (`nsB`). Bosses are pushed, pulled and stunned at 45% (`bs`). Default colours.
- **Star Player: The World** (`dlsp`): time stops last 2 s (`twX` -2) and come 50% sooner (`twCd` x0.5, first stop included for Delinquent), coat turns black (`dlJk`) and shirt turns white (`col`). Total time stopped is exactly the same as before (4 s per 13 s cycle becomes 2 s per 6.5 s), so on its own it is only a smaller-barrages-more-often trade. It gets a built-in `spK` = 1.3x stand blow damage so it is not strictly worse. Popup text says ZA WARUDO.

## Commons and rares
Knuckle Up (fists +12%), Stand Speed (start 2 steps faster, `P.tsh`), Longer Stop (+0.3 s), Quick Draw (8% sooner), Barrage Fury (all stand blows +15%, `dlTd`). Style perks: Tight Knots, Hard Time, Long Rope, Rock Clear Rush, String Trap, Cuffed, Unravel, Family Ties, Mobius (Next Generation); Quick Verdict, Lingering Verdict, Gavel (Judge); Heavy Finger, Deep Breath, Double Poke (Niche Abilities); Cool Down (Star Player, heal 4% max HP per stop end). Stack limits come from `ok` and show as cap tags automatically.

## Sim results (yellow card, 8 points, noisy +-7%)
After the rework (January 2027, `sword_test.js adv`, several seeds): Judge ~76, Niche Abilities ~73, Next Generation ~77, Star Player ~76. With two of their own rares: Judge 70-79, Niche Abilities 63-79, Next Generation 58-79 (Mobius + Family Ties is the weak pair). Each rare raises the enemy budget, so a rare that only adds 5% damage loses fights. Subpath Battle: Next Generation ~59, the others 52-58.

## Test notes
Crash test: `/tmp/allperk.js` copy with the four epics and ball delinquent (n 16, no errors). compat2 clean. foes.js clean. Screenshots checked for the beam, the Judge fist and the white coat.
