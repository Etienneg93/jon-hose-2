// The Quakewalker's waves go through the ground, not over it. A real ring of the floor lifts, breaks into slabs and drops again: it wears
// the floor's own material, which is drawn from where a thing is in the world, so the paving, the cracks and the sludge ride up with it.
import * as THREE from 'three'; import { G, clamp, rnd } from './util.js'; import { debris } from './earth.js'; import { lookU } from './look.js'; import { play } from './audio.js';
const N = 5, AHEAD = 1.7, BACK = 6.4; /** Just under what you have to clear. */ export const CREST = 0.82; let M = null, own = null, FINE = null, LITE = null; const loose = [];
const bump = (s, w) => Math.exp(-(s * s) / (w * w));
/** How high the ground is, s metres ahead of the front (behind it is negative): one steep wave and two that get smaller. */
const shape = (s) => bump(s, s > 0 ? 0.62 : 1.0) + 0.34 * bump(s + 2.6, 0.75) + 0.15 * bump(s + 4.6, 0.75);
/** The ring as a sheet, `across` by `along`. The faces are turned over: laid out this way round, they would look down. */
const sheet = (across, along) => { const g = new THREE.PlaneGeometry(1, 1, across, along), ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const a = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = a; } return g; };
/** For Low: half the columns and half the rows, most of them where the wave is steep. Metres ahead of the front. */
const ROWS = [-6.4, -5.6, -4.9, -4.3, -3.7, -3.1, -2.6, -2.1, -1.6, -1.2, -0.8, -0.45, -0.15, 0.15, 0.45, 0.8, 1.2, 1.7];
const lite = () => { const n = ROWS.length - 1, g = sheet(110, n), v = g.attributes.uv; for (let i = 0; i < v.count; i++) v.setY(i, (ROWS[Math.round(v.getY(i) * n)] + BACK) / (BACK + AHEAD)); return g; };
const build = (W) => {
  const g = FINE ||= sheet(220, 34), gm = W.ground.material; LITE ||= lite(); M = []; own = W;
  for (let i = 0; i < N; i++) {
    const u = { uQ: { value: new THREE.Vector4() }, uH: { value: new THREE.Vector2() } }, m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    m.customProgramCacheKey = () => 'ripple';
    m.onBeforeCompile = (s) => { const keep = W.rainU; gm.onBeforeCompile(s); if (keep) s.uniforms.uRain = W.rainU = keep; Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        uniform vec4 uQ;uniform vec2 uH;varying vec2 vQ;float bq(float s,float w){return exp(-s*s/(w*w));}
        float hq(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float sq(float s){return bq(s,s>0.?.62:1.)+.34*bq(s+2.6,.75)+.15*bq(s+4.6,.75);}
        vec3 rq(vec2 k){float a=k.x*6.2831853,r0=max(uQ.z-${BACK.toFixed(1)},0.),r1=uQ.z+${AHEAD.toFixed(1)},r=mix(r0,r1,k.y),s=r-uQ.z;vec2 p=uQ.xy+vec2(sin(a),cos(a))*r;
          vec2 c=floor(p/1.35);float j=hq(c),e=smoothstep(0.,.12,k.y)*smoothstep(1.,.9,k.y);return vec3(p.x,.012+uH.x*e*sq(s)*(.74+.42*j)+uH.y*e*bq(s,1.6)*(.4+.6*j),p.y);}`)
        .replace('#include <beginnormal_vertex>', 'vec2 kq=uv;vec3 q0=rq(kq),qa=rq(kq+vec2(.0045,0.))-rq(kq-vec2(.0045,0.)),qb=rq(kq+vec2(0.,.03))-rq(kq-vec2(0.,.03));vec3 objectNormal=normalize(cross(qb,qa));if(objectNormal.y<0.)objectNormal=-objectNormal;')
        .replace('#include <begin_vertex>', 'vec3 transformed=q0;vQ=vec2(q0.y-.012,(max(uQ.z-' + BACK.toFixed(1) + ',0.)+kq.y*(uQ.z+' + AHEAD.toFixed(1) + '-max(uQ.z-' + BACK.toFixed(1) + ',0.)))-uQ.z);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;')
        // the slabs come apart: dark gaps with heat in them, broken edges pale with dust, and the back of the wave in its own shade
        .replace('diffuseColor.rgb=c;', 'float hq=clamp(vQ.x*1.25,0.,1.);vec2 cq=p/1.35+vec2(n2(p*1.7),n2(p*1.7+4.))*.22;vec2 cf2=abs(fract(cq)-.5);float gq=smoothstep(.43,.5,max(cf2.x,cf2.y));c=mix(c,c*1.3+vec3(.05,.04,.028),hq*.75*(1.-gGrime*.5));c*=mix(1.,.12,gq*smoothstep(.06,.4,hq));gEm+=vec3(2.3,.36,.03)*gq*gq*smoothstep(.25,.9,hq);c+=vec3(.22,.18,.13)*smoothstep(.36,.43,max(cf2.x,cf2.y))*(1.-gq)*hq;c*=mix(1.,.5,smoothstep(-.3,-1.3,vQ.y)*smoothstep(-2.3,-1.6,vQ.y)*smoothstep(.0,.3,uHf));c=mix(c,vec3(.030,.014,.010)*(.5+a1+a2*.5),smoothstep(.02,.14,vQ.x)*smoothstep(-.12,.12,vQ.y)*.95);gWet*=1.-hq;diffuseColor.rgb=c;')
        .replace('varying vec2 vQ;', 'varying vec2 vQ;uniform vec2 uH;\n#define uHf uH.x'); };
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.receiveShadow = true; o.visible = false; o.u = u;
    /* The same wave in depth only, before anything is coloured in. The street's material is expensive, and waves used to be worked out behind each other and on top of a street nobody could see. */
    const pm = new THREE.MeshStandardMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: 0 }), pre = o.pre = new THREE.Mesh(g, pm); pm.customProgramCacheKey = () => 'ripplePre';
    pm.onBeforeCompile = (s) => { m.onBeforeCompile(s); const f = s.fragmentShader; s.fragmentShader = f.slice(0, f.lastIndexOf('void main() {')) + 'void main() { gl_FragColor = vec4(0.); }'; };
    pre.frustumCulled = false; pre.receiveShadow = true; pre.renderOrder = -3; o.renderOrder = -2; o.add(pre); W.ground.add(o); M.push(o);
  }
};
/** What it is right now: [how tall the wave is, how much the ground is swelling before it goes]. */
const tall = (w) => w.wait > 0 ? [0, 0.34 * (1 - w.wait / w.w0) * (0.8 + 0.2 * Math.sin(G.t * 60))] : [(w.amp ?? 1) * CREST * clamp((w.max - w.r) / 5) * clamp(0.35 + (w.age = w.age || 0) * 5), 0];
/** A wave through the ground that hurts nobody: for the ally. */
export const ripple = (p, r, v, max, amp = 0.8) => { if (p.y < 0.4) loose.push({ x: p.x, z: p.z, r, v, max, amp, wait: 0, loose: 1 }); };
/** Makes the ring meshes ahead of time, so the first stomp doesn't stutter. */
export const rippleInit = (W) => { if (own !== W) build(W); };
export const rippleClear = () => { loose.length = 0; if (M) for (const o of M) o.visible = false; };
const ride = (o, p, list) => { if (!o || p.y > 0.3) return; let h = 0; for (const w of list) if (!(w.wait > 0)) h = Math.max(h, w.h * shape(Math.hypot(p.x - w.x, p.z - w.z) - w.r)); if (h > 0.02) o.position.y = Math.max(o.position.y, p.y + h * 0.9); };
export const rippleStep = (dt) => {
  if (!M) return; for (const w of loose) w.r += w.v * dt; for (let i = loose.length; i--;) if (loose[i].r >= loose[i].max) loose.splice(i, 1);
  const list = [...G.waves.filter((w) => w.quake), ...loose].slice(-N), P = G.player;
  M.forEach((o, i) => { const w = list[i]; o.visible = !!w; if (!w) return; o.geometry = o.pre.geometry = lookU.uFine.value ? FINE : LITE; o.pre.visible = G.world.stageId !== 4; /* Cloudline ends in mid-air, and depth alone would leave a hole past the edge */ const [h, s] = tall(w); w.h = h; o.u.uQ.value.set(w.x, w.z, w.r, 0); o.u.uH.value.set(h, s); if (w.wait > 0) { if (rnd() < 0.5) { const a = rnd(6.28), r = rnd(w.r); debris({ x: w.x + Math.sin(a) * r, y: 0.1, z: w.z + Math.cos(a) * r }, 1, 3.5); } return; } w.age += dt;
    const dx = P.pos.x - w.x, dz = P.pos.z - w.z, d = Math.hypot(dx, dz), to = Math.atan2(dx, dz); /* stones jump off the top of it, most of them on your side */
    if (h > 0.2) { for (let k = 0; k < 2; k++) { const a = to + rnd(-1, 1) * rnd(0.2, 2.4); debris({ x: w.x + Math.sin(a) * w.r, y: h * 0.7, z: w.z + Math.cos(a) * w.r }, 1, 4.2); } const a = to + rnd(-1.3, 1.3); G.fx.dust({ x: w.x + Math.sin(a) * (w.r - 0.4), y: 0, z: w.z + Math.cos(a) * (w.r - 0.4) }, 2, 2.5); }
    if (!w.under && w.r > d - 1) { w.under = 1; if (d < w.max && P.pos.y < 6) { G.fx.shake(w.loose ? 0.12 : 0.38); play('land'); } } /* you feel it go past, in the air or not */
    for (const e of G.enemies) if (!e.dead && e.sq && e.pos.y < 0.3) { const q = Math.hypot(e.pos.x - w.x, e.pos.z - w.z); if (q < w.r && q > w.r - w.v * dt * 1.5) e.sq.v = Math.max(e.sq.v, 5); } });
  if (list.length) { ride(P.c.root, P.pos, list); for (const e of G.enemies) if (!e.dead) ride(e.c?.root, e.pos, list); }
};
