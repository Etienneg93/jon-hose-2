// It's a rental. Everything that touches the truck goes on Beggo's bill, and the bill comes off your score.
import { G, V, rnd, pick, clamp } from './util.js'; import { play } from './audio.js'; import { wear } from './truck.js';
/** what it's called on the invoice, what one costs in suds, what goes up over the truck, and what he says the first time. */
export const PRICE = {
  scratch: ['Scratches', 50, 'SCRATCH', 'That’s a scratch. Scratches are extra.'], dent: ['Dents', 150, 'DENT', 'I heard that. That’s a dent. I know my dents.'],
  scorch: ['Scorch marks', 200, 'SCORCHED', 'That paint wasn’t rated for fire. Nothing I sell is.'], electric: ['Electrical damage', 250, 'SHORT CIRCUIT', 'Now the wipers only do Morse code. That’s going on the bill.'],
  steam: ['Steam damage', 600, 'STEAMED'], gate: ['One front gate, heavenly', 700, 'GATE'], fall: ['Fall damage', 800, 'FALL DAMAGE'], ass: ['Ass marks', 400, 'ASS MARK', 'Is that... both cheeks? On my bonnet?'],
  feet: ['Barefoot prints', 300, 'FOOTPRINT', 'Those are toes, Jon. There are toes on my roof.'], rope: ['Rope burn', 400, 'ROPE BURN'], hand: ['Helping hand', 300], meme: ['Stickers I can’t remove', 100, 'STICKERED', 'Somebody put a sticker on it. It says TOP TEXT.'] };
export const total = () => Object.entries(G.bill || {}).reduce((a, [k, n]) => a + n * (PRICE[k]?.[1] || 0), 0);
export const billReset = (b) => { G.bill = { ...(b || {}) }; said = new Set(Object.keys(G.bill)); wait = {}; wear(total()); };
let said = new Set(), wait = {}, box = null, boxOf = null, bt = 0; const t1 = V();
const where = () => { const W = G.world, T = W.truckM; if (!T) return null; if (boxOf !== W.boxes || G.convoy) { boxOf = W.boxes; box = null; let bd = 5; for (const b of W.boxes) if (Math.abs(b.y1 - 2.72) < 0.01) { const d = Math.hypot((b.x0 + b.x1) / 2 - T.position.x, (b.z0 + b.z1) / 2 - T.position.z); if (d < bd) { bd = d; box = b; } } } return box; };
/** How far a point is from the bodywork. */
export const reach = (x, z) => { const b = where(); return b ? Math.hypot(x - clamp(x, b.x0, b.x1), z - clamp(z, b.z0, b.z1)) : 99; };
export const charge = (k, n = 1, quiet) => { if (!G.bill) G.bill = {}; if (!quiet && (wait[k] || 0) > G.t && wait[k] - G.t < 2) return; wait[k] = G.t + 1.1; G.bill[k] = (G.bill[k] || 0) + n; wear(total()); if (quiet) return; const P = PRICE[k], T = G.world.truckM; play('clank', 0.5); if (T) { t1.set(T.position.x + rnd(-1, 1), 3.5, T.position.z + rnd(-1, 1)); G.popup(`${P[2]} −${P[1] * n}`, t1, '#ff8a6a'); G.fx.sparks(t1.setY(2), 10, 5); }
  if (P[3] && !said.has(k) && !G.sum && G.tut !== 1 && !document.getElementById('rad').classList.contains('on')) { said.add(k); G.ui.radio('beggo', P[3], 4); } };
/** What an attack leaves behind depends on whose act it is. */
const mark = () => { const a = G.WAVES[G.wi]?.act || 1, B = G.boss?.alive; return a === 5 ? 'electric' : !B ? 'dent' : { 1: 'electric', 2: 'scorch', 3: 'ass', 4: 'feet', 6: 'meme' }[a] || 'dent'; };
/** Shots that have just gone. Called before the dead ones are swept up. */
export const billShots = () => { for (const s of G.shots) if (s.dead && !s.bl && s.p && s.p.y < 4.2) { s.bl = 1; if (reach(s.p.x, s.p.z) < 1.1) charge(s.kind === 'fire' ? 'scorch' : s.kind === 'ball' ? 'dent' : s.kind === 'packet' ? 'electric' : s.kind === 'notif' ? 'meme' : 'scratch'); } };
export const billStep = (dt) => { if (G.state !== 'play' || !G.world.truckM || !where()) return;
  for (const w of G.waves) if (!w.bl) { const d = reach(w.x, w.z); if (w.r >= d && d < w.max) { w.bl = 1; if (d < 14) charge(mark()); } }
  for (const r of G.fx.rings.L) if (r.bad && !r.bl && !r.dead && r.t + dt >= r.dur) { r.bl = 1; if (reach(r.x, r.z) < (r.r1 || 2) * 0.9) charge(mark()); }
  if (G.boss?.alive && G.WAVES[G.wi].act === 3) for (const g of G.gusts) if (!g.bl) { g.bl = 1; if (rnd() < 0.34) charge('ass'); }
  for (const e of G.enemies) if (!e.gone && e.vel && (e.state === 'launch' || e.state === 'dying' || e.state === 'charge') && Math.hypot(e.vel.x, e.vel.z) > 7 && e.pos.y < 3 && !(e.bl > G.t) && reach(e.pos.x, e.pos.z) < e.r + 0.45) { e.bl = G.t + 1.5; charge('dent'); }
  if (G.slamT === G.t && G.slamT !== bt) { bt = G.slamT; const P = G.player.pos; if (reach(P.x, P.z) < 1) charge('dent'); }
  if (G.blaze?.h && !(wait.fire > G.t && wait.fire - G.t < 6)) { wait.fire = G.t + 0.5; const b = where(); let hot = 0; G.blaze.each((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, 3.4, (k) => { if (G.blaze.h[k] > 0.35) hot = 1; }); if (hot) { wait.fire = G.t + 5; charge('scorch'); } } };
/** The invoice, for the end of the run. */
export const invoice = (suds) => { const L = Object.entries(G.bill || {}).filter(([k, n]) => n > 0 && PRICE[k]).sort((a, b) => b[1] * PRICE[b[0]][1] - a[1] * PRICE[a[0]][1]), sum = total(), net = suds - sum, n = (x) => x.toLocaleString('en-US').replace('-', '−'); return { net, html: `<div class="inv"><h3>Beggo’s Hose Goods</h3><h4>Vehicle rental · one day · day ${G.day || 6}</h4><p><span>Suds earned</span><b>${n(suds - (G.bill?.skip || 0))}</b></p>${G.bill?.skip ? `<p><span>Truck skipping, freestyle</span><b>${n(G.bill.skip)}</b></p>` : ''}${L.map(([k, q]) => `<p><span>${PRICE[k][0]} <i>× ${q}</i></span><b>−${n(q * PRICE[k][1])}</b></p>`).join('') || '<p><span>Damage</span><b>None. Suspicious.</b></p>'}<p><span>Deposit</span><b>Withheld</b></p><p class="tot"><span>${net < 0 ? 'You owe Beggo' : 'Final score'}</span><b>${n(Math.abs(net))}</b></p><small>${net < 0 ? 'I know where you live. It’s my truck.' : sum ? pick(['A pleasure robbing you.', 'No refunds.', 'Come again. Bring a different truck.']) : 'I’ll find something.'}</small></div>` }; };
