# The shared scoreboard

One Cloudflare Worker (`worker.js`) and one D1 database. The free plan covers it many times over.

## Set it up once

You need a free Cloudflare account and Node.

```powershell
cd scores
npx wrangler@latest login     # opens your browser
npx wrangler@latest deploy    # makes the database and prints the address
```

Needs Wrangler 4.45 or newer: that's what lets the deploy create the database without an id. If it asks for one anyway, run `npx wrangler@latest d1 create jon-hose-scores` and put the `database_id` it prints into `wrangler.jsonc`.

Put the address it prints (`https://jon-hose-scores.<you>.workers.dev`) in `BOARD` at the top of `src/scores.js`, change the number in `version.json` and push. The address isn't a secret. Scores people posted before that are sent the next time they open the Scores tab.

## Good to know

- One row per player on the board: their best run. Upper and lower case count as the same name.
- The score is the "Final score" on Beggo's bill, so it can be negative. Only runs that start in Act 1 count.
- It stores a name, the score, the time, the number of falls and when. No IP addresses.
- The game runs in the player's browser, so somebody who wants to can post a made-up score. Fine for friends.
- Only pages on `https://etienneg93.github.io` can use it (`ORIGINS` in `worker.js`). The copy on claude.ai keeps its scores on the device.

## Remove a score

```powershell
npx wrangler@latest d1 execute jon-hose-scores --remote --command "DELETE FROM scores WHERE name = 'Somebody'"
```
