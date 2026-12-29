# Delinquent in Adventure (Star Platinum builds)

Delinquent is in the Adventure roster, shop (12 coins), picker, enemy pool, Jester pool and RATE grades. It has four epic subclasses (pick one) plus common and rare perks that sharpen them. Everything is tuned with the `DLP` knob object (`PGJ='{"DLP":{...}}'` in tests/adv.js).

## Base
- Body fists, time stop on a timer (`TSI` 9 s, first one at 60% of that, `TSD` 4 s), stand ghost bounces around the frozen arena banking blows, they land when time resumes at 1.5x damage (`TSM`). Normal hits make the stand faster (`f.tsh`).
- Adventure base buff `DLP.bm` = 1.2 damage.

## Star Platinum (the stand)
- A purple ball with a dark mane, gold headband and star (`spStand`, fists `spFist`, barrage `spFlurry`). He floats behind Delinquent, steps in front and punches when an enemy is close (`SPS.in`/`SPS.out`), and flies to the target for the ORA barrage after a time stop. State `f.dlS`, moved in `spTick`.
- In stopped time, Ora Rush and Judge he replaces the old flying fist (`spFly`). Ora Rush's old floating fists beside his body are gone.
- Vampire's The World (`f.tw`) uses the same code with `tw` set: a golden stand with a pointed helmet, two back tanks and a green heart. It floats behind him and only punches in stopped time and in the MUDA barrage, because it does no damage outside of those.
- The World also has a **stop sign** (`twSign`, drawn instead of the stake; looks only, because 14 px more reach was worth about 17 points of win rate) and **knives** (`TWP`, list `sim.TWK`). In stopped time the stand throws a knife at the enemy every 0.45 s with a random spread (`twThrow`); it glides a little and hangs (`twHang`), then flies straight where it points when time resumes (`twFly`). A knife deals half a stand blow, heals half of that, hits once, does not home and can be deflected. Stand Rush throws them 24% faster. Adventure sim: World 61-64% before, about 75% now; with Stand Rush + Time Skip about 69%, with Muda Muda + Za Warudo + Time Skip about 82%.
- Looks only: damage still comes from body hits and banked blows, and `spTick` uses no `Math.random`, so `tests/regress.js` output did not change.

## Epics
- **Ora Rush** (`dlor`): every stand connection throws `orN` = 2 fists, each at `orK` = 70% damage (first build was 60%, sims showed about 60% win rate, so 70%). The ORA barrage plays twice as fast to keep the same length. Hit effects trigger per fist.
- **My Stand Will Be The Judge** (`dljg`): every 2 body hits (`dlJn` counter, counted in `hit()` only for normal body hits, not banked or stand blows) Star Platinum is released for 2.4 s (`dlJ` state, stand in `dlJ.G`) and bounces around the arena and hits on contact at `jgK` = 70% damage. It is the SAME stand as in time stop: same fast, non-homing bouncing (speed `TSB+TSG*tsh`). If time stops while it is out, that same stand becomes the stop stand, its clock keeps running, and every blow it banks counts double.
- **Star Finger** (`dlsf`): replaces the "time stop movement" idea (judged the weakest of the four). At the end of every time stop, after the ORA barrage finishes, one long purple finger beam from where the stand ended (`sim.tsgEnd`) through the enemy to the wall. It hits everything on the line for `sfK` = 4x damage (`dlFinger`, beams in `sim.SFB`, drawn by `dlDraw`).
- **Star Player: The World** (`dlsp`): time stops last 2 s (`twX` -2) and come 50% sooner (`twCd` x0.5, first stop included for Delinquent), coat turns black (`dlJk`) and shirt turns white (`col`). Total time stopped is exactly the same as before (4 s per 13 s cycle becomes 2 s per 6.5 s), so on its own it is only a smaller-barrages-more-often trade. It gets a built-in `spK` = 1.3x stand blow damage so it is not strictly worse. Popup text says ZA WARUDO.

## Commons and rares
Knuckle Up (fists +12%), Stand Speed (start 2 steps faster, `P.tsh`), Longer Stop (+0.3 s), Quick Draw (8% sooner), Barrage Fury (all stand blows +15%, `dlTd`). Style perks: Extra Fist, Heavy Fists (Ora); Quick Verdict, Lingering Verdict, Gavel (Judge); Heavy Finger, Double Poke (Finger); Cool Down (Star Player, heal 4% max HP per stop end). Stack limits come from `ok` and show as cap tags automatically.

## Sim results (yellow card, 8 points, noisy +-7%)
No epic about 57%. Ora Rush ~73, Judge ~71, Star Finger ~70-78, Star Player ~75.

## Test notes
Crash test: `/tmp/allperk.js` copy with the four epics and ball delinquent (n 16, no errors). compat2 clean. foes.js clean. Screenshots checked for the beam, the Judge fist and the white coat.
