# To-do list

What's open. Everything already built is in `CHANGELOG.md`. Etienne's notes from the blind playtest on 26 December are the reason for most of this.

## Built on 27 December, needs a play
- **Bonus round: "MY CAR!"** Wreck the thug's car in Beggo's scrapyard. All numbers in `SCRAP` and `PART` (`src/scrap.js`). Opens after a boss if you washed 75% of that act (`SCRAP.clean`); 22 of 28 parts earn a benediction (`SCRAP.need`). Watch whether anybody reaches 75%, and whether 22 is too easy.
- **Doomscroll**, the ride from Act 5 to 6. `SCROLL` in `src/scroll.js`.
- **Skipping Stone**, the ride from Act 4 to 5. `SKIP` in `src/skip.js`.
- **Ally wheel**: hold the ally button. `WHEEL` in `src/wheel.js`.
- **Going live**, **dive**, and the three reworked council cards (Clap Back, Loaded Step, Group Thread).
- **Railgun**, in the practice yard only. `RAIL` in `src/rail.js`.
- **Burning things answer back.** `SPIT` in `src/blaze.js`. Watch whether the next new player looks up.

## Agreed, in this order
1. **Signature benedictions** (he likes that they come from Hades). Rank II changes how a card behaves. At rank III: a *signature* (one per run) or a *pair* with a card from another path. Hydro Lance: the Railgun. Aftershock: Cannonball (now both in Body). Plain numbers stay plain. Look at the weaker council cards again while doing it.
2. **Tiers.** A new attack for every boss and more health. Remember that later runs have the council cards, so Jon is stronger too.

3. **A look for every benediction that's active**, one or two at a time so the screen doesn't fill up. Left: Rack 'Em, Group Thread, Deluge, Gale Stride, and the ones that are only a number (Pressure Sermon, Loaded Sponge, Backdraft Valve, Anointed Nozzle, Overflow, Big Spigot, Tailwind Tithe, Bedrock Vigor). Rubber Boots stays a number, on purpose.

## Marinating
- **Mini-bosses instead of the endless waves.** Start from a meme, and doing the job is what beats him. Neither round has landed yet (Mr. Fine, the Miner, the Supervisors, the Update; Dumpster Fire, the Ship, the Moth, the Seagull). He has to have pictures for whoever it is, so ask what he's got.
- **Jon from the first game** as an ally. His wonky animation is the moveset.
- **Beggo's shop**: on hold. If it comes back it has to cost something real, or everybody buys everything.
- Out: car wash, shower attendant, curling, plant allies, the truck as an ally, Bertha, the Claims Adjuster, a job for every ally (the soft descriptions stay).

**Low priority:** skins for Jon. Playable characters after that, outside the story.

## Quick decisions
- Chambered: a blast that kills reloads at once. Communion: heal more under half health. (Both are only numbers today. Folds into the signatures.)
- Jon's line when Ass Man sits down: "You brought a toilet to a fight?" instead of "Do you ever get off that thing?"
- Rides into Acts 3, 4 and 5: their own act's song instead of the church theme?
- The Crackler's dash in Act 5: the same visible run his puppet has?
- A trailer button on the title screen?

## Watching
- Who's hitting me? Hard to tell in the busiest waves (playtest, 26 December). Normal to a point.
- The Hydrantagonist and the council on strings after the changes of 26 December.
- Douse the Flames: the bot takes the most damage there.

### More swaps, for the signatures
- **Sprinkler.** The spray turns into a short, wide fan. Soaks a whole crowd, half the reach.
- **Cannonball.** Dives are free and hit twice as hard. No hovering.
- **Plus One.** Your ally never leaves, but hits for a third and can't be called.

## Down the line: co-op arena (idea agreed 25 December, nothing built)
Two Jons online, endless waves on one map, no story. Starts after the single-player game is finished.

**The first version**
- One plaza-sized map, two players, waves that keep getting harder, a boss every fifth wave. Score is waves survived and suds.
- Join with a room code or a link. No accounts.
- Benedictions between waves: both pick at the same time from their own cards.
- When one Jon goes down, the other hoses him back up. The run ends when both are down.
- Each player brings one ally. Calling both at once does the existing duo moves.

**Things only two hoses can do** (this is what has to be fun)
- Both sprays on one enemy soak it much faster, then either Jon can finish it with a blast.
- Blast your friend to launch him higher than he can jump.
- Refill a friend's tank by hosing him.

**How it works underneath**
- The host's browser runs enemies, damage and waves. The friend's browser moves its own Jon at once and shows the rest slightly behind.
- WebRTC between the browsers. Needs a small service to introduce the players, and a relay for strict networks.
- The friend decides whether he dodged, so lag never hits him unfairly.
- No slow motion or hit pauses for the whole world. Father Jon's Cooldown freezes enemies only.

**Order of work**
1. Make the code handle more than one Jon (about 350 places in 55 files). Single player must play exactly as before.
2. Two Jons in one browser, the second one a bot, to test the fun without any networking.
3. Networking, on one map with three enemy types.
4. All enemies, benedictions, allies and bosses that suit an open map.

**Decide before starting:** friendly fire or not, same build choices or separate, and whether a stranger can join or only friends.

## Needs Etienne
### Portraits (288 x 288, pixel style like Jon and Father Jon)
- **Beggo, the Crackler, the Memeweaver, Catienne, Bjarki, Gobbi, the Dictator, Gary and the Cloud** are pixel art at 96 x 96, enlarged three times, with a mouth-open frame each. Redraw any of them if you want to: `p_name0.jpg` is mouth closed, `p_name1.jpg` is open.

### Icons (96 x 96, transparent)
- The five Council upgrades from Act 4 on are shapes I drew in code. They are the last five icons in `assets/icons.png` (slots 21 to 25).

### Sound
- Every sound effect is generated in code. Real recordings would lift these the most: hose spray, blast, Ass Man's clap, the Crackler's neck, a flush.
- Short voice lines, one or two per character. Ass Man and the Neighbor first.

### Ideas I'd like from you
- **Difficulty / new game+**: what should change besides health? Faster attacks, new attack patterns, gold versions of bosses?
- One-liners for enemy introductions are in `src/golden.js`. Rewrite any of them.
- More one-liners for bosses. All of them are in `src/cine.js`, easy to read and edit.
- More secret conditions for unlocking allies. Current ones are in `src/allies.js` (`how` is the hint, `deed` is what the player sees).
