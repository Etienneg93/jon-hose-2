// Finding somewhere to put the camera. Pick a clear spot once, before the shot, and then leave it alone: chasing obstacles frame by frame is what makes a cutscene twitch.
import * as THREE from 'three'; import { G, V } from './util.js';
const rc = new THREE.Raycaster(), dir = V(), YS = [0, 1.1, 2.4];
/** Collision only, and lamp posts don't count: something thin in the foreground is fine. */
const open = (o, d, max) => { const W = G.world, c = W.cyls; W.cyls = c.filter((q) => q.r >= 0.45); const t = W.ray(o, d, max, 0.3); W.cyls = c; return t; };
/** What is actually drawn, for awnings, stairs and everything else without collision. */
const drawn = (o, d, max) => { const L = []; G.world.stage?.traverse?.((m) => { if (m.isMesh && m.visible && !m.material.transparent && m.geometry.type !== 'PlaneGeometry') L.push(m); }); rc.set(o, d); rc.near = 0.4; rc.far = max; const h = rc.intersectObjects(L, false)[0]; return h ? h.distance : max; };
/** How much of the way from look to pos is free, 0 to 1. */
export const clear = (look, pos, mesh) => { dir.copy(pos).sub(look); const L = dir.length(); dir.divideScalar(L || 1); const a = open(look, dir, L + 0.25); return Math.min(1, (a >= L + 0.24 && mesh ? drawn(look, dir, L + 0.25) : a) / (L + 0.24)); };
const TURN = [0, 0.35, -0.35, 0.7, -0.7, 1.1, -1.1, 1.6, -1.6, 2.2, -2.2, 2.8, -2.8];
/** Turn, lift or shorten a shot until nothing is in it. Returns { a, y, s }; apply with `aim`. drift: how far the camera swings during the shot. */
export const solve = (look, pos, drift = 0) => { const r = V().copy(pos).sub(look), p = V(), at = (a, y, s) => { const c = Math.cos(a), n = Math.sin(a); return p.set(look.x + (r.x * c + r.z * n) * s, Math.max(0.4, look.y + r.y * s + y), look.z + (r.z * c - r.x * n) * s); }; let best = { a: 0, y: 0, s: 1 }, bv = -1; let n = 0;
  for (const y of YS) for (const a of TURN) { const c0 = clear(look, at(a, y, 1)), c1 = drift ? Math.min(clear(look, at(a + drift, y, 1)), clear(look, at(a + drift / 2, y, 1))) : 1; let v = Math.min(c0, c1); if (v >= 1 && n < 6) { n++; v = Math.min(clear(look, at(a, y, 1), 1), drift ? clear(look, at(a + drift, y, 1), 1) : 1); if (v >= 1) return { a, y, s: 1 }; } const q = v - Math.abs(a) * 0.05 - y * 0.05; if (q > bv) { bv = q; best = { a, y, s: Math.max(0.35, v * 0.92) }; } } return best; };
export const aim = (f, look, pos) => { if (!f || !f.a && !f.y && f.s === 1) return pos; const x = pos.x - look.x, y = pos.y - look.y, z = pos.z - look.z, c = Math.cos(f.a), n = Math.sin(f.a); return pos.set(look.x + (x * c + z * n) * f.s, Math.max(0.4, look.y + y * f.s + f.y), look.z + (z * c - x * n) * f.s); };
