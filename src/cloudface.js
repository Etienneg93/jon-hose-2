// The Cloud's face: what a data centre thinks menace looks like. Drawn 64 pixels wide and blown up, so it always matches the portraits.
import * as THREE from 'three';
const W = 64, H = 36; let c, g;
/** Hard-edged polygon fill, because a canvas path would blur at this size. */
const fill = (p, col) => { g.fillStyle = col; for (let y = 0; y < H; y++) { const X = []; for (let i = 0; i < p.length; i++) { const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length], v = y + 0.5; if (y0 <= v !== y1 <= v) X.push(x0 + (v - y0) / (y1 - y0) * (x1 - x0)); } X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) { const a = Math.round(X[i]), b = Math.round(X[i + 1]); if (b > a) g.fillRect(a, y, b - a, 1); } } };
const px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), w, h); };
/** x: context to draw on, w by h. mad: 0 calm, 1 furious. open: 0..1 mouth. look: -1..1. jit: sideways glitch in pixels. */
export const cloudFace = (x, w, h, { mad = 0, open = 0, look = 0, lookY = 0, jit = 0, t = 0 } = {}) => {
  if (!c) { c = document.createElement('canvas'); c.width = W; c.height = H; g = c.getContext('2d'); }
  const A = mad ? '#ff4a2a' : '#5fe0ff', B = mad ? '#ffd0a0' : '#e6fbff', D = mad ? '#8a1408' : '#12679a', bg = mad ? '#22060a' : '#05182e', bl = (t % 4.3) < 0.13;
  px(0, 0, W, H, bg); for (let y = 0; y < H; y += 2) px(0, y, W, 1, mad ? '#2f0a0e' : '#08213d');
  for (const s of [-1, 1]) { const X = (q) => 32 + s * q, d = mad ? 2 : 0; // each eye: heavy lid, glowing slab, a pupil that follows you
    fill([X(5), X(7), X(23), X(22)].map((q, i) => [q, [15 + d, 19 + d, 17, 8 - d][i]]), D); fill([X(6), X(8), X(21), X(20)].map((q, i) => [q, [15 + d, 18 + d, 16, 9 - d][i]]), bl ? D : A);
    if (!bl) { const ex = X(14) + look * 3, ey = 12.6 + lookY; px(ex - 2, ey, 4, 4, '#0a0410'); px(ex - 1, ey, 1, 1, B); }
    fill([[X(2), 13 + d], [X(3), 16 + d], [X(25), 8 - d], [X(26), 3 - d], [X(22), 3 - d]], B); fill([[X(3), 15 + d], [X(3), 16 + d], [X(25), 8 - d], [X(25), 7 - d]], A); }
  px(31, 18, 2, 3, D); px(30, 20, 4, 1, D);
  const n = 8, x0 = 14, x1 = 50, m = 27, o = 1.5 + open * 6, up = [], lo = []; for (let i = 0; i <= n; i++) { const q = x0 + (x1 - x0) * i / n, sm = Math.abs(i - n / 2) / (n / 2), y = m - sm * sm * 4 + 1.5; up.push([q, y - 1]); lo.push([q, y + o * (1 - sm * sm * 0.75) + 1]); }
  fill([...up, ...lo.slice().reverse()], A); fill([...up.map(([a, b]) => [a, b + 1]), ...lo.slice().reverse().map(([a, b]) => [a, b - 1])], open > 0.12 ? '#14040c' : D);
  for (let i = 0; i < n; i++) { const [a, ya] = up[i], [b, yb] = up[i + 1], [, la] = lo[i], [, lb] = lo[i + 1], k = Math.max(2, o * 0.55); fill([[a, ya + 1], [b, yb + 1], [(a + b) / 2, (ya + yb) / 2 + k + 1]], B); if (open > 0.35 && i > 0 && i < n - 1) fill([[a, la - 1], [b, lb - 1], [(a + b) / 2, (la + lb) / 2 - k]], B); }
  if (Math.sin(t * 7.3) > 0.94) { const y = (t * 53 % H) | 0; g.drawImage(c, 0, y, W, 3, 3, y, W, 3); }
  x.fillStyle = bg; x.fillRect(0, 0, w, h); x.imageSmoothingEnabled = false; x.drawImage(c, jit, 0, w, h);
};
/** Switch on the monitor of any cloud model. Returns draw(opts) and off(). */
export const monitor = (c) => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 144; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 0.98), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false, color: new THREE.Color(1.5, 1.5, 1.6) })); m.position.set(0, 0.1, 1.045); c.bones.root.add(m); const draw = (o) => { cloudFace(cv.getContext('2d'), 256, 144, o); tx.needsUpdate = true; }; draw({}); return { draw, off: () => tx.dispose() }; };
