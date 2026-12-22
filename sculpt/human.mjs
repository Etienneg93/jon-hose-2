import { Layer, hex, mix, sstep, noise } from './sdf.mjs';
import sharp from '/opt/npm-tools/node_modules/sharp/dist/index.mjs';
const S = process.env.JH1_SPRITES || '../jon-hose/sprites/'; // the first game's repo, cloned next to this one
export const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);

/** Skeleton + anatomical landmarks. o: hip,shY,shX,ua,fa,th,sh,headY,hipX */
export function rig(o = {}) {
  o = { hip: 0.98, waist: 1.12, chest: 1.29, neck: 1.52, eye: 1.715, shY: 1.462, shX: 0.205, ua: 0.29, fa: 0.27, hipX: 0.1, knee: 0.51, ank: 0.09, foot: 0.155, ...o };
  const d = [Math.SQRT1_2, -Math.SQRT1_2, 0], n = [Math.SQRT1_2, Math.SQRT1_2, 0], f = [0, 0, 1]; const sh = [o.shX, o.shY, -0.02], el = add(sh, d, o.ua), wr = add(el, d, o.fa);
  const at = (b, t, u = 0, w = 0) => add(add(add(b, d, t), n, u), f, w);
  const hipJ = [o.hipX, o.hip - 0.04, 0], kn = [o.hipX + 0.03, o.knee, 0.012], an = [o.hipX + 0.045, o.ank, -0.02];
  const B = { hips: [null, [0, o.hip, 0]], spine: ['hips', [0, o.waist, 0]], chest: ['spine', [0, o.chest, -0.01]], neck: ['chest', [0, o.neck, -0.025]], head: ['neck', [0, o.eye - 0.1, -0.01]] };
  for (const [s, m] of [['L', 1], ['R', -1]]) { const q = (p) => [p[0] * m, p[1], p[2]]; B['clav' + s] = ['chest', q([0.04, o.shY, -0.02])]; B['uarm' + s] = ['clav' + s, q(sh)]; B['farm' + s] = ['uarm' + s, q(el)]; B['hand' + s] = ['farm' + s, q(wr)]; B['thigh' + s] = ['hips', q(hipJ)]; B['shin' + s] = ['thigh' + s, q(kn)]; B['foot' + s] = ['shin' + s, q(an)]; }
  return { o, B, d, n, f, sh, el, wr, at, hipJ, kn, an };
}

/** Skin of the arms with real muscle groups, and a gripping fist. */
export function arms(L, r, { g = 1, hand = 1, from = 0.06 } = {}) {
  const { sh, el, wr, at, o } = r, m = { m: 1 };
  L.cone('uarmL', at(sh, from), el, 0.056 * g, 0.044 * g, m).ell('uarmL', at(sh, o.ua * 0.56, -0.004, 0.026), [0.042 * g, 0.082 * g, 0.036 * g], { ...m, rot: [0, 0, 45], k: 0.03 }).ell('uarmL', at(sh, o.ua * 0.5, 0.004, -0.028), [0.043 * g, 0.092 * g, 0.036 * g], { ...m, rot: [0, 0, 45], k: 0.03 })
    .cone('farmL', at(el, 0), at(wr, -0.01), 0.045 * g, 0.03 * g, m).ell('farmL', at(el, o.fa * 0.27, 0.012, 0.014), [0.042 * g, 0.088 * g, 0.042 * g], { ...m, rot: [0, 0, 45], k: 0.03 }).ell('farmL', at(el, o.fa * 0.3, -0.018, -0.01), [0.034 * g, 0.085 * g, 0.036 * g], { ...m, rot: [0, 0, 45], k: 0.03 });
  if (hand) fist(L, r, hand);
}
export function fist(L, r, s = 1, o2 = {}) {
  const { wr, at } = r, q = { m: 1, k: 0.012, ...o2 }; const P = (t, u, w) => at(wr, t * s, u * s, w * s);
  L.cone('handL', P(-0.01, 0, 0), P(0.03, 0, 0), 0.029 * s, 0.03 * s, q).box('handL', P(0.052, 0.004, -0.002), [0.017 * s, 0.043 * s, 0.043 * s], { ...q, rot: [0, 0, 45], e: 0.015 * s });
  for (let i = 0; i < 4; i++) { const w = 0.033 - i * 0.0225, l = [1, 1.06, 1, 0.86][i], k = { m: 1, k: 0.006 }; L.cone('handL', P(0.08, 0.01, w), P(0.08 + 0.031 * l, -0.012, w), 0.0135 * s, 0.0125 * s, k).cone('handL', P(0.08 + 0.031 * l, -0.012, w), P(0.092, -0.046, w), 0.0125 * s, 0.0115 * s, k).cone('handL', P(0.092, -0.046, w), P(0.066, -0.038, w), 0.0115 * s, 0.011 * s, k); }
  L.cone('handL', P(0.022, -0.006, 0.034), P(0.06, -0.03, 0.05), 0.016 * s, 0.014 * s, { m: 1, k: 0.012 }).cone('handL', P(0.06, -0.03, 0.05), P(0.088, -0.052, 0.034), 0.0135 * s, 0.0115 * s, { m: 1, k: 0.006 });
}
/** Trouser legs. */
export function legs(L, r, { g = 1, hem = 0.1, calf = 1, seat = 1 } = {}) {
  const { hipJ, kn, an, o } = r, m = { m: 1, k: 0.035 }; const hy = o.hip;
  L.ell('hips', [0, hy - 0.015, 0], [0.152 * seat, 0.1, 0.108 * seat], { k: 0.04 }).ell('hips', [0.07, hy - 0.075, -0.055], [0.088 * seat, 0.09, 0.075 * seat], { m: 1, k: 0.04 })
    .cone('thighL', add(hipJ, [0.004, 0, 0.004]), kn, 0.093 * g, 0.064 * g, m).ell('thighL', [hipJ[0] + 0.024, hy - 0.2, 0.034], [0.066 * g, 0.16, 0.062 * g], m).ell('thighL', [hipJ[0] + 0.008, hy - 0.22, -0.035], [0.062 * g, 0.15, 0.055 * g], m)
    .cone('shinL', kn, [an[0], hem + 0.055, an[2]], 0.063 * g, 0.055 * calf, m).ell('shinL', [kn[0] + 0.002, kn[1] - 0.12, -0.032], [0.055 * calf, 0.11, 0.052 * calf], m).cyl('shinL', [an[0], hem + 0.08, an[2] + 0.004], [an[0], hem - 0.025, an[2] + 0.008], 0.056 * calf, 0.062 * calf, { m: 1, k: 0.02 });
}
export function boots(L, sole, r, { s = 1, shaft = 0.13 } = {}) {
  const { an } = r, x = an[0], z = an[2]; const m = { m: 1, k: 0.025 };
  L.cyl('footL', [x, 0.05, z], [x, shaft, z], 0.05 * s, 0.049 * s, m).ell('footL', [x, 0.05, z - 0.012], [0.045 * s, 0.05, 0.055 * s], m).cone('footL', [x, 0.06, z + 0.02], [x + 0.012, 0.04, z + 0.13 * s], 0.045 * s, 0.036 * s, m).ell('footL', [x + 0.013, 0.043, z + 0.15 * s], [0.049 * s, 0.036, 0.058 * s], m).box('hips', [0, -0.085, 0], [2, 0.1, 2], { op: 's', k: 0.004 });
  sole.cone('footL', [x, 0.016, z - 0.02], [x + 0.013, 0.016, z + 0.155 * s], 0.05 * s, 0.054 * s, { m: 1, k: 0.02 }).box('hips', [0, 0.215, 0], [2, 0.19, 2], { op: 's', k: 0.003 }).box('hips', [0, -0.2, 0], [2, 0.2, 2], { op: 's', k: 0.002 });
}
/** Sculpted head. All offsets are from eye level. */
export function head(L, e, o = {}) {
  o = { w: 1, jaw: 1, chin: 0, nose: 1, brow: 1, neck: 0.066, lip: 1, ...o }; const y = (v) => e + v, h = { k: 0.03 }; const H = 'head';
  L.ell(H, [0, y(0.032), -0.014], [0.073 * o.w, 0.09, 0.096], h).ell(H, [0, y(-0.028), 0.026], [0.066 * o.w, 0.094, 0.062], h).box(H, [0, y(-0.077 - o.chin * 0.5), 0.028], [0.057 * o.jaw, 0.036, 0.047], { k: 0.03, e: 0.028, rot: [8, 0, 0] }).ell(H, [0, y(-0.108 - o.chin), 0.066], [0.03 * o.jaw, 0.017, 0.019], { k: 0.02 })
    .ell(H, [0.046 * o.w, y(-0.024), 0.058], [0.021, 0.014, 0.022], { m: 1, k: 0.025 }).ell(H, [0, y(0.052), 0.05], [0.05, 0.034, 0.036], { k: 0.03 })
    .cone(H, [0.012, y(0.0165), 0.085], [0.05 * o.w, y(0.021), 0.066], 0.0095 * o.brow, 0.008 * o.brow, { m: 1, k: 0.014 })
    .ell(H, [0.0335, y(-0.001), 0.102], [0.02, 0.0105, 0.02], { m: 1, op: 's', k: 0.012 }).ell(H, [0.0335, y(-0.001), 0.071], [0.0165, 0.0125, 0.0148], { m: 1, k: 0.003 })
    .cone(H, [0, y(0.006), 0.086], [0, y(-0.036), 0.1065 + 0.006 * (o.nose - 1)], 0.0072 * o.nose, 0.0115 * o.nose, { k: 0.013 }).ell(H, [0.0115 * o.nose, y(-0.0415), 0.0965], [0.0085 * o.nose, 0.0072, 0.0105], { m: 1, k: 0.007 })
    .ell(H, [0, y(-0.0655), 0.0835], [0.026 * o.lip, 0.0062, 0.0115], { k: 0.007 }).ell(H, [0, y(-0.0775), 0.083], [0.022 * o.lip, 0.0066, 0.0115], { k: 0.007 }).ell(H, [0, y(-0.0712), 0.1], [0.03 * o.lip, 0.0013, 0.014], { op: 's', k: 0.004 })
    .cone('neck', [0, y(-0.22), -0.03], [0, y(-0.07), -0.016], o.neck * 1.08, o.neck * 0.92, { k: 0.03 }).cone('neck', [0.05, y(-0.05), -0.02], [0.014, y(-0.205), 0.025], 0.014, 0.012, { m: 1, k: 0.02 }).ell('neck', [0, y(-0.15), 0.035], [0.012, 0.016, 0.012], { k: 0.012 });
}
export const ears = (L, e, w = 1) => L.ell('head', [0.079 * w, e - 0.01, -0.006], [0.009, 0.034, 0.021], { m: 1, rot: [-8, 24, -8] }).ell('head', [0.0865 * w, e - 0.008, 0.002], [0.007, 0.021, 0.011], { m: 1, op: 's', k: 0.004, rot: [-8, 24, -8] });

/** Unwrap the head cylindrically and paint it from a front-on portrait plus procedural stubble/fade. */
export async function bakeFace(L, e, file, lm, { skin, fade, stub, W = 1024, H = 1024 }) {
  const img = await sharp(/[\\/]/.test(file) && file[0] === '.' ? file : S + file).removeAlpha().median(7).blur(2.2).raw().toBuffer({ resolveWithObject: true }); const { data, info } = img, sc = info.width / 640; const px = (x, y) => { x *= sc; y *= sc; const i = Math.max(0, Math.min(info.width - 2, x | 0)), j = Math.max(0, Math.min(info.height - 2, y | 0)), fx = Math.min(1, Math.max(0, x - i)), fy = Math.min(1, Math.max(0, y - j)); return [0, 1, 2].map((c) => { const g = (a, b) => data[(b * info.width + a) * 3 + c]; return (g(i, j) * (1 - fx) + g(i + 1, j) * fx) * (1 - fy) + (g(i, j + 1) * (1 - fx) + g(i + 1, j + 1) * fx) * fy; }); };
  const y0 = e - 0.22, y1 = e + 0.14, out = Buffer.alloc(W * H * 3), cz = -0.012; const s8 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const sk = s8(skin), fd = s8(fade), st = s8(stub);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const th = ((i + 0.5) / W - 0.5) * Math.PI * 2, y = y1 - (j + 0.5) / H * (y1 - y0), sx = Math.sin(th), cx = Math.cos(th); let a = 0, b = 0.16; for (let q = 0; q < 11; q++) { const m = (a + b) / 2; L.field(sx * m, y, cz + cx * m) < 0 ? a = m : b = m; } const X = sx * a, Z = cz + cx * a; const v = y - e;
    // portrait coordinates, with separate horizontal scale for the eye spacing
    const u = lm.cx + (lm.mirror ? lm.mirror * Math.abs(X) : X) / lm.s, w = lm.ey - (v > 0 ? v / lm.s : v < -0.071 ? (lm.my - lm.ey) / 0.071 * 0.071 + (-(v + 0.071)) / (0.05 + 0) * (lm.cy - lm.my) : -v / 0.071 * (lm.my - lm.ey)) * (v > 0 ? 1 : -1);
    const g = L.grad(X, y, Z); let k = sstep(0.18, 0.62, g[2]) * sstep(0.068, 0.052, Math.abs(X) + (lm.taper || 0) * sstep(-0.03, -0.1, v)) * sstep(-0.114, -0.098, v) * sstep(lm.hair + 0.016, lm.hair, v); let c = sk; const hr = lm.hair; // sides: skin, stubble shadow on the jaw, shaved fade under the hair
    const grain = (Math.sin(X * 2100 + y * 900) * Math.sin(Z * 1900 - y * 1700)) * 0.5 + 0.5; const jaw = sstep(-0.02, -0.075, v) * sstep(-0.135, -0.1, v) * sstep(-0.03, 0.02, Z); c = mix(c, st, jaw * lm.beard * (0.65 + 0.35 * grain)); const back = sstep(0.034, 0.012, Z + Math.max(0, -v) * 0.35) * sstep(-0.095, -0.06, v) + sstep(hr - 0.004, hr + 0.012, v); c = mix(c, fd, Math.min(1, back) * (0.8 + 0.2 * grain)); const neckSh = sstep(-0.12, -0.15, v); c = mix(c, c.map((q) => q * 0.86), neckSh);
    const p = px(u, w); // reject portrait background / black outline bleed
    const blue = p[2] - p[0]; if (blue > 10) k = 0; if (lm.lit) { k *= 1 - sstep(0.04, 0.05, Math.abs(X)) * sstep(lm.lit - 30, lm.lit, p[2]); for (let q = 0; q < 3; q++) p[q] = Math.min(255, p[q] * lm.gain); } k *= 1 - (lm.soft || 0); c = mix(c, p, k); const o = (j * W + i) * 3; out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; }
  L.uv = (x, y, z) => [(Math.atan2(x, z - cz) / (Math.PI * 2) + 0.5), (y1 - y) / (y1 - y0)]; L.color = [1, 1, 1]; return sharp(out, { raw: { width: W, height: H, channels: 3 } }).png({ palette: true, colours: 200 }).toBuffer();
}
/** Shell cut out of another layer's surface: straps, belts, bands, trims. */
export function shell(name, base, thick, mask, o = {}) { const L = new Layer(name, o); L.prims = base.prims; L.prims0 = base; L.field = (x, y, z) => { const b = base.field(x, y, z) - thick, m = mask(x, y, z); return Math.max(b, m, -(base.field(x, y, z) + 0.012)); }; return L; }

/** Clumped, combed-back hair laid over the skull. */
export function comb(hair, e, { n = 300, lift = 0.02, len = 0.05, r0 = 0.0066, r1 = 0.0028, top = 0.088, seed = 7, wide = 0.066, mess = 0.01, front = 0.076 } = {}) {
  let sd = seed; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; const Y = (x, z) => e + 0.034 + top * Math.sqrt(Math.max(0, 1 - (x / 0.086) ** 2 - ((z + 0.02) / 0.108) ** 2));
  for (let i = 0; i < n; i++) { const u = rnd() * 2 - 1, row = (i / n) ** 0.9, x = u * wide, z = front - row * 0.15 - u * u * 0.036, q = 1 - row * 0.8, L = len * (0.8 + rnd() * 0.5); const x1 = x * 1.03 + (rnd() - 0.5) * mess, z1 = Math.max(-0.118, -0.02 - 0.104 * Math.sqrt(Math.max(0, 0.84 - (x1 / 0.086) ** 2)), z - L); const y0 = Y(x, z), l = lift * q * (1 - u * u * 0.6) * (0.6 + rnd() * 0.7), y1 = Math.max(Y(Math.max(-0.08, Math.min(0.08, x1)), z1), y0 - 0.03 - 0.055 * sstep(-0.04, -0.09, z)) + l * sstep(-0.12, -0.06, z); const mx = (x + x1) / 2, mz = (z + z1) / 2, my = Math.max((y0 + y1) / 2, Y(mx, mz)) + l * 0.5 + 0.002; hair.cone('head', [x, y0 - 0.003, z], [mx, my, mz], r0 * 0.85, r0, { k: 0.0085 }).cone('head', [mx, my, mz], [x1, y1, z1], r0, r1, { k: 0.0085 }); }
}
