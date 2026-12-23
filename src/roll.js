// Toilet paper, thrown. A spinning roll that unwinds as it flies; whatever it hits drags the streamer around for a while.
import * as THREE from 'three'; import { G, V, clamp, damp, rnd } from './util.js'; import { play } from './audio.js';
const t1 = V(), t2 = V(), t3 = V(), UP = V(0, 1, 0), N = 34, HALF = 0.14;
const paperM = new THREE.MeshStandardMaterial({ color: '#ff9fb6', roughness: 0.95, side: THREE.DoubleSide, vertexColors: true, emissive: '#c4506e', emissiveIntensity: 0.3 });
/** A strip of paper: points that flutter down once they are off the roll. The newest point is the head. */
export class Streamer {
  constructor(life = 2.6) { this.P = []; this.t = 0; this.life = life; this.on = 1; this.k = 1; const g = this.g = new THREE.BufferGeometry(), I = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); const C = new Float32Array(N * 6); for (let i = 0; i < N * 2; i++) C.fill(((i >> 1) % 3 ? 1 : 0.8), i * 3, i * 3 + 3); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); for (let i = 0; i < N - 1; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(I); this.m = new THREE.Mesh(g, paperM); this.m.frustumCulled = false; this.m.castShadow = true; G.scene.add(this.m); this.s = rnd(9); }
  /** Pay out paper up to here. */
  head(p, step = 0.42, max = N) { const L = this.P, a = L[1]; if (!L.length || a && a.p.distanceTo(p) > step) { L.unshift({ p: p.clone(), v: V(rnd(-0.5, 0.5), rnd(0.2, 0.9), rnd(-0.5, 0.5)), f: 0 }); if (L.length > max) L.pop(); } else if (!a) L.unshift({ p: p.clone(), v: V(), f: 0 }); L[0].p.copy(p); this.t = 0; }
  update(dt) { const L = this.P; this.t += dt; if (this.t > this.life) { this.k -= dt * 1.6; if (this.k <= 0) return false; }
    for (let i = this.on ? 1 : 0; i < L.length; i++) { const q = L[i]; if (q.f) continue; const w = this.s + i * 1.3 + G.t * 5; q.v.x = damp(q.v.x, Math.sin(w) * 0.8, 3, dt); q.v.z = damp(q.v.z, Math.cos(w * 0.9) * 0.8, 3, dt); q.v.y = damp(q.v.y, -1.9, 2.4, dt); q.p.addScaledVector(q.v, dt); const y = G.world.floor(q.p.x, q.p.z, q.p.y + 0.5) + 0.035; if (q.p.y <= y && y > -5) { q.p.y = y; q.f = 1; } }
    /* paper does not stretch */ for (let n = 0; n < 2; n++) for (let i = 1; i < L.length; i++) { const d = t1.copy(L[i].p).sub(L[i - 1].p), l = d.length(); if (l > 0.62) { L[i].p.addScaledVector(d, -(l - 0.62) / l); L[i].f = 0; } }
    const A = this.g.attributes.position.array, B = this.g.attributes.normal.array, w = HALF * clamp(this.k); for (let i = 0; i < N; i++) { const j = Math.min(i, L.length - 1), q = L[j].p, a = L[Math.max(0, j - 1)].p, b = L[Math.min(L.length - 1, j + 1)].p; t1.copy(b).sub(a); t2.crossVectors(t1, UP); if (t2.lengthSq() < 1e-5) t2.set(1, 0, 0); t2.normalize(); t3.crossVectors(t2, t1).normalize(); const tw = L[j].f ? 0.12 : Math.sin(this.s + j * 0.62 + G.t * 3) * 1.1; const cx = t2.x * Math.cos(tw) + t3.x * Math.sin(tw), cy = t2.y * Math.cos(tw) + t3.y * Math.sin(tw), cz = t2.z * Math.cos(tw) + t3.z * Math.sin(tw), o = i * 6; A[o] = q.x + cx * w; A[o + 1] = q.y + cy * w; A[o + 2] = q.z + cz * w; A[o + 3] = q.x - cx * w; A[o + 4] = q.y - cy * w; A[o + 5] = q.z - cz * w; const nx = -t2.x * Math.sin(tw) + t3.x * Math.cos(tw), ny = Math.abs(-t2.y * Math.sin(tw) + t3.y * Math.cos(tw)), nz = -t2.z * Math.sin(tw) + t3.z * Math.cos(tw); B[o] = B[o + 3] = nx; B[o + 1] = B[o + 4] = ny; B[o + 2] = B[o + 5] = nz; }
    this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true; return true; }
  remove() { G.scene.remove(this.m); this.g.dispose(); }
}
const R0 = 0.23, rollG = new THREE.LatheGeometry([[0.085, -0.17], [R0 - 0.02, -0.17], [R0, -0.15], [R0, 0.15], [R0 - 0.02, 0.17], [0.085, 0.17]].map((q) => new THREE.Vector2(...q)), 22).rotateZ(Math.PI / 2), coreG = new THREE.CylinderGeometry(0.088, 0.088, 0.345, 14, 1, true).rotateZ(Math.PI / 2), rollM = new THREE.MeshStandardMaterial({ color: '#ffb3c4', roughness: 0.95, emissive: '#c4506e', emissiveIntensity: 0.3 }), coreM = new THREE.MeshStandardMaterial({ color: '#8a6238', roughness: 0.9, side: THREE.DoubleSide });
export class Roll {
  /** In his hand until thrown. */
  constructor(e) { this.kind = 'roll'; this.e = e; this.p = V(); this.v = V(); this.rad = 0.62; this.t = 0; this.st = 'held'; this.m = new THREE.Group(); const a = new THREE.Mesh(rollG, rollM), b = new THREE.Mesh(coreG, coreM); a.castShadow = true; this.m.add(a, b); this.m.scale.setScalar(e.elite ? 1.9 : 1.55); this.big = this.m.scale.x; G.scene.add(this.m); G.shots.push(this); this.hand(); }
  hand() { const e = this.e, b = e.c.bones.handR; if (b) b.localToWorld(this.p.set(-0.05, -0.12, 0.08)); else this.p.set(e.pos.x, e.pos.y + 1.9, e.pos.z); this.m.position.copy(this.p); this.m.rotation.set(0, e.yaw, 0); }
  /** a: sideways angle, for the elites' three at once. */
  go(a = 0) { const P = G.player, tm = clamp(this.p.distanceTo(P.pos) / 15.5, 0.35, 1.5), x = P.pos.x + P.vel.x * tm * 0.55 - this.p.x, z = P.pos.z + P.vel.z * tm * 0.55 - this.p.z, y = P.pos.y + 0.95 - this.p.y, c = Math.cos(a), s = Math.sin(a), g = this.g = 7; this.v.set((x * c + z * s) / tm, y / tm + 0.5 * g * tm, (z * c - x * s) / tm); this.st = 'fly'; this.t = 0; this.tail = new Streamer(); play('throw'); play('paper', 0.6); }
  kill() { this.dead = 1; G.scene.remove(this.m); this.tail?.remove(); }
  /** The roll is done; the paper stays a moment. */
  spend() { this.st = 'spent'; G.scene.remove(this.m); this.p.set(0, -99, 0); if (!this.tail) return this.kill(); this.tail.on = 0; }
  douse() { if (this.st === 'spent' || this.st === 'held') return; play('douse'); G.fx.splash(this.p, 10, 4); G.popup('SOGGY', this.p.clone(), '#cfe9ff'); G.addAlly(2); G.score(5); if (this.tail) this.tail.life = 0.7; this.spend(); }
  update(dt) {
    this.t += dt; const { p, v } = this, P = G.player, W = G.world, on = this.st;
    if (on === 'held') { const e = this.e; if (e.dead || e.gone || e.state !== 'wind' || e.atk !== 'roll') return this.kill(); return this.hand(); }
    if (on === 'spent') { if (P.snag === this) { if (P.snare > 0 && !P.dead) { this.tail.on = 1; this.tail.head(t1.set(P.pos.x, P.pos.y + 0.42, P.pos.z), 0.3, 18); } else { P.snag = null; this.tail.on = 0; } } if (!this.tail.update(dt)) this.kill(); return; }
    v.y -= this.g * dt; const o = t3.copy(p).clone(), sp = Math.hypot(v.x, v.z); p.addScaledVector(v, dt); this.m.position.copy(p); this.m.rotation.set(0, Math.atan2(v.x, v.z), 0); this.sp = (this.sp || 0) + dt * (6 + sp * 2.2); this.m.children[0].rotation.x = this.m.children[1].rotation.x = this.sp; { const k = Math.max(0.6, 1 - this.t * 0.22); this.m.scale.set(k * this.big, k * this.big, k * this.big); }
    this.tail.head(p); this.tail.update(dt);
    if (P.inv <= 0 && !P.dead && t2.set(P.pos.x, clamp(p.y, P.pos.y + 0.3, P.pos.y + 1.6), P.pos.z).distanceTo(p) < 0.82) { if (P.hurt(6, t2.copy(p).sub(v), 1.5)) { P.papered(this); } return this.spend(); }
    const f = W.floor(p.x, p.z, o.y + 0.25), r = 0.24; if (f > -5 && p.y < f + r) { p.y = f + r; if (v.y < -2.5) { v.y *= -0.38; play('land', 0.3); G.fx.dust(p, 3, 1.5); } else v.y = 0; const k = Math.exp(-1.1 * dt); v.x *= k; v.z *= k; }
    const d = t1.copy(p).sub(o), l = d.length(); if (l > 1e-4 && W.ray(o, d.divideScalar(l), l) < l - 1e-4) { p.copy(o); v.x *= -0.35; v.z *= -0.35; play('land', 0.3); } if (p.y < -6 || this.t > 3 || this.t > 0.6 && sp < 1.2) this.spend();
  }
}
/** Paper nobody is holding any more: flutters down and goes. */
export const loose = (q) => ({ kind: 'brick', p: V(0, -99, 0), update(dt) { if (!q.update(dt)) this.kill(); }, kill() { this.dead = 1; q.remove(); }, douse() { } });
