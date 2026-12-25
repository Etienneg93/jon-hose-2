// Shaders stay once they're built. three.js deletes one as soon as nothing uses it, so the last Thug of a group took his with him, and the next group stopped the picture while it was built again.
import * as THREE from 'three'; import { spawnChar } from './assets.js'; import { characterMat } from './look.js'; import { laneMesh } from './enemies.js'; import { G } from './util.js'; import { cheeksInit } from './cheeks.js';
const seen = new Map(), was = THREE.Material.prototype.dispose;
/** The first material of every hand-written shader is never let go: three.js forgets the source with the last one, and then doesn't recognise the shader when it comes back. */
THREE.Material.prototype.dispose = function () { if (this.isShaderMaterial) { let m = seen.get(this.fragmentShader); if (!m) seen.set(this.fragmentShader, m = new Map()); const k = m.get(this.vertexShader); if (!k) { m.set(this.vertexShader, this); return; } if (k === this) return; } was.call(this); };
let n = 0;
/** After every frame: one more user for each new shader, so the count never gets to zero. */
export const keepShaders = (R) => { const L = R.info.programs; while (n < L.length) L[n++].usedTimes++; };
let spare = null;
/** One of everything the first group brings, hidden in the scene, so it's ready behind the loading bar and not when they land. */
export const spares = (scene) => { if (!spare) { spare = spawnChar('jon'); const L = []; spare.root.traverse((o) => { if (o.isSkinnedMesh) L.push(o); }); const pic = L.find((m) => m.material.map)?.material.map; for (const map of pic ? [null, pic] : [null]) { const q = L[0].clone(); q.material = characterMat(map); L[0].parent.add(q); }
  { const q = L[0].clone(); q.material = characterMat(null); q.material.side = THREE.DoubleSide; L[0].parent.add(q); } /* the Memeweaver's hands */
  const g = new THREE.PlaneGeometry(1, 1), T = pic || new THREE.DataTexture(new Uint8Array(4).fill(255), 1, 1); /* plain things bosses bring: his phone, a throne, a pool ball */ for (const m of [new THREE.MeshStandardMaterial(), new THREE.MeshStandardMaterial({ map: T }), new THREE.MeshBasicMaterial({ map: T }), new THREE.MeshBasicMaterial({ map: T, transparent: true }), new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide })]) for (const rs of [false, true]) { const q = new THREE.Mesh(g, m); q.receiveShadow = rs; spare.root.add(q); } spare.root.add(laneMesh(1, 1, 1)); spare.root.visible = false; } if (G.world?.act === 3) cheeksInit(spare.root); if (spare.root.parent !== scene) scene.add(spare.root); };
