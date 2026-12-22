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
- **Gary** is a screenshot of the 3D model.
- **The Crackler, Beggo, The Memeweaver** are cut from your posters. They don't have a second frame with the mouth open, so they nod instead of talking.
- **The Cloud** uses GK's face from the first game.
- Two frames each if you can: mouth closed (`p_name0.jpg`) and open (`p_name1.jpg`).

## Icons (96 x 96, transparent)
- The five Council upgrades from Act 4 on are shapes I drew in code. They are the last five icons in `assets/icons.png` (slots 21 to 25).

## Sound
- Every sound effect is generated in code. Real recordings would lift these the most: hose spray, blast, Ass Man's clap, the Crackler's neck, a flush.
- Short voice lines, one or two per character. Ass Man and the Neighbor first.

## Ideas I'd like from you
- **Difficulty / new game+**: what should change besides health? Faster attacks, new attack patterns, gold versions of bosses?
- **Names.** I went with *Gægju-Snorri* (the peephole), *The Chairman* (Hósi hökuformaður) and *Gobbi the Dictator*. Better ones welcome.
- **Laughing Beggo.** The gif isn't in the game yet. Where should he laugh at you?
- One-liners for enemy introductions are in `src/golden.js`. Rewrite any of them.
- More one-liners for bosses. All of them are in `src/cine.js`, easy to read and edit.
- More secret conditions for unlocking allies. Current ones are in `src/allies.js` (`how` is the hint, `deed` is what the player sees).
