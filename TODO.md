# To-do list for Etienne

Things the game would be better with, that I can't make properly myself. Nothing here blocks playing. Drop files into `assets/` and tell me, or wire them up where noted.

## Music (the biggest gap)
There are four tracks for the whole game. Acts 3 to 6 and the last two bosses reuse them at other speeds.

| Where | Playing now | Wanted |
|---|---|---|
| Act 3, Cloudline | `main.mp3`, same as Act 1 | Airy, heavenly, slightly smug |
| Act 4, Rubble Row | `truck.mp3` slowed down | Dusty road, heavy drums |
| Act 5, The Grid | `main.mp3` sped up | Electro or synth |
| Act 6, The Loom | `church.mp3` sped up | Theatre or circus, a bit wrong |
| The Crackler, The Memeweaver | `rush.mp3` sped up | One boss track each |
| Ending | Act 6 music | A curtain call |

Loops of 60 to 120 seconds, `.mp3`. The names are mapped in `src/audio.js`, in the list that starts with `['title', 'church']`.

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

## Revamp list (mine to do, when you say go)
- **The wet effect.** Soaked characters go dark and glossy with stripes running down them, which reads as plastic, not wet. Wanted: cloth that darkens in patches from where the water hit, drips off elbows and hems, a wet sheen that dries off over a few seconds.
