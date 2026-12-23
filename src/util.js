import * as THREE from 'three';
export const G = { t: 0, ts: 1, stop: 0, slow: 0, enemies: [], fires: [], shots: [], state: 'load' }; // shared game state
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt)), sstep = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
export const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
export class Spring { constructor(x = 0, f = 6, z = 0.6) { this.x = x; this.v = 0; this.f = f; this.z = z; this.to = x; } step(dt) { const w = this.f * 6.283; for (let h = Math.min(dt, 0.05); h > 1e-6; h -= 0.008) { const s = Math.min(h, 0.008); this.v += (w * w * (this.to - this.x) - 2 * this.z * w * this.v) * s; this.x += this.v * s; } return this.x; } }
export const Q = () => new THREE.Quaternion(); export const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
/** Load an image through fetch so canvases and textures work under a strict content policy. */
export const loadImg = async (u) => { let src = u; try { src = URL.createObjectURL(await (await fetch(u)).blob()); } catch (e) { } return new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }); };
/** Height for a warning on the floor. The Grid's rubber mats stand 18 cm proud, and a warning under a mat is no warning. */
export const onMat = (y) => G.world?.pads?.length ? Math.max(y, 0.2) : y;
