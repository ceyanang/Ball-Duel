# Subclass swarm, 26 December 2026

Status: APPROVED by the owner on 26 December 2026, with the council changes below, which win over the tables under them. Build log is at the bottom.
Four judges (Pop Culture, Fun Police, Stylist, Flash) covered all 111 subclasses of the 26 old balls plus Scallywag's missing fourth. Raw votes with full details are in `docs/subclass_swarm/`. This is the merged list. All mechanics numbers are guesses until simmed. Baseline win rates: `docs/subclass_swarm/baseline.md`.
Balance rule for every item: sim before and after, target 70-78% in the README sim, new effects do not count as hits (`mnHit`).

## Council changes (five jurors, after the owner asked for less on-the-nose comedy)
The owner likes some references but does not need all of them. Rule: cool fantasy first, a wink is fine, no quoted catchphrases on cards.
- **Speedster stays** (owner's call), One Punch is dropped. Juice inspired by The Flash: gold lightning trail and afterimages always; every 6th hit the world freezes, he laps the enemy as a lightning streak and lands one thunderclap punch. Keeps his no ramp-up rule.
- **Cut 5-0, Hammer Time.** In: Forgemaster. Hits heat the hammer until it glows white, then the next slam brands the enemy and erupts in molten shards.
- **Cut 4-1, 360 No Scope.** In: One Breath. Four seconds unhurt and he hides under a ghillie cover, the arena dims, the next shot pierces and pins the enemy to the wall.
- **Name in the Book becomes Death Sentence.** Six burning runes circle the enemy, then a spectral scythe falls. No notebook.
- **I Need More Power becomes Judgment Cut.** Same move.
- Mechanic stays, name goes back to the owner's: Phalanx, Twin Rang, Shadow Step (purple smoke, no trench coat), Kusarigama, Draconic Soul, Assault Rifle, Cripple Shot, Knight in Shining Armor, Protagonist, Prankster (no branded card).
- Mechanic stays, straighter name: Already Dead is Silent Fist, Wax On Wax Off is Crane Kick, Scary Movie is Slasher, Rolling Star is Wrecking Ball (scrap iron, not household junk), Warrior Princess is Chakram, Caped Crusader is Night Hunter, License to Snipe is Secret Agent, Strike a Pose is Cover Shot.
- Fine as pitched: Dragon Arrow, Trick Arrows, Dragoon, Fatal Frame, Bonus Stage, A New Hope, Release the Kraken, Frozen Throne, Natural 20, Apple Shot, Cupid, Blot Out the Sun, Tombstone, and everything not named here.

## Fix first
Light theme: raw `lighter` blending turns Wizard, Sorcerer and Warlock spells into white blobs. Reuse the `glowAdd` check.

## Replace (10)
| Ball | Out | In | What it does |
|---|---|---|---|
| Bow | Armor-Piercing | Dragon Arrow (Hanzo) | Every 7 s an arrow becomes two huge blue spirit dragons that spiral across the arena. |
| Bow | Ricochet | Trick Arrows (Hawkeye) | Every 3rd volley leads with a gadget arrow: explosive, net, shock. |
| Unarmed | Speedster | One Punch | Weak taps while a bored meter fills, then one serious punch. |
| Spear | Impale | Dragoon (Final Fantasy) | Leaps off screen, a shadow tracks the enemy, crashes down spear first. |
| Hammer | War Hammer | Hammer Time | "STOP!" freezes the enemy, then a shuffling double-speed hammer spin in gold pants. |
| Scythe | Withering Curse | Name in the Book (Death Note) | 6 hits write 6 letters, a clock ticks, heart attack burst. |
| Sniper | Laser Sight | 360 No Scope | Every 3rd shot is a full spin quickshot at 2x. A miss makes him dizzy. |
| Photographer | Autofocus | Fatal Frame | Ghost camera: close shots hit harder and rip out a ghost that chases the enemy. |
| Road Rager | Rushdown | Bonus Stage | A pixel car drops in; the third hit wrecks it in a blast. Pixel art. |
| Space Knight | A New Hope (keeps its name) | new mechanic | The blue ghost of his old master appears behind the enemy and pushes it into the saber. Today it is the third "enemy goes mad" subclass. |

## New (2)
| Ball | Name | What it does |
|---|---|---|
| Scallywag (4th) | Release the Kraken | Giant tentacles rise, grab the enemy and fling it at his blade. |
| Samurai (5th) | I Need More Power (Vergil) | Sheathes, vanishes, a sphere of blue cuts lands when the blade clicks home. |

## Juice
| Ball | Subclass | Upgrade |
|---|---|---|
| Sword | Icy Blade | Frozen Throne: frost armor plates that soak damage, ice helm and blade, frozen enemies shatter. |
| Sword | Critical edge | Natural 20: a gold d20 rolls, four misses in a row force a crit. |
| Sword | Knight in Shining Armor | Praise the Sun: sun shield, blocks charge the lunge. |
| Sword | Protagonist | Once per fight at low HP: golden spiky hair and aura power-up. |
| Bow | Eagle eye | Apple Shot (William Tell): split the apple on the enemy's head. |
| Bow | Split Shot | Elven Archer: quick-draw double volley, leaf trails. |
| Bow | Homing Arrows | Cupid: heart arrows, every 5th hit leaves the enemy lovestruck. |
| Bow | Deflector | Blot Out the Sun (300): every 5th parry rains arrows. |
| Unarmed | Combo Master | Already Dead: the banked combo bursts after a silent pause. |
| Unarmed | Parrying Hand | Wax On, Wax Off: every 3rd parry is a crane kick. |
| Unarmed | Pinball | Chrome ball, bumpers, launched at the enemy at full charge. |
| Spear | Phalanx | This Is Sparta: every 5th parry kicks the enemy into the wall. |
| Spear | Javelin | Treasury of Kings: spears fire out of golden portals. |
| Spear | Whirlwind | Monkey King: the staff turns giant at max stacks. |
| Boomerang | Twin Rang | Rang Bros: a helper throws the second one, X burst where they cross. |
| Boomerang | Ricochet Rang | Warrior Princess: a sparking chakram. |
| Boomerang | Homing Rang | Caped Crusader: bat rang with a lock-on ring. |
| Boomerang | Blast Rang | Kaboomerang: fuse, countdown, comic BOOM. |
| Dagger | Double Dagger | Shadow Monarch (Solo Leveling): keeps both daggers, raises shadow soldiers. |
| Dagger | Blade Blackhole | Event Horizon: an actual black hole. |
| Dagger | Bleeding Edge | Scary Movie: ghost mask, a lunge stab at max bleed. |
| Dagger | Shadow Step | Nothing Personal, Kid: trench coat and purple smoke. |
| Dagger | Fan of Knives | Knives hang in the air, turn, then fire. |
| Luchador | Piledriver | Tombstone (Undertaker): slams leave a gravestone. |
| Luchador | Dazed and Confused | Birds and stars, swirl eyes. |
| Luchador | Crowd Favorite | A real crowd, folding chair, title belt. |
| Luchador | Sumo Wrestling | Topknot and mawashi, no lucha mask. |
| Nunchuck | Movie Star | Yellow tracksuit, clapperboard, enemy in slow motion, "CUT!" |
| Nunchuck | Mace | Rolling Star (Katamari): junk sticks to it as it grows. |
| Vampire | Bat Swarm | Real bats; he dissolves into the swarm for a moment. |
| Vampire | Blood Moon | A huge red moon rises and he turns into a beast. |
| Vampire | Nosferatu | His clawed shadow creeps over and grabs the enemy. |
| Street Fighter | Focus Attack | Pixel ink armor and a counter that crumples. |
| Street Fighter | Satsui no Hado | Rage aura grows as HP drops, once per fight a black screen grab. |
| Jester | Encore | Curtains, spotlight, roses. |
| Jester | Prankster | Reverse Card, banana slip or pie in the face. |
| Jester | Joker's Gambit | Holographic joker card, misses raise the odds. |
| Samurai | Commander Samurai | Seven Samurai: straw hats, banners, cross-slash on every tag. |
| Samurai | Three Sword style | Every 8th hit dashes through with all three blades. |
| Samurai | Noble's Favors | Each fortune sends an archer volley at the start of a fight. |
| Hammer | Ground Crusher | Wrecks the walls, bricks fall on the enemy. |
| Hammer | Repairman | Hard hat, sentries upgrade to level 3. |
| Scallywag | Treasure Hunter | Cursed Gold: every 3rd treasure makes him a moonlit skeleton. |
| Scythe | Reaper's Toll | A ghost bell tolls 1, 2, 3, then a giant scythe. |
| Scythe | Kusarigama | Get Over Here: burning chain. |
| Scythe | Creeping Rot | Plague Doctor: beak mask, fog, rats. |
| Wizard | Mage Armor | Guardian Stag: a silver stag charges out when the ward breaks. |
| Wizard | Teleport | Sling Portal: spinning spark portals. |
| Sorcerer | Draconic Soul | Dracarys: the dragon strafes the arena with fire. |
| Photographer | Videographer | Found Footage: a real video camera, REC dot, jump scare. |
| Photographer | Become My Model | Strike a Pose: the enemy freezes on a magazine cover. |
| Warlock | The Great Old One | Tentacles and one giant eye behind the arena. |
| Warlock | Hexblade | Hitting a Hexed enemy fires your next burst at once. |
| Druid | Circle of Spores | Cordyceps: fungus sprouts from the enemy, it staggers. |
| Druid | Circle of the Moon | Owlbear Drop: transforms by crashing down on the enemy; loses the antlers and staff. |
| Druid | Circle of Wildfire | Phoenix: one fiery revive. |
| Space Knight | Defensive Style | High Ground: brown robe, stronger from above. |
| Space Knight | Dark Arts Control | Purple saber with lightning running back along it. |
| Sniper | Assault Rifle | Little Friend: white suit, grenade every 5 s. |
| Sniper | Cripple Shot | Shot to the Knee: shorter stun, then a limp. |
| Sniper | Spy Gear | License to Snipe: tuxedo, gun-barrel iris. |
| Delinquent | Star Player | Steel balls hang in stopped time, then land together. |
| Paladin | Oath of Vengeance | A chain of light drags the enemy to the hammer below 40% HP. |

## Keep, outfit touch-ups only
Hadou...Ken?, Sho..Ryu?, Dragon Kick, Shinku Hadouken, Akuma, World Warrior, Temptation, Joker of Crime, WTJ?, Buster Samurai, God of Thunder, Pirate Fruit, Bomber Pirate, Shinryuken, Hell Wheel, Magic Missile, Fireball, Nunchucks of Lightning, The World, Divine Soul, Storm Soul, Clockwork Soul, Photo Print, The Fiend, The Archfey, Circle of the Shepherd, Rebel Pilot, Ora Rush, My Stand Will Be The Judge, Star Finger, Devotion, Oathbreaker (lose the halo), Crown, Heavy Metal, College of Swords, College of Lore.
The 14 newer balls stay as they are.

## Split votes, settled with the picks the owner was shown
- Nunchuck, Elastic Chain: replaced by a skateboard ninja (orange mask, pizza heal).
- Bard, College of Creation: kept and juiced.

## Bonus fifth subclasses, optional
Black Flash (Unarmed), Outta Nowhere (Luchador), Holy Hand Grenade (Paladin), Ghost Ship (Scallywag), Sword in the Stone (Sword).

## Build log
Order: white blob fix, Sword, Bow, Scallywag, then the rest of the old balls a few at a time.

**Batch one, done 26 December 2026** (knobs `JZP`, functions `jz*`, tests `tests/swarm_test.js`). Win rates are README sim averages, about plus or minus 5 points.

| Ball | Subclass (id) | Before | After |
|---|---|---|---|
| All | Light glows no longer burn into white blobs on light floors (`glowAdd` guard on 13 spots) | | |
| Sword | Natural 20 (`crit`) | 44 | 68 |
| Sword | Frozen Throne (`icy`) | 59 | 66 |
| Sword | Knight in Shining Armor (`knight`) | 65 | 73 |
| Sword | Protagonist (`proto`) | 65 | 77 |
| Bow | Apple Shot (`eagle`) | 60 | 70 |
| Bow | Elven Archer (`split`) | 68 | 68 |
| Bow | Trick Arrows (`rico`) | 63 | 75 |
| Bow | Dragon Arrow (`pierce`) | 55 | 70 |
| Bow | Cupid (`homing`) | 67 | 72 |
| Bow | Blot Out the Sun (`defl`) | 64 | 70 |
| Scallywag | Cursed Gold (`sxh`) | 53 | 73 |
| Scallywag | Bomber Pirate (`sbomb`, bombs hit 35% harder, looks not touched yet) | 45 | 70 |
| Scallywag | Release the Kraken (`skrk`, new) | | 69 |

Pirate Fruit (`spf`) was fine and is untouched. Bomber Pirate still needs its outfit.

Lessons: rooting an enemy HURTS arrow builds (a still target bumps into fewer arrows), so the net tangles the weapon instead. A stunned fighter gets its speed back from `stV`, so anything that throws a stunned enemy has to set `stV` too.

**Batch two, part one, done 26 December 2026** (the owner's Speedster ask and the two council replacements).

| Ball | Subclass (id) | Before | After |
|---|---|---|---|
| Unarmed | Speedster (`speed`): gold lightning trail, every 6th hit a lap and a thunderclap | 60 | 74 |
| Hammer | Forgemaster (`wham`, replaces War Hammer) | 70 | 78 |
| Sniper | One Breath (`snls`, replaces Laser Sight) | 74 | 68 |

Hammer with no subclass is about 83 to 88 in the sim, so the ball itself is strong. That is why Forgemaster hits a third softer.

**Next:** the rest of Unarmed (Parrying Hand 55, Combo Master, Pinball), the rest of Hammer and Sniper, the Bomber Pirate outfit, then Spear, Boomerang, Dagger.

**Batch two, done 26 December 2026** (knobs `JZQ`, functions `jz2*`). Every card below also got its own outfit.

| Ball | Subclass (id) | Before | After |
|---|---|---|---|
| Unarmed | Silent Fist (`combo`) | 65 | 73 |
| Unarmed | Crane Kick (`phand`) | 55 | 65 |
| Unarmed | Pinball (`pin`), wall charge 22% to 15% | 82 | 79 |
| Hammer | Ground Crusher (`crush`), damage floor 90% to 85% | 79 | 72 |
| Hammer | Repairman (`repm`) | 74 | 73 |
| Sniper | Assault Rifle (`snar`), bullets 94% weaker, plus a grenade | 88 | 74 |
| Sniper | Cripple Shot (`sncr`), short stun then a limp | 75 | 71 |
| Sniper | Secret Agent (`snsp`) | 79 | 73 |
| Scallywag | Bomber Pirate outfit (`sbomb`) | 70 | 70 |
| Spear | Phalanx (`phalanx`), less growth, plus the kick | 67 | 67 |
| Spear | Treasury of Kings (`javelin`, was Javelin) | 50 | 69 |
| Spear | Dragoon (`impale`, replaces Impale) | 45 | 76 |
| Spear | Monkey King (`whirl`, was Whirlwind) | 80 | 73 |
| Boomerang | Twin Rang (`twin`) | 77 | 74 |
| Boomerang | Chakram (`brico`) | 67 | 69 |
| Boomerang | Night Hunter (`bhom`) | 50 | 72 |
| Boomerang | Blast Rang (`blast`) | 50 | 71 |
| Dagger | Double Dagger (`dbl`), shadow soldiers | 72 | 70 |
| Dagger | Event Horizon (`bh`) | 57 | 78 |
| Dagger | Slasher (`bedge`) | 67 | 68 |
| Dagger | Shadow Step (`sstep`) | 70 | 71 |
| Dagger | Fan of Knives (`fan`) | 69 | 73 |

Nerfed at the owner's request: Rebel Pilot (`skrp`) 95 to 78, Groundhog Day (`dvgd`) 89 to 68, Ora Rush (`dlor`) 89 to 74, Shinku (`shinku`) 87 to 76, Assault Rifle (`snar`) 88 to 74.

**Batch three, done 26 December 2026** (knobs `JZT`, functions `jz3*`).

| Ball | Subclass (id) | Before | After |
|---|---|---|---|
| Luchador | Tombstone (`pile`, was Piledriver) | 70 | 72 |
| Luchador | Dazed and Confused (`daze`) | 60 | 64 |
| Luchador | Crowd Favorite (`crowd`), heal 45% to 35% | 82 | 68 |
| Luchador | Sumo Wrestling (`sumo`) | 65 | 68 |
| Nunchuck | Lightning (`gold`), outfit only | 69 | 68 |
| Nunchuck | Movie Star (`movie`) | 74 | 80 |
| Nunchuck | Skate Ninja (`elas`, replaces Elastic Chain) | 72 | 79 |
| Nunchuck | Wrecking Ball (`nmace`, was Mace) | 73 | 71 |
| Vampire | The World (`world`), outfit only | 53 | not re-run |
| Vampire | Bat Swarm (`bats`) | 35 | 71 |
| Vampire | Blood Moon (`bmoon`) | 74 | 75 |
| Vampire | Nosferatu (`nosf`) | 49 | 72 |
| Street Fighter | Focus Attack (`focus`), every 7 s | 80 | 74 |
| Street Fighter | Satsui no Hado (`sats`), up to 2.1x | 82 | 73 |

Street Fighter outfits are pixel headbands and auras on his own grid (`jzPx`).

**Batch four, done 26 December 2026** (knobs `JZU`, functions `jz4*`).

| Ball | Subclass (id) | Before | After |
|---|---|---|---|
| Jester | Encore (`encore`) | 77 | 71 |
| Jester | Prankster (`prank`), three random gags | 69 | 62 |
| Jester | Joker's Gambit (`gamb`), misses raise the odds | 59 | 64 |
| Jester | Joker of Crime (`joc`), WTJ? (`wtj`), hats only | 64, 72 | 58, not re-run |
| Samurai | Commander (`cmd`) | 75 | 74 |
| Samurai | Three Sword style (`tri`) | 67 | 72 |
| Samurai | Buster (`bus`), outfit only | 85 | 79 |
| Samurai | Noble's Favors (`nobl`), archers | 50 | 70-76 without fortunes (fixed in batch five, see below) |
| Samurai | Judgment Cut (`jcut`), new fifth | new | 66, then damage raised 3.6x to 4x |
| Scythe | Death Sentence (`wcurse`), later replaced by Faultline (batch seven) | 47 | 71 |
| Scythe | Reaper's Toll (`rmark`) | 60 | 64 |
| Scythe | Kusarigama (`kusari`), burning chain, looks only | 77 | 69 |
| Scythe | Creeping Rot (`creep`) | 69 | 69 |
| Wizard | Mage Armor (`arm`), silver stag | 60 | 66 |
| Wizard | Teleport (`tpt`), spark portals | 58 | 68 |

Jester's hats only show in his own form (`jzJs`); forms keep their own look.

**Batch five, done 26 December 2026** (knobs `JZV`, functions `jz5*`).

| Ball | Subclass (id) | Before | After |
|---|---|---|---|
| Sorcerer | Draconic Soul (`sdrc`), the dragon strafes | 85 | 76 |
| Sorcerer | Divine, Storm, Clockwork: outfits only | 82, 85, 80 | Clockwork 74, the others not re-run |
| Photographer | Videographer (`pvid`), jump scare | 67 | 74 |
| Photographer | Become My Model (`pmod`), magazine cover | 72 | 70 |
| Photographer | Fatal Frame (`paf`, replaces Autofocus) | 69 | 69 |
| Warlock | The Great Old One (`wloo`), tentacles | 80 | 73 |
| Warlock | Hexblade (`wlhx`), instant burst | 67 | 72 |
| Druid | Circle of Spores (`dcsp`), fungus | 77 | 76 |
| Druid | Circle of the Moon (`dcmn`), owlbear drop | 85 | 78 |
| Druid | Circle of Wildfire (`dcwf`), phoenix | 75 | 67, then burn raised a little |

Bug fixed here: batch four reused the field `jzNt` (the net from Trick Arrows), so Noble's Favors could not swing his sword. Before naming a new `jz` field, grep for it.

**Batch six (last), done 26 December 2026** (knobs `JZ6`, functions `jz6*`).

| Ball | Subclass (id) | Before | After |
|---|---|---|---|
| Space Knight | Defensive Style (`skdf`), high ground | 85 | 75 |
| Space Knight | Dark Arts Control (`skdk`), saber lightning | 80 | 73-76 |
| Space Knight | A New Hope (`sknh`), the old master shoves the enemy in | 80 | 74 |
| Space Knight | Rebel Pilot (`skrp`), outfit only | 78 | 71 |
| Road Rager | Bonus Stage (`rush`, replaces Rushdown) | 72 | 72-77 |
| Road Rager | Shinryuken (`shinr`), pillar hits harder | 58 | 74 |
| Delinquent | Star Player (`dlsp`), steel balls | 75 | 77 |
| Paladin | Oath of Vengeance (`pvng`), chain of light | 57 | 69-79 |
| Bard | College of Creation (`bdcr`), paint bursts | 69 | 68 |
| Sorcerer | Storm Soul (`sstm`), aura trimmed | 82 | 74 |
| Warlock | The Fiend (`wlfi`), The Archfey (`wlaf`), trimmed | 82, 80 | 72, 74 |

Outfits only: Ora Rush 65, Judge 70, Star Finger 72, Devotion 63, Oathbreaker 75, Crown 72, Heavy Metal 67, Swords 69, Lore 69, Hell Wheel 63, Sho..Ryu? 65.

The approved list is finished. Left over, all optional: extra fifth subclasses from `docs/subclass_swarm/`; plain Hammer still sims at 83 to 88 with any core.

**Crane Kick (`phand`) follow-up, asked for by the owner:** the small orbiting hand is now a long arm with a wrapped fist that parries along its whole length (`KARM`, `kHit`, `drawHand`). About twice as many parries as before. Kick damage 3x to 2.2x to pay for it. Sim 74.

**Night Hunter (`bhom`) follow-up, 27 December 2026, asked for by the owner:** every 4th rang hit is now Lights Out (blackout, then a dropkick), paid for by cutting the rang bonus from 35% to 15%. New rares Grapple Line, Smoke Pellet and Shock Rang. Sim: 70-72 before, 76 after; with one new rare 73-77, with all three 76.

**God of Thunder (`thor`) and Speedster (`speed`) follow-up, 27 December 2026, asked for by the owner:** God of Thunder got an outfit, a lightning tether on the thrown hammer and a storm on every 3rd catch (3 bolts at 25% of max damage, a tiny jolt on the last). Thunder echo also adds 1 bolt. Sim: 72 before, 76 after; with Thunder echo and Quick throw 52 before, 68 after. Speedster moves at full Unarmed speed for half damage: 74 before, 81 after.

**Batch seven, done 28 December 2026** (knobs `JZ7`, functions `jz7*`). Original elemental looks: Emberbrand is red with a horned forge mask, Faultline is black cracked obsidian with green light.

| Ball | Subclass (id) | Win rate |
|---|---|---|
| Sword | Emberbrand (`ember`), new fifth. Burn stacks tick, the 5th ignites them all and starts a fire trail. No slow or freeze, so it stays apart from Frozen Throne. Rares: White heat, Backdraft, Scorched earth. | 74 |
| Scythe | Faultline (`wcurse`, replaces Death Sentence, which played too much like Reaper's Toll). A crack on a timer that stays open on the floor. Rares: Deep fissure, Restless earth, Aftershock. | 74 |

Faultline keeps the old ids `wcurse`, `wcdread` and `wcfog` so saved runs still load.
