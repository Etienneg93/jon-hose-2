// The game gets updated while people are playing it. A page that was already open keeps running the old one, so say so instead of letting them hit bugs that are gone.
const $ = (id) => document.getElementById(id); let mine = null, told = false;
const ask = async () => { try { const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); return r.ok ? (await r.json()).v : null; } catch (e) { return null; } };
const look = async () => { if (told) return; const v = await ask(); if (!v) return; mine ??= v; if (v === mine) return; told = true; for (const id of ['upd', 'upt']) { const e = $(id); if (e) e.hidden = false; } };
export const watchFresh = () => { look(); setInterval(look, 180000); for (const id of ['upd', 'upt']) { const e = $(id); if (e) e.onclick = () => location.reload(); } };
