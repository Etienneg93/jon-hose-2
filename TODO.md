# To-do list

What's open. Everything already built is in `CHANGELOG.md`. Etienne's notes from the blind playtest on 26 December are the reason for most of this.

## Built on 27 December, needs a play
- **Railgun**, in the practice yard only: walk up to the rack to swap it in or out. Numbers in `RAIL` (`src/rail.js`).
- **Burning things answer back:** put out loose flames far from the car or boiler and it throws a burning lump onto the clean patch. `SPIT` in `src/blaze.js`. Watch whether the next new player looks up.
- **Controller menus:** LB and RB change tabs, A goes into a page, B comes back out, held directions repeat.

## Proposed, waiting for a yes

**1. Act 4 to 5: Skipping stone.** The Quakewalker still throws the truck. Now you're in it. It skips across the rooftops of the Grid like a stone on a lake: blast the ground just as you land and you bounce on, miss it and you plough through whatever is there. What's there is people with plans: a rooftop wedding, a mattress shop, Ass Man in a hot tub. Every landing goes on Beggo's bill while you watch. The last skip hangs you in the power lines, they stretch, and they let go.

**2. Act 5 to 6: Doomscroll.** The Memeweaver's thumb swipes the truck into his feed. Five or six clips of a few seconds, each with its own rule and one of the cast in it: Catienne's cooking channel, DJ Molex unboxing a cable, the Snail Man's ASMR, an advert you can only leave by blasting the Skip button. The thumb flicks you to the next one whether you're done or not. All clips are our own, no real memes.

**3. Bonus stage: the pool.** An Icelandic swimming pool on the council's day off. You're the shower attendant. Nobody gets in without washing, and everybody tries. Hose them down in the places on the poster (head, armpits, crotch, feet) before they reach the water. The Slayer sneaks past behind a towel, Ass Man is proud of how clean he is, the Cloud can't get wet, Gary is already in. Father Jon is head attendant and very strict. Afterwards you get a minute in the hot tub with whoever you washed, and they talk. Opens for cleaning every hydrant in an act, or 100% of the floor.
- Second choice: the council's five-a-side football match, you're the referee and the hose is the whistle.

**4. Three special allies** (17 to 20). Nobody from a wave, and one for each job:
- *Jon, from the first game (bosses).* Flat, pixelated, and only able to move sideways. He walks across the fight in a straight line doing everything he could do in Jon Hose. Unlock: finish the game.
- *Bertha the boiler (crowds).* Lands in the middle of the street. Everybody attacks her instead of you, every hit raises her pressure, and then she blows. The worse the crowd, the bigger the bang.
- *The Claims Adjuster (emergencies).* Beggo's insurance man, with a clipboard. Everything you lost in the last ten seconds is refunded, and charged to whoever did it.

**5. A job for every ally, then lift the weak ones.** Crowd, boss or rescue, shown on the pick screen. Bring each one up inside its own job instead of making everybody a bomb. Starting point, share of a 14-strong crowd: Mario 22%, Jónus 47%, Ass Man 48%, Gobbi 55%, Gary 57%, Catienne 58%, Quakewalker 59%.

**6. Mini-bosses that make you do the objective.** Same rule for all of them: he can't be hurt until you do the job, and doing the job is what hurts him. The other hold-outs stay endless.
- *Water Main:* The Foreman stands on the next pile of rubble in a hard hat nothing gets through. Wash the rubble and it slides out from under him, hat first.
- *Power Cut:* The Meter Man is plugged into the four transformers, with the cables on show. Each one you light burns out a cable. After the fourth he's just a man with a clipboard.

**7. Going live (Act 5).** Show it before asking for it: the first Spark walks up to the coil, gets soaked, lights up, and shocks his friends by touching them. Then it's your turn. Also a polish pass: Jon should look live (hair up, arcs between hands and hose), the time left should show on him and not in a corner, and a hit on a transformer should feel like throwing a switch.

**8. Dive and hover.** Nobody dives because it looks expensive. It isn't: 18 water against 36 for a blast, up to 15 of it back when you hit somebody, and more damage on a dry crowd (280 against 213, dive from 4 m). Give it a job blast doesn't have: soaked people burst when you land on them, and whoever you hit goes up in the air, where a blast does double. Make the refund visible: the water jumps back into the tank.

**9. Benedictions with a signature.** Rank II changes how a card behaves, not just its number. At rank III you choose: *signature* (this card goes to its extreme, one per run) or *pair* (it links with a card from another path). The Railgun is Hydro Lance's signature. Aftershock's is Cannonball: dives are free and you can't hover. Tanks, HP and other plain numbers stay plain.

**10. Beggo's shop and a loyalty card.** Suds stay the score. The shop takes stamps on a loyalty card instead: one for a fully cleaned floor, a wave without being hit, a duo call, beating a mini-boss. Between acts he opens the side of the truck: raise a card, swap a card, half an ally badge, a sealed box.

**11. Tiers: bronze, silver, gold, platinum.** Finish one to open the next. Each tier gives every boss one new attack instead of only more health. What you win: silver opens a second shelf in the shop, gold lets you play as somebody else, platinum is one life and a gold hose.

**12. Playable characters.** Possible, but only outside the story: the scenes, the bill and the tutorial are all about Jon. A wave mode with somebody else in it is the way in. The first one is most of the work, the rest are cheaper. Father Jon first, he already knows how to hold a hose. Goes with gold in 11.

## Quick decisions
- Chambered: a blast that kills reloads at once. Communion: heal more under half health. (Both are only numbers today. Folds into 9.)
- Jon's line when Ass Man sits down: "You brought a toilet to a fight?" instead of "Do you ever get off that thing?"
- Rides into Acts 3, 4 and 5: their own act's song instead of the church theme?
- The Crackler's dash in Act 5: the same visible run his puppet has?
- A trailer button on the title screen?

## Watching
- Who's hitting me? Hard to tell in the busiest waves (playtest, 26 December). Normal to a point.
- The Hydrantagonist and the council on strings after the changes of 26 December.
- Douse the Flames: the bot takes the most damage there.

### More swaps like the Railgun (25 December)

Not built. The cards today only add. These would swap something for something else.

- **Railgun**, offered once you have Hydro Lance II. The blast becomes one narrow shot through everybody in a line: about triple damage, no cone. It keeps the kick, sends shots back and still opens shields, because the rest of the game needs the blast to do that.
- **Sprinkler.** The spray turns into a short, wide fan. Soaks a whole crowd, half the reach.
- **Cannonball.** Dives are free and hit twice as hard. No hovering.
- **Plus One.** Your ally never leaves, but hits for a third and can't be called.
- **Rules:** a different-looking card that shows what you gain and what you lose. One per weapon. You can always turn it down.
- **First step:** build only Railgun, put it in the practice yard, and see whether anybody picks it twice.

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
