// The Memeweaver sews. A needle as tall as a man runs a line of stitches across the stage, through wherever you're about to be.
import * as THREE from 'three'; import { G, V, clamp, lerp, rnd, sstep } from './util.js'; import { play } from './audio.js'; import { Cord } from './cord.js';
const GAP = 1.75, N = 13, t1 = V(), UP = V(0, 1, 0), LOOM = V(0, 25, -31); let geo = null, steel = null;
const make = () => { if (!geo) { const P = [[0, 0], [0.035, 0.35], [0.075, 1.1], [0.1, 2.2], [0.1, 3.3], [0.13, 3.7]].map(([x, y]) => new THREE.Vector2(x, y)); geo = [new THREE.LatheGeometry(P, 14), new THREE.TorusGeometry(0.17, 0.062, 10, 24).scale(1, 2.1, 1).translate(0, 4.0, 0)]; steel = new THREE.MeshStandardMaterial({ color: '#f4f5ff', metalness: 0.55, roughness: 0.2, emissive: '#cfd4ff', emissiveIntensity: 0.16 }); } const g = new THREE.Group(); for (const q of geo) { const m = new THREE.Mesh(q, steel); m.castShadow = true; m.frustumCulled = false; g.add(m); } return g; };
export class Stitch {
  constructor(b, step = 0.085, ang = rnd(6.283)) {
    const P = G.player, dx = Math.cos(ang), dz = Math.sin(ang), cx = P.pos.x + P.vel.x * 0.45, cz = P.pos.z + P.vel.z * 0.45, ph = rnd(6.28); this.b = b; this.t = 0; this.step = step; this.w0 = 0.95; this.i = -1; this.n = 0; this.pt = [];
    for (let i = 0; i < N; i++) { const s = (i - (N - 1) * 0.55) * GAP, q = Math.sin(i * 0.8 + ph) * 0.9, x = clamp(cx + dx * s - dz * q, -33, 33), z = clamp(cz + dz * s + dx * q, -17, 34); this.pt.push(V(x, Math.max(0, G.world.floor(x, z, P.pos.y + 0.6)), z)); }
    this.m = make(); this.m.position.copy(this.pt[0]).y += 14; G.scene.add(this.m); this.up = new Cord({ w: 0.022, sag: 0.01 }); this.down = new Cord({ w: 0.03, sag: 0.05 }); this.down.on = false; this.sewn = []; play('gather', 0.7); play('charge', 0.6); }
  /** The line draws itself across the floor first, one hole at a time. */
  update(dt) {
    this.t += dt; const { t, pt, step, w0 } = this, P = G.player; while (this.n < N && t > this.n * 0.035) { const q = pt[this.n], i = this.n++; this.b.warnAt({ x: q.x, y: q.y + 0.06, z: q.z }, 1.15, w0 + i * step - t, null, 0xe070ff); }
    const u = (t - w0) / step, end = N - 1, i = Math.floor(u), f = u - i, m = this.m, p = m.position, a = pt[clamp(i, 0, end)], c = pt[clamp(i + 1, 0, end)];
    if (u < 0) { const k = sstep(0, 1, t / w0); p.set(a.x, a.y + lerp(14, 3.2, k) + (k > 0.8 ? 0.8 * Math.sin((k - 0.8) / 0.2 * 3.14) : 0), a.z); } else if (u < end) p.set(lerp(a.x, c.x, f), lerp(a.y, c.y, f) + Math.sin(f * 3.1416) * 1.5 - 0.35 * (1 - Math.sin(f * 3.1416)), lerp(a.z, c.z, f)); else p.y += dt * 46;
    t1.copy(pt[clamp(i + 1, 1, end)]).sub(pt[clamp(i, 0, end - 1)]).setY(0).normalize().multiplyScalar(u < 0 ? 0.1 : -0.42).add(UP).normalize(); m.quaternion.setFromUnitVectors(UP, t1); m.updateMatrixWorld(true);
    while (this.i < Math.min(i, end)) { const n = ++this.i, q = pt[n]; play('thwack', 0.45); if (n % 3 === 0) { play('snap', 0.5); G.fx.shake(0.16); } G.fx.dust(q, 5, 4); G.fx.sparks(V(q.x, q.y + 0.15, q.z), 7, 5, [1.1, 0.5, 1.7]); if (n % 2) { const s = new Cord({ w: 0.055, sag: -0.09 }); s.set(V(pt[n - 1].x, pt[n - 1].y + 0.05, pt[n - 1].z), V(q.x, q.y + 0.05, q.z)); s.hot = 1; this.sewn.push(s); }
      if (!P.dead && Math.hypot(P.pos.x - q.x, P.pos.z - q.z) < 1.25 && P.pos.y - q.y < 1.7 && P.pos.y - q.y > -1) P.hurt(this.b.phase === 3 ? 13 : 11, q, 7); }
    for (const s of this.sewn) s.hot = Math.max(0.15, s.hot - dt * 2); const eye = m.localToWorld(V(0, 4.05, 0)); this.up.set(eye, LOOM); this.down.on = u >= 0 && u < end; if (this.down.on) this.down.set(eye, t1.copy(pt[clamp(i, 0, end)]).setY(pt[clamp(i, 0, end)].y + 0.05));
    if (u > end + 9) { this.remove(1); return true; } }
  /** Pulled tight and gone. */
  remove(done) { if (this.gone) return; this.gone = 1; G.scene.remove(this.m); this.up.remove(); this.down.remove(); for (const s of this.sewn) { if (done) G.fx.sparks(s.b, 4, 3, [0.9, 0.4, 1.4]); s.remove(); } if (done) play('snap', 0.4); }
}
