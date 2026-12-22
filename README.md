# Jon Hose 2 (playtest build)

Third-person 3D action in three acts: Hosetown, the Boiler District and Cloudline. The hose is the weapon and the movement, both from one tank.

**Run it:** any static web server in this folder (`npx serve`, or push it to GitHub Pages). No build step. Three.js loads from jsDelivr.
It needs a server because browsers block ES modules and models over `file://`.

| Control | Keyboard and mouse | Gamepad |
|---|---|---|
| Move / aim | WASD / mouse | Sticks |
| Spray | Left mouse | RT |
| Blast (recoil launches you) | Right mouse or F | LB / LT |
| Jump, hold to hover | Space | A |
| Dive from the air | E or C | X |
| Boost (dodge) | Shift | B / RB |
| Call your ally | Q | Y |
| Pause / mute music | Esc or P / M | Start |

## Where things are
- `src/player.js`: Jon. Every movement number is in `TUNE` at the top.
- `src/enemies.js`: stats in `DEF`, attack tokens in `tokens`.
- `src/boss.js`: The Cloud. Attack order per phase is in `PLAN`.
- `src/build.js`: every benediction, its ranks, the four paths and their bonuses.
- `src/ride.js`: the truck ride to Act 2 (`Ride`) and the launch to Act 3 (`Launch`).
- `src/slayer.js`: The Slayer, his pool balls and the eight ball. Same `PLAN` layout.
- `src/assman.js`: Ass Man, on the throne and off it. Same `PLAN` layout.
- `src/allies.js`: everyone you can call, what they do and how each one unlocks (spoilers). Unlocks are kept in the browser's local storage.
- `src/air.js`: Gasbags, Bidet Turrets, gas clouds and wind lanes.
- `src/blaze.js`: the spreading fire. `rate` is roughly metres per second.
- `src/hazards.js`: steam vents and slag. `src/burner.js`: the burning car and boilers that feed a fire.
- `src/marks.js`: waypoint and hydrant markers. `src/ui.js`: HUD, including the dodge indicator (`sense`).
- `src/main.js`: stages for every act (`WAVES`: groups, `blaze` or `hold`, `wind`, `*` for an elite), the benediction sequence and its timings (`blessing`), story lines, camera, post effects.
- `src/world.js`: all three districts (`hosetown`, `boiler`, `cloudline`, `W.load(stage)`), `W.edge` for the drop in Act 3, collision, washable street, wet reflections.
- `src/rig.js`: procedural animation. `src/look.js`: shading.
- `assets/*.glb`: skinned models. Bind pose has identity rotations, so they open in Blender or Godot.
- `sculpt/`: the source for every model. `npm i`, then `node sculpt/jon.mjs` or `node sculpt/goons.mjs mook`.
  The scripts read portraits from the first game's `sprites/` folder; clone it next to this folder or set `JH1_SPRITES`.

## Hose and blast
Spray soaks enemies. A blast hits soaked enemies for up to 90% more and uses the soak up. Hose kills drop 18 water. The first two kills of a blast drop about 5 each and the rest drop none. Hydrants hold 130 and refill slowly. Mummies shrug off a blast until they are wet. Gold elites ignore the knockback until they are soaked. Aiming straight down and hitting nobody costs less, so blast jumps stay cheap.

## Rules this build follows
- Forgiveness (Maddy Thorson, Celeste): coyote time, jump buffering, softer gravity at the jump's peak.
- Camera (John Nesky, 50 Game Camera Mistakes): it never turns against the player, and it pulls back in the air to show the landing.
- Shake (Squirrel Eiserloh): impacts add trauma, shake is trauma squared.
- Impact (Jan Willem Nijman, The Art of Screenshake): hit-stop, camera kick, knockback, things left behind (washed street).
- Combat (id Software, DOOM 2016): moving forward refuels you. Kills drop water.
- Animation (David Rosen, Overgrowth): a few authored poses, with springs and IK doing the rest.
- Characters (Valve, Team Fortress 2): silhouette first, rim light instead of outlines.
- From Jon Hose 1: the drawn rim is the hitbox, and don't soften the game.
