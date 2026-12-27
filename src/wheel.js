// Hold the ally button: everybody you can call, in a ring. Point at one and let go. A quick press still calls whoever you have.
import { G, damp } from './util.js'; import { I, pressBtn } from './input.js'; import { play } from './audio.js'; import { ui } from './ui.js'; import { ALLIES, roster, choose, chooseDuo, collected, partner } from './allies.js';
/** tap: a press shorter than this is a call. slow: how fast the fight runs meanwhile. dead: how far to point before it counts, in pixels. */
export const WHEEL = { tap: 0.2, slow: 0.07, dead: 34, far: 110 };
let el = null, t = 0, was = false, open = 0, L = [], at = -1, k = 1;
const draw = () => { L = collected(); at = L.indexOf(roster.pick); const n = L.length, r = Math.max(150, n * 84 / 6.283); el.innerHTML = `<div class="wr">${L.map((id, i) => { const a = i / n * 6.2832; return `<i style="left:${Math.sin(a) * r}px;top:${-Math.cos(a) * r}px;background-image:${ui.pic(id)}"${id === roster.pick ? ' class="now"' : ''}></i>`; }).join('')}<div class="wm" style="width:${r * 2 - 96}px"><b></b><p></p></div></div>`; el.firstChild.style.transform = `scale(${Math.min(1, innerHeight / 2 / (r + 60))})`; say(); };
const say = () => { [...el.querySelectorAll('i')].forEach((e, i) => e.classList.toggle('on', i === at)); const A = ALLIES[L[at]]; el.querySelector('b').textContent = A.name; el.querySelector('p').textContent = A.does; };
const shut = (take) => { open = 0; I.whl = false; el.classList.remove('on'); if (!take || L[at] === roster.pick) return; const id = L[at], old = roster.pick; play('pick'); /* with Full House, picking the second one swaps the two */ if (partner() === id) { choose(id); chooseDuo(old); } else choose(id); };
/** Once a frame, before the fight moves. Returns how fast it should move. */
export const wheelStep = (dt) => {
  el ||= document.getElementById('whl'); const d = I.held('ally'), ok = G.state === 'play' && !G.player.dead && !G.lesson && !G.sum;
  if (d && !was) { t = 0; if (ok && collected().length < 2) { pressBtn('call'); t = -1e9; } } if (d) t += dt; if (!d && was && t >= 0 && t < WHEEL.tap && !open) pressBtn('call'); if (G.lesson && d && !was) { pressBtn('call'); t = -1e9; }
  if (open && !ok) shut(false); else if (open && !d) shut(true); else if (!open && ok && d && t >= WHEEL.tap) { open = 1; I.whl = true; I.wx = I.wy = 0; I.wl = null; draw(); el.classList.add('on'); play('ui'); } was = d;
  if (open) { const l = Math.hypot(I.wx, I.wy); if (l > WHEEL.far) { I.wx *= WHEEL.far / l; I.wy *= WHEEL.far / l; } if (l > WHEEL.dead) { const n = L.length, i = Math.round((Math.atan2(I.wx, -I.wy) / 6.2832 + 1) * n) % n; if (i !== at) { at = i; say(); play('tick', 0.6); } } }
  k = open ? damp(k, WHEEL.slow, 22, dt) : damp(k, 1, 14, dt); return k > 0.98 ? 1 : k; };
