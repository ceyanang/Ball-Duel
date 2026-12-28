# Boss Balls: The Sword King (design and plan)

**Why:** some fighters (Akuma, World Warrior) are clearly stronger than the rest, and that is fun. Boss Balls lean into it: fierce fighters with a whole kit of attacks. Akuma and World Warrior stay as they are; they are only the power reference.

## Rules
- A base boss is worth about 12 perk points (World Warrior level; a normal subclass is 4). Target: 75 to 80% wins in Subpath Battle.
- Bosses do not grow during a fight.
- Subpath Battle: pickable, no subpath. Not in plain Fight, Tournament, random picks or Jester's forms.
- Adventure: enemy only, no perks. Each boss round (match 5, 10, ...) has a 1 in 3 chance to be a Boss Ball, alone, and it pays one extra diamond. Rerolling opponents does not change it. A Nemesis waiting at match 5 goes first. HP and damage follow the points normal bosses gain.
- Smooth vector art, no pixels.

## The Sword King (all numbers in `SKG`)
- Every sword hit swings back, then crashes down with a shockwave and strong knockback. Flat damage (tuned to 5).
- Royal Riposte: after a parry he spins 50% faster for 1.5 s.
- Rain of Swords: 10 swords, each a quarter of the arena wide, fall one by one on random spots after a shadow warning.
- Kneel: he stops and plants his sword; 4 shockwaves bounce 3 times each and stun for 0.5 s, at most one stun per target per Kneel.
- Below 40% HP: Dark Sword King. Second sword, 6 waves. Replaces the normal boss Phase Two.

## Approaches
1. **Separate `BOSS` list (picked):** modes opt in, and the next boss is easy to add.
2. In the normal roster: leaks into random fights, Tournament, Jester and shops.
3. A Sword subclass: would be playable in Adventure.

## Plan
1. `tests/boss_test.js`: rules above as checks, fails first.
2. `BOSS`, `SKG`, `bossTick`, drawing, and the hooks in Subpath Battle.
3. Adventure card, reward, save and reload.
4. Tune with `RUNS`, screenshots, full test suite, notes, push.
