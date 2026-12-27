// Who's who. Everybody you have met, act by act: what they do, what to do about it, and how many of them you've washed.
import * as THREE from 'three'; import { G } from './util.js'; import { DEF } from './enemies.js'; import { NAMES } from './champion.js'; import { HI, HOW, know, knows, latest } from './golden.js'; import { roster } from './allies.js'; import { play } from './audio.js';
/** The sheet of faces, in order. Rendered from the models: see sculpt/portraits.mjs. */
const FACES = 'mook toad charger jonus neighbor pyro slimak cloud bulwark fan fuse tater burrito slayer mummy trash gasbag bidet assman digger rubbler chin stalker hosi quake spark coil dj crackler pasta bait chief weaver gold plat str hydmon'.split(' '), COLS = 6, ROWS = Math.ceil(FACES.length / COLS);
const face = (k) => { const i = FACES.indexOf(k); return `background-position:${i % COLS / (COLS - 1) * 100}% ${Math.floor(i / COLS) / (ROWS - 1) * 100}%`; };
/** Where somebody is on the sheet, for a texture: [u, v, width, height, sheet]. */
let sheet = null; export const faceUV = (k) => { const i = Math.max(0, FACES.indexOf(k)); if (!sheet) { sheet = new THREE.TextureLoader().load('assets/faces.webp'); sheet.colorSpace = THREE.SRGBColorSpace; } return [i % COLS / COLS, 1 - (Math.floor(i / COLS) + 1) / ROWS, 1 / COLS, 1 / ROWS, sheet]; };
const ACTS = [['Hosetown', '#45cdfa', 'mook toad charger neighbor pyro jonus slimak cloud'], ['Boiler District', '#ff8a3c', 'bulwark fan fuse tater burrito slayer'], ['Cloudline', '#ffd24a', 'mummy trash gasbag bidet assman'], ['Rubble Row', '#f0a050', 'digger rubbler chin stalker hosi quake'], ['The Grid', '#7f9dff', 'spark coil dj crackler'], ['The Loom', '#c58aff', 'pasta bait chief hydmon weaver']];
const SPECIAL = { gold: '$gold', plat: '$plat', str: '~' };
/** What they do, checked against what they do. */
const DOES = {
  mook: 'Punches up close. Throws bricks if you’re above him.',
  toad: 'Jumps on your back and drinks the tank dry.',
  charger: 'Runs you down in a straight line, and anybody else who’s in it. If you’re in the air, he jumps.',
  neighbor: 'Climbs up somewhere high and throws rocks. Then she turns the bass up.',
  pyro: 'Throws fire that keeps burning where it lands.',
  jonus: 'Never fights. He runs for 17 seconds and then the offer’s gone. Wash him first and he pays out suds, water and health.',
  slimak: 'Squeezes slime out of the snail. Once he’s lost it, he throws what’s left on his hands.',
  bulwark: 'Nothing gets through the shield from the front. Stand close and he hits you with it.',
  fan: 'Follows you around. Hurts nobody, unless you aim him.',
  fuse: 'Runs up to you and blows up. If you’re in the air, he’s a rocket.',
  tater: 'Lobs potatoes from a distance. Blast them back.',
  burrito: 'Throws a tortilla on the floor. Stand on it and it wraps you up. Then he rolls over the parcel.',
  mummy: 'Throws toilet rolls that wrap round your legs. Dash to tear the paper.',
  trash: 'Sits on a hydrant so you can’t use it, and throws rubbish from up there. The gas hangs around.',
  gasbag: 'Floats over and leaves gas where you stand. Goes off in a bigger cloud when it pops.',
  bidet: 'Bolted to the floor. Follows you with a jet that pushes you off the edge.',
  digger: 'Swims under the street and comes up where you are.',
  rubbler: 'Throws boulders and puts up walls.',
  chin: 'Fills his chin, then lets it all out. It hits everybody close to him, his own side too.',
  stalker: 'Vanishes, turns up behind you and stabs. After that he’s open for two seconds.',
  hosi: 'Hoses for hair. They all go at once, and he spins. Then his eyes light up: look at him and you can’t move.',
  spark: 'Dashes at you. When one plugs in, he charges the others, and three or more build a cage of live wires around you.',
  coil: 'Sends lightning walking down the street in a straight line. When it shorts out, everybody near it gets some.',
  dj: 'Never leaves the deck. He keeps turning it up, and the whole room gets faster. Blast him and it goes down.',
  pasta: 'Throws a noodle at somebody, and a second one fills up with spaghetti next to him. Alone, he makes another of himself.',
  bait: 'All you see is some free water. Walk up to it and it bites.',
  chief: 'Turns his friends gold. When the crown’s on the floor, he only cares about the crown.',
  hydmon: 'Looks like a free hydrant until you drink from it. Then it sprays, stomps and swings its hoses.',
  gold: 'Bigger, tougher and worth more. It finishes every attack it starts, and the hose alone won’t slow it down.',
  plat: 'Gold with a trick. Wings, a bubble, a storm of its own, or it blows up when it dies.',
  str: 'Somebody else is doing the walking. Nothing hurts it while it’s on strings.' };
const TO_DO = { gold: 'Dodge first, then hit back', plat: 'Wings: blast it down. Bubble: blast or dive. Storm: keep moving. Volatile: finish it from far away', str: 'Hose the glowing knot above its head', hydmon: 'Hose the knot above it. Once it’s cut loose, the hydrant’s yours' };
/** Only where being gold changes how you fight them. */
const GOLD = { neighbor: 'Four rocks instead of two, and bigger ones.', slimak: 'Four squeezes at a time.', fuse: 'Takes a lot more water to put out.', tater: 'Five potatoes at a time, and they bounce.', burrito: 'Three tortillas at a time.', mummy: 'Three rolls at a time.', trash: 'Two blasts to get him off the hydrant.', gasbag: 'The cloud’s a lot bigger.', bidet: 'You can only plug it between jets, and soaked.', digger: 'Takes twice as long to flood out.', chin: 'Popping the chin hurts him, but he stays on his feet.', stalker: 'Doesn’t wait around after the stab.', hosi: 'A blast only shuts some of the hoses. Stand in the gap.', dj: 'Shorting the deck only turns it halfway down.', coil: 'Shorting it out barely stops it.' };
const BOSS = {
  cloud: ['The Cloud', 'Somebody else’s computer', 'Drops lightning, shockwaves and more Thugs, from out of reach.', 'Shoot the red core. When it falls down, that’s your moment'],
  slayer: ['The Slayer', 'One shot. No witnesses.', 'Shoots burning pool balls. Later on he climbs up on Bertha and rains them.', 'Blast his shots back at him. The eight ball takes two blasts'],
  assman: ['Ass Man', 'He wears tight pants for justice', 'Fights from the throne until you get him off it. Then he comes over in person.', 'Clog the bowl to knock him off. Hit him while he’s out of breath'],
  quake: ['The Quakewalker', 'The reason the truck needs insurance', 'His footprints explode. His landings send shockwaves down the whole road.', 'Hose the footprints away. Shockwaves can’t reach you on high ground'],
  crackler: ['The Crackler', 'Electricity. Ego. Neck cracks.', 'Every joint he cracks is an attack.', 'His neck tells you which half of the room is about to go'],
  weaver: ['The Memeweaver', 'He doesn’t make memes. He weaves destiny', 'Two giant hands, and everybody you’ve beaten on strings.', 'Wear out the hands. One that misses gets stuck, so hit it then'] };
const KEY = 'jh2foes'; let N; try { N = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { N = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(N)); } catch (e) { } };
/** Somebody has been washed. [plain, gold, platinum] */
export const foeDown = (e) => { if (!DOES[e.kind] || e.small) return; (N[e.kind] ||= [0, 0, 0])[e.champ ? 2 : e.elite ? 1 : 0]++; save(); };
export const bossMet = (act) => know('b' + act), bossDown = (act) => { const k = Object.keys(BOSS)[act - 1]; if (!k) return; (N[k] ||= [0, 0, 0])[0]++; save(); };
/** The furthest act you have seen, counting the one you are in. */
const far = () => { let n = 1; try { n = +localStorage.getItem('jh2acts') || 1; } catch (e) { } return Math.max(n, G.WAVES?.[G.wi]?.act && G.state !== 'title' ? G.WAVES[G.wi].act : 1); };
const met = (k, act) => k in SPECIAL ? knows(SPECIAL[k]) : act < far() || !!N[k] || (BOSS[k] ? knows('b' + act) || k === 'weaver' && roster.open.has('weaver') : knows(k));
const bar = (t, v) => `<u>${t}</u><s style="--v:${Math.max(0, Math.min(1, v))}"></s>`;
const count = (k) => { const n = N[k], all = n ? n[0] + n[1] + n[2] : 0; if (k in SPECIAL) { const i = { gold: 1, plat: 2 }[k], s = i ? Object.values(N).reduce((a, q) => a + q[i], 0) : 0; return s ? `Washed ${s}` : ''; } if (k === 'fan') return 'He’s with you'; if (!all) return ''; if (BOSS[k]) return all === 1 ? 'Beaten once' : `Beaten ${all} times`; if (k === 'hydmon') return `Cut loose ${all}`; return `Washed ${all}${n[1] ? ` · <b class="g">${n[1]} gold</b>` : ''}${n[2] ? ` · <b class="p">${n[2]} platinum</b>` : ''}`; };
const entry = (k, col) => { const B = BOSS[k], D = DEF[k], w = count(k), name = B ? B[0] : { gold: 'Gold', plat: 'Platinum', str: 'Puppets', hydmon: 'The Hydrantagonist' }[k] || NAMES[k], joke = B ? B[1] : { gold: 'Shiny. Expensive. Furious.', plat: 'Gold wasn’t enough', str: 'No strings attached, he said', hydmon: 'It was on strings the whole time' }[k] || (k === 'fan' ? 'Your biggest fan' : HI[k]?.[1]) || '';
  return `<div class="art" style="--c:${col}"><img src="assets/e_${k}.webp" alt="" width="520" height="600">${w ? `<span>${w}</span>` : ''}</div><div class="txt"><h3>${name}</h3><p class="jk">${joke}</p>${D && !B && !(k in SPECIAL) && k !== 'fan' && k !== 'hydmon' ? `<div class="st">${bar('Health', Math.sqrt(D.hp / 420))}${bar('Damage', D.dmg / 24)}${bar('Speed', D.speed / 9)}</div>` : ''}<p>${B ? B[2] : DOES[k]}</p><p class="do">${B ? B[3] : TO_DO[k] || HOW[k]}.</p>${GOLD[k] && knows('$gold') ? `<p class="go"><b>Gold:</b> ${GOLD[k]}</p>` : ''}</div>`; };
let cur = null, dwell = 0;
/** Fills every .lex box on the page that is showing. */
export const drawLex = () => { const n = G.yard && G.yardAll ? ACTS.length : far(), L = ACTS.slice(0, n).map(([name, col, ks], i) => ({ name, col, no: i + 1, ks: ks.split(' ') })); if (Object.values(SPECIAL).some(knows)) L.push({ name: 'Anywhere', col: '#ffd24a', no: '★', ks: Object.keys(SPECIAL) }); const colOf = {}, ok = {}; for (const a of L) for (const k of a.ks) { colOf[k] = a.col; ok[k] = met(k, a.no) || !!(G.yard && G.yardAll); }
  if (!ok[cur]) { cur = [latest(), 'mook'].find((k) => ok[k]) || Object.keys(ok).find((k) => ok[k]) || null; }
  const D = G.yard && G.disp, sells = (k) => D && !BOSS[k] && !(k in SPECIAL) && k !== 'fan' && k !== 'hydmon'; bench(D);
  document.querySelectorAll('.lex').forEach((box) => { box.innerHTML = `<div class="lxg">${L.map((a) => `<div class="ar" style="--c:${a.col}"><em title="${a.name}">${a.no}</em><div>${a.ks.map((k) => ok[k] ? `<button data-k="${k}" class="${BOSS[k] ? 'bs' : ''}" aria-label="${BOSS[k]?.[0] || NAMES[k] || (k === 'hydmon' ? 'The Hydrantagonist' : k)}"><i style="${face(k)}"></i></button>` : `<button class="lk${BOSS[k] ? ' bs' : ''}" aria-label="Not met yet"><i>?</i></button>`).join('')}</div></div>`).join('')}</div><div class="lxc" aria-live="polite"></div>`;
    const card = box.querySelector('.lxc'), show = (k) => { cur = k; card.innerHTML = k ? entry(k, colOf[k]) : '<div class="none"><b>?</b><p>Nobody here yet. Go and meet somebody.</p></div>'; box.querySelectorAll('[data-k]').forEach((b) => { b.classList.toggle('on', b.dataset.k === k); b.setAttribute('aria-pressed', b.dataset.k === k); }); };
    box.querySelectorAll('[data-k]').forEach((b) => { const k = b.dataset.k, go = () => { clearTimeout(dwell); if (cur !== k) show(k); }; const tally = () => { const n = D ? D.count(k) : 0; b.dataset.n = n || ''; }; if (sells(k)) tally(); b.onclick = () => { go(); if (!sells(k)) return play('ui'); D.order(k); play('pick'); tally(); }; b.onfocus = go; /* the mouse crosses other people on its way: wait until it stops on one */ b.onmouseenter = () => { clearTimeout(dwell); dwell = setTimeout(go, 70); }; b.onmouseleave = () => clearTimeout(dwell); }); show(cur); });
  for (const k in ok) if (ok[k]) new Image().src = `assets/e_${k}.webp`; };
/** In the practice yard the page is also the order form for the dispenser. */
const bench = (D) => { const e = document.getElementById('dsp'); if (!e) return; e.hidden = !D; if (!D) return; e.innerHTML = `<div><b>Thug-O-Mat</b><span>Click somebody to send them out.</span></div><div class="sg" role="group" aria-label="Kind">${['Plain', 'Gold', 'Platinum'].map((t, i) => `<button data-g="${i}" class="g${i}${D.grade === i ? ' on' : ''}" aria-pressed="${D.grade === i}">${t}</button>`).join('')}</div><button data-mix class="${D.mix ? 'on' : ''}" aria-pressed="${D.mix}">Random mix ${D.mix ? 'on' : 'off'}</button><button data-cl>Clear the yard</button>`; const again = (sel) => { play('ui'); bench(D); e.querySelector(sel)?.focus(); }; e.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => { D.setGrade(+b.dataset.g); again(`[data-g="${b.dataset.g}"]`); }; }); e.querySelector('[data-mix]').onclick = () => { D.setMix(!D.mix); again('[data-mix]'); }; e.querySelector('[data-cl]').onclick = () => { D.clear(); drawLex(); document.querySelector('#dsp [data-cl]')?.focus(); }; };
