# To-do list for Etienne

Things the game would be better with, that I can't make properly myself. Nothing here blocks playing. Drop files into `assets/` and tell me, or wire them up where noted.

## Decide next (big changes, nothing built yet)

**1. Benedictions: fewer and heavier.** A full run hands out about 36 of the 56 ranks in the game, so by Act 5 everybody owns nearly everything and the choice stops mattering.
- *A, my pick:* one after every second wave plus one per boss, about 20 a run. The waves in between pay suds and heal a little.
- *B:* same number as now, but cap a run at 3 paths. The other two close when you commit.
- *C:* leave the count, make rank II and III change how a card behaves instead of adding a percentage.

**2. Beggo's shop.** Goes well with 1A, because suds do nothing today except score. He opens the side of the truck between acts: three shelves, one of each. Suggested stock: raise a card you own by a rank, swap a card, a full tank and heal, half an ally badge, one sealed mystery box. No new benedictions on sale, so it cannot add to the bloat.

**3. Duo moves, by role instead of by pair.** 120 hand-made duos is too much. Give every ally one of five roles, and let the pair of roles decide the finisher. That is 10 finishers that cover nearly every pair, and two allies with the same role double their own move:
- *Nuke* (Slayer, the Dummy, Jónus, Gary, Ass Man), *Quake* (Quakewalker, DJ Molex), *Hold* (Cloud, Memeweaver, Mario, Bjarki), *Spark* (Crackler, Gobbi the Dictator), *Care* (Beggo, Father Jon, Catienne).
- Examples: Hold + Nuke gathers them up and then drops it. Hold + Spark chains through everyone held. Care + anything leaves its effect on your hose for 8 seconds. Start with three and see if they feel good.

**4. More allies.** Models that are ready and would only need a move and an unlock: the Neighbor, Garbage Ass, the Mummy, the Chief of AI, Gobbi the host, Evil Hósi, the Chinman, Potato Bjarki, Brenda, Kevin. Pick the ones you want.

**5. New game plus.** Still open: what should change besides health?

**6. Allies: one niche each.** *(On hold, Etienne, 23 December.)* Measured once each on the same crowd of eight, 600 health apiece (4800 is everybody dead). "Held" adds up the seconds all eight could not act.

| Ally | Damage | Held | Lasts | Also |
|---|---|---|---|---|
| The Dummy | 4800 | 43 | 8.0 s | |
| Quakewalker | 4220 | 24 | 7.2 s | |
| DJ Molex | 3984 | 41 | 6.2 s | |
| Bjarki the Showman | 3080 | 45 | 6.8 s | |
| Slayer | 2936 | 17 | 6.9 s | |
| Jónus | 2460 | 10 | 4.1 s | |
| Memeweaver | 2390 | 55 | 8.4 s | |
| Beggo | 2261 | 22 | 12.1 s | heals, leaves a hydrant |
| Crackler | 2010 | 21 | 6.5 s | |
| Gobbi the Dictator | 1820 | 24 | 6.9 s | |
| Cloud | 1770 | 58 | 9.7 s | |
| Ass Man | 1600 | 4 | 5.2 s | |
| Catienne | 1477 | 25 | 10.9 s | |
| Gary | 840 | 19 | 8.5 s | eats his target whole |
| Mario | 600 | 75 | 8.8 s | |
| Father Jon | 530 | 14 | 6.5 s | heals most |

- Cloud and the Crackler do the same damage, but Cloud holds the crowd almost three times as long. Proposal: Cloud keeps the crowd, the Crackler becomes the boss and gold killer: one target, and every crack makes it take more damage.
- The Dummy, Quakewalker and DJ Molex do big damage *and* hold. Take about a quarter off the damage of each.
- Ass Man is weakest for what he is. He should clear the area around Jon: knock everyone away and wipe every projectile.

**7. A signature move for every enemy.** The jump attack, the plain punch, the ground slam and the straight charge are each shared by several enemies. Proposal, worst offenders first:
- *Rubbler:* no more slam ring (that stays with the Coil). He stamps up a wall of rubble that blocks your way until you blast it.
- *Potato:* no more straight charge (that stays with the Charger). He bounces off walls like a pinball.
- *Stalker:* no more plain punch. He grabs you from behind and you shake him off with a dash.
- *Sparkplug:* no more jump. He links to the nearest Sparkplug and the wire between them is the danger.
- *Burrito:* keeps the roll, loses the jump, and leaves a trail of salsa you slip on.
- *Garbage Ass:* no more jump. He sits on your hydrant until you blast him off it.

## What the numbers said (23 December)
Measured with a fixed crowd of five for 20 seconds, everything maxed. Damage a second, before and after:

| Build | Before | Now |
|---|---|---|
| All blast upgrades (10 ranks) | 418 | 418 |
| Baptismal Wake alone (2 ranks) | 462 | 192 |
| Backdraft alone (2 ranks) | 278 | 122 |
| All dash upgrades | 786 | 314 |
| All hose upgrades (one target at a time) | 175 | 179 |

- The dash upgrades fired on every dash, three times a second. Now each answers once a second.
- Anointed Nozzle, Eye of the Storm and Backdraft Valve were the weakest cards and got more. Scalding Faith got a little less.
- The golden Neighbor took a bot five minutes, because she spends half the fight underground. She has 38% less health.
- Only one enemy at a time may attack you from outside the picture.
- Bosses against the same bot that cannot die, seconds to beat and damage taken a second: Slayer 189 s and 2.8, Ass Man 120 s and 2.4, Quakewalker 254 s and 2.1 (now 311 s and 3.0), Crackler 359 s and 2.7 (now 469 s and 3.9). The bot does not know to run with the Crackler's walls, so people should do better there.
- Memeweaver, a bot that goes for stuck hands: 104 s. Before, standing at his feet with a hydrant was the easy way through; that now costs about 55% more damage than it did.
- **Watch for tomorrow:** Douse the Flames. The bot took by far the most damage there. It is bad at fire, so I left it alone, but see if people struggle.

## Music
Seven new tracks are waiting on the `music` branch, off the live game: Acts 3 to 6, the Crackler, the Memeweaver and the curtain call. Hear them in place at https://etienneg93.github.io/jon-hose-2/?music and say which stay. Without them, those places still play the four originals at other speeds.

## Portraits (288 x 288, pixel style like Jon and Father Jon)
- **Beggo, the Crackler, the Memeweaver, Catienne, Bjarki, Gobbi, the Dictator, Gary and the Cloud** are pixel art at 96 x 96, enlarged three times, with a mouth-open frame each. Redraw any of them if you want to: `p_name0.jpg` is mouth closed, `p_name1.jpg` is open.

## Icons (96 x 96, transparent)
- The five Council upgrades from Act 4 on are shapes I drew in code. They are the last five icons in `assets/icons.png` (slots 21 to 25).

## Sound
- Every sound effect is generated in code. Real recordings would lift these the most: hose spray, blast, Ass Man's clap, the Crackler's neck, a flush.
- Short voice lines, one or two per character. Ass Man and the Neighbor first.

## Ideas I'd like from you
- **Difficulty / new game+**: what should change besides health? Faster attacks, new attack patterns, gold versions of bosses?
- One-liners for enemy introductions are in `src/golden.js`. Rewrite any of them.
- More one-liners for bosses. All of them are in `src/cine.js`, easy to read and edit.
- More secret conditions for unlocking allies. Current ones are in `src/allies.js` (`how` is the hint, `deed` is what the player sees).
