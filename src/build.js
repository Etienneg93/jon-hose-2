// Benedictions as builds. Four paths, small ranks, and rewards at 3, 5 and 10 for committing to one. Every number lives here.
import { G, rnd, pick } from './util.js';
export const PATHS = {
  blast: { name: 'Blast', col: '#ff8a3c', el: 1, per: 'blasts cost 3% less and hit 5% harder', t3: ['Chambered', 'Blast reloads 15% faster'], t5: ['Judgment', 'Every third blast hits 80% harder'], t10: ['Double Barrel', 'Two blasts loaded instead of one'] },
  hose: { name: 'Hose', col: '#45cdfa', el: 0, per: 'spray hits 5% harder', t3: ['Riptide', 'Spray builds up twice as high on one target'], t5: ['Deluge', 'Drenched enemies burst when the hose finishes them'], t10: ['Main Line', 'Twice the spray, straight through people'] },
  air: { name: 'Air', col: '#cfe9ff', el: 3, per: 'hover costs 5% less', t3: ['Updraft', 'Kills made in the air give back 8 water'], t5: ['Thunderhead', 'Lightning strikes where your dash ends'], t10: ['Stormborn', 'Fly, and lightning strikes whoever is below'] },
  body: { name: 'Body', col: '#e0a040', el: 2, per: '+6 max HP', t3: ['Communion', 'Every kill heals 2 HP. With a dive, 6'], t5: ['Second Wind', 'Survive one killing blow per wave'], t10: ['Holy Shell', 'A bubble takes one hit for you, then bursts'] },
  council: { name: 'Council', col: '#c58aff', el: 0, per: 'your ally’s badge fills 4% faster', t3: ['Quorum', 'Your ally’s badge starts every wave a quarter full'], t5: ['Borrowed Power', 'Your ally lends you a power of their own while they’re out'], t10: ['Full House', 'Call two allies at once'] } };
/** What a card adds to one you already have. The first copy just says what it does. Damage is told as how much harder it hits, everything else as before and after. */
const gain = (u, r) => { if (r < 2) return ''; const v = u.v[r - 1], p = u.v[r - 2]; return u.k === 'dmg' ? `+${Math.round((v / p - 1) * 100)}% damage` : `${p}${u.k === '%' ? '%' : ''} → ${v}${u.k}`; };
export const UPS = [
  { id: 'sermon', k: '%', path: 'blast', max: 3, icon: 10, name: 'Pressure Sermon', v: [12, 24, 36], d: (v) => `Blast hits ${v}% harder and reaches farther` },
  { id: 'sponge', k: '%', path: 'blast', max: 3, icon: 13, name: 'Loaded Sponge', v: [10, 18, 26], d: (v) => `Blast costs ${v}% less water` },
  { id: 'slide', k: '%', path: 'blast', max: 2, icon: 11, name: 'Landslide', v: [30, 60], d: (v) => `Blast cone is wider and throws enemies ${v}% farther` },
  { id: 'valve', k: ' water', path: 'blast', max: 2, icon: 12, name: 'Backdraft Valve', v: [7, 12], d: (v) => `A blast that kills gives back ${v} water` },
  { id: 'lance', k: 'dmg', path: 'blast', max: 2, icon: 19, name: 'Hydro Lance', v: [24, 38], d: (v) => `Blast also fires a piercing lance for ${v} damage` },
  { id: 'nozzle', k: '%', path: 'hose', max: 3, icon: 8, name: 'Anointed Nozzle', v: [15, 30, 45], d: (v) => `Spray hits ${v}% harder` },
  { id: 'split', k: '%', path: 'hose', max: 2, icon: 0, name: 'Split Stream', v: [30, 50], d: (v) => `Spray arcs to a nearby enemy for ${v}% damage` },
  { id: 'scald', k: 'dmg', path: 'hose', max: 2, icon: 1, name: 'Scalding Faith', v: [16, 28], d: (v) => `Spray scalds for ${v} damage every second` },
  { id: 'tank', k: ' water', path: 'hose', max: 3, icon: 7, name: 'Overflow', v: [20, 40, 60], d: (v) => `+${v} max water` },
  { id: 'spigot', k: '%', path: 'hose', max: 2, icon: 17, name: 'Big Spigot', v: [40, 80], d: (v) => `Hose kills drop ${v}% more water` },
  { id: 'tailwind', k: '%', path: 'air', max: 2, icon: 3, name: 'Tailwind Tithe', v: [25, 42], d: (v) => `Hovering uses ${v}% less water` },
  { id: 'gale', k: '%', path: 'air', max: 2, icon: 2, name: 'Gale Stride', v: [20, 40], d: (v) => `Dash costs ${v}% less and goes farther` },
  { id: 'storm', k: '%', path: 'air', max: 2, icon: 15, name: 'Eye of the Storm', v: [20, 32], d: (v) => `In the air: deal ${v}% more, take ${v}% less` },
  { id: 'slip', k: 'dmg', path: 'air', max: 2, icon: 16, name: 'Slipstream', v: [28, 48], d: (v) => `Dash through enemies to drench them and deal ${v} damage` },
  { id: 'backdraft', k: 'dmg', path: 'air', max: 2, icon: 20, name: 'Backdraft', v: [34, 54], d: (v) => `Dashing leaves an explosion that deals ${v} damage` },
  { id: 'bedrock', k: ' HP', path: 'body', max: 3, icon: 5, name: 'Bedrock Vigor', v: [25, 50, 75], d: (v) => `+${v} max HP` },
  { id: 'absolve', k: '%', path: 'body', max: 2, icon: 6, name: 'Absolution', v: [60, 90], d: (v) => `Got hit? Hurt somebody within 4 seconds and wash back ${v}% of what you lost` },
  { id: 'boots', k: '%', path: 'body', max: 2, icon: 18, name: 'Rubber Boots', v: [12, 20], d: (v) => `Take ${v}% less damage, and ${v * 2}% less from fire, slag, gas and live floor` },
  { id: 'shock', k: '%', path: 'body', max: 3, icon: 14, name: 'Aftershock', v: [35, 70, 105], d: (v) => `Dives hit ${v}% harder and wider. Hard landings slam too` },
  { id: 'wake', k: 'dmg', path: 'body', max: 2, icon: 4, name: 'Baptismal Wake', v: [34, 54], d: (v) => `A dive sends a wave out all around that deals ${v} damage` },
  // the Council's own tricks. Each one joins the pool once its boss is beaten; `from` is the first act after that, `boss` lets repeat players have it earlier
  { id: 'step', k: 'dmg', path: 'council', from: 5, boss: 'quake', max: 3, icon: 21, name: 'Loaded Step', v: [45, 75, 105], d: (v) => `A dash leaves two footprints. Both erupt for ${v} damage and throw people in the air` },
  { id: 'rack', k: 'dmg', path: 'council', from: 3, boss: 'slayer', max: 3, icon: 22, name: 'Rack ’Em', v: [55, 90, 125], d: (v) => `Every third blast sends an eight ball that deals ${v} damage` },
  { id: 'static', k: 'dmg', path: 'council', from: 6, boss: 'crackler', max: 3, icon: 23, name: 'Static Cling', v: [34, 58, 82], d: (v) => `Hosing a drenched enemy arcs to two others for ${v} damage` },
  { id: 'clap', k: 'dmg', path: 'council', from: 4, boss: 'ass', max: 3, icon: 24, name: 'Clap Back', v: [80, 130, 180], d: (v) => `Dash into an attack to parry it. The air around you explodes for ${v} damage and you get 20 water back. Ready again after 4 seconds` },
  { id: 'thread', k: '%', path: 'council', from: 7, boss: 'weaver', max: 3, icon: 25, name: 'Group Thread', v: [40, 65, 90], d: (v) => `Soak somebody through and they’re tied to everyone near them. They share ${v}% of the pain` } ];
/** Has this trick been earned by act a? */
/** You beat the whole council: their tricks are yours from the first benediction. */
const beaten = () => !!G.roster?.open.has('weaver'); const may = (u, a) => !u.from || beaten() || a >= u.from || a >= 3 && !!G.roster?.open.has(u.boss);
const BY = Object.fromEntries(UPS.map((u) => [u.id, u])), ROMAN = ['', 'I', 'II', 'III'];
/** Turn owned ranks into the numbers the rest of the game reads (P.m). */
export function recalc(P) {
  const u = P.up, n = P.path = { blast: 0, hose: 0, air: 0, body: 0, council: 0 }; for (const id in u) n[BY[id].path] += u[id]; const v = (id) => u[id] ? BY[id].v[u[id] - 1] : 0, c = (p) => Math.min(10, n[p]); const oh = P.maxHp, ow = P.maxWater;
  P.m = { blast: 1 + v('sermon') / 100 + c('blast') * 0.05, cost: (1 - v('sponge') / 100) * (1 - c('blast') * 0.03), cd: n.blast >= 3 ? 0.85 : 1, reach: 1 + (u.sermon || 0) * 0.08, cone: [0.76, 0.62, 0.48][u.slide || 0], fling: 1 + v('slide') / 100, valve: v('valve'), lance: v('lance'), judge: n.blast >= 5, twin: n.blast >= 10,
    spray: 1 + v('nozzle') / 100 + c('hose') * 0.05, focus: n.hose >= 3 ? 0.7 : 0.35, split: v('split') / 100, scald: v('scald'), drops: 1 + v('spigot') / 100, pull: [4.6, 9, 30][u.spigot || 0], deluge: n.hose >= 5, main: n.hose >= 10,
    hover: (1 - v('tailwind') / 100) * (1 - c('air') * 0.05), boost: 1 - v('gale') / 100, boostT: 1 + (u.gale || 0) * 0.14, storm: v('storm') / 100, shock: v('shock') / 100, slip: v('slip'), updraft: n.air >= 3 ? 8 : 0, thunder: n.air >= 5, storm10: n.air >= 10,
    absolve: v('absolve'), armor: 1 - v('boots') / 100, soles: 1 - v('boots') * 2 / 100, wake: v('wake'), backdraft: v('backdraft'), wind: n.body >= 5, commune: n.body >= 3 ? 2 : 0, shell: n.body >= 10, call: 1 + c('council') * 0.04, quorum: n.council >= 3, borrow: n.council >= 5, house: n.council >= 10, step: v('step'), rack: v('rack'), static: v('static'), clap: v('clap'), thread: v('thread') / 100 };
  P.maxHp = 100 + v('bedrock') + c('body') * 6; P.maxWater = 100 + v('tank'); if (oh && P.maxHp > oh) P.hp += P.maxHp - oh; if (ow && P.maxWater > ow) P.water += P.maxWater - ow; }
export const grant = (P, id) => { P.up[id] = (P.up[id] || 0) + 1; recalc(P); };
/** The reward that opens at card n, and the next one still ahead. */
export const TIERS = [3, 5, 10], tierAt = (p, n) => p['t' + n] || null, ahead = (p, n) => { const t = TIERS.find((q) => n < q); return t ? [t, p['t' + t]] : null; };
/** What the card for the next rank says, including what it does for the path. */
export const card = (P, u) => { const r = (P.up[u.id] || 0) + 1, p = PATHS[u.path], n = P.path[u.path] + 1, hit = tierAt(p, n), next = ahead(p, n); return { id: u.id, icon: u.icon, col: p.col, el: p.el, path: p.name, n, name: u.name + (u.max > 1 ? ' ' + ROMAN[r] : ''), desc: u.d(u.v[r - 1]), gain: gain(u, r), hot: !!hit, cap: n === 10, foot: hit ? `${n === 10 ? 'Capstone' : 'Unlocks'} <b>${hit[0]}</b>. ${hit[1]}` : next ? `${p.name} ${n} of ${next[0]} to <b>${next[1][0]}</b>` : `Also ${p.per}` }; };
/** Past five cards the path you are building stops being handed to you every time, so ten is something you get to in Act 3 or 4. */
const FEED = 0.4;
/** Three cards: one feeds the path you are building, and never three from the same path. */
export function offer(P, k = 3) { const act = G.world.act, late = (act > 3 || beaten()) && rnd() < 0.7, pool = UPS.filter((u) => (P.up[u.id] || 0) < u.max && may(u, act)), out = [], cnt = {}; const top = Object.entries(P.path).sort((a, b) => b[1] - a[1])[0]; const take = (L) => { L = L.filter((u) => !out.includes(u) && (cnt[u.path] || 0) < 2); if (!L.length) return; const w = L.flatMap((u) => P.up[u.id] ? [u, u] : [u]), u = pick(w); out.push(u); cnt[u.path] = (cnt[u.path] || 0) + 1; }; if (top[1] && (top[1] < 5 || top[1] >= 10 || rnd() < FEED)) take(pool.filter((u) => u.path === top[0])); if (top[1] >= 2) { const s = Object.entries(P.path).sort((a, b) => b[1] - a[1])[1]; if (s[1] && rnd() < 0.5) take(pool.filter((u) => u.path === s[0])); } if (late && !out.some((u) => u.path === 'council')) take(pool.filter((u) => u.path === 'council')); for (let i = 0; i < 9 && out.length < k; i++) take(pool); return out.sort(() => rnd() - 0.5).map((u) => card(P, u)); }
/** A sensible head start: one focused path plus some variety. */
export function gift(P, n) { const K = Object.keys(PATHS).filter((k) => k !== 'council'), main = pick(K); for (let i = 0; i < n; i++) { const A = UPS.filter((u) => (P.up[u.id] || 0) < u.max && (!u.from || Math.floor(i / 6) + 1 >= u.from)), c = i >= 18 && i % 2 ? A.filter((u) => u.path === 'council') : [], L = A.filter((u) => i < n / 3 ? u.path === main : u.path !== main); const q = c.length ? c : L.length ? L : A; if (!q.length) return; grant(P, pick(q).id); } }
/** all: the practice yard's version, with everything on it, owned or not. */
export const summary = (P, all) => ({ paths: Object.entries(PATHS).filter(([k]) => all || k !== 'council' || P.path.council).map(([k, p]) => ({ ...p, key: k, n: P.path[k], per: p.per })), ups: UPS.filter((u) => all || P.up[u.id]).map((u) => { const r = P.up[u.id] || 0; return { ...u, r, col: PATHS[u.path].col, text: u.d(u.v[Math.max(1, r) - 1]), rn: ROMAN[r], more: r && r < u.max ? gain(u, r + 1) : '', no: all && !yardMay(u) }; }) });
// ---------- the practice yard: any build you like ----------
const KEEP = 'jh2yard', yardMay = (u) => !u.boss || beaten() || !!G.roster?.open.has(u.boss);
const settle = (P) => { recalc(P); P.hp = Math.min(P.hp, P.maxHp); P.water = Math.min(P.water, P.maxWater); try { localStorage.setItem(KEEP, JSON.stringify(P.up)); } catch (e) { } };
/** d: one rank up or down. Up from the last rank takes it off again. */
export const turn = (P, id, d = 1) => { const u = BY[id], r = P.up[id] || 0; if (!yardMay(u)) return false; const n = d > 0 ? (r >= u.max ? 0 : r + 1) : Math.max(0, r - 1); if (n) P.up[id] = n; else delete P.up[id]; settle(P); return true; };
/** Exactly n cards on a path, one rank of each before anybody gets a second. */
export const fill = (P, path, n) => { const L = UPS.filter((u) => u.path === path && yardMay(u)); while (P.path[path] > n) { const u = L.filter((q) => P.up[q.id]).sort((a, b) => P.up[b.id] - P.up[a.id] || UPS.indexOf(b) - UPS.indexOf(a))[0]; if (!u) break; if (--P.up[u.id] < 1) delete P.up[u.id]; recalc(P); } while (P.path[path] < n) { const u = L.filter((q) => (P.up[q.id] || 0) < q.max).sort((a, b) => (P.up[a.id] || 0) - (P.up[b.id] || 0))[0]; if (!u) break; P.up[u.id] = (P.up[u.id] || 0) + 1; recalc(P); } settle(P); };
export const strip = (P) => { P.up = {}; settle(P); };
/** What you had on last time. */
export const dress = (P) => { let o = {}; try { o = JSON.parse(localStorage.getItem(KEEP)) || {}; } catch (e) { } P.up = {}; for (const u of UPS) { const r = Math.min(u.max, o[u.id] | 0); if (r > 0 && yardMay(u)) P.up[u.id] = r; } recalc(P); P.hp = P.maxHp; P.water = P.maxWater; };
