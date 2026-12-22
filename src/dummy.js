// The display model. Beggo's shop dummy, on loan for the tutorial: it soaks, it swings, it never dies, and it tells you what each hit was worth.
import { G, V, clamp, damp, rnd, sstep, Spring } from './util.js'; import { Enemy, hpBar } from './enemies.js'; import { play } from './audio.js';
export class Dummy extends Enemy {
  constructor(x, z) { super('dummy', x, z, false); this.id = 'dummy'; this.got = {}; this.sx = new Spring(0, 1.7, 0.16); this.sz = new Spring(0, 1.7, 0.16); this.spin = 0; this.sv = 0; this.fl = 0; this.bar = hpBar(this); this.dry = 0; const P = G.player.pos; this.yaw = Math.atan2(P.x - x, P.z - z); }
  knock(dx, dz, k) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); this.sx.v += (dx * s + dz * c) * k; this.sz.v -= (dx * c - dz * s) * k; }
  spray(d, dx, dy, dz, soak = 0.011) { if (this.state === 'drop') return; this.soak = Math.min(1, this.soak + soak * 1.1); this.flash = Math.max(this.flash, 0.07); this.knock(dx, dz, 0.16); this.dry = 0; G.ui.hitmark(); play('hit'); if (this.soak >= 1 && !this.got.soak) { this.got.soak = 1; G.popup('SOAKED', this.pos, '#6fe0ff'); play('ready'); G.fx.splash(V(this.pos.x, 1.4, this.pos.z), 40, 7); } }
  blasted(d, dx, dz, k) {
    if (this.state === 'drop') return; const dive = G.slamT === G.t, wet = this.soak > 0.6; this.flash = 0.6; this.fl = 1; this.knock(dx, dz, wet ? 5 : 2.6); this.sv += (rnd() < 0.5 ? -1 : 1) * (wet || dive ? 17 : 6); G.ui.hitmark(); play('thwack'); play('squeak'); this.straw(wet ? 26 : 10);
    if (dive) { this.got.dive = 1; G.popup(`DIVE ${Math.round(d)}`, this.pos, '#cfe9ff'); return; } this.got.blast = 1; if (wet) { this.got.wet = 1; G.popup(`${Math.round(d)}! SOAKED`, this.pos, '#ffd24a'); play('clap'); G.stop = Math.max(G.stop, 0.08); G.fx.splash(V(this.pos.x, 1.3, this.pos.z), 70, 11); } else { this.got.soak = 0; G.popup(`${Math.round(d)}. TOO DRY`, this.pos, '#e6d6a8'); } }
  hurt() { G.ui.hitmark(); this.flash = 0.4; } die() { } explode() { } brace() { }
  straw(n) { const p = this.pos; for (let i = 0; i < n; i++) G.fx.water.add(p.x + rnd(-0.2, 0.2), p.y + rnd(0.9, 1.7), p.z + rnd(-0.2, 0.2), rnd(-4, 4), rnd(1, 6), rnd(-4, 4), rnd(0.02, 0.05), 0, rnd(0.6, 1.3), 0.95, 0.78, 0.35, 1, 12, 0.3, 1, 0); }
  /** Out of the lesson, and out of the deposit. */
  leave() { if (this.gone) return; const p = V(this.pos.x, 1.2, this.pos.z); this.straw(60); G.fx.mist(p, 12, 0.6, 0.4); play('pop'); this.remove(); }
  update(dt) {
    this.t += dt; const p = this.pos, P = G.player, r = this.c.root, b = this.c.bones; this.flash = Math.max(0, this.flash - dt * 2.6); this.fl = damp(this.fl, 0, 2.2, dt); this.dry += dt; if (this.dry > 5 && this.soak < 1) this.soak = Math.max(0, this.soak - dt * 0.12);
    if (this.state === 'drop') { this.vel.y -= 40 * dt; p.y += this.vel.y * dt; if (p.y <= 0) { p.y = 0; this.set('move'); this.sx.v = 3; play('slam'); play('squeak'); G.fx.dust(p, 18, 6); G.fx.shake(0.25); } }
    else if (P.boostT > 0 && !this.thru && Math.hypot(P.pos.x - p.x, P.pos.z - p.z) < 1.5 && P.pos.y < 2) { this.thru = 1; this.got.dash = 1; this.sv += 22; this.fl = 1; this.straw(14); play('whoosh'); G.popup('STRAIGHT THROUGH', p, '#ffc23a'); } else if (P.boostT <= 0) this.thru = 0;
    this.sv = damp(this.sv, 0, 1.6, dt); this.spin += this.sv * dt; if (Math.abs(this.sv) < 0.6) this.spin = damp(this.spin, Math.round(this.spin / 6.2832) * 6.2832, 3, dt);
    const tx = clamp(this.sx.step(dt), -0.95, 0.95), tz = clamp(this.sz.step(dt), -0.95, 0.95), T = G.t; r.position.copy(p); r.rotation.set(0, this.yaw, 0); r.scale.setScalar(this.sc); b.post.rotation.set(tx * 0.75, this.spin, tz * 0.75, 'XZY'); b.body.rotation.set(tx * 0.35, 0, tz * 0.35 + Math.sin(T * 1.3) * 0.015); b.head.rotation.set(tx * 0.5 + Math.sin(T * 1.7) * 0.03, 0, tz * 0.6 + 0.06);
    const f = this.fl; b.armL.rotation.set(Math.sin(T * 21) * 0.5 * f, 0, Math.sin(T * 17) * 0.7 * f - 0.05); b.armR.rotation.set(Math.sin(T * 19 + 1) * 0.5 * f, 0, Math.sin(T * 16 + 2) * 0.7 * f + 0.05);
    this.c.set('uFlash', this.flash); this.c.set('uWet', this.soak); this.bar.visible = this.state !== 'drop'; this.bar.position.set(p.x, 2.45, p.z); this.bar.material.uniforms.k.value = this.soak; if (this.soak > 0.6 && rnd() < dt * 26) G.fx.water.add(p.x + rnd(-0.6, 0.6), rnd(0.9, 1.7), p.z + rnd(-0.2, 0.2), 0, -0.5, 0, 0.035, 0, 0.6, 0.6, 0.9, 1, 0.9, 12, 0, 1, 0.08); void sstep; }
}
