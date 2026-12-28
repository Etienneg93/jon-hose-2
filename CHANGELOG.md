# What's been done

## 28 December
- **Cloudline can be washed all the way.** The percentage counted the open sky between the platforms, so a spotless Ass Man stage stopped somewhere short of 75% and the bonus round there never opened. Only floor counts now (`count` in `src/world.js`). The other acts are the same as before.
- **The Quakewalker's waves cost less.** Several in a row made the game lag, even on Low. The waves wear the street's own expensive material, and it was being worked out for parts nobody could see: waves behind waves, and the street underneath them. Now the depth goes in first, and only what's visible gets coloured. The picture is the same. On Low the waves are also made of about a quarter as many triangles (`src/ripple.js`). Ass Man's and the ally's waves are the same ones, so they get it too.
- **Bosses can be hurt during an ally call.** Players said bosses sometimes took no damage. The damage ceiling on ally calls counted Jon's own hits too, and once 10% was gone it cut them to 3% until the call wore off, with nothing on screen to say so. The ceiling now only holds back the allies.
- **Bosses stay down.** A player beat Ass Man in the middle of his attack and he stood there in a T-pose with no health bar, for ever. Parrying his slam (Clap Back) could finish him inside his own attack, and the rest of that attack then woke him up again. Now a dead boss can only do one thing: die (`set` in every boss file). The Quakewalker's leap had the same fault. The Crackler no longer throws an error if he goes down as the lights come back on.

## 27 December
- **Sparkplugs.** On their own current they circle you and do the little dash. When one plugs into the coil he charges the others, all of them speed up and they link: two flank you with a wire between them, three or more run round you, stop, warm the wires up and walk in, and whoever's in the middle at the end gets struck. Knock one out and it breaks. All of it in `CAGE` (`src/signature.js`) and `JUICE` (`src/volt.js`). The pegs and the wire they threw at you in the air are gone, and so is the dotted circle. Uncharged they run at 7 m/s instead of 8.8.
- **Two benedictions in a row.** One earned by washing waits for the end of the wave: WAVE CLEARED, the level-up twice, then two picks, 1 of 2 and 2 of 2.
- **The quiz is ON THE CLOCK now** (`src/show.js`): a real stage in front of the coil with a sign, curtains, bulbs that count down and two hosts, a film the first time, fourteen new questions, all in English. Stand on an answer for a second and a half to lock it in. Retries get the short version of the film.
- **DJ Molex.** His reach is a dance floor and everybody dancing has notes over their head. The bass wave is an equalizer standing in a ring (`src/bass.js`).
- **The bonus round is a portal.** After the boss a hoop opens (`src/portal.js`). Walk through it, or past it to the truck. You come back out of the same hoop into the same place: the street, its lights, what you washed and what the boss left behind are put away with `W.stash()` (`src/world.js`) and brought back as they were.
- **The doomscrolling stage.** The feed is on a real phone now, with a status bar, a battery running out and rounded glass. Behind it everybody else's phones and light rushing past when you skip, and the rooms have floors. Nobody's cape comes through a button, the stomping clip's button can't leave the screen, Jon stands on the truck and the dive badge is gone there.
- **Holy Shell** waits while there's a film or a ride, and grows back when Jon is on his own feet.
- **The receipt** on the finish screen drops in and adds itself up line by line to the final score, then gets stamped. A click goes straight to the end (`tally` in `src/bill.js`).
- **The Hydrantagonist** can't get stuck any more. With Father Jon and the Memeweaver called together, the friendly Memeweaver picked it up the moment its last thread was cut, and it never fell.
- **Absolution** gives back 35 and 50% instead of 60 and 90%.
- **Build page.** New gauges, proper joints where the risers meet the pipe, and no more text about what opens next.
- **The Sparkplugs from the film are the ones you fight.** They used to vanish and new ones dropped in. The same three stay where they stood, charged.
- **Live floor** belongs to them alone now: Jon's lightning doesn't leave any. It's dark with blue-white cracks and a red outline instead of a red pool. `crk` in `src/world.js`.
- **Sparkplug attacks** (`src/wire.js`): the wires between them are solid cables, amber while they warm up and thrashing when live, with a red line on the floor under them. Charged ones dash at you, with a lane first and afterimages behind (the dash was in the code all along and nothing ever used it). They plug in with one thick cable, glow on the floor while charged, and go out like a light bulb.
- **Rubber Boots, reworked**: 12% or 20% less damage, and twice that from fire, slag, gas and live floor. They used to make you immune to slag, slime damage and live floor at rank 1.
- **Benediction looks** (`src/sight.js`): Split Stream is an arc of water, Scalding Faith steams and glows, Static Cling, Hydro Lance and Slipstream leave something you can see, Backdraft and Loaded Step blow the floor open, Aftershock cracks it, Thunderhead is a proper bolt.
- **Black dots** in some effects are gone: a few shaders divided nothing by nothing.
- **Jon can't use the coil until the Power Cut.** Before that it belongs to the Sparkplugs. The film moved to the first wave of Act 5, and LIVE WIRE is an ordinary fight now. `coil.open`, set in `src/acts.js`.
- **Sparkplugs share.** The one who plugged himself in charges the others down the wires while they're blue, in about five seconds. Only he can, so put him down and it stops. Nobody gets thrown any more. `JUICE.share`.
- **Live floor is on the floor.** It was never drawn, only sparks in the air above it. Red bites, blue is yours, dark and shiny is wet and could be next. It glows for 0.3 seconds before it hurts (`GRACE` in `src/volt.js`).
- **Clap Back**: one parry every 4 seconds (`CLAP` in `src/player.js`), its icon is dark until the next one is ready, and the ground doesn't count as an attack. Standing in a fire set it off on every dash.
- **Absolution, reworked**: a hit leaves 60% or 90% of what you lost striped on the health bar. Hurt somebody within 4 seconds and you wash it back, 14 HP a second (`SIN`). It used to heal 30 or 50 after a wave.
- **Baptismal Wake** is a wave you can see: a ring of water with a steep front and a breaking lip.
- **Thug-O-Mat** (`src/dispenser.js`), an enemy dispenser in the practice yard. Order on the Enemies page, plain, gold or platinum, or hose its button for one more of the last one. The random mix can be turned off, and the yard cleared.
- **Try any build in the practice yard.** Pause there and the Build page has every benediction on it: click to add a rank, right click to take one off, press a wheel to set a path to 3, 5 or 10 cards. Works while you play, with mouse or controller, and is remembered for next time. Council cards you haven't earned show a question mark (`?yard` opens them if you've beaten nobody). `turn`, `fill`, `strip`, `dress` in `src/build.js`, `src/panel.js`.
- **The Crackler's call** (`src/overdrive.js`, numbers in `DRIVE`): one crack of the neck, then 15 dashes through everybody, each faster than the last, with afterimages, and a lightning blast at the end. The afterimages are a class now (`Echo` in `src/streak.js`).
- **Sparkplugs charge themselves** during fights: every 11 to 17 seconds one runs to the coil and plugs in for a second. Charged, he's bigger, 35% faster, hits 30% harder and throws his own friends for 10 seconds. A blast stops him on the way or at the coil, a good soaking shorts him out. `JUICE` in `src/volt.js`.
- **The coil in the Power Cut**: while Jon needs it, it's the brightest thing in the building. Once he's live it goes dark, and the transformers are what's left to look at.
- **Clap Back** uses the same dome of air as Ass Man's clap. Every dome is gone after a second of real time at most, whatever the game is doing.
- **DJ Molex's volume** is a thin bar under his health bar, not a meter on the screen.
- **Bonus round, second pass** (`src/scrap.js`). Washing 75% of an act earns it (it was 45%, once a run; now once per act, Acts 1 to 5), and the corner of the screen shows it as a fourth step. Knocking off 22 of the 28 parts earns a benediction, counted under the timer. The film with the thug only plays the first time in a run. The street is still clean when you come back.
- **Car parts look like car parts**: cut straight along the panel lines, with thickness, a dark inside and real window openings. Dents are softer, loose parts land flat, and Beggo stacks them by kind. The quiz song plays.
- **Beggo stops circling**: he runs around the car instead of into it, slows down to pick things up, and when there's nothing to fetch he trots to a new spot, rubs his hands or points.
- **45% washed is SPARKLING now, 75% is SPOTLESS.** The benediction for 45% no longer pays out the wave's suds a second time.
- **DJ Molex, the enemy**: his speed-up is a ring on the floor now. It starts at 15 m and grows to 36 as he turns it up, and everybody in it runs 18% to 60% faster (it was up to 42% for the whole arena, and nothing at first). The song speeding up is unchanged. Numbers in `AURA` (`src/extras.js`).
- **DJ Molex, the friend**: the song only speeds up a little (6% instead of 16%).
- **Benediction paths sorted by what they do.** Air is flying and dashing: it got Backdraft, and its five-card reward Thunderhead now strikes where a dash ends. Body is defence and diving: it got Aftershock, and Baptismal Wake is now a ring of water a dive sends out (34/54). Communion heals 6 instead of 2 for a kill with a dive.
- **Dive starts smaller**: 3.3 m instead of 4.3, and Aftershock widens it to 4.0, 4.7 and 5.4. Numbers in `TUNE.diveR` and `DIVE.grow`.
- **Clap Back is a parry** (`src/burst.js`): dash into an attack and the air around you explodes. Whatever was thrown at you goes back.
- **Bonus round** (`src/scrap.js`). A thug parks at Beggo's and leaves. Beggo will buy the car, he just needs it in smaller pieces. 30 seconds, water's free. The car is cut into 28 parts that dent where you hit them and come off one by one, with an alarm that gets worse. Beggo runs out and collects whatever lands. Take everything off and the rest comes back down as a cube (300). Then the owner comes back. After a boss, if the act's street was SPOTLESS, once a run. Once seen it's in the title screen under Allies (or add `?bonus` to the address). Its own line on the receipt.
- **Doomscroll** (`src/scroll.js`), the ride from Act 5 to 6. Nine clips starring everybody, and a skip button that would rather you stayed: it counts down, runs away, gets knocked off a table by Catienne, asks if you're sure. Last one is a live stream of you. Points only, on the receipt as Screen time.
- **Ally wheel** (`src/wheel.js`). Hold the ally button, the fight slows to a crawl, point at a face and let go. A quick press still calls. Works with a stick.
- **Catienne's claws**: her pounces, and the one after you pet her, use the same swipe as Jon's Borrowed Power (`src/swipe.js`).
- **DJ Molex shows on the HUD**: light runs through the water bar on his beat, and a pink arc laps every cooldown while he plays.
- **Title screen music**: the church song starts with the first click or key (browsers don't allow it sooner), fading in, with a speaker button top right. Volumes are remembered now.
- **Tutorial, sending the ball back**: the first serve comes after half a second instead of two and a half, and a missed ball is replaced as soon as it's past you.
- **Pause screen**: the glass tubes had gone missing since the controller menus, because two things had the same style name. Back.
- **Skipping Stone** (`src/skip.js`), the ride from Act 4 to 5. The Quakewalker throws the truck with Jon on it, and it bounces across seven rooftops: a party, a wedding, a pool, Ass Man's yoga class, DJ Molex, Catienne, and Beggo with the replacement truck. Blast as you hit the roof: within 0.12 s is perfect (40 suds, plus 5 more for each one in a row), within 0.3 s is a skip (20). Miss and you go through the roof. Lean into the soap bubbles for 5 each. It ends in the power line. Nothing in it can go wrong for the run, the points have their own line on the receipt, and X skips it. The roofs are stage 9.
- **Going live (Act 5):** a Sparkplug shows it first: touches the coil, lights up, shocks two friends (`src/live.js`). While you hose the coil, a ring round the crosshair fills and Jon starts to glow. Going live throws everyone nearby. The same ring is the time left, amber for the last 3 seconds. The coil fills in about 1.5 s less water time.
- **Dive:** a mark on the ground shows where you'll land, and you can aim it. Gold means somebody soaked is under it: they burst and hurt whoever is beside them. Water comes back for everyone you hit (8 for the first, 5 each after, up to the 18 a dive costs), climbing is free for 1.1 s after a hit, and the wait drops from 2.2 to 1.2 s. People you throw up take 1.7 times damage from a blast (SMACKED). Numbers in `DIVE` (`src/player.js`).
- **Three council cards reworked.** *Loaded Step*: two footprints a dash, half the fuse, bigger, and they throw people up. *Clap Back*: 80/130/180 instead of 60/110/160, refills 20 water, readies the dash, and can go off twice as often. *Group Thread*: no longer needs blasts. Anybody soaked through is tied to everyone within 7 m, however they got wet.
- **Railgun** (`src/rail.js`): one narrow shot as far as the wall, through everybody. 2.2 times a blast on the first body and 0.35 more for each one after. Slower to reload. In the practice yard, on a rack.
- **Fires:** the source throws a burning lump back when you clean flames far away from it and leave it alone.
- **Controller menus** rebuilt after a playtester couldn't change allies: down from Start used to drop you into the Controls page, where A starts rebinding buttons.

## Also on 24 December
- 27 Dec, bug sweep. Crash: Father Jon stopping time while Gary has somebody in his mouth (both used `e.held`; Gary's is `e.bit` now). Crash: The Hydrantagonist knocked by an ally during his jet or slam lost his warning mark (`src/hydmon.js`), and the council on strings attacked without theirs (`src/weaver.js`). Two Beggos in the air at once left a hydrant in the street for good.
- 26 Dec: Act 6, the council on strings: a longer pause between attacks, two of them never attack at once, and each thread takes 35% less water and holds its damage longer (`HELD` in `src/weaver.js`).
- 26 Dec: Act 6: the Crackler on strings no longer teleports. His lane locks 0.3 s before he goes and he covers it in 0.34 s (`DASH` in `src/puppets.js`). The Hydrantagonist's jet reaches 20 m instead of 34, the front of it travels, and it throws Jon about 11 m instead of 28 (`JET` in `src/hydmon.js`).
- 26 Dec: flickering surfaces, every act. Lit windows picked their curtains from a number with rounding errors in it (`src/look.js`, now whole steps); overlapping faces moved apart on buildings, containers, pipes, skylines, theatre boxes, truck, cars and gate doors; bars are drawn once instead of twice.
- 26 Dec: opening film: Beggo's shop is shut and dark, with him a silhouette, until Jon turns round (`W.dusk`, `Clerk.shade`).

- **26 December, Act 5 and 6.** The Grid's neon signs run off the mains (`wired()` in `src/look.js`): each half goes dark with its quarter. The Crackler's neck crack fills its half with lightning while it charges, and the strike rolls out from him (`Web` in `src/crackler.js`, also for his puppet in Act 6). The ride into Act 6 plays Act 6's song. The rides into Acts 3, 4 and 5 still play the church theme.
- **26 December.** Act 2's boxes (and Act 1's crates) flickered on top: the trim and the lid were at the same height. `The Slayer`'s last-stand fire now starts where a match lands and runs both ways round the square in about two seconds (`fuse()` in `src/blaze.js`).
- **The Memeweaver as an ally, rebuilt** (Etienne, 25 December: "he needs an ability of father jon's caliber"). `src/marionette.js`, numbers in `SHOW`. Up to 14 enemies go on strings and dance in a line for about 9 seconds, and can't attack. Every blast is nearly free and brings one of his giant hands down where Jon aims; he picks a target himself after 1.7 seconds without one. At the end he claps the whole lot between both hands. A boss is tied up for 6 seconds, as long as Father Jon's Cooldown, and loses 3 to 6.5%. Against eight tough enemies with Jon standing still: 74% of their health.
- Mouse leaving the window (Firefox): the game grabs it again if it slips out, never gives up asking, and shows "Click to grab the mouse" when it doesn't have it.
- **Countdowns ran on frames, not time** (found 25 December). On a 144 Hz screen they went 2.4 times too fast: the quiz clock, the burning car's damage, reinforcements in the hold-out waves, the dummy's alarm and serve. All on real time now (`G.fdt`).
- **The dummy's alarm is slower** (Etienne). The warning lasts 1.2 s instead of 0.9, and the wall moves at 8.5 m/s instead of 10.5.

- **Ass Man, 25 December, round 3.** Effects of his own (`src/cheeks.js`): a dome of air off every clap, a shell of air in front of his dash, scorched floor under the laser, and a print of both cheeks where he lands. His shockwaves lift the ground like The Quakewalker's. Fewer dodges, measured with a Jon who runs in circles and never dodges: first phase 21 hits a minute before, 14 now (the others: 8 to 11). Second 11, now 8. Third 19, now 18. One bidet at a time, a shorter toilet jet, longer breaks, less wind.

- **The Memeweaver, 25 December, round 2.** The notifications are gone. Instead a needle sews a line of stitches through where you're heading (`src/needle.js`). As long as he has a hand up, nothing gets to his face: an ally's hit is taken by a hand that blocks for him, and one call is worth about one hand. The returned eight ball goes back to the puppet Slayer and cuts a thread (this replaces "Corner Pocket brings the Memeweaver down"). In the second phase his hands fight whenever nobody is on strings. The first ally you call wakes the nearest hydrant, once per fight.

- **From Etienne's run, 25 December, round 1.** Act 6 has its song. The Memeweaver's hand in the intro is palm down with a thin thread from every fingertip, and all puppet strings are thread now (ropes stay on the platforms). Jon holds the hose up on the end screen and the water comes out of it. Father Jon's ghost is no longer cut in half by lamp posts. Act 1 sludge stays green after you've been to Act 6. The shaders the Act 2 and Act 6 bosses need are ready before they show up.

- **Lag spikes** (Etienne, 25 December, Act 6). three.js deletes a shader when the last thing using it goes away, so every new group on an empty field built the character shader again, and Copypasta built his on every copy. Shaders stay now (`src/keep.js`), and the common ones are made ready before the fight. Starting from "Continue" or the Acts menu prepares them too.

- **The shared scoreboard is on** (25 December): `https://jon-hose-scores.rozzo93.workers.dev`. Tested with a real save and load through the Scores tab.

- **The Hydrantagonist is in the bestiary** (Etienne, 25 December: the name stays). Act 6, next to The Memeweaver. It shows up once you've met him, and counts how many times you've cut him loose.

- **Copypasta clones for real** (Etienne, 25 December). He throws a noodle at an enemy within 19 m, and an outline next to him fills with spaghetti from the feet up (4 to 6 seconds), then turns into a regular enemy at full health, never gold or platinum. Alone, he makes another Copypasta. No limit on how many in total. Limits at any moment: 11 enemies on the field (6 in the Memeweaver fight), two copies being filled, four Copypastas. 9 to 12 seconds between copies, 13 to 17 before a new Copypasta makes its first. Hosing the copy lowers it again. Soaking, launching or killing him drops it. Clones give no suds, but drop health and water like anybody else. `src/noodle.js`, `src/loom.js`.
- **The Neighbor's wave** played the tutorial's success jingle when you dashed through it in a fight. Now it's a whoosh.

- **The Quakewalker's waves lift the ground** (Etienne, 25 December: "should ripple the ground, give it bit more oomph"). `src/ripple.js`. A real ring of the floor rises, cracks open and drops, with two smaller ripples behind it. Stomps, leaps, his entrance and his phase change all do it, and so do the ally's stomps and the puppet in Act 6. Damage, speed and timing are unchanged.

- **Ass Man nerf** (Etienne, 25 December: "a lot of getting hit for high damage especially in the last phase", and the ground attacks are hard to see). About a quarter less damage across the board (`DMG` in `src/assman.js`). Last phase: longer pauses, longer wind-ups, four storm rings instead of five, one shockwave after the butt drop instead of two, he's always winded after it, and half the wind.
- **Clearer warnings:** a mark follows you from the moment he jumps, amber, then red where he'll land. His rings are red-orange instead of gold. Shockwaves from every boss now stand up off the ground, and his lanes have raised edges.
- **Ass Man's last words** only point to The Quakewalker. Jon asks "How do I get to him?".
- **Ally banner** played again after the fall to Act 4. It now switches itself off once it has played.

- **Ass Man's laser, boss and ally:** a ball of light grows while hoops get pulled into it (`Charge` in `src/airbeam.js`), and he bends further the higher he aims, so the beam leaves him straight. The boss takes 1.5 seconds to charge, up from 1.25 (`CHARGE` in `src/assman.js`). Starting over mid-laser no longer leaves the beam behind.

- **Corner Pocket on The Memeweaver:** same small hit, and it brings his face down for 7 seconds, like losing a hand does (`floor` in `src/weaver.js`). It used to do 520 and nothing else.
- **Corner Pocket on The Slayer:** 150 damage (was 520) and 7 seconds on the floor (was 4.6). Etienne: "the stun is the reward". `POCKET` in `src/slayer.js`.

- **Ass Man:** once the fight starts, Mario watches from his cloud out past the edge. He used to hang over the middle of the plaza.

- **Father Jon's Cooldown:** damage goes in while time is stopped (Etienne, 25 December: "so you know when to stop spraying"). Everybody you hit shows a health bar. At zero they say DONE and go pale, and they all go down together when time starts. Gold and platinum now take every hit; before, a whole stop's worth of spray counted as one hit and was capped at 45% of their health. Also fixed: bubbles and puppet strings stopped working after a time stop.

- **Enemies page** in both menus: everybody you have met, act by act. A portrait of the real model, what they do, what to do about it, what gold changes, and how many you have washed. "?" for the ones you haven't met; later acts aren't listed until you get there. Bosses, gold, platinum and puppets are in it too. New files: `src/lexicon.js`, `src/lexicon.css`, `assets/e_*.webp`, `assets/faces.webp`.

- **Newer-version notice** no longer pushes the pause menu apart. It has a strip of its own across the top.

- **Benediction cards:** plain numbers again, no more "% of a Thug’s health". The first copy of a card just says what it does. Green shows up on an upgrade only: how much harder it hits, or before and after.

- **Golden hydrant:** no halo while it is caked in sludge. It lights up when the hydrant is clean.

- **Water bar was empty.** The fire marker added on the 24th shared an id with the bar, so the bar never filled. Fixed.
- **High scores, 25 December:** name and "Post score" at the end of a finished run, and a Scores tab on the title screen. The shared board is running.
- **Claws Out (Catienne's borrowed power), 25 December:** a dash at somebody is a pounce now, and it jumps to the next one by itself, up to five slashes, each for just over half of a normal enemy's health. Numbers in `POUNCE` in `src/gift.js`.
- **Last bow, 25 December:** all seventeen allies have a place on stage if you've unlocked them (`WINGS` in `src/travel.js`). Bjarki, Jónus, DJ Molex, The Dummy and Slimak were missing. Music starts 15% quieter.
- **Memeweaver's hands, 25 December:** each hand has a bar with three notches. Every third knocks it out and brings his face down. When all three are gone the hand is dragged off for good, and so are its slams, sweeps and claps. `LIVES` in `src/weaver.js`.
- **Ally badge in boss fights, 25 December:** allies no longer charge the next call themselves. Hits on a boss who can't be hurt charged it too, which is why the Memeweaver filled it every eight seconds.
- **Cooldown, 25 December:** time starts again the moment a wave ends or a scene starts. It used to carry on into the benediction.
- **Newer version notice:** an open page checks `version.json` every three minutes and says so on the title and pause screens. Write a new number into it with every push.
- **Benediction cards, 25 December:** each card leads with what it adds, in green, with "before → after" under it once you own a rank. Damage is a share of a common enemy's health in the act you're in (Thug, Mummy, Digger, Sparkplug, Copypasta) instead of a bare number. `FOES` and `gain` in `src/build.js`.
- **DJ Molex, 25 December:** he plays for 13 seconds (was 10), so there are three drops instead of two (`SET` in `src/recruits.js`). While he plays you run 35% faster, water comes back twice as fast, blast, dive and dash reload twice as fast, you heal 2.5 HP a second, and the music speeds up. His borrowed power is Encore: every blast and dive plays again half a second later, for free (it replaces On the Beat).
- **The Crackler reaches you in the air, 25 December:** beam, dash, Lights Out, neck crack and orbs all did nothing above about 2.3 m. The beam and both dashes aim up now, the neck crack hits its half at any height (with a wall of light down the middle), and orbs drift up after you. Back Crack is still "get off the floor".
- **Power Cut (Act 5), 25 December:** the floor is lit from the start of the act now, so the cut shows. Each transformer runs its own quarter: the quarters die one after another, floor and wall lights both, flicker while their transformer is being charged, and light up outwards from it when it's full. `mainsStep` in `src/volt.js`.
- **Water Main (Act 4):** the road stands up on both sides when the main cracks, so the truck is in a trench. All three piles are there from the start and stay solid until the truck rams them. Beggo sits at the real gun and aims it: at whoever is near the truck, otherwise at the pile. New file `src/convoy.js`, numbers in `ROAD`.
- **Petting:** when Mario or Catienne are done they come to Jon for ten seconds. E on the ground (the dive button on a controller) pets them, and whoever is petted stays until the next enemy shows up, even into the next wave or the next act, for one last attack: Catienne's big pounce, Mario's bork. Numbers in `PET` at the top of `src/pals.js`.
- **Music after a Cooldown:** it stayed slow and muffled if the freeze ended with nobody in the street, which was every boss fight. Fixed.
- **Unlocking an ally:** the screen shows the new face arriving in your row of allies, with "Equip now" and "Save for later". Saved ones carry a New tag in the pause menu until you pick them.
- **Second Wind** moved from Body 3 to Body 5, Communion from 5 to 3. **To decide:** Chambered (Blast 3, 15% faster reload) and Communion (Body 3, 2 HP a kill) are only numbers, the other tiers change how you play. Suggestions: Chambered: a blast that kills reloads at once. Communion: kills heal 2 HP, 6 when you're under half health.
- **Fires (Arson, Douse the Flames):** no more endless reinforcements. Each fire has its own crew (7 for the car, 6 and 7 for the boilers), they arrive around the fire, and when they are beaten nobody else comes. Kills and hosing both fill the Benediction bar. The second boiler waits until the first is out, or 24 s if its crew is still standing.
- **Noticing the fire:** opening shot of the first boiler bursting, a red column and a flame badge with distance and heat left, one warning at 20%, and the objective says so when smoke is what's hurting you (over 40%).
- **To decide:** the same endless arrivals are used in Water Main (Act 4) and Power Cut (Act 5), and in the "hold out for 45 to 50 seconds" waves. Suggestion: fixed crews per hydrant and per transformer, and every kill takes a second off the clock in the hold waves.
- **Slayer's ending:** "I'm not the one you have to worry about", the smog opens on Cloudline's gate with somebody on a throne above it, and a toilet roll lands next to Jon. New Slayer line at the end: "Ask Bertha for a lift. She goes straight up."
- **Act 2 to 3:** you steer the truck up through the clouds and smash every notice on the way ("NO TRUCKS", "SPEED LIMIT 5"), then through the front gate. The arch and the broken doors stay where they landed for the rest of the act, and the gate is on Beggo's bill.
- **Ass Man's entrance:** the gym clothes no longer have a cape, Mario lifts one leg instead of his whole back half (both hind legs were tied to one bone, the cat had the same fault), he leaves Mario on a cloud, sits on his throne and it wakes up under him. Mario watches the fight from the cloud. **To decide:** Jon's "Do you ever get off that thing?" now comes right after he sat down. Suggestion: "You brought a toilet to a fight?"
- **Slam then ring:** every landing that sends out a ring now holds the ring for 0.6 s first. Measured 6 m away: the hit came 0.10 s after the landing before, 0.70 s now. Rings that are an attack on their own are unchanged.
- **Benediction:** wind and rings stop when it starts, and if Jon is over the edge he is put back on solid ground. Fights fade to black for a moment before a boss scene.
- **Snail Man:** the first blast only costs him the snail. He squeezes it at you from range (three lumps of slime, or one scraped off himself once it's gone). They can be hosed away or blasted back.
- **Slimak:** the loose snail comes out of its shell and slowly climbs the nearest wall or lamp post to leave. Touch it first and it joins as a secret ally. His call slimes everybody, then he rolls; each blast makes him faster and hit harder. Still open: how long the getaway should take (about 15 to 30 seconds now).
- **Potato:** cutting him in half no longer counts as a kill or drops loot, the halves do. A clear-the-street moment takes him whole, so no halves are left standing during cards or unlocks.
- **The Neighbor** gets her introduction the first time she shows up, in the garden, at street level.
- **Opening** (`src/opening.js`): the street first, then Jon, then a voice. Beggo's rental scene is untouched. Father Jon is "???" with a ghost portrait until he's unlocked (three deaths), isn't on stage at the end or on strings in Act 6 before that, and shows himself once a run, at the first benediction (`src/spirit.js`).
- **Beggo's bill** (`src/bill.js`): scratches, dents, scorch, electrical, steam, falls, ass marks, footprints, rope burn and stickers. A bot earned about 29,000 suds over six acts and did about 6,300 of damage.
- **Memeweaver's hydrants** (`src/hydmon.js`, sculpted in `sculpt/hydmon.mjs`): two come up beside him when the fight starts. Drink from one for half a second and he turns it into the Hydrant. Three moves: belly jet, stomp, hose spin. Cutting its three threads drops his hand, brings his face down and gives you the hydrant back. Each works once a fight, one at a time.
- **On-screen text rules:** one hint per enemy, on its card. Tips explain how something works, never what you can already see. The small line under a banner is a joke or an instruction. One message at a time, no popups that narrate.
- **The truck** (`sculpt/props.mjs`, `src/truck.js`): new model, parked nose out in front of Beggo's shop. Fresh lacquer at the start of a run; each entry on the bill leaves its mark (28 at most) and the whole thing gets muddier with the total. The marks come from the bill, so a saved run gets the same truck back.
- **Intro:** a voice with no name or face, "Find the Shopkeeper", the sign comes on, and you walk over to him.
- **The golden hydrant** (`Holy` in `src/hydrant.js`): caked for all of Act 1, hosing only makes it wobble. The first beat of the Cloud's outro rinses it, and its halo and beam come on.
- **The Neighbor's bass** is the dummy's alarm wall (`bassWall` in `src/lesson.js`): one the first time, two after that. Dash through it.
- **First benediction:** two lines, and he waits for a click.
- **Pause:** resumes at once, camera locked. **Fake YOU WIN:** the whole street freezes behind it.
- **Cloudline:** plaza radius 23 m to 27 m (38% more floor). The fountain is only a fountain. Three hydrants round the rim and one on each side landing.
- **Hydrants** start covered in sludge. A ring on the ground shows what's left, and an empty one goes grey under an EMPTY sign.

## Build tiers: 3, 5 and 10 (24 December)
| Path | 3 | 5 | 10, the capstone |
|---|---|---|---|
| Blast | Chambered | Judgment | **Double Barrel**: two blasts loaded instead of one, each paid for |
| Hose | Riptide | Deluge | **Main Line**: twice as thick, goes straight through people |
| Air | Updraft | Thunderhead | **Stormborn**: lightning keeps striking while you're in the air |
| Body | Communion | Second Wind | **Holy Shell**: a bubble takes one hit and bursts, back in 8 s |
| Council | Quorum | **Borrowed Power**: your ally lends you a power | **Full House** |

- 300 simulated runs per path: if you always take your path's card, the capstone comes around wave 12 or 13 of 38 (early Act 3), with time for a second one. Picking at random never gets one.
- Council cards unlock act by act, so on a first run Full House comes around wave 33. On later runs, around wave 10. Council cards have three ranks now, because with two it stopped at exactly ten.
- Bosses: from the call until the borrowed powers wear off, the allies themselves take at most 10% of a boss's health (20% for a pair) (`tame` in `src/summon.js`). Until 28 December Jon's own hits counted too and faded to 3%, so a boss looked immune for 10 to 15 seconds after a call. Now his own hits always land in full, except in stopped time (a quarter).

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
- Memeweaver's opening phase, same bot, two ways: going for stuck hands takes 18 s, camping at his feet with a hydrant takes 67 s. Later phases keep their old numbers.
- **Watch for tomorrow:** Douse the Flames. The bot took by far the most damage there. It is bad at fire, so I left it alone, but see if people struggle.

## The big list from 23 and 24 December, as it was written then

**1. Benedictions: fewer and heavier.** A full run hands out about 36 of the 56 ranks in the game, so by Act 5 everybody owns nearly everything and the choice stops mattering.
- **Note, 24 December:** the capstones at 10 cards need the current number of cards, so A no longer fits as written. C is now my pick.
- *A:* one after every second wave plus one per boss, about 20 a run. The waves in between pay suds and heal a little.
- *B:* same number as now, but cap a run at 3 paths. The other two close when you commit.
- *C:* leave the count, make rank II and III change how a card behaves instead of adding a percentage.

**2. Beggo's shop.** Goes well with 1A, because suds do nothing today except score. He opens the side of the truck between acts: three shelves, one of each. Suggested stock: raise a card you own by a rank, swap a card, a full tank and heal, half an ally badge, one sealed mystery box. No new benedictions on sale, so it cannot add to the bloat.

**3. Duo moves, by role instead of by pair.** 120 hand-made duos is too much. Give every ally one of five roles, and let the pair of roles decide the finisher. That is 10 finishers that cover nearly every pair, and two allies with the same role double their own move:
- *Nuke* (Slayer, the Dummy, Jónus, Gary, Ass Man), *Quake* (Quakewalker, DJ Molex), *Hold* (Cloud, Memeweaver, Mario, Bjarki), *Spark* (Crackler, Gobbi the Dictator), *Care* (Beggo, Father Jon, Catienne).
- Examples: Hold + Nuke gathers them up and then drops it. Hold + Spark chains through everyone held. Care + anything leaves its effect on your hose for 8 seconds. Start with three and see if they feel good.

**4. More allies.** Models that are ready and would only need a move and an unlock: the Neighbor, Garbage Ass, the Mummy, the Chief of AI, Gobbi the host, Evil Hósi, the Chinman, Potato Bjarki, Brenda, Kevin. Pick the ones you want.

**5. New game plus.** Still open: what should change besides health?

**6. Allies: built on 24 December.** Every ally now lends Jon something while they are out (`src/gift.js`), and fewer of them clear the screen alone. Share of a 14-strong Act 4 crowd's health each one takes with Jon standing still: Dummy 84%, Beggo 79%, Bjarki 75%, Slayer 74%, DJ Molex 74%, Crackler 70%, Memeweaver 68%, Cloud 60%, Quakewalker 59%, Catienne 58%, Gary 57%, Gobbi 55%, Ass Man 48%, Jónus 47%, Mario 22%, Father Jon 2% (he stops time instead). Still open: which of these feel too strong or too weak in real play.

## Music
| Slot | Track |
|---|---|
| Act 3 | Ascension Stage (Etienne, Suno), 136 BPM |
| Act 4 | Anvil Stomp, 100 BPM |
| Act 5 | Neon Circuit Breaker, 141 BPM |
| Quiz show | "Press Your Luck", 25 December: plays from the start, then goes round from 0:07.7 to 0:54.1 (`assets/quiz.mp3`) |
| The Slayer (boss 2) | "Break Shot", 25 December, 150 BPM. The last hit lands on the first beat (`assets/boss2.mp3`) |
| Ass Man (boss 3) | boss3.mp3 from Etienne, 25 December, 164 BPM |
| The Quakewalker (boss 4) | boss4.mp3, 25 December, 187 to 190 BPM. The held last chord fades under the intro |
| The Crackler (boss 5) | boss5.mp3, 25 December, 176 BPM |
| The Memeweaver (boss 6) | "The Winding Act", 25 December, 119 BPM |
| Last bow and end screen | "Sanctum of Light", 25 December, 113 BPM (`assets/ending.mp3`) |
| Act 6 | "Midnight Carnival", 25 December, a waltz at 177 BPM. The last hit lands on the first note (`assets/act6.mp3`) |

New songs go through `sculpt/loop.py`: whole bars, no fade, last note over the first. For one stretch of a song, `sculpt/loop_section.py`. For a song that ends on a last hit, `sculpt/loop_end.py`. Add the two numbers it prints to `LOOPS` in `src/audio.js`.
