# Jon Hose 2 (playtest build)

[Watch the trailer](https://etienneg93.github.io/jon-hose-2/trailer/)

Third-person 3D action in six acts: Hosetown, the Boiler District, Cloudline, Rubble Row, the Grid and the Loom. The hose is the weapon and the movement, both from one tank.

**Run it:** any static web server in this folder (`npx serve`, or push it to GitHub Pages). No build step. Three.js loads from jsDelivr.
It needs a server because browsers block ES modules and models over `file://`.

| Control | Keyboard and mouse | Gamepad |
|---|---|---|
| Move / aim | WASD / mouse | Sticks |
| Spray | Left mouse | RT |
| Blast (recoil launches you) | Right mouse or F | LT |
| Jump, hold to hover | Space | A |
| Dive from the air | E or C | X or LB |
| Dash (dodge) | Shift | B / RB |
| Call your ally | Q | Y |
| Skip the tutorial | T | View / Share |
| Pause / mute music | Esc or P / M | Start |

Controller buttons can be changed under Controls, on the start screen or while paused. Prompts follow whatever you last touched, with Xbox, PlayStation or Switch names.

**Steam Deck, desktop mode:** Steam turns the controls into a keyboard and mouse there, so the browser sees no controller. Hold the Menu button (☰) for a few seconds to switch to gamepad. If the browser still doesn't see it and came from Discover, run `flatpak --user override --filesystem=/run/udev:ro org.mozilla.firefox` (or `com.google.Chrome`) once and restart it. Without any of that the game also accepts what the Deck sends: A jump, L1 dive, R1 dash, R2 spray, L2 blast, View ally.

## Where things are
- `src/player.js`: Jon. Every movement number is in `TUNE` at the top.
- `src/enemies.js`: stats in `DEF`, attack tokens in `tokens`.
- `src/boss.js`: The Cloud. Attack order per phase is in `PLAN`.
- `src/acts.js`: the whole run. `WAVES`, dialogue, health scaling, and the waves with their own rules (garden, water main, aftershocks, power cut).
- `src/build.js`: every benediction, its ranks, the five paths and their bonuses. Each Council card is a boss's trick and joins the pool once that boss is beaten (`from`, `boss`).
- `src/ride.js`: the truck ride to Act 2 (`Ride`) and the launch to Act 3 (`Launch`).
- `src/slayer.js`: The Slayer, his pool balls and the eight ball. Same `PLAN` layout.
- `src/assman.js`, `src/quake.js`, `src/crackler.js`: Ass Man, The Quakewalker, The Crackler. Same `PLAN` layout.
- `src/weaver.js`: The Memeweaver, his hands, the captions and the possessed council.
- `src/travel.js`: the skydive to Act 4, the throw to Act 5, the pull to Act 6 and the ending.
- `src/garden.js`: Jon's plants and the Neighbor. `src/neighbor.js`: the Neighbor as a regular enemy.
- `src/convoy.js`: Act 4's delivery: the trench, the three piles, the truck and Beggo on its gun.
- `src/lexicon.js`, `src/lexicon.css`: the Enemies page. Its portraits come from the models: `sculpt/portraits.mjs`, `sculpt/portraits-boss.mjs`, `sculpt/faces.py`.
- `src/scores.js`: the scoreboard. `scores/` is the small service that shares it between players.
- `src/fresh.js`: tells people with an old tab open that there's a newer version (`version.json`, changed with every push).
- `src/pals.js`: Mario and Catienne coming over to be petted, and the one last attack it earns.
- `src/cine.js`: every boss entrance and exit, line by line, the scene where an ally joins you, and Beggo renting out his truck (`rental`). Act 3 opens with Ass Man in disguise, walking Mario (`stranger.glb`).
- `src/rail.js`: the Railgun and its rack in the practice yard.
- `TODO.md`: what's open, and what's waiting for a decision. `CHANGELOG.md`: what's been done.
- `src/earth.js`: Diggers, Rubblers, Stalkers, barricades and flying rubble.
- `src/sight.js`: what the benedictions look like when they go off.
- `src/wire.js`: a length of electricity between two points.
- `src/dispenser.js`: the Thug-O-Mat, the practice yard's enemy dispenser.
- `src/overdrive.js`: the Crackler when you call him.
- `src/volt.js`: lightning, live floor, charge, Sparkplugs and Coils.
- `src/loom.js`: Copypasta and Clickbait.
- `src/champion.js`: platinum champions (winged, bubbled, stormy, volatile) and marionettes. In a wave list, `*` is gold, `!` is platinum and `~` hangs on strings.
- `src/climb.js`: Act 2 to 3: the climb through the notices, the gate crash, and what the Slayer points at.
- `src/shock.js`: rings that follow a landing, and the moment they wait before they go.
- `src/ripple.js`: The Quakewalker's waves, which lift a ring of the real floor as they pass.
- `src/noodle.js`: spaghetti strands, and the form Copypasta fills up when he copies somebody.
- `src/cheeks.js`: Ass Man's air: domes, prints in the floor, the dash and the scorch marks.
- `src/needle.js`: the needle the Memeweaver sews the stage with.
- `src/marionette.js`: the Memeweaver as an ally: dancers on strings, his two hands, the clap
- `src/keep.js`: keeps shaders once they're built, and has the common ones ready early.
- `src/slimak.js`: Slimak the snail as an ally: slimes everybody, then rolls through them. Blast him to speed him up.
- `src/extras.js`: Hósi Slimak and his snail (knocked loose it sneaks off up a wall; catch it to unlock it), Burrito Jon, the DJ, the Chief of AI.
- `src/cast.js`: Garbage Ass, Jónus, the Potato, Evil Hósi, the Chinman, Gobblivion. Models in `sculpt/cast.mjs`.
- `src/panel.js`, `src/pause.css`: the pause screen, a pump panel with one riser per path.
- `src/burst.js`: the parry, the ring a dive sends out, and the bolt at the end of a dash.
- `src/scrap.js`: the bonus round. Beggo's scrapyard, a car that comes apart, and Beggo picking it up.
- `src/scroll.js`: the feed between Act 5 and 6, its clips and its skip buttons.
- `src/wheel.js`: hold to swap allies. `src/swipe.js`: claws.
- `src/skip.js`: the rooftops between Act 4 and 5, and the truck that skips across them.
- `src/live.js`: being live in Act 5, and the film that shows it first.
- `src/dummy.js`: the tutorial's target dummy, which teaches soak, blast, dive and dash. `src/thread.js`: the Group Thread card.
- `src/show.js`: ON THE CLOCK, the quiz in Act 5, with its stage and its film. Nothing spawns while it's on. Questions and answers are at the top.
- `src/golden.js`: the introduction the first time each enemy turns up, and the longer one for its golden version. All the one-liners are in `HI` and `WHO`.
- `src/moments.js`: each boss's trick at half health, the one rescue per boss, and what the Memeweaver does to hydrants.
- `src/roll.js`: the Mummies' thrown toilet rolls and the paper streamers they leave.
- `src/puppets.js`: the moves the Memeweaver's captured bosses perform while they hang on his threads.
- `src/cloudface.js`: the pixel face on the Cloud's monitor, shared by the boss, the ally and the portraits.
- `sculpt/jonhead.mjs`, `sculpt/flatface.py`: Jon’s head. The second one takes the lighting out of a portrait and lines its features up with the sculpt.
- `src/sidekick.js`: the picked ally who stands behind Jon on the menu once you've played before.
- `src/council.js`: the Council chamber, where a beaten boss hands over his benediction, and all five do once the Memeweaver falls.
- `src/actmenu.js`: act select on the start screen.
- `src/portal.js`: the hoop into a bonus round.
- `src/bass.js`: DJ Molex's dance floor, the notes and his bass wave.
- `src/recruits.js`: the second wave of allies: Bjarki the Showman, Jónus, DJ Molex and the Dummy.
- `sculpt/facekit.mjs`: heads and painted faces for everybody without a portrait to work from. `sculpt/showmen.mjs`: the two hosts and their jackets. Run `node sculpt/slim.mjs assets/*.glb` after any bake.

The practice yard's pause screen lets you put on any benedictions you like.

Addresses for testing: `?yard` opens every ally and every Council card in the practice yard.
- `src/proc.js`: icons and effects that show an ability is ready or a benediction just fired.
- `src/pad.js`, `src/input.js`: controller menus, remapping, pads the browser doesn't recognise.
- `src/shot.js`: finds a clear camera angle once per shot, for summons, introductions and cutscenes.
- `src/summon.js`: the slow motion, spotlight, first-call lines and duo finishers when an ally arrives.
- `src/stages.js`: the districts for Acts 4 to 6, and the theatre around the Loom (`theatre`, painted backdrops in `SETS`).
- `src/allies.js`: everyone you can call, what they do and how each one unlocks (spoilers). Unlocks are kept in the browser's local storage.
- `src/air.js`: Gasbags, Bidet Turrets, gas clouds and wind lanes.
- `src/blaze.js`: the spreading fire. `rate` is roughly metres per second.
- `src/hazards.js`: steam vents and slag. `src/burner.js`: the burning car and boilers that feed a fire.
- `src/marks.js`: waypoint and hydrant markers. `src/ui.js`: HUD, including the dodge indicator (`sense`).
- `src/main.js`: the director that plays `WAVES`, save and continue, the benediction sequence and its timings (`blessing`), camera, post effects.
- `src/world.js`: the first three districts (`hosetown`, `boiler`, `cloudline`, `W.load(stage)`), `W.edge` for the drop in Act 3, collision, washable street, wet reflections.
- `src/rig.js`: procedural animation. `src/look.js`: shading.
- `assets/*.glb`: skinned models. Bind pose has identity rotations, so they open in Blender or Godot.
- `sculpt/`: the source for every model. `npm i`, then `node sculpt/jon.mjs`, `node sculpt/goons.mjs mook`, `node sculpt/council.mjs quake` or `node sculpt/earth.mjs digger`.
  The scripts read portraits from the first game's `sprites/` folder; clone it next to this folder or set `JH1_SPRITES`.

## Hose and blast
Spray soaks enemies. A blast hits soaked enemies for up to 90% more and uses the soak up. Hose kills drop 18 water early on and less in later acts. The first two kills of a blast drop a little and the rest drop none. Champions drop more. Washing sludge off the street is optional: 10%, 25% and 45% each pay a bonus, and 75% earns the bonus round after the boss. Hydrants hold 130 and refill slowly. Mummies shrug off a blast until they are wet. Gold elites ignore the knockback until they are soaked. Aiming straight down and hitting nobody costs less, so blast jumps stay cheap.

## Save data
Progress is saved on arrival at each act and shows up as Continue on the title screen. Unlocked allies, unlocked acts, enemies already introduced and controller buttons are kept separately. All of it lives in the browser's local storage.

## Rules this build follows
- Teaching (Koichi Hayashida, Super Mario 3D World): introduce an idea, develop it, twist it, then finish with it. Each act does this with one idea, and its boss is the exam.
- Forgiveness (Maddy Thorson, Celeste): coyote time, jump buffering, softer gravity at the jump's peak.
- Camera (John Nesky, 50 Game Camera Mistakes): it never turns against the player, and it pulls back in the air to show the landing.
- Shake (Squirrel Eiserloh): impacts add trauma, shake is trauma squared.
- Impact (Jan Willem Nijman, The Art of Screenshake): hit-stop, camera kick, knockback, things left behind (washed street).
- Combat (id Software, DOOM 2016): moving forward refuels you. Kills drop water.
- Animation (David Rosen, Overgrowth): a few authored poses, with springs and IK doing the rest.
- Characters (Valve, Team Fortress 2): silhouette first, rim light instead of outlines.
- From Jon Hose 1: the drawn rim is the hitbox, and don't soften the game.
