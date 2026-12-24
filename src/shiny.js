// Beggo knows what things are worth. He warns you about gold once, and about platinum once, before the wave that brings the first one.
import * as THREE from 'three'; import { G, V, clamp, sstep, rnd } from './util.js'; import { play } from './audio.js'; import { spawnChar } from './assets.js'; import { Rig } from './rig.js'; import { Actor, Cine, stand, setJon } from './cine.js'; import { know, knows } from './golden.js'; import { wingG, wingM, champion } from './champion.js';
/** Which warnings this wave calls for: functions that build the scene when its turn comes. The one he warns you about stays, and you fight it alone before the wave. */
export const duel = (plat) => { const j = MARK_AT, e = G.makeEnemy(plat ? 'charger' : 'mook', j.x, j.z, true); if (plat) champion(e, ['winged']); e.pos.set(j.x, 0.02, j.z); e.vel.set(0, 0, 0); e.yaw = 0.12; e.state = 'move'; e.cd = 1.4; e.c.root.position.copy(e.pos); G.fx.rings.L.filter((r) => Math.hypot(r.x - j.x, r.z - j.z) < 0.1).forEach((r) => { r.dead = true; }); return e; };
const MARK_AT = V();
export const shiny = (w) => { const all = [...(w.g || []).flat(), ...(w.mix || []), ...(w.crew || []).flat()], L = []; if (all.some((k) => /\*/.test(k)) && !knows('$gold')) L.push([0, () => scene(w.act, 0)]); if (all.some((k) => /!/.test(k)) && !knows('$plat')) L.push([1, () => scene(w.act, 1)]); return L; };
const FLEX = [{ L: [0.62, 1.75, 0.02], R: [-0.62, 1.75, 0.02], eL: [1, -0.2, 0], eR: [-1, -0.2, 0], lean: -0.1, hp: -0.1 }, { ...stand.hips, lean: -0.08, hp: -0.12 }, { L: [0.12, 1.02, 0.44], R: [-0.1, 0.98, 0.42], lean: 0.12, hp: 0.05 }];
const scene = (act, plat) => { know(plat ? '$plat' : '$gold'); const j = setJon(act), P = G.player, col = plat ? [1.5, 1.8, 2.4] : [2.4, 1.6, 0.4], hex = plat ? 0xcfeaff : 0xffc94d, m = V(j.x - 0.6, 0, j.z - 7.6), b = V(j.x + 1.75, 0, j.z - 0.9); MARK_AT.copy(m);
  const mk = (n, s, p, y) => { const c = spawnChar(n), r = new Rig(c); r.headScale = 1.08; G.scene.add(c.root); return new Actor(c, r, s, p, y); }, B = mk('beggo', 1.05, b, Math.PI + 0.35), S = mk(plat ? 'charger' : 'mook', plat ? 1.4 : 1.26, m, 0.12); S.c.set(plat ? 'uPlat' : 'uGold', 1); S.c.root.visible = false;
  const wings = plat ? [1, -1].map((s) => { const q = new THREE.Mesh(wingG, wingM); q.scale.set(s * 1.3, 1.3, 1.3); const g = new THREE.Group(); g.add(q); g.visible = false; G.scene.add(g); return g; }) : [];
  let pose = {}, sp = stand.hips, up = 0, y = 14, down = 0, fly = 0; const glint = (n) => { for (let i = 0; i < n; i++) G.fx.glow.add(m.x + rnd(-0.7, 0.7), y + rnd(0.2, 2.5), m.z + rnd(-0.5, 0.5), 0, rnd(0.2, 1), 0, rnd(0.03, 0.09), -0.08, rnd(0.2, 0.5), ...col, 1); };
  const him = (k) => [[b.x - 1.15 + k * 0.12, 1.72, b.z - 2.25], [b.x + 0.05, 1.6, b.z], 38], me = () => [[j.x - 1.25, 1.75, j.z - 2.1], [j.x + 0.08, 1.5, j.z], 40], it = (k) => [[m.x + 1.5 - k * 0.7, 0.75, m.z + 4.3 - k * 0.4], [m.x, 1.55, m.z], 42], over = (k) => [[j.x + 0.6 + k * 0.3, 2.05, j.z + 3.1], [m.x + 0.9, 1.35, m.z], 46], face = (k) => [[m.x - 0.75, 2.25, m.z + 2.2 - k * 0.25], [m.x, 2.2, m.z], 34];
  const say = (d, who, line, cam, on) => ({ d, say: [who, line], cam, on }), T = plat ? [
    { d: 1.7, say: null, cam: it, on() { up = 1; play('jump'); } },
    say(2.4, 'beggo', 'Oh no. Oh, that’s platinum.', him, () => { pose = stand.point; }), say(1.8, 'jon', 'Is that worse than gold?', me),
    say(3.6, 'beggo', 'Gold hits hard. Platinum hits hard and comes with extras. Wings. Bubbles. Its own weather.', it, () => { sp = FLEX[1]; pose = stand.show; }),
    say(3.2, 'beggo', 'So look for the extra before you walk up to it. That’s the part that gets you.', him, () => { pose = stand.point; }),
    say(2.0, 'jon', 'You sound impressed.', me), say(2.8, 'beggo', 'Do you know what that melts down for? Bring me a wing.', him, () => { pose = stand.hips; }),
    { d: 1.0, say: null, cam: over, on() { sp = FLEX[2]; play('crack'); } }] : [
    { d: 1.7, say: null, cam: it, on() { up = 1; play('jump'); } },
    say(2.4, 'beggo', 'Hold the water. Is he solid gold?', him, () => { pose = stand.point; }), say(1.6, 'jon', 'He’s a thug.', me),
    say(2.4, 'beggo', 'He’s a thug worth more than my truck.', face, () => { sp = FLEX[1]; pose = stand.hips; }),
    say(3.8, 'beggo', 'Careful with those. They don’t flinch. A gold one finishes every swing it starts.', him, () => { pose = stand.show; }),
    say(3.2, 'beggo', 'Dodge first, then drench him, then blast. And try not to scratch him.', it, () => { sp = FLEX[2]; play('crack'); }),
    say(2.0, 'jon', 'I’m going to scratch him.', me),
    { d: 1.0, say: null, cam: over, on() { sp = FLEX[2]; play('crack'); } }];
  const c = new Cine(T, () => { G.scene.remove(B.c.root, S.c.root, ...wings); }); let v = 0;
  c.all = (dt) => { c.jon(dt, V(c.i > 0 && (c.i % 3 === 1) ? b.x : m.x, 1.7, c.i > 0 && (c.i % 3 === 1) ? b.z : m.z)); B.yaw = Math.PI + (c.i === 1 || c.i === 0 ? 0.2 : 0.75); B.go(dt, pose); if (!up) return; S.c.root.visible = true;
    if (!down) { v += 46 * dt; y -= v * dt; if (y <= 0) { y = 0; down = 1; play('slam'); play('coin'); play('hero'); G.fx.shake(0.6); G.fx.ring({ x: m.x, y: 0.07, z: m.z }, 5.5, 0.6, hex, { w: 0.2 }); G.fx.dust(m, 22, 7); G.fx.sparks(V(m.x, 0.8, m.z), 70, 10, col); G.fx.light(m.x, 2, m.z, 16, hex, 4, 0.5); sp = FLEX[0]; } } else if (fly) { v = (fly === 1 ? (fly = 2, 9) : v + 40 * dt); y += v * dt; }
    S.go(dt, { ...(down ? sp : { L: [0.55, 1.6, 0], R: [-0.55, 1.6, 0] }), y, hip: down ? 0 : 0.05 }); glint(rnd() < 0.55 ? 2 : 0); if (rnd() < 0.2) G.fx.light(m.x + 0.6, y + 2, m.z + 1.4, 8, hex, 1.3, 0.25);
    wings.forEach((g, i) => { const s = i ? -1 : 1, f = Math.sin(G.rt * (fly ? 18 : 3.2)) * (fly ? 0.75 : 0.22); S.bone('chest', 0, 0.12, -0.14); g.position.copy(S.bone('chest', s * 0.07, 0.12, -0.16)); g.rotation.set(0, S.yaw, s * (0.18 + f), 'YXZ'); g.visible = true; }); }; void P; void clamp; void sstep; return c; };
