// Jon Hose 2's shared scoreboard: one Cloudflare Worker and one small D1 database. The game asks for the list and sends a score at the end of a run.
const ORIGINS = ['https://etienneg93.github.io'], TOP = 50, PER_HOUR = 120;
const TABLE = 'CREATE TABLE IF NOT EXISTS scores (run TEXT PRIMARY KEY, name TEXT NOT NULL, suds INTEGER NOT NULL, time INTEGER NOT NULL, falls INTEGER NOT NULL, at INTEGER NOT NULL)';
// Everybody's best run. With MAX() SQLite takes the other columns from the same row.
const BEST = 'SELECT name, MAX(suds) AS suds, time, falls, at FROM scores GROUP BY name COLLATE NOCASE ORDER BY suds DESC, time ASC LIMIT ?';
const whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
const clean = (s) => typeof s === 'string' ? s.replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16) : '';
export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin'), head = { 'Access-Control-Allow-Origin': ORIGINS.includes(o) || /^http:\/\/localhost(:\d+)?$/.test(o || '') ? o : ORIGINS[0], 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin', 'Cache-Control': 'no-store' };
    const say = (body, status = 200) => Response.json(body, { status, headers: head });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: head });
    try {
      await env.DB.prepare(TABLE).run();
      if (req.method === 'POST') {
        const text = await req.text(); if (text.length > 1000) return say({ error: 'too long' }, 413); let b; try { b = JSON.parse(text); } catch { return say({ error: 'not json' }, 400); }
        const name = clean(b.name); if (!name || !/^[\w-]{8,40}$/.test(b.run || '') || !whole(b.suds, -1e6, 1e6) || !whole(b.time, 300, 172800) || !whole(b.falls, 0, 9999)) return say({ error: 'bad score' }, 400);
        const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM scores WHERE at > ?').bind(Date.now() - 3600000).first(); if (n >= PER_HOUR) return say({ error: 'busy' }, 429);
        await env.DB.prepare('INSERT OR IGNORE INTO scores (run, name, suds, time, falls, at) VALUES (?, ?, ?, ?, ?, ?)').bind(b.run, name, b.suds, b.time, b.falls, Date.now()).run();
      } else if (req.method !== 'GET') return say({ error: 'no' }, 405);
      const { results } = await env.DB.prepare(BEST).bind(TOP).all(); return say({ scores: results });
    } catch (e) { console.error(e); return say({ error: 'database' }, 500); }
  } };
