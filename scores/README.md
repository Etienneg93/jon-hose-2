# The shared scoreboard

One Cloudflare Worker (`worker.js`) and one D1 database. The free plan covers it many times over.

## Set it up once

You need a free Cloudflare account and Node.

```powershell
cd scores
npx wrangler@latest login     # opens your browser
npx wrangler@latest deploy    # prints the address
```

The database id is already in `wrangler.jsonc`. To set this up on another account, remove `database_id`: Wrangler 4.45 or newer then makes the database on the first deploy. The Worker makes its own table.

It's running at `https://jon-hose-scores.rozzo93.workers.dev`, and `BOARD` at the top of `src/scores.js` points there. If you ever move it, put the new address there, change the number in `version.json` and push. On localhost the board is off. The address isn't a secret. Scores people posted before that are sent the next time they open the Scores tab.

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
