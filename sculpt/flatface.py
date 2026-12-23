# Turns a lit portrait into a flat, front-on detail map for a sculpted head: python3 sculpt/flatface.py jon out.png
# Red, green, blue hold "this pixel compared to the skin around it" (128 = the same), alpha holds how much to trust it.
import cv2, numpy as np, sys; np.seterr(all='ignore')
W, H, X0, X1, V0, V1 = 1200, 1650, -.08, .08, -.12, .10
FACE = dict(jon=dict(src='sculpt/ref/jon.png', bg=[(0,0),(160,0),(160,200),(172,400),(196,520),(214,560),(250,612),(300,634),(350,628),(420,585),(468,520),(486,430),(484,300),(470,235),(440,190),(160,186),(0,186),(0,640),(640,640),(640,0)],
  # where it is on the head (metres from the eye line, his left is +) : where it is in the picture
  map=[((-.0335,0),(232,374)),((.0335,0),(393,373)),((-.0505,.0015),(186,367)),((.0495,.0015),(429,370)),((-.0165,-.004),(277,381)),((.0165,-.004),(350,383)),((-.0555,.0175),(170,319)),((.0555,.0185),(455,322)),((-.0125,.0045),(279,361)),((.0125,.0055),(336,354)),((-.034,.0112),(226,341)),((.034,.0145),(394,329)),
       ((0,-.040),(300,468)),((-.0185,-.038),(263,458)),((.0185,-.038),(356,461)),((0,-.0495),(305,491)),((-.026,-.0662),(246,526)),((.026,-.0668),(373,531)),((0,-.0650),(305,531)),((0,-.0745),(310,552)),((0,-.106),(309,627)),((-.056,-.066),(203,533)),((.056,-.066),(464,533)),((-.034,-.093),(246,597)),((.034,-.093),(399,597)),((-.066,0),(170,372)),((.066,0),(474,372)),((-.062,-.035),(181,455)),((.062,-.035),(476,455)),((0,.045),(303,266)),((-.045,.05),(190,254)),((.045,.05),(412,254)),((0,.076),(303,191)),((-.045,.076),(195,191)),((.045,.076),(405,191))]))
F = FACE[sys.argv[1]]; im = cv2.imread(F['src']); h, w = im.shape[:2]; s = w / 640
im = cv2.bilateralFilter(im, 9, 26, 6); im = cv2.bilateralFilter(im, 7, 18, 4); f = im.astype(np.float32) + 1; lum = f @ np.array([.114, .587, .299], np.float32)
face = np.full((h, w), 255, np.uint8); cv2.fillPoly(face, [np.int32(np.array(F['bg']) * s)], 0); ys, xs = np.mgrid[0:h, 0:w]
P = lambda x, y: (int(x * s), int(y * s)); feat = np.zeros((h, w), np.uint8) # brows, eyes, nostrils, mouth: not skin, so not part of "the skin around it"
for poly in ([(164,310),(200,322),(290,350),(290,372),(270,395),(190,395),(165,350)], [(326,340),(400,306),(445,296),(466,322),(440,392),(350,396),(326,372)], [(254,470),(366,470),(360,496),(258,494)], [(236,514),(384,518),(350,562),(262,558)]): cv2.fillPoly(feat, [np.int32(np.array(poly) * s)], 255)
def low(m, sig): m = m.astype(np.float32); d = cv2.GaussianBlur(m, (0, 0), sig * s) + 1e-4; return cv2.GaussianBlur(f * m[..., None], (0, 0), sig * s) / d[..., None], d
skin = ((face > 0) & (feat == 0)); near, dn = low(skin, 11); far, _ = low(skin, 30); t = np.clip(dn / .35, 0, 1)[..., None]; base = near * t + far * (1 - t)
ratio = np.clip(f / base, .05, 1.38); g = ratio.mean(-1, keepdims=True); ratio = g + (ratio - g) * .75
trust = cv2.GaussianBlur((feat > 0).astype(np.float32), (0, 0), 7 * s); trust = np.clip(trust * 1.5, 0, 1); edge = cv2.GaussianBlur(cv2.erode((face > 0).astype(np.uint8), np.ones((int(13 * s),) * 2)).astype(np.float32), (0, 0), 6 * s)
# thin-plate warp, head -> picture
A = np.array([m[0] for m in F['map']], np.float64) * 1000; B = np.array([m[1] for m in F['map']], np.float64) * s; n = len(A)
U = lambda d2: np.where(d2 > 1e-9, d2 * np.log(np.maximum(d2, 1e-9)), 0); K = U(((A[:, None] - A[None]) ** 2).sum(-1)) + np.eye(n) * 6; Q = np.hstack([np.ones((n, 1)), A]); M = np.block([[K, Q], [Q.T, np.zeros((3, 3))]]); C = np.linalg.solve(M, np.vstack([B, np.zeros((3, 2))]))
gx, gy = np.meshgrid(np.linspace(X0, X1, W) * 1000, np.linspace(V1, V0, H) * 1000); out = np.zeros((H, W, 2), np.float64); out += C[n] + gx[..., None] * C[n + 1] + gy[..., None] * C[n + 2]
for i in range(n): out += U((gx - A[i, 0]) ** 2 + (gy - A[i, 1]) ** 2)[..., None] * C[i]
mx, my = out[..., 0].astype(np.float32), out[..., 1].astype(np.float32); R = cv2.remap(ratio, mx, my, cv2.INTER_CUBIC, borderValue=(1, 1, 1)); T = cv2.remap(trust, mx, my, cv2.INTER_LINEAR); E = cv2.remap(edge, mx, my, cv2.INTER_LINEAR)
# the far side of his nose is all shadow: use the lit side twice
col = np.arange(W); m2 = (np.abs(gx) < 47) & (gy < -16) & (gy > -61); wt = cv2.GaussianBlur((m2 & (gx > 2)).astype(np.float32), (0, 0), 14)[..., None]; R = R * (1 - wt) + R[:, ::-1] * wt; T = T * (1 - wt[..., 0]) + T[:, ::-1] * wt[..., 0]
a = np.clip((.2 + .8 * T) * np.clip(E * 1.15, 0, 1), 0, 1); cv2.imwrite(sys.argv[2], np.dstack([np.clip(R * 128, 0, 255), a * 255]).astype(np.uint8)); v = np.clip(np.array([96, 134, 200]) * (1 + (R - 1) * a[..., None]), 0, 255).astype(np.uint8); cv2.imwrite('/tmp/flatview.jpg', cv2.resize(v, (800, 1100)))
