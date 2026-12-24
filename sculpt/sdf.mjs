// Tiny sculpting kit: smooth-blended SDF clay -> surface nets -> simplified, skinned, AO-baked GLB.
// Bind pose is world-aligned (all bone rotations identity). +X = character's left, +Z = forward, metres.
import { Document, NodeIO } from '@gltf-transform/core';
import { MeshoptSimplifier } from 'meshoptimizer';
await MeshoptSimplifier.ready;

export const hex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); };
export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const sstep = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const h3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export const noise = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); const f = x - i, g = y - j, h = z - k; const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h); const L = (a, b, t) => a + (b - a) * t; return L(L(L(h3(i, j, k), h3(i + 1, j, k), u), L(h3(i, j + 1, k), h3(i + 1, j + 1, k), u), v), L(L(h3(i, j, k + 1), h3(i + 1, j, k + 1), u), L(h3(i, j + 1, k + 1), h3(i + 1, j + 1, k + 1), u), v), w); };

const rotM = ([x, y, z] = [0, 0, 0]) => { const d = Math.PI / 180, [a, b, c] = [x * d, y * d, z * d]; const [sa, ca, sb, cb, sc, cc] = [Math.sin(a), Math.cos(a), Math.sin(b), Math.cos(b), Math.sin(c), Math.cos(c)];
  // R = Ry * Rx * Rz ; rows returned are of R^T (world -> local)
  const R = [cb * cc + sb * sa * sc, -cb * sc + sb * sa * cc, sb * ca, ca * sc, ca * cc, -sa, -sb * cc + cb * sa * sc, sb * sc + cb * sa * cc, cb * ca];
  return [R[0], R[3], R[6], R[1], R[4], R[7], R[2], R[5], R[8]]; };
const smin = (a, b, k) => { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };

function dist(p, x, y, z) {
  switch (p.t) {
    case 'cone': { // round cone a->b, r1->r2, optional squash of the cross-section along an axis
      let ax = x - p.a[0], ay = y - p.a[1], az = z - p.a[2];
      if (p.sq) { const q = p.sq, m = ax * q[0] + ay * q[1] + az * q[2]; const f = p.sf - 1; ax += q[0] * m * f; ay += q[1] * m * f; az += q[2] * m * f; }
      const [bx, by, bz] = p.d, l2 = p.l2, rr = p.r1 - p.r2, a2 = l2 - rr * rr, il2 = 1 / l2;
      const yy = ax * bx + ay * by + az * bz, zz = yy - l2; const X = ax * l2 - bx * yy, Y = ay * l2 - by * yy, Z = az * l2 - bz * yy; const x2 = X * X + Y * Y + Z * Z, y2 = yy * yy * l2, z2 = zz * zz * l2, k = Math.sign(rr) * rr * rr * x2;
      let r; if (Math.sign(zz) * a2 * z2 > k) r = Math.sqrt(x2 + z2) * il2 - p.r2; else if (Math.sign(yy) * a2 * y2 < k) r = Math.sqrt(x2 + y2) * il2 - p.r1; else r = (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - p.r1;
      return p.sq ? r / Math.max(1, p.sf) : r; }
    case 'cyl': { // flat-capped cone a->b
      const ax = x - p.a[0], ay = y - p.a[1], az = z - p.a[2]; const l = Math.sqrt(p.l2), t = (ax * p.d[0] + ay * p.d[1] + az * p.d[2]) / l; let ex = ax - p.d[0] / l * t, ey = ay - p.d[1] / l * t, ez = az - p.d[2] / l * t;
      if (p.sq) { const q = p.sq, m = ex * q[0] + ey * q[1] + ez * q[2], f = p.sf - 1; ex += q[0] * m * f; ey += q[1] * m * f; ez += q[2] * m * f; }
      const r = Math.hypot(ex, ey, ez), u = Math.min(1, Math.max(0, t / l)); const R = p.r1 + (p.r2 - p.r1) * u - p.e; const dx = (r - R) / (p.sq ? Math.max(1, p.sf) : 1), dy = Math.abs(t - l / 2) - l / 2 + p.e;
      return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - p.e; }
    default: {
      const ax = x - p.c[0], ay = y - p.c[1], az = z - p.c[2], m = p.M; const X = m[0] * ax + m[1] * ay + m[2] * az, Y = m[3] * ax + m[4] * ay + m[5] * az, Z = m[6] * ax + m[7] * ay + m[8] * az, r = p.r;
      if (p.t === 'ell') { const k0 = Math.hypot(X / r[0], Y / r[1], Z / r[2]), k1 = Math.hypot(X / (r[0] * r[0]), Y / (r[1] * r[1]), Z / (r[2] * r[2])); return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1; }
      if (p.t === 'box') { const e = p.e, qx = Math.abs(X) - r[0] + e, qy = Math.abs(Y) - r[1] + e, qz = Math.abs(Z) - r[2] + e; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - e; }
      if (p.t === 'tor') { const q = Math.hypot(X / p.sx, Z) - r[0]; return Math.hypot(q, Y) - r[1]; }
    } }
}
const swap = (b) => typeof b === 'string' ? b.replace(/L(\d?)$/, '#$1').replace(/R(\d?)$/, 'L$1').replace(/#(\d?)$/, 'R$1') : b;

const ball = (p) => { if (p.a) { p.o = p.a.map((v, i) => v + p.d[i] / 2); p.R = Math.sqrt(p.l2) / 2 + Math.max(p.r1, p.r2) / Math.min(1, p.sf || 1); } else { p.o = p.c; p.R = p.t === 'tor' ? p.r[0] * Math.max(1, p.sx) + p.r[1] : p.t === 'box' ? Math.hypot(...p.r) : Math.max(...p.r); } };
export class Layer {
  constructor(name, o) { Object.assign(this, { name, res: 0.009, rough: 0.8, metal: 0, k: 0.02, err: 0.0009, ws: 0.018, prims: [] }, o); }
  add(p, o = {}) { p = { k: this.k, op: 'u', ...p, ...o }; ball(p); this.prims.push(p); if (o.m) { const f = (v) => v && [-v[0], v[1], v[2]]; const q = { ...p, a: f(p.a), d: f(p.d), c: f(p.c), sq: f(p.sq), bone: swap(p.bone) }; if (p.rot) q.M = rotM([p.rot[0], -p.rot[1], -p.rot[2]]); ball(q); this.prims.push(q); } return this; }
  cone(bone, a, b, r1, r2, o = {}) { const d = b.map((v, i) => v - a[i]); return this.add({ t: 'cone', bone, a, d, l2: d[0] ** 2 + d[1] ** 2 + d[2] ** 2, r1, r2 }, o); }
  cyl(bone, a, b, r1, r2, o = {}) { const d = b.map((v, i) => v - a[i]); return this.add({ t: 'cyl', bone, a, d, l2: d[0] ** 2 + d[1] ** 2 + d[2] ** 2, r1, r2, e: 0.004 }, o); }
  ell(bone, c, r, o = {}) { return this.add({ t: 'ell', bone, c, r, M: rotM(o.rot) }, o); }
  box(bone, c, r, o = {}) { return this.add({ t: 'box', bone, c, r, e: 0.006, M: rotM(o.rot) }, o); }
  tor(bone, c, R, r, o = {}) { return this.add({ t: 'tor', bone, c, r: [R, r], sx: 1, M: rotM(o.rot) }, o); }
  field(x, y, z) { let d = 1e3; for (const p of this.prims) { if (p.op === 'none') continue; if (p.op !== 'i') { const X = x - p.o[0], Y = y - p.o[1], Z = z - p.o[2], lb = Math.sqrt(X * X + Y * Y + Z * Z) - p.R; if (p.op === 'u' ? lb > d + p.k : lb > Math.max(0, -d) + p.k) continue; } const e = dist(p, x, y, z); if (p.op === 'u') d = smin(d, e, p.k); else if (p.op === 's') d = -smin(-d, e, p.k); else if (p.op === 'i') d = -smin(-d, -e, p.k); } if (this.warp) d += this.warp(x, y, z, d); return d; }
  bounds() { if (this.box3) return this.box3; const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const p of this.prims) { if (p.op !== 'u') continue; const pts = p.a ? [[p.a, p.r1], [p.a.map((v, i) => v + p.d[i]), p.r2]] : [[p.c, p.t === 'tor' ? p.r[0] * Math.max(1, p.sx) + p.r[1] : p.t === 'box' ? Math.hypot(...p.r) : Math.max(...p.r)]]; for (const [c, r] of pts) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], c[i] - r); hi[i] = Math.max(hi[i], c[i] + r); } } const m = 0.02 + this.res * 2; return [lo.map((v) => v - m), hi.map((v) => v + m)]; }
  grad(x, y, z, e = 0.0012) { const f = (a, b, c) => this.field(a, b, c); const g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)]; const l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l, l / (2 * e)]; }
  mesh() {
    const [lo, hi] = this.bounds(), h = this.res, n = lo.map((v, i) => Math.ceil((hi[i] - v) / h) + 1), [nx, ny, nz] = n; const F = new Float32Array(nx * ny * nz).fill(1), B = 6, id = (i, j, k) => i + nx * (j + ny * k);
    for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) { const d = this.field(lo[0] + (i + B / 2) * h, lo[1] + (j + B / 2) * h, lo[2] + (k + B / 2) * h); if (Math.abs(d) > B * h * 1.5 + 0.015) { if (d < 0) for (let c = k; c < Math.min(k + B, nz); c++) for (let b = j; b < Math.min(j + B, ny); b++) for (let a = i; a < Math.min(i + B, nx); a++) F[id(a, b, c)] = -1; continue; } for (let c = k; c < Math.min(k + B, nz); c++) for (let b = j; b < Math.min(j + B, ny); b++) for (let a = i; a < Math.min(i + B, nx); a++) F[id(a, b, c)] = this.field(lo[0] + a * h, lo[1] + b * h, lo[2] + c * h); }
    const vi = new Int32Array(F.length).fill(-1), P = [], I = [];
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let s = 0, c = 0, X = 0, Y = 0, Z = 0; const v = []; for (let q = 0; q < 8; q++) { const f = F[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; v.push(f); if (f < 0) s++; } if (!s || s === 8) continue;
      for (let q = 0; q < 8; q++) for (const b of [1, 2, 4]) if (!(q & b) && (v[q] < 0) !== (v[q | b] < 0)) { const t = v[q] / (v[q] - v[q | b]); X += (q & 1) + (b === 1 ? t : 0); Y += (q >> 1 & 1) + (b === 2 ? t : 0); Z += (q >> 2) + (b === 4 ? t : 0); c++; }
      vi[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + X / c) * h, lo[1] + (j + Y / c) * h, lo[2] + (k + Z / c) * h); }
    const quad = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; fl ? I.push(a, b, c, a, c, d) : I.push(a, c, b, a, d, c); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const f = F[id(i, j, k)] < 0; if (f !== F[id(i + 1, j, k)] < 0) quad(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], f); if (f !== F[id(i, j + 1, k)] < 0) quad(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], f); if (f !== F[id(i, j, k + 1)] < 0) quad(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], f); }
    for (let v = 0; v < P.length; v += 3) for (let it = 0; it < 2; it++) { const d = this.field(P[v], P[v + 1], P[v + 2]); const g = this.grad(P[v], P[v + 1], P[v + 2]); const s = Math.max(-h * 0.5, Math.min(h * 0.5, d / Math.max(0.5, g[3]))); P[v] -= g[0] * s; P[v + 1] -= g[1] * s; P[v + 2] -= g[2] * s; }
    return { P, I };
  }
  weights(x, y, z) { const w = {}; let mn = 1e9; const L = []; for (const p of this.prims) { if (p.op !== 'u' || !p.bone) continue; const d = dist(p, x, y, z); L.push([p.bone, d]); mn = Math.min(mn, d); } for (const [b, d] of L) { const v = Math.exp(-(d - mn) / this.ws); if (typeof b === 'string') w[b] = (w[b] || 0) + v; else for (const q in b) w[q] = (w[q] || 0) + v * b[q]; } if (this.weightFn) return this.weightFn(x, y, z, w); const e = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4).filter((q, i, a) => q[1] > a[0][1] * 0.02); const s = e.reduce((a, q) => a + q[1], 0); return e.map((q) => [q[0], q[1] / s]); }
}

/** bones: {name:[parent,[x,y,z]]}; layers: Layer[] ; writes a GLB. */
export async function bake(file, bones, layers, { images = {}, aoLayers = null } = {}) {
  const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene('scene'); const names = Object.keys(bones), nodes = {};
  for (const n of names) { const [p, c] = bones[n]; const pc = p ? bones[p][1] : [0, 0, 0]; nodes[n] = doc.createNode(n).setTranslation(c.map((v, i) => v - pc[i])); p ? nodes[p].addChild(nodes[n]) : scene.addChild(nodes[n]); }
  const ibm = new Float32Array(names.length * 16); names.forEach((n, i) => { const c = bones[n][1]; ibm.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -c[0], -c[1], -c[2], 1], i * 16); });
  const skin = doc.createSkin('skin').setInverseBindMatrices(doc.createAccessor().setType('MAT4').setArray(ibm).setBuffer(buf)); names.forEach((n) => skin.addJoint(nodes[n])); skin.setSkeleton(nodes[names[0]]);
  let tris = 0, vtx = 0; const aoL = (aoLayers || layers).filter((l) => !l.noAO); const bb = aoL.map((l) => l.bounds());
  const all = (x, y, z, m) => { let d = m; for (let i = 0; i < aoL.length; i++) { const [a, b] = bb[i]; const q = Math.hypot(Math.max(a[0] - x, x - b[0], 0), Math.max(a[1] - y, y - b[1], 0), Math.max(a[2] - z, z - b[2], 0)); if (q > d) continue; d = Math.min(d, aoL[i].field(x, y, z)); } return d; };
  const mesh = doc.createMesh('body');
  for (const L of layers) {
    let { P, I } = L.mesh(); if (!I.length) { console.log('  empty layer', L.name); continue; } const nv = P.length / 3; const at = new Float32Array(nv * 6); const N = new Float32Array(nv * 3), C = new Float32Array(nv * 3);
    for (let v = 0; v < nv; v++) { const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], g = L.grad(x, y, z); N.set(g.slice(0, 3), v * 3); let c = L.paint ? L.paint([x, y, z], g) : L.color; let o = 0; for (const [h, w] of [[0.015, 0.3], [0.045, 0.32], [0.1, 0.28], [0.2, 0.22]]) o += w * Math.max(0, (h - all(x + g[0] * h, y + g[1] * h, z + g[2] * h, h)) / h); const ao = L.emis ? 1 : Math.max(0.28, 1 - o * 0.85); C.set(c.map((q) => q * ao), v * 3); at.set([...g.slice(0, 3), ...C.slice(v * 3, v * 3 + 3)], v * 6); }
    let idx = new Uint32Array(I); const [s] = MeshoptSimplifier.simplifyWithAttributes(idx, new Float32Array(P), 3, at, 6, [0.012, 0.012, 0.012, 0.03, 0.03, 0.03].map((w) => w * (L.detail ?? 1) * 8), null, 0, L.err / (0.5 * Math.max(...L.bounds()[1].map((v, i) => v - L.bounds()[0][i]))), ['LockBorder']); idx = s;
    const map = new Map(), p2 = [], n2 = [], c2 = [], j2 = [], w2 = [], uv = [], ix = []; for (const v of idx) { let m = map.get(v); if (m === undefined) { m = map.size; map.set(v, m); const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2]; p2.push(x, y, z); n2.push(...N.subarray(v * 3, v * 3 + 3)); c2.push(...C.subarray(v * 3, v * 3 + 3)); const w = L.weights(x, y, z); for (let q = 0; q < 4; q++) { j2.push(w[q] ? names.indexOf(w[q][0]) : 0); w2.push(w[q] ? w[q][1] : 0); if (w[q] && names.indexOf(w[q][0]) < 0) throw Error('bone ' + w[q][0]); } if (L.uv) uv.push(...L.uv(x, y, z)); } ix.push(m); }
    if (L.uv) for (let t = 0; t < ix.length; t += 3) { const u = [0, 1, 2].map((q) => uv[ix[t + q] * 2]); if (Math.max(...u) - Math.min(...u) > 0.5) for (let q = 0; q < 3; q++) if (u[q] < 0.5) { const m = ix[t + q], k = p2.length / 3; for (const [a, n] of [[p2, 3], [n2, 3], [c2, 3], [j2, 4], [w2, 4]]) for (let i = 0; i < n; i++) a.push(a[m * n + i]); uv.push(u[q] + 1, uv[m * 2 + 1]); ix[t + q] = k; } }
    const nvx = p2.length / 3; const acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf); const mat = doc.createMaterial(L.name).setRoughnessFactor(L.rough).setMetallicFactor(L.metal); if (L.emis) mat.setEmissiveFactor(L.color.map((v) => Math.min(1, v * L.emis))); if (L.tex) mat.setBaseColorTexture(doc.createTexture(L.tex).setImage(images[L.tex]).setMimeType('image/png'));
    if (L.double) mat.setDoubleSided(true);
    const prim = doc.createPrimitive().setMaterial(mat).setAttribute('POSITION', acc('VEC3', new Float32Array(p2))).setAttribute('NORMAL', acc('VEC3', Int8Array.from(n2, (v) => Math.round(v * 127))).setNormalized(true)).setAttribute('COLOR_0', acc('VEC3', Uint16Array.from(c2, (v) => Math.round(Math.min(1, Math.max(0, v)) * 65535))).setNormalized(true)).setAttribute('JOINTS_0', acc('VEC4', new Uint8Array(j2))).setAttribute('WEIGHTS_0', acc('VEC4', Uint8Array.from(w2, (v) => Math.round(v * 255))).setNormalized(true)).setIndices(acc('SCALAR', nvx > 65535 ? new Uint32Array(ix) : new Uint16Array(ix)));
    if (L.uv) prim.setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(uv))); mesh.addPrimitive(prim); tris += ix.length / 3; vtx += nvx;
  }
  scene.addChild(doc.createNode('mesh').setMesh(mesh).setSkin(skin)); const glb = await new NodeIO().writeBinary(doc); (await import('node:fs')).writeFileSync(file, glb); console.log(file, tris, 'tris', vtx, 'verts', (glb.length / 1024 | 0) + 'KB');
}
