// Whoever you have picked stands behind Jon on the menu, once you have played before.
import * as THREE from 'three'; import { G, V, damp, rnd } from './util.js'; import { spawnChar, spawnProp } from './assets.js'; import { Rig } from './rig.js'; import { Actor, POSES, KIND, stand, cueHold, CUE } from './cine.js'; import { roster } from './allies.js'; import { monitor } from './cloudface.js'; import { play } from './audio.js'; import { snailPose } from './extras.js'; void THREE;
const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
/** Has this person started a run before? Older saves never wrote the flag, so anything a run leaves behind counts. */
const veteran = () => { if (get('jh2ran') || roster.open.size > 1) return true; try { return +get('jh2acts') > 1 || !!get('jh2save') || JSON.parse(get('jh2tips') || '[]').length > 0; } catch (e) { return false; } };
export const ran = () => { try { localStorage.setItem('jh2ran', '1'); } catch (e) { } };
/** Where each of them looks right: x, y, z, size. The small ones sit beside him, or nobody would ever see them. */
const SPOT = { cloud: [2.0, 2.75, 9.4, 0.62], mario: [2.12, 0, 12.9, 1.02], catienne: [2.05, 0, 12.6, 1.05], gary: [2.1, 0, 9.4, 1.7], weaver: [2.2, 0.3, 11.1, 1.08], quake: [2.32, 0, 11.3, 1.15], ass: [2.35, 0, 11.3, 1.08], crackler: [2.28, 0, 11.3, 1.08], pig: [2.1, 0, 12.5, 1.35], doll: [2.02, 0, 11.4, 1.05], slimak: [2.1, 0, 12.3, 1.5] }, POSE = { beggo: stand.lean, dict: stand.hips, host: stand.show, quake: stand.cross };
let on = null, known = null;
export const drop = () => { known = null; /* ask again next time the menu comes up */ if (!on) return; G.scene.remove(on.c.root); on.scr?.off(); for (const m of on.c.mats) m.dispose(); on = null; };
export const sidekick = (dt) => {
  known ??= veteran(); if (!known) return; const id = roster.pick; if (on && on.id !== id) { const p = on.at; drop(); known = true; play('pop'); G.fx.splash(V(p[0], p[1] + 1, p[2]), 50, 6); }
  if (!on) { const c = spawnChar(KIND[id] || id), at = SPOT[id] || [2.38, 0, 11.4, 1.05]; on = { id, c, at, k: 0 }; G.scene.add(c.root); if (c.bones.hips) { on.A = new Actor(c, new Rig(c), at[3], V(at[0], at[1], at[2])); on.A.rig.headScale = 1.06; } if (id === 'cloud') on.scr = monitor(c); if (id === 'slayer') { on.cue = spawnProp('cue'); c.root.add(on.cue); } }
  const { c, at, A } = on, b = c.bones, T = G.rt, E = G.camera.position, face = Math.atan2(E.x - at[0], E.z - at[2]); on.k = damp(on.k, 1, 9, dt);
  if (A) { A.yaw = face + 0.18; A.p.y = at[1] + (id === 'weaver' ? Math.sin(T * 1.6) * 0.06 : 0); A.s = at[3] * (0.6 + 0.4 * on.k); const pz = POSE[id] || POSES[id] || stand.cross; if (on.cue) cueHold(on, A, dt, CUE.stand, { ...pz, R: undefined }); else A.go(dt, pz); for (const s of 'LR') for (let i = 0; i < 4; i++) b['cape' + s + i]?.rotation.set(0.12 + Math.sin(T * 2.2 - i) * 0.05, 0, 0); return; }
  const r = c.root; r.scale.setScalar(at[3] * (0.6 + 0.4 * on.k)); r.position.set(...at); r.rotation.y = face;
  if (id === 'cloud') { r.position.y += Math.sin(T * 1.3) * 0.12; r.rotation.y = face + Math.sin(T * 0.6) * 0.12; if ((on.f = (on.f || 0) - dt) < 0) { on.f = 0.08; on.scr.draw({ t: T, open: 0.12 + Math.max(0, Math.sin(T * 1.1)) * 0.25, look: G.pointX || Math.sin(T * 0.7) }); } if (rnd() < 0.5) G.fx.water.add(at[0] + rnd(-1.6, 1.6), at[1] - 0.8, at[2] + rnd(-0.8, 0.8), 0, -7, 0, 0.014, 0, 0.45, 0.7, 0.9, 1, 0.6, 4, 0, 1, 0.1); }
  else if (id === 'catienne') { r.rotation.y = face - 0.35; b.tail.rotation.set(0.1, Math.sin(T * 2.4) * 0.45, 0); b.tail2.rotation.y = Math.sin(T * 2.4 - 1) * 0.6; b.head.rotation.set(0, 0.3 + Math.sin(T * 0.8) * 0.15, Math.sin(T * 1.3) * 0.08); }
  else if (id === 'mario') { r.rotation.y = face - 0.4; b.tail.rotation.set(0.7, Math.sin(T * 15) * 0.5, 0); b.jaw.rotation.x = 0.2 + 0.15 * Math.max(0, Math.sin(T * 6)); b.head.rotation.set(0, 0.25, Math.sin(T * 0.9) * 0.1); }
  else if (id === 'pig') { r.rotation.y = face - 0.4; b.tail.rotation.y = T * 7; b.head.rotation.set(0, 0.2 + Math.sin(T * 0.8) * 0.2, Math.sin(T * 1.6) * 0.08); b.earL.rotation.z = Math.sin(T * 5) * 0.1; b.earR.rotation.z = -Math.sin(T * 5) * 0.1; }
  else if (id === 'slimak') { r.rotation.y = face - 0.5; snailPose(b, T, 1, 0.05, 0.5); }
  else if (id === 'doll') { b.post.rotation.set(Math.sin(T * 1.7) * 0.04, 0, Math.sin(T * 1.3) * 0.05); b.head.rotation.set(0, (G.pointX || 0) * 0.4, 0.06); }
  else { for (let i = 0; i < 4; i++) b['s' + i]?.rotation.set(Math.sin(T * 1.6 - i) * 0.08, 0, Math.sin(T * 1.3 - i) * 0.08); if (b.jaw) b.jaw.rotation.x = 0.15 + 0.3 * Math.max(0, Math.sin(T * 2)); }
};
