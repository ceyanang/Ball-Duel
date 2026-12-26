# THE FLASH DEMON: is it cool, is it animated?
Scale: 0 = nothing drawn / popup only, 1 = a spark or tint, 2 = one small static prop or stock FX, 3 = decent, 4 = strong, 5 = the bar (chainsaw, ghost warrior, light wall).
Judged from the draw code plus the light-theme sheets. The sheets sample 5 instants, so short effects were scored from code. "0" HP and the two NaN gradient errors in the sheets look like harness artifacts (it sets card.m={}), not proven game bugs. World Warrior and Akuma rows in the sheet render as plain SF, so they were scored from code only.

## Subclasses
sword/crit | 4 | gold X-slash, shockwave ring, hit-freeze, sparks (critDraw 1519) but nothing between crits | glint that runs up the blade on idle; critDraw uses live shadowBlur (1525), swap for glowBar
sword/knight | 3 | back shield, charging gold ring, brace, lunge | full plate look, shield slam cone on the lunge, helmet shine; replace live shadowBlur at 1568/1574 with cached glow()
sword/proto | 3 | glowing gold and cyan blade, no trigger moment | wind-blown cape (lzCape), glowing sword trail on swings, light pillar on the match start
sword/icy | 2 | enemy gets orbiting shards and a spike burst on freeze; the SWORD AND SWORDSMAN ARE TOTALLY UNCHANGED | jagged ice blade with drifting mist, frost armor plates growing on the helm and shoulders per stack, frost-crack floor on freeze, ice SHATTER into shards when it breaks
bow/eagle | 2 | stock crit FX, arrows look normal | golden eagle feathers on crit arrows, crosshair locks on the enemy, eagle silhouette swoops on the crit
bow/split | 1 | just more of the same arrows | one arrow visibly bursts into three with a flash and a fan of light trails
bow/rico | 1 | a "ting" sound, no wall flash | spark ring and dent on the wall, arrow turns neon with a bending trail after the bounce
bow/pierce | 0 | nothing at all is drawn | drill-tip arrows with a spiral air cone; shred burst when one passes through a weapon
bow/homing | 1 | arrows curve, look identical | glowing magic arrows with curved ribbon trails and a target reticle on the enemy
bow/defl | 0 | nothing beyond the normal parry spark | parried weapon spits out a glowing arrow that flies into a visible quiver on the back
unarmed/combo | 2 | big COMBO text and a bar | fists catch fire by combo tier (use punchFx plus flame), screen kick and starburst every 5th hit
unarmed/speed | 0 | nothing, it is only a number | speed-line streaks and colored afterimages (s.G ghosts), dust kick on turns
unarmed/phand | 2 | small purple fist orbiting | the hand slaps with a swing arc and smear; parry charges a glowing punch that lands with a shockwave
unarmed/pin | 1 | small orange dots and sparks | chrome ball shine, wall bumpers light up and flash on each bounce, comet trail that heats up per charge
spear/phalanx | 0 | nothing, the spear is just longer | a row of ghost spartan shields and spears flashes on each parry, spear gains bronze rings per stack
spear/javelin | 1 | launch is a STOCK ARROW (adJav pushes s.A), the spearhead never leaves | real spinning javelin with a gold trail, windup lean, sticks in the wall and quivers, bare shaft until it regrows
spear/impale | 1 | 8 yellow sparks | spearhead stays stuck THROUGH the enemy for 0.7s with a pinned shake, then a yank-out burst
spear/whirl | 0 | nothing drawn at all | wind rings behind the spear that thicken per stack, full tornado funnel at the cap
boomerang/twin | 1 | two plain boomerangs | second one in a contrasting color, crossing X trails, spin blur discs
boomerang/brico | 1 | "ting" only | wall spark ring, the rang glows hotter and leaves a bent streak after the bounce
boomerang/bhom | 1 | curves, looks identical | glowing curved ribbon trail and a lock-on reticle
boomerang/blast | 2 | flat orange see-through disc and sparks | lit fuse while it flies, blinking red while parked, real fireball with smoke ring and scorch mark
dagger/dbl | 2 | second dagger, no motion | crossing slash arcs whenever both blades connect
dagger/bh | 1 | "BLACKHOLE!" text plus a force ring (forcePull) | an ACTUAL black hole: dark disc, spinning accretion ring, dust spiraling in, implosion pop, purple blades for the 1.5s buff
dagger/bedge | 1 | 2 red sparks now and then | red serrated blade, slash cuts that stay on the enemy per stack, drips and a floor blood trail
dagger/sstep | 2 | one faded ghost, sparks, small text | dissolve into smoke, a shadow streak to the target, eyes glint, wide purple backstab slash
dagger/fan | 1 | five thin knives, no windup | cloak flares open, knives spin out with silver streaks and stick in the walls
luchador/pile | 1 | normal slam FX | impact crater with cracks, dust ring and flying ropes; upside-down drop pose
luchador/daze | 1 | 14 sparks and "DAZED!" | cartoon stars and birds circling the enemy, swirly eyes, wobble
luchador/crowd | 1 | text only for a crowd going wild | silhouetted crowd pops up along the floor doing the wave, camera flashes, confetti, roses
luchador/sumo | 3 | lunge ghosts and a big palm (5380) | add salt throw windup, palm shockwave and handprint left on the enemy
nunchuck/gold | 4 | gold stick, live lightning chain, stun ring | small ground arcs on hit; otherwise fine
nunchuck/movie | 1 | only the COMBO text | spotlight follows him, film-strip frame, kung fu afterimages of the stick, "CUT!" clapper on a big combo
nunchuck/elas | 2 | pink band | stretch and snap: band thins, whips back with a crack ring
nunchuck/nmace | 3 | spiked ball that visibly grows | floor cracks and dust once it is huge, iron trail
vampire/world | 4 | gold time stop tint, stand, MUDA rush | fine; a clock face on the freeze would finish it
vampire/bats | 1 | THE BATS ARE PLAIN DARK CIRCLES WITH HP NUMBERS plus one emoji | real vector bats with flapping wings and red eyes, bite flash, burst from the cape in a swarm
vampire/bmoon | 1 | "BLOOD MOON" text, then nothing for the rest of the fight | red moon rises behind the arena, red tint, blood aura and red slash trails while active
vampire/nosf | 0 | nothing drawn | blood orbs fly from the enemy into him, longer shadow with claws that grows with max HP
sf/dkick | 2 | orange pixel ghosts and text | flaming pixel leg and dragon head trail, wall impact
sf/shinku | 5 | huge layered pixel beam with core orb | fine
sf/ken | 3 | partner and TAG text | pixel dash streak on the swap and a double fist-bump burst
sf/focus | 0 | THE ARMOUR HAS NO DRAW CODE; only sparks and FOCUS! when it is spent | SF4 ink-splash: black pixel ink aura while armed, cracked-glass flash on absorb
sf/sats | 0 | nothing at all shows the rage | purple-black pixel flames that grow as HP drops, red eye glow, kanji flash near death
sf/tempt | 0 | no fight visual | red pixel veins and flickers that grow with Satsui; purple-tinted Hadouken
sf/denjin | 4 | crackling pixel aura, electric Hadouken, giant aura fist (code) | fine
sf/akuma | 5 | black flame aura, purple orbs, purple pillar (code) | fine
jester/joc | 3 | pink glitter bomb and big text | throws playing cards, painted smile left in the smoke
jester/encore | 1 | text only | red curtains sweep shut and open over him, spotlight, confetti
jester/prank | 1 | "PRANKED!" text | banana peel, pie in the face, boxing glove on a spring
jester/wtj | 2 | the morphs carry it | slot-machine reel or glitch swirl on every swap
jester/gamb | 3 | gold tinted form and gold text | dice or card flip windup, falling coins, sparkle trail
samurai/tri | 3 | three real blades, green body | three-line slash arc on a triple hit, dark aura with a demon face on big hits (Asura)
samurai/bus | 3 | huge sword, gauge; the 3s spin is only 3 yellow sparks at a time | spin must be a wide blade tornado with golden smear arcs and an Omnislash finish
samurai/cmd | 3 | two helpers and TAG text | war banner on the back, command fan, dash lines on the swap
samurai/nobl | 0 | nothing in the fight | gold kabuto trim, orbiting fortune cards, card reveal flash
hammer/thor | 4 | golden Mjolnir throw, lightning bolt strike on hit | charge arcs before the throw, catch flash
hammer/wham | 1 | just a bigger head | motion smear, dust and floor crack on every hit
hammer/crush | 3 | wall spikes on all sides | crack web at the bounce point and a rolling shockwave along the walls; spikes read as metal, not ground
hammer/repm | 2 | spikes and a cannon | hammer taps build the cannon from flying planks and bolts, wrench sparks, blueprint outline
scallywag/spf | 4 | straw hat, stretchy punch | speed rings on the fist and a snap-back recoil
scallywag/sxh | 1 | two flat font letter X marks | treasure map trail of dashes between the X pair, chest pops open with a coin fountain
scallywag/sbomb | 2 | red letter X, then a big X beam blast | the X becomes a fused bomb with a skull; blast leaves smoke and a burning X on the floor
scythe/wcurse | 1 | same dashed ring as the base ball | ghost hands drag at the enemy, body greys out and wilts as weaken grows
scythe/rmark | 1 | "REAP!" text and a damage number | giant spectral reaper scythe sweeps through the enemy and pulls a wisp of soul out; skull pips count 1-4
scythe/kusari | 3 | chain ball whip, yank, stun | taut chain shake and a slash arc as they arrive
scythe/creep | 1 | 3 green sparks | rot patches spread over the ball, flies buzz, bubbles drip to the floor
roadrager/ryu | 3 | partner and TAG | same swap streak as Hadou...Ken
roadrager/shinr | 5 | flame cloak and floor-to-ceiling fire pillar | fine
roadrager/hellw | 4 | fist, tumbling fire wheel, SLAM with meters | scorch line along the path
roadrager/rush | 1 | only movement, no tell | pixel dust, red afterimages and a speed-line dash
wizard/msl | 4 | pink and cyan ribbon homing missiles | fine; trails wash out on the light theme (additive, 5726)
wizard/fbl | 3 | fireball, trail, burst | WHITE BLOBS on the light theme (additive fire); draw it source-over there
wizard/arm | 1 | thin ring around the ball (maDraw 1337) | rotating rune hexagons, ripples where hit, glass shatter on break
wizard/tpt | 3 | blast at the old spot, sparks | portal ring with runes at both ends; blast glow is a white blob on light theme
sorcerer/sdiv | 4 | celestial spirit with wings, guiding bolt | blade is still plain green, make it gold; add a halo
sorcerer/sstm | 2 on light, 4 on dark | aura and THUNDERBOLT VANISH INTO A WHITE DISC on the light theme (3841, 3894 use 'lighter') | gate additive on glowAdd, darker blue outline, storm cloud
sorcerer/sclk | 4 | clock ring, two hands, time stop | roman numerals and gears during the stop
sorcerer/sdrc | 3 | dragon, explosions, burning wall spots | burn spots are white circles on the light theme; dragon roar cone on explosion
photographer/pvid | 3 | REC frame that turns red | scanlines, timecode and film-roll spin on level up
photographer/pprt | 4 | black and white living polaroids | shake-to-develop fade
photographer/pmod | 1 | nothing distinct, only a slow | runway spotlight, sparkles, frozen pose with a magazine cover frame
photographer/paf | 1 | frame follows, looks the same | dashed tracking line, bracket snap and pulsing lock beeps
warlock/wlfi | 3 | hellfire red blasts, blood sparks | burning contract scroll on cast, demon wings flicker, soul stream on heal
warlock/wlaf | 3 | blink with petals; blasts nearly invisible on the light theme | butterfly wings, mushroom ring at the exit point
warlock/wloo | 4 | madness eyes ring the enemy, panic | tentacle rises on MADNESS!
warlock/wlhx | 3 | cursed blade, hex ring | rune sigil spins under the hexed enemy, purple slash arcs
druid/dcsp | 2 | small green tint and sparks | mushrooms on the thorns, drifting spore clouds that thicken per stack
druid/dcmn | 2 | brown ball with ears KEEPS ANTLERS AND STAFF, claws not visible | full bear head, claw swipe marks, moon rises on the change, roar ring
druid/dcwf | 4 | burning enemy and fire patches | thorns themselves should burn
druid/dcsh | 4 | walking saplings that whack | fine
spaceknight/skdf | 3 | blue saber, shield ring | spinning saber wheel blur, deflect flash
spaceknight/skdk | 3 | purple saber, pull | purple force lightning and reaching hand; it uses the wrong blue ring when pushing
spaceknight/sknh | 3 | push ring, madness effect | sky full of stars and a green ghost mentor behind him on each push
spaceknight/skrp | 3 | pistol, bursts, color | holster flip, bright bolts with muzzle flash, small X-wing flyby
delinquent/dlor | 4 | second stand, ORA storm | fine
delinquent/dljg | 4 | fist stand bouncing with trail | courtroom gavel flash on release (reference is the line, so optional)
delinquent/dlsf | 3 | long finger beam | add a pinpoint windup glint and a hole-through ring
delinquent/dlsp | 3 | black and white coat, more stops | cap and coat detail, white flash with clock face
sniper/snar | 3 | rifle, tracers, muzzle sparks | ejected shells, recoil shake, barrel glow
sniper/snls | 3 | animated red aiming beam | reticle closes in on the enemy while hot
sniper/sncr | 2 | stun ring only | slow-mo tracer, kneecap crack burst, red bandage and limp
sniper/snsp | 3 | grapple line then shot | goggles glow, smoke bomb, cable zip streaks
paladin/pvng | 3 | dark red aura and motes that grow as HP drops | burning wings of vengeance under half HP, red hammer trail
paladin/pdev | 5 | pillar of light with helix and glow | fine
paladin/pbrk | 5 | fear aura, red lightning sword, shattered ground | fine (swap the holy halo for a broken one)
paladin/pcrn | 4 | crowned king, link line, leap shield | fine
bard/bdhm | 5 | spiky hair, V guitar, speakers, jagged waves | fine
bard/bdcr | 4 | blue ghost copies | note swirl as the copy forms
bard/bdsw | 4 | rapier lunge with a long ghost trail | thin silver slash line at the end
bard/bdlo | 3 | flames, lightning or heal per chord | open spellbook shows which spell is next

## The 15 dullest, ranked
1. sf/focus: invisible armour, no draw code
2. sf/sats: the whole fantasy is rage and nothing is drawn
3. bow/pierce: nothing drawn
4. bow/defl: nothing drawn
5. spear/whirl: a whirlwind with no wind
6. spear/phalanx: nothing drawn
7. unarmed/speed: only a number
8. vampire/nosf: only a number
9. samurai/nobl: a card perk, no fight presence
10. vampire/bats: bats are circles
11. vampire/bmoon: text, no moon
12. dagger/bh: a black hole with no black hole
13. scythe/rmark: text and a number
14. spear/javelin: throws a stock arrow
15. luchador/crowd: no crowd
Just missed: wizard/arm, jester/encore, bow/split, boomerang/bhom, hammer/wham, sf/tempt (also scores 0, but it is a non-core card).
Sword/icy scores 2, not 0, yet it is the owner's named example and should go first: all of its art is on the enemy, none on him.

## One technical fix that lifts several balls
Raw additive drawing (globalCompositeOperation 'lighter') turns to white blobs on the light theme: sorcerer 3841, 3894, 4081, 4089, wizard fbDraw 1328 and missiles 5726, burn spots 3831. The cached glow helpers already avoid this through the glowAdd flag (5258, 5268, 5659). Use the same gate there.
Live shadowBlur still runs in critDraw 1525 and fkDraw 1568/1574; replace it with glow()/glowBar().

## Reusable helpers already in index.html
- glow / glowBar / glowSeg, 5271-5273: cached round, bar and point-to-point glows, theme safe, capped at 40 a frame
- critFx + critDraw, 1515/1519: X-slash, ring, freeze, big popup in any color
- spark 1194, wzFx 2905: streak sparks; soft round motes
- boltStrike 1139: branching lightning from the sky. palBolt 4438: jittery bolt along a line
- spikeBurst 1147, wallSpikes 1150: spikes from the floor; from all four walls
- palPillar 4399, palShatter 4394: light pillar; cracked ground
- lzCape(f,c1,c2,c3) 2290: wind-blown cape in any colors
- kzPetals 2449: tumbling petals (recolor for feathers, leaves, confetti, roses)
- chlFx 1500, frzFx 1506: orbiting ice shards; ice spike shell
- sxCrack 2773: glowing cracks over a ball. sxGhost 2753: giant armored spirit
- drFire 3551, soBurn 3804: fire patches on floor and walls (both deal damage; copy the drawing only)
- punchFx 2858, slashFx 2859: fist and slash marks on the target
- dsMoon 2057: a Death Star, NOT a moon; Blood Moon and the Moon druid need their own moon drawing
- s.G ghosts (add px:1 for pixel balls), s.W rings and discs, sim.L line bolts, sim.P particles with sh:'petal'
- Pixel balls only: fpDraw 1342 (fire pillar), pxOrb 613, pxRing, pxSq
