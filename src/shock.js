// The ring that follows a landing. It used to leave the same instant the landing hit, so whoever dodged the landing was still in the
// air of that dodge when the ring got there. Now it gathers where it is for a moment, plainly, and then it goes.
import { G } from './util.js';
export const HOLD = 0.6; /** It stands up off the ground, as tall as what you have to clear: a flat line is hard to see coming. */ const EDGE = 0.95;
/** x, z, r: where it starts. v: how fast. max: how far. wait: how long it gathers first. */
export const shock = ({ x, z, r, v, max, dmg, c = 0xffc23a, w = 0.05, a = 1.3, wait = HOLD, quake = 0 }) => { const at = { x, y: 0.07, z }, go = () => G.fx.ring(at, max, (max - r) / v, c, { r0: r, lin: 1, w, a, tall: EDGE }), q = { x, z, r, v, max, dmg, wait, w0: wait, quake }; if (wait > 0) { const R = Math.max(r, 1.6); q.ring = G.fx.ring(at, R, wait, c, { r0: R, lin: 1, w: 0.16, a: a * 1.1, fill: 1, tall: EDGE }); q.go = () => { q.ring.dead = true; q.ring = go(); }; } else q.ring = go(); G.waves.push(q); return q; };
/** True while it is still gathering. */
export const held = (w, dt) => { if (!(w.wait > 0)) return false; w.wait -= dt; if (w.wait <= 0) { w.go(); G.fx.shake(0.12); } return true; };
