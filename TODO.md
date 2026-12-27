# To-do list

What's open. Everything already built is in `CHANGELOG.md`. Etienne's notes from the blind playtest on 26 December are the reason for most of this.

## Built on 27 December, needs a play
- **Skipping Stone**, the ride from Act 4 to 5. Timing windows, points and speed are in `SKIP` (`src/skip.js`).
- **Going live**, **dive**, and the three reworked council cards (Clap Back, Loaded Step, Group Thread).
- **Railgun**, in the practice yard only. Numbers in `RAIL` (`src/rail.js`).
- **Burning things answer back.** `SPIT` in `src/blaze.js`. Watch whether the next new player looks up.
- **Controller menus.**

## Agreed, in this order
1. **Act 5 to 6: Doomscroll.** The thumb swipes the truck into his feed. Clip after clip, and you're blasting the Skip button to get out: it moves, shrinks, counts down, turns into two buttons. All clips are our own, with the cast in them. Points only, on the receipt with the truck skipping.
2. **Signature benedictions** (he likes that they come from Hades). Rank II changes how a card behaves. At rank III: a *signature* (one per run) or a *pair* with a card from another path. Hydro Lance: the Railgun. Aftershock: Cannonball. Plain numbers stay plain. Look at the weaker council cards again while doing it.
3. **Tiers.** A new attack for every boss and more health. Remember that later runs have the council cards, so Jon is stronger too.

## Proposed, waiting for a yes

**Mini-bosses instead of the endless waves.** Not harder fights. He can't be hurt while the job is undone, every step of the job takes a visible piece off him, and the last step finishes him or leaves him one blast from it. Enemies stop coming when he falls.
- *Douse the Flames: Mr. Fine.* Sits at a little table in the middle of the fire with a cup of coffee and says it's fine. Every fire you put out makes him colder. When the last one goes, so does his coffee.
- *Power Cut: the Miner.* A man in a hoodie on a tower of humming computers that eats the city's power. A cable to each transformer. Each one you light pulls a cable and a floor out of the tower, and the price chart on his screen drops.
- *Water Main: the Supervisors.* One man digs, five stand round the hole with folded arms. Every hydrant you deliver fills the hole, until all six float past.
- *Overload: the Update.* A screen that says "Don't turn off your Jon" and goes 30%, 31%, 30%. Four plugs. He moves the plugs.

**Bonus stage: curling.** The council on a wet street, and they're the stones. Blast one off, then run ahead and hose the ground to make him slide further or bend. Closest to the middle. Ass Man sits. The Snail Man goes in his shell. The Quakewalker barely moves and then doesn't stop. Gary steers himself. Catienne walks off. Opens for cleaning every hydrant in an act or 100% of the floor.
- Other option: a water balloon fight, teams picked like in school. Beggo is picked last.
- Rejected: car wash, shower attendant.

**Special allies.** Bertha and the Claims Adjuster are out.
- *Jon from the first game.* His wonky animation is the moveset: slides while standing still, T-poses through people, hits things a metre from his fist. Whoever he hits turns into pixels and blinks out.
- *Brenda.* Jon's plant from Green Thumb. She lands in a pot. Hose her and she grows, and she eats people. Unlock: get all the plants through the wave.
- *The truck.* Nobody at the wheel. Straight through the crowd, and it goes on the bill.

**A job for every ally.** Crowd, boss or rescue, written on the pick screen, then the weak ones get stronger at their own job. Share of a 14-strong crowd today: Mario 22%, Jónus 47%, Ass Man 48%, Gobbi 55%, Gary 57%, Catienne 58%, Quakewalker 59%.

**Beggo's shop, second version.** No new currency: everything is on credit. Between acts he opens the side of the truck, and what you take goes on the bill, so you buy strength with your score.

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
