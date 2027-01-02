# Delinquent rework: Judge, Niche Abilities, Jailbird

Status: approved by the owner on 2027-01-02, with one change: Jailbird is the strong one of the pair and Delinquent the weaker one. "My call" marks anything the owner did not decide.

## Why
Star Finger plays like a random laser and Ora Rush is only a second stand. The owner likes Star Player (goes off often) and Judge (rushes outside stopped time). Every subclass needs its own visible move that happens often and outside stopped time.

Measured before any change (Adventure epic only / with two of its rares / Subpath Battle): Star Player 76 / 72 / 59, Judge 74 / 64 / 58, Star Finger 73 / 78 / 52, Ora Rush 65 / 76 / 41. Plain Delinquent wins 61% in Fight mode.

## Goals
- Three reworked epics, each about 72-77% in the Adventure sim, also with their rares.
- Star Player, plain Delinquent and the Vampire's The World stay as they are.
- Ids `dljg`, `dlsf`, `dlor` stay, so saved runs keep loading.
- Smooth vector drawing only, no pixel art. Lines and time stops must work on both sides.

## 1. My Stand Will Be The Judge (`dljg`): the beatdown
- Every 3 normal punches (4 was too rare in tests) Star Platinum flies at the enemy and throws a storm of fists while pushing them across the arena into the wall, ending in one giant punch. This replaces the free bouncing release.
- In stopped time he stays on the enemy and keeps punching instead of bouncing. My call: his speed steps raise the punch rate, and banked blows are capped by tuning.
- My call: bosses and heavy balls are pushed less; a beatdown ends early if either side falls; a time stop that starts during one carries it over.
- Look: black outfit with dark red maroon. The judge wig goes, the plain cap stays.
- Rares: Quick Verdict (1 punch fewer, twice), Lingering Verdict (longer beatdown), Gavel (harder final punch). All three must be worth their points.

## 2. Niche Abilities (`dlsf`, was Star Finger)
- About every 4 seconds Star Platinum takes a heavy breath and sucks the enemy in. If they reach him, they eat a burst of punches.
- If the breath ends and they are still away, he swipes one long finger in a wide arc, like the Eclipse Empress flare: some damage and a short stun.
- The straight beam after a time stop is removed.
- My call: the breath pulls bosses less and never moves someone who is grabbed, frozen or untouchable. The finger visibly grows from his hand and snaps back. It cannot be parried.
- Look: the default Delinquent colours.
- Rares: Deep Breath (stronger, longer pull), Heavy Finger (harder swipe, longer stun), Double Poke (a second swipe the other way).

## 3. Jailbird (`dlor`, was Ora Rush; my call on the name: "Next Generation")
- Delinquent fights with a partner, Jailbird Delinquent, on his team. Her stand Rock Clear does the punching.
- She plays like Unarmed: each hit raises her damage and speed ceiling, then she builds back up.
- Rope attacks, taking turns (my call on the set):
  - Swing: a string to the wall, then she swings in an arc through the enemy and kicks.
  - Snare: a string catches the enemy and yanks them into Rock Clear's fists.
  - Zip: she pulls herself straight at the enemy.
- She does not move in stopped time.
- If either falls, the other rages until the end of the fight: much faster and much stronger. My call: both can rage only once, and the fight is lost only when both are down, like the Street Fighter and Road Rager partners.
- Perk power: Delinquent gets 80% of every number a perk gives, she gets 100%. My call: on/off perks work fully for both, and Delinquent-only perks that mean nothing to her are skipped.
- She carries the pair (owner): more health and much more damage than him. In this subclass his own starting health and damage are cut, so that two bodies are not worth double. His numbers are tuned down first, hers last.
- My call: opponents never roll this epic in Adventure (as with the Paladin's Crown). In Subpath Battle both sides can have it.
- Looks: Delinquent in his older part 6 colours; she has two-tone hair buns and a teal outfit; Rock Clear is pale blue with sunglasses, visibly made of string.
- Perks (my call on the list):
  - Common: Tight Knots (her damage), Hard Time (her health), Long Rope (rope attacks sooner).
  - Rare: String Trap (a rope across the arena that trips and hurts whoever crosses), Cuffed (Snare also stuns), Unravel (once per fight she turns to string instead of falling), Rock Clear Rush (Swing ends in a flurry), Family Ties (stronger rage), Mobius (string halves a big hit on either of them now and then).

## Approaches considered
- Judge: the beatdown (picked by the owner, moved here from Ora Rush) or a combo counter that lengthens barrages (still waits for the time stop).
- Finger: pull plus fallback swipe (picked) or star marks that burst (too close to Star Player's steel balls).
- Ora Rush: an ally (the owner's idea). Built on the existing partner path (`adSim`, Subpath Battle partners, the King) with a fighter definition of her own that reuses Unarmed's ramp, rather than a clone in `s.C`, because clones do not take perks.

## Left to the builder
All numbers, effect details, sounds, and the exact outfit shapes.

## Checks
compat2, allperk, deadperk, blue_count, subpath_test, subpick_test, timestop_test, a new `delinquent_test.js`, win-rate sims, screenshots of each move and outfit. Jester: new state names go into `JDYN`, and his Delinquent form is tested again. Update `DELINQUENT_NOTES.md` and `tests/README.md`.

## Order
1. Judge and Niche Abilities, live on `main` first. 2. Jailbird, live when finished.
