{
const P = window.PARKS, HOL = window.HOLIDAYS, FEAST = window.FEAST;
const K = ['Wildwasserbahn','Aqua Mundo','Zustand Häuser','Besondere Häuser','Entfernung','Preis','Veggie-Essen','Supermarkt'];
const COL = ['#19b3b8','#0b4d4f','#2f7f6f','#4f9e86','#7dbfa6','#a8d8c4','#cfeadd','#ffb3a7'];
const DEF = [6,3,3,2,3,2,1,1];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st = n => n == null ? 'k. A.' : '★'.repeat(n) + '☆'.repeat(5 - n);
const val = v => v == null ? 2.5 : v;
const fmt = x => x.toFixed(1).replace('.', ',');
const eur = x => Math.round(x).toLocaleString('de-DE') + ' €';
const mins = d => { const [h, m] = d.replace(' h', '').split(':').map(Number); return h * 60 + m; };
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

/* ---------- Reiseprofile ---------- */
const TIMES = [['neben','Nebensaison',[]],['winter','Januar–Februar',[1,2]],['fruehling','März–Mai',[3,4,5]],['sommer','Juni–August',[6,7,8]],['herbst','September–November',[9,10,11]],['dez','Dezember vor Weihnachten',[12]]];
const MAXD = [[0,'egal'],[105,'bis 1:45 h'],[150,'bis 2:30 h'],[180,'bis 3 h'],[240,'bis 4 h'],[360,'bis 6 h']];
const BUILTIN = [
  {id:'group',name:'Pen-&-Paper-Gruppe',pers:4,rooms:3,veg:2,time:'neben',maxd:0,ww:false,w:DEF.slice(),w0:DEF.slice(),intro:'28 Parks, eine Frage: Wo gibt es die längste, kurvigste Wildwasserbahn – und genug Platz für unseren Spieltisch?'},
  {id:'duo',name:'Zu zweit',pers:2,rooms:1,veg:2,time:'dez',maxd:0,ww:false,w:[2,3,4,2,3,3,3,2],w0:[2,3,4,2,3,3,3,2],intro:'Weihnachtsurlaub zu zweit: ruhige Parks im Dezember, schöne Häuser, gutes Essen – die Rutsche ist Nebensache.'}
];
const okW = v => Array.isArray(v) && v.length === K.length;
function loadProfiles() {
  let st = store.get('cpprof', null);
  if (!st || !Array.isArray(st.list) || !st.list.length) {
    const list = BUILTIN.map(b => ({ ...b, w: b.w.slice(), w0: b.w0.slice() }));
    const g = store.get('cpw', null), d = store.get('cpw2', null);   // alte Einstellungen übernehmen
    if (okW(g)) list[0].w = g; if (okW(d)) list[1].w = d;
    st = { active: store.get('cpmode', 'group') === 'duo' ? 'duo' : 'group', list };
  }
  st.list.forEach(p => { if (!okW(p.w)) p.w = DEF.slice(); if (!okW(p.w0)) p.w0 = p.w.slice(); });
  if (!st.list.some(p => p.id === st.active)) st.active = st.list[0].id;
  return st;
}
let prof = loadProfiles();
const cur = () => prof.list.find(p => p.id === prof.active);
const saveProf = () => store.set('cpprof', prof);
const loadW = () => cur().w.slice();
let w = loadW();
let filter = 'all', ranked = [];
let sel = store.get('cpsel', null);

/* ---------- Kosten-Modell ---------- */
const HOUSE = [['Comfort', .75], ['Premium', 1], ['VIP', 1.4], ['Hausboot / Wellness', 1.65]];
const SEASON = [['Nebensaison', 1], ['Aktionspreis', .55], ['Schulferien', 1.6]];
const STAY = [['4 Nächte Mo–Fr', 4, 1], ['3 Nächte Fr–Mo', 3, 1.2], ['7 Nächte', 7, .92]];
const cost = (p, h = 1, s = 0, y = 0, pers = 4, extra = 0) => {
  const [, nights, sf] = STAY[y];
  const house = Math.round(150 * p.pf * HOUSE[h][1] * SEASON[s][1] * sf * nights / 10) * 10;
  const tax = p.kt * pers * nights;
  return { house, tax, extra, nights, total: house + tax + extra, pp: (house + tax + extra) / pers, lo: (house * .8 + tax + extra) / pers, hi: (house * 1.2 + tax + extra) / pers };
};

/* ---------- Illustration pro Park ---------- */
function scene(p) {
  let s = [...p.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 2147483647 || 1;
  const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const T = p.scene;
  const sky = { sea: ['#8fd3e8', '#e8f7f6'], lake: ['#7cc7d9', '#e3f4ef'], forest: ['#7fc0b8', '#e2f1e4'], hills: ['#8bbfd8', '#eef4e6'], mountains: ['#6fa8d6', '#e9f2f6'], heath: ['#a7b9e0', '#f1e9f1'] }[T];
  let back = '', front = '';
  if (T === 'mountains') back = `<path d="M0 120 L60 55 L100 90 L160 30 L220 95 L270 50 L330 100 L400 60 V175 H0Z" fill="#7d9bb8"/><path d="M160 30 L178 52 L165 50 L152 58Z M270 50 L284 66 L262 64Z" fill="#fff"/><path d="M0 135 Q100 105 200 128 T400 118 V175 H0Z" fill="#5f9a6e"/>`;
  else if (T === 'hills') back = `<path d="M0 118 Q70 70 150 105 T300 92 T400 100 V175 H0Z" fill="#8fb98a"/><path d="M0 138 Q120 110 230 132 T400 126 V175 H0Z" fill="#5f9a6e"/>`;
  else if (T === 'sea') back = `<path d="M0 120 Q60 98 120 118 T260 112 T400 116 V175 H0Z" fill="#e9d9a8"/><path d="M0 100 H400 V122 Q300 110 200 120 T0 116Z" fill="#3aa6c4" opacity=".9"/>`;
  else if (T === 'heath') back = `<path d="M0 122 Q100 100 200 120 T400 112 V175 H0Z" fill="#b48ab8"/><path d="M0 140 Q140 122 260 138 T400 134 V175 H0Z" fill="#8f6aa0"/>`;
  else back = `<path d="M0 124 Q100 108 200 122 T400 118 V175 H0Z" fill="#5f9a6e"/>`;
  const trees = T === 'sea' ? 4 : T === 'mountains' ? 7 : 12;
  for (let i = 0; i < trees; i++) {
    const x = rnd() * 400, y = 112 + rnd() * 26, h = 22 + rnd() * 24, c = T === 'heath' ? '#5a7b4f' : rnd() > .5 ? '#2f6b4f' : '#3d7d57';
    if (x > 150 && x < 270) continue;
    back += `<path d="M${x} ${y - h} L${x + h * .36} ${y} H${x - h * .36}Z" fill="${c}"/><rect x="${x - 1.5}" y="${y}" width="3" height="5" fill="#5b4632"/>`;
  }
  if (T === 'lake' || T === 'sea') front = `<path d="M0 150 Q100 140 200 150 T400 146 V175 H0Z" fill="${T === 'sea' ? '#2f9fbf' : '#3fb3c8'}"/><path d="M30 158 h40 M140 163 h30 M260 157 h50 M330 166 h28" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;
  return `<svg viewBox="0 0 400 175" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="g${p.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
<linearGradient id="d${p.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9f6f4"/><stop offset="1" stop-color="#7fcfd0"/></linearGradient></defs>
<rect width="400" height="175" fill="url(#g${p.id})"/><circle cx="${330 - rnd() * 60}" cy="${30 + rnd() * 14}" r="15" fill="#fff3c4"/>
${back}
<ellipse cx="212" cy="130" rx="66" ry="6" fill="#000" opacity=".12"/>
<path d="M150 128 A62 52 0 0 1 274 128 Z" fill="url(#d${p.id})" stroke="#fff" stroke-width="2"/>
<path d="M170 128 A42 46 0 0 1 254 128 M190 128 A22 46 0 0 1 234 128 M212 76 V128 M158 108 H266" stroke="#fff" stroke-width="1.6" fill="none" opacity=".75"/>
<path d="M262 92 C300 92 300 112 270 116 S250 140 300 142" fill="none" stroke="#ff6b57" stroke-width="9" stroke-linecap="round"/>
<path d="M262 92 C300 92 300 112 270 116 S250 140 300 142" fill="none" stroke="#ffd2cc" stroke-width="3" stroke-linecap="round" opacity=".8"/>
${front}</svg>`;
}

/* ---------- Echte Preise (täglicher Preis-Check) ---------- */
let PR = null;
const MONS = ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sept.','Okt.','Nov.','Dez.'];
const dd = s => { const [y, m, d] = s.split('-').map(Number); return `${d}. ${MONS[m - 1]}`; };
const ddY = s => dd(s) + ' ' + s.slice(0, 4);
const ddS = s => { const [, m, d] = s.split('-').map(Number); return `${d}.${m}.`; };
const fresh = (P, T) => T.seen === P.checked;
function fitOf(pid) {
  const P = PR && PR.parks[pid]; if (!P || !P.ok) return null;
  const pp = cur(), ts = Object.values(P.types).filter(t => fresh(P, t));
  if (!ts.length) return null;
  return ts.filter(t => t.pers >= pp.pers && t.rooms >= (pp.rooms || 1));
}
function bestFit(pid) { const f = fitOf(pid); return f && f.length ? f.reduce((m, t) => t.h.at(-1)[1] < m.h.at(-1)[1] ? t : m) : null; }
const bfTxt = t => `ab ${eur(t.h.at(-1)[1])} · ${esc(t.name)}, ${dd(t.h.at(-1)[3])} – ${dd(t.h.at(-1)[4])}`;
function spark(h, w = 90, ht = 26) {
  const v = h.map(e => e[1]); if (v.length < 2) return '';
  const lo = Math.min(...v), hi = Math.max(...v), r = hi - lo || 1;
  const pts = v.map((y, i) => `${(i / (v.length - 1) * (w - 4) + 2).toFixed(1)},${(ht - 3 - (y - lo) / r * (ht - 6)).toFixed(1)}`).join(' ');
  return `<svg class="spk" viewBox="0 0 ${w} ${ht}" width="${w}" height="${ht}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="var(--riv)" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
function trend(h) {
  if (h.length < 2) return '';
  const d = h[h.length - 1][1] - h[0][1]; if (!d) return '<span class="tr">unverändert</span>';
  return `<span class="tr ${d < 0 ? 'dn' : 'up'}">${d < 0 ? '▼' : '▲'} ${eur(Math.abs(d))} seit ${ddS(h[0][0])}</span>`;
}
function housePrices(p) {
  const P = PR && PR.parks[p.id];
  if (!PR) return `<h4>Häuser und echte Preise</h4><p class="note">Werden geladen …</p>`;
  if (!P || !P.ok) return `<h4>Häuser und echte Preise</h4><p class="note">Für diesen Park gibt es noch keine Daten aus dem täglichen Preis-Check.</p>`;
  const pp = cur();
  const ts = Object.entries(P.types).filter(([, t]) => fresh(P, t)).sort((a, b) => a[1].rooms - b[1].rooms || a[1].h.at(-1)[1] - b[1].h.at(-1)[1]);
  const rows = ts.map(([k, t]) => { const e = t.h.at(-1), det = PR.details[`${p.id}|${k}`], fit = t.pers >= pp.pers && t.rooms >= (pp.rooms || 1);
    const okT = det && det.table && /ess|tisch für|tisch mit|stühl/i.test(det.table) && !/frisier|nacht|schreib|couch|beistell|wickel/i.test(det.table);
    const tbl = det ? (okT ? (/^esstisch/i.test(det.table) ? esc(det.table) : `Esstisch: ${esc(det.table)}`) : 'Esstisch: in der Ausstattung nicht genannt') : '';
    return `<li class="${fit ? 'fit' : ''}"><div class="hn"><b>${esc(t.name)}</b><span>${t.pers} Pers. · ${t.rooms} ${t.rooms === 1 ? 'Schlafzimmer' : 'Schlafzimmer'}${t.m2 ? ` · ${t.m2} m²` : ''}${det && det.baths ? ` · ${det.baths} ${det.baths === 1 ? 'Bad' : 'Bäder'}` : ''}</span>${tbl ? `<span class="tb">${tbl}</span>` : ''}</div>
<div class="hv"><span class="pp"><b>ab ${eur(e[1])}</b>${e[2] && e[2] > e[1] ? ` <s>${eur(e[2])}</s>` : ''}</span><span>${e[3] ? `${dd(e[3])} – ${dd(e[4])}` : ''}</span>${spark(t.h)}${trend(t.h)}</div></li>`; }).join('');
  return `<h4>Häuser und echte Preise</h4><p class="note">Günstigster freier Termin je Haustyp, Preis pro Haus ohne Kurtaxe. Stand ${ddY(P.checked)}. Hervorgehoben: passt zum Profil „${esc(pp.name)}“ (mind. ${pp.pers} Pers., ${pp.rooms} Schlafzimmer).</p><ul class="hl">${rows}</ul>`;
}
/* Diagramm: Linie mit Punkten, x = Kategorien */
function lineChart(pts, { sel = -1, unit = '€', step = false, label = '' } = {}) {
  if (!pts.length) return '';
  const W = innerWidth < 600 ? 360 : 700, H = innerWidth < 600 ? 190 : 240, L = 50, R = 12, T = 14, B = 30, v = pts.map(p => p.y);
  let lo = Math.min(...v), hi = Math.max(...v); const pad = Math.max(10, (hi - lo) * .15); lo = Math.max(0, lo - pad); hi += pad;
  const X = i => L + (pts.length === 1 ? (W - L - R) / 2 : i / (pts.length - 1) * (W - L - R)), Y = y => T + (1 - (y - lo) / (hi - lo)) * (H - T - B);
  const ticks = [0, .5, 1].map(f => lo + f * (hi - lo));
  let d = ''; pts.forEach((p, i) => { d += i ? (step ? ` H${X(i).toFixed(1)} V${Y(p.y).toFixed(1)}` : ` L${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`) : `M${X(0).toFixed(1)},${Y(p.y).toFixed(1)}`; });
  const every = Math.ceil(pts.length / (W < 400 ? 5 : 9)), mi = v.indexOf(Math.min(...v));
  return `<svg class="lc" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
${ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" class="gl"/><text x="${L - 8}" y="${Y(t) + 4}" text-anchor="end" class="ax">${Math.round(t)} ${unit}</text>`).join('')}
<defs><linearGradient id="lcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--riv)" stop-opacity=".28"/><stop offset="1" stop-color="var(--riv)" stop-opacity="0"/></linearGradient></defs><path d="${d} V${H - B} H${X(0)} Z" fill="url(#lcg)"/><path d="${d}" fill="none" stroke="var(--riv)" stroke-width="3" stroke-linejoin="round"/>
${pts.map((p, i) => `<g class="pt${i === sel ? ' on' : ''}${i === mi ? ' mi' : ''}" data-i="${i}"><circle cx="${X(i)}" cy="${Y(p.y)}" r="${i === sel ? 7 : 4.5}"/><rect x="${X(i) - Math.max(6, (W - L - R) / pts.length / 2)}" y="${T}" width="${Math.max(12, (W - L - R) / pts.length)}" height="${H - T - B}" fill="transparent"/><title>${esc(p.x)}: ${eur(p.y)}</title></g>`).join('')}
${pts.map((p, i) => (i % every === 0 && pts.length - 1 - i >= every * .6) || i === pts.length - 1 ? `<text x="${X(i)}" y="${H - 12}" text-anchor="middle" class="ax">${esc(p.s || p.x)}</text>` : '').join('')}
</svg>`;
}
let prPark = store.get('cpprp', null), prSel = null, prArr = [];
function renderPrices() {
  const box = $('prices'); if (!box) return;
  if (!PR || !PR.watch || !Object.keys(PR.watch).length) {
    box.innerHTML = `<p class="note">Noch keine Preisdaten. Der tägliche Preis-Check schreibt seine Ergebnisse hierher; nach dem ersten Lauf erscheinen die Diagramme.</p>`; $('prStand').textContent = ''; return; }
  const W = Object.values(PR.watch).filter(w => w.seen === PR.updated);
  const parks = [...new Set(W.map(w => w.park))];
  if (!parks.includes(prPark)) prPark = parks[0];
  $('prStand').textContent = `Stand ${ddY(PR.updated)} · täglich aktualisiert · ${PR.runs.length} ${PR.runs.length === 1 ? 'Lauf' : 'Läufe'} bisher`;
  // je Anreise die günstigste Variante, die zum Profil passt (sonst alle)
  const pp = cur(), fitW = x => x.pers >= pp.pers && x.rooms >= (pp.rooms || 1);
  const WP = W.filter(w => w.park === prPark), anyFit = WP.some(fitW);
  const by = {}; WP.filter(w => !anyFit || fitW(w)).forEach(w => { const c = by[w.arrive]; if (!c || w.h.at(-1)[1] < c.h.at(-1)[1]) by[w.arrive] = w; });
  const arr = prArr = Object.keys(by).sort();
  if (!arr.includes(prSel)) { const vals = arr.map(a => by[a].h.at(-1)[1]); prSel = arr[vals.indexOf(Math.min(...vals))]; }
  const si = arr.indexOf(prSel), w = by[prSel];
  const best = W.filter(fitW).reduce((m, x) => { const k = x.park + x.arrive; if (!m[k] || x.h.at(-1)[1] < m[k].h.at(-1)[1]) m[k] = x; return m; }, {});
  const top = Object.values(best).sort((a, b) => a.h.at(-1)[1] - b.h.at(-1)[1]).slice(0, 5);
  const pn = id => (P.find(p => p.id === id) || { n: id }).n;
  const WD = ['So','Mo','Di','Mi','Do','Fr','Sa'], wd = a => WD[new Date(a + 'T12:00:00Z').getUTCDay()];
  const mon = wd(w.arrive) === 'Mo';
  box.innerHTML = `<label class="prsel">Park<select id="prPark">${parks.map(id => `<option value="${id}"${id === prPark ? ' selected' : ''}>${esc(pn(id))}</option>`).join('')}</select></label>
<h3>Preis je Anreise-${mon ? 'Montag' : 'Sonntag'}</h3><p class="note">Günstigste ${anyFit ? `Variante für das Profil „${esc(pp.name)}“ (mind. ${pp.pers} Pers., ${pp.rooms} Schlafzimmer)` : 'gelesene Variante (keine passt zum Profil)'}, ${mon ? 'Montag bis Samstag (hier keine Sonntagsanreise)' : 'Sonntag bis Freitag'} (${w.nights} Nächte). Punkt antippen zeigt den Verlauf.</p>
<div class="chart" id="prA">${lineChart(arr.map(a => ({ x: `${wd(a)} ${dd(a)}`, s: ddS(a), y: by[a].h.at(-1)[1] })), { sel: si, label: 'Preis je Anreisetag' })}</div>
<h3>So hat sich der Preis entwickelt</h3><p class="note"><b>${esc(pn(prPark))}</b>, ${esc(w.name)} (${w.pers} Pers., ${w.rooms} Schlafzimmer), ${wd(w.arrive)} ${dd(w.arrive)} – ${wd(addD(w.arrive, w.nights))} ${dd(addD(w.arrive, w.nights))}: jetzt <b>${eur(w.h.at(-1)[1])}</b>${w.h.length > 1 ? `, zuerst gesehen ${eur(w.h[0][1])} am ${ddS(w.h[0][0])}, günstigster Stand ${eur(Math.min(...w.h.map(e => e[1])))}` : ' – Verlauf startet mit dem ersten Lauf'}.</p>
<div class="chart">${lineChart(histPts(w.h), { step: true, label: 'Preisverlauf' })}</div>
<h3>Die 5 günstigsten Wochen gerade</h3><ol class="toplist">${top.map(x => `<li><b>${eur(x.h.at(-1)[1])}</b> ${esc(pn(x.park))}, ${wd(x.arrive)} ${dd(x.arrive)} <span>${esc(x.name)} · ${trend(x.h) || 'neu'}</span></li>`).join('')}</ol>`;
}
const addD = (s, n) => { const d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
function histPts(h) { // Stufen bis heute verlängern
  const pts = h.map(e => ({ x: ddY(e[0]), s: ddS(e[0]), y: e[1] }));
  if (h.at(-1)[0] !== PR.updated) pts.push({ x: ddY(PR.updated), s: ddS(PR.updated), y: h.at(-1)[1] });
  return pts;
}
document.addEventListener('change', e => { if (e.target.id === 'prPark') { prPark = e.target.value; prSel = null; store.set('cpprp', prPark); renderPrices(); } });
document.addEventListener('click', e => { const g = e.target.closest('#prA .pt'); if (!g) return; prSel = prArr[+g.dataset.i]; renderPrices(); });
function loadPrices() {
  fetch('prices.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null).then(d => {
    PR = d || { parks: {}, watch: {}, details: {}, runs: [] };
    renderPrices(); renderRank(); calc(); renderCal();
  });
}

/* ---------- Ranking ---------- */
const sw = () => w.reduce((a, b) => a + b, 0) || 1;
const ring = sc => { const r = 27, C = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="Note ${fmt(sc)} von 5"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--soft)" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--riv)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C * sc / 5).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 32 32)"/><text x="32" y="39" text-anchor="middle">${fmt(sc)}</text></svg>`; };

$('sl').innerHTML = K.map((k, i) => `<label for="w${i}">${k}<output id="o${i}">${w[i]}</output><input type="range" id="w${i}" min="0" max="6" step="1" value="${w[i]}"></label>`).join('');
$('leg').innerHTML = K.map((k, i) => `<span style="--c:${COL[i]}">${k}</span>`).join('');

function renderRank() {
  const S = sw();
  ranked = P.map(p => ({ ...p, sc: p.s.reduce((a, v, i) => a + w[i] * val(v), 0) / S })).sort((a, b) => b.sc - a.sc);
  const pp = cur(), noRoom = p => { const f = fitOf(p.id); return f !== null && !f.length; };
  const out = ranked.filter(p => (pp.maxd && mins(p.d) > pp.maxd) || (pp.ww && !(p.s[0] > 1)) || noRoom(p));
  ranked = ranked.filter(p => !out.includes(p));
  ranked.forEach((p, i) => p.r = i + 1);
  $('pOut').textContent = out.length ? `${out.length} ${out.length === 1 ? 'Park passt' : 'Parks passen'} nicht zum Profil „${pp.name}“ (${[pp.maxd ? 'Fahrt ' + MAXD.find(m => m[0] === pp.maxd)[1] : '', pp.ww ? 'nur mit Wildwasserbahn' : '', out.some(noRoom) ? `kein freies Haus für ${pp.pers} mit ${pp.rooms} Schlafzimmern` : ''].filter(Boolean).join(', ')}) und ${out.length === 1 ? 'ist' : 'sind'} ausgeblendet.` : '';
  $('pOut').hidden = !out.length;
  document.querySelector('#flt [data-f=all]').textContent = `Alle ${ranked.length}`;
  const vis = ranked.filter(p => filter === 'all' || (filter === 'new' && !p.known) || (filter === 'known' && p.known) || (filter === 'ww' && p.s[0] > 1) || (filter === 'near' && mins(p.d) <= 180));
  $('list').innerHTML = vis.map(p => `<a class="lr" href="#park/${p.id}"><span class="n">${p.r}</span><span class="nm">${esc(p.n)}${p.known ? '<span class="tag">waren wir</span>' : ''}<small>${p.c} · ca. ${p.d}</small></span><span class="v">${fmt(p.sc)}</span><span class="bar" aria-hidden="true">${p.s.map((v, i) => `<i style="width:${(w[i] * val(v) / S / 5 * 100).toFixed(2)}%;background:${COL[i]}"></i>`).join('')}</span></a>`).join('');
  K.forEach((k, i) => $('o' + i).textContent = w[i]);
  renderTop3(); renderPick(); renderCmp(); if (view === 'park') renderDetail();
}


const km = v => v === 0 ? 'direkt am Park' : `${String(v).replace('.', ',')} km`;
const fp = f => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.replace(/ /g, '_'));
const img = (f, wd) => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f.replace(/ /g, '_')) + '?width=' + wd;
function sizeTxt(p) {
  const n = parseInt((p.houses || '').replace(/\./g, '')) || 0;
  if (/\bha\b/.test(p.houses || '')) return 'Ein weitläufiges Waldgelände: Wege ins Zentrum können lang sein, Fahrräder lohnen sich.';
  if (!p.houses) return 'Eine genaue Häuserzahl nennt Center Parcs nicht; auf dem Parkplan sieht man, wie weit die Cottages vom Zentrum entfernt liegen.';
  if (n >= 650) return 'Einer der großen Parks: vom Randcottage ins Zentrum sind es oft 15–20 Minuten zu Fuß, ein Fahrrad lohnt sich.';
  if (n >= 450) return 'Mittelgroß: die meisten Wege ins Zentrum gehen gut zu Fuß, Fahrräder sind trotzdem bequem.';
  return 'Eher kompakt: kurze Wege, fast alles ist zu Fuß erreichbar.';
}
function gallery(p) {
  const rk = `<span class="rk">${p.r}</span>`;
  if (!p.img || !p.img.length) return `<div class="pic">${scene(p)}${rk}<span class="noph">Keine freien Fotos gefunden – Bilder auf der Parkseite</span></div>`;
  return `<div class="gal"><div class="strip" tabindex="0" aria-label="Fotos ${esc(p.n)}">${p.img.map((m, i) => `<figure><img src="${img(m[0], 900)}" srcset="${img(m[0], 640)} 640w, ${img(m[0], 1200)} 1200w" sizes="(min-width:900px) 420px, 92vw" alt="${esc(p.n)}, Foto ${i + 1}" loading="lazy" onerror="this.closest('figure').remove()"><figcaption><a href="${fp(m[0])}" target="_blank" rel="noopener">${m[1] ? esc(m[1]) : 'Wikimedia Commons'}, ${esc(m[2])}</a></figcaption></figure>`).join('')}</div>${rk}${p.img.length > 1 ? `<span class="cnt">${p.img.length} Fotos – wischen</span>` : ''}</div>${p.imgNote ? `<p class="note" style="padding:0 16px">${esc(p.imgNote)}</p>` : ''}`;
}

const TEMPO = t => t == null ? 'unbekannt' : ({0:'–',1:'gemütlich',2:'flott',2.5:'flott bis schnell',3:'schnell'})[t];
const FIT = ['passt nicht','eher nicht','ganz gut','passt gut'];
const fitDots = f => `<span class="fit f${f}" title="${FIT[f]}">${[0,1,2].map(i => `<i class="${i < f ? 'on' : ''}"></i>`).join('')}</span>`;
/* Bahnprofil: Länge maßstäblich (bis 200 m), Gefälle nach Tempo, Kurven nach „Passt zu uns“, dunkler Abschnitt = Tunnel */
function slideViz(s) {
  const W = 360, H = 130, x0 = 14, y0 = 22, sc = (W - 40) / 200;
  const ticks = [0, 50, 100, 150, 200].map(m => `<line x1="${x0 + m * sc}" x2="${x0 + m * sc}" y1="${H - 22}" y2="${H - 17}" class="sv-t"/><text x="${x0 + m * sc}" y="${H - 5}" text-anchor="middle" class="sv-l">${m} m</text>`).join('');
  const hb = x0 + 145 * sc, ref = `<line x1="${hb}" x2="${hb}" y1="${y0 - 8}" y2="${H - 22}" class="sv-ref"/><text x="${hb - 4}" y="${y0 - 11}" text-anchor="end" class="sv-l">Heijderbos 145 m</text>`;
  if (s.len === 0) return `<svg class="sv" viewBox="0 0 ${W} ${H}" role="img" aria-label="Keine Wildwasserbahn"><rect x="${x0}" y="${H - 40}" width="${W - 40}" height="14" rx="7" class="sv-pool"/><text x="${W / 2}" y="${H - 52}" text-anchor="middle" class="sv-m">keine Wildwasserbahn</text>${ticks}</svg>`;
  const known = s.len != null, len = known ? s.len : 120, end = x0 + len * sc;
  const drop = { 0: 20, 1: 26, 2: 48, 2.5: 62, 3: 78 }[s.tempo ?? 2] ?? 48, bends = Math.max(2, (s.fit || 1) + 1);
  let d = `M ${x0} ${y0}`; const seg = (end - x0) / bends;
  for (let i = 0; i < bends; i++) { const xa = x0 + seg * i, xb = xa + seg, ya = y0 + drop * i / bends, yb = y0 + drop * (i + 1) / bends, amp = i % 2 ? 14 : -14;
    d += ` C ${xa + seg * .35} ${ya + amp}, ${xb - seg * .35} ${yb - amp}, ${xb} ${yb}`; }
  const tun = s.tunnel && !/^(nein|–|unbekannt|nicht bekannt)$/i.test(s.tunnel);
  return `<svg class="sv${known ? '' : ' unk'}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bahnprofil: ${known ? s.len + ' Meter' : 'Länge unbekannt'}, Tempo ${TEMPO(s.tempo)}${tun ? ', mit Tunnel' : ''}">
${ref}<path d="${d}" class="sv-sh" transform="translate(2 4)"/><path d="${d}" class="sv-w"/>${tun ? `<path d="${d}" class="sv-tun" pathLength="100" stroke-dasharray="0 35 30 100"/>` : ''}<path d="${d}" class="sv-f flow" />
<circle cx="${end}" cy="${y0 + drop}" r="9" class="sv-pool"/>${known ? '' : `<text x="${(x0 + end) / 2}" y="${y0 + drop + 34}" text-anchor="middle" class="sv-m">Länge unbekannt</text>`}${ticks}</svg>
<div class="svk">${tun ? '<span><i class="tun"></i>Tunnel / dunkler Abschnitt</span>' : ''}<span><i class="ref"></i>Vergleich: Het Heijderbos (euch zu steil)</span></div>`;
}
function slideBox(p) {
  const s = p.slide;
  return `${slideViz(s)}<dl class="sl8"><dt>Länge</dt><dd>${s.len === 0 ? 'keine Wildwasserbahn' : s.len ? s.len + ' m' : 'unbekannt'}</dd><dt>Verlauf</dt><dd>${esc(s.lauf)}</dd><dt>Tunnel</dt><dd>${esc(s.tunnel)}</dd><dt>Tempo</dt><dd>${TEMPO(s.tempo)}</dd><dt>Passt zu uns</dt><dd>${fitDots(s.fit)} ${FIT[s.fit]}</dd><dt>Außerdem</dt><dd>${esc(s.also)}</dd></dl><p class="note">${esc(s.txt)}</p>`;
}
function actBox(p) {
  const a = p.acts;
  return `<ul class="acts8">${a.act.map(x => `<li class="${x[1] ? 'rain' : ''}">${esc(x[0])}${x[1] ? '<small>auch bei Regen</small>' : ''}</li>`).join('')}</ul>
<p class="note">Überall: Aqua Mundo, Minigolf, Fahrradverleih${a.n ? `; insgesamt ${a.n} Aktivitäten laut Center Parcs` : ''}.</p>
<p style="margin-top:8px"><b>In der Nähe:</b> ${a.near.map(esc).join(', ')}</p>
<p style="margin-top:6px"><a href="${p.url}/aktivitaten" target="_blank" rel="noopener">Alle Aktivitäten auf der Parkseite</a></p>`;
}
function renderSlides() {
  const ps = P.slice().sort((a, b) => b.slide.fit - a.slide.fit || (b.slide.len || 0) - (a.slide.len || 0));
  $('slides').innerHTML = `<div class="sltab"><div class="h"><span>Park</span><span>Länge</span><span>Tempo</span><span>Passt</span></div>${ps.map(p => `<a href="#park/${p.id}" class="r"><span><b>${esc(p.n)}</b>${p.known ? '<em>waren wir</em>' : ''}<small>${esc(p.slide.txt)}</small></span><span>${p.slide.len === 0 ? '–' : p.slide.len ? p.slide.len + ' m' : '?'}</span><span>${TEMPO(p.slide.tempo)}</span><span>${fitDots(p.slide.fit)}</span></a>`).join('')}</div>`;
}

/* ---------- Wetter (Open-Meteo, Mittel 2021–2025) ---------- */
const MON = [[3,'März'],[4,'April'],[5,'Mai'],[6,'Juni'],[9,'Sept.'],[10,'Okt.'],[11,'Nov.']];
let wxMonth = store.get('cpwxm', 5), wxData = store.get('cpwx2', null);
function wxCompute(arr) {
  const out = {};
  arr.forEach((loc, i) => {
    const d = loc.daily, acc = {};
    d.time.forEach((t, j) => { const m = +t.slice(5, 7), y = t.slice(0, 4); const a = acc[m] || (acc[m] = { tx: 0, tn: 0, n: 0, rain: 0, years: new Set() });
      if (d.temperature_2m_max[j] == null) return; a.tx += d.temperature_2m_max[j]; a.tn += d.temperature_2m_min[j]; a.n++; if (d.precipitation_sum[j] >= 1) a.rain++; a.years.add(y); });
    out[P[i].id] = Object.fromEntries(Object.entries(acc).map(([m, a]) => [m, [+(a.tx / a.n).toFixed(1), +(a.tn / a.n).toFixed(1), Math.round(a.rain / a.years.size)]]));
  });
  return out;
}
function renderWx() {
  $('wxm').innerHTML = MON.map(([m, l]) => `<button type="button" data-m="${m}" aria-pressed="${m === wxMonth}">${l}</button>`).join('');
  const box = $('wx');
  if (!wxData) { box.innerHTML = '<p class="note">Wetterdaten werden geladen …</p>'; return; }
  const ps = P.slice().sort((a, b) => wxData[b.id][wxMonth][0] - wxData[a.id][wxMonth][0]);
  const max = Math.max(...ps.map(p => wxData[p.id][wxMonth][0]));
  box.innerHTML = `<div class="wxt"><div class="h"><span>Park</span><span>Tag</span><span>Nacht</span><span>Regentage</span></div>${ps.map(p => { const [tx, tn, r] = wxData[p.id][wxMonth];
    return `<div class="r"><span><b>${esc(p.n)}</b><i class="bar" style="width:${Math.max(8, tx / max * 100)}%"></i></span><span>${String(tx).replace('.', ',')}°</span><span>${String(tn).replace('.', ',')}°</span><span>${r}</span></div>`; }).join('')}</div>`;
}
function loadWx() {
  if (wxData && P.every(p => wxData[p.id])) return renderWx();
  renderWx();
  const q = `latitude=${P.map(p => p.geo[0]).join(',')}&longitude=${P.map(p => p.geo[1]).join(',')}`;
  fetch(`https://archive-api.open-meteo.com/v1/archive?${q}&start_date=2021-01-01&end_date=2025-12-31&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Europe%2FBerlin`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(j => { wxData = wxCompute(Array.isArray(j) ? j : [j]); store.set('cpwx2', wxData); renderWx(); })
    .catch(() => { $('wx').innerHTML = '<p class="note">Die Wetterdaten konnten gerade nicht geladen werden. Beim nächsten Öffnen mit Internet klappt es wieder.</p>'; });
}
let dtab = 'ueberblick';
const DTABS = [['ueberblick', 'Überblick'], ['rutschen', 'Rutschen'], ['haeuser', 'Häuser'], ['essen', 'Essen'], ['umgebung', 'Umgebung']];
function detail(p) {
  const yt = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`Center Parcs ${p.n} Wildwasserbahn`);
  const veg = p.food.filter(f => f[2] === 'v').length;
  const blk = (t, body) => `<div class="blk"><h3>${t}</h3>${body}</div>`;
  const tabs = {
    ueberblick: `<div class="vd">${esc(p.v)}</div>${p.o ? `<div class="ours">${esc(p.o)}</div>` : ''}
<div class="kp"><span>${p.d} Fahrt</span><span>Wildwasser ${st(p.s[0])}</span><span>${p.food.length} Restaurants${veg ? `, ${veg} mit Veggie` : ''}</span><span>Supermarkt ${p.sm[0][2] < 1.5 ? 'um die Ecke' : `ab ${km(p.sm[0][2])}`}</span>${p.g !== '–' ? `<span>Gäste ${p.g}</span>` : ''}</div>
<div class="acts"><a class="btn fill" href="${p.url}" target="_blank" rel="noopener">Ansehen und buchen</a></div>
${blk('Bewertung', `<div class="crit">${K.map((k, i) => `<span>${k}</span><span class="stars">${st(p.s[i])}</span>`).join('')}</div>`)}
<div class="pc blk"><div class="p"><h4>Pro</h4><ul>${p.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="c"><h4>Contra</h4><ul>${p.cn.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
${blk('Beste Reisezeit', `<p>${esc(p.t)}</p>`)}`,
    rutschen: `${blk('Wildwasserbahn', `<p>${esc(p.ww)}</p>`)}${blk('Rutschen-Steckbrief', slideBox(p))}
<div class="acts">${p.vid ? `<a class="btn fill" href="${p.vid}" target="_blank" rel="noopener">Video vom Bad</a>` : ''}<a class="btn" href="${yt}" target="_blank" rel="noopener">Bahn auf YouTube</a></div>`,
    haeuser: `<div class="blk hp">${housePrices(p)}</div>${blk('Besondere Häuser', `<p>${esc(p.h)}</p>`)}
${blk('Größe und Parkplan', `<p>${p.houses ? esc(p.houses) + '. ' : ''}${sizeTxt(p)}</p><p style="margin-top:8px"><a href="${p.url}/anreise" target="_blank" rel="noopener">Parkplan (PDF) auf der Anreise-Seite</a></p>`)}
${(t => t ? blk('Günstigster Preis für euch', `<p>${bfTxt(t)} (${t.pers} Pers., ${t.rooms} Schlafzimmer, ohne Kurtaxe)</p>`) : '')(bestFit(p.id))}`,
    essen: `${blk('Restaurants', `<ul class="food">${p.food.map(f => `<li><span class="dot ${f[2] || ''}"></span><span><b>${esc(f[0])}</b> – ${esc(f[1])}</span></li>`).join('')}</ul>
<div class="fk"><span><i class="dot v"></i>Veggie ausdrücklich</span><span><i class="dot p"></i>Pizza und Pasta</span><span><i class="dot m"></i>Für Fleischfans</span></div>
${p.foodNote ? `<p class="note">${esc(p.foodNote)}</p>` : ''}<p style="margin-top:8px"><a href="${p.url}/essen-geschafte" target="_blank" rel="noopener">Speisekarten auf der Parkseite</a></p>`)}
${blk('Supermärkte in der Nähe', `<ul class="sm">${p.sm.map(m => `<li><b>${esc(m[0])}</b><span>${esc(m[1])}</span><span class="km">${km(m[2])}</span></li>`).join('')}</ul><p class="note">${esc(p.smNote)} Der Parkshop ist praktisch für Kleinigkeiten, aber spürbar teurer. Entfernungen sind Luftlinie.</p>`)}`,
    umgebung: `${blk('Aktivitäten', actBox(p))}${blk('Karte', `<p><a href="https://www.openstreetmap.org/#map=15/${p.geo[0]}/${p.geo[1]}" target="_blank" rel="noopener">Umgebung auf OpenStreetMap</a></p>`)}`
  };
  return `<article class="dt${p.known ? ' known' : ''}"><a class="back" href="#parks">← Alle Parks</a>
${gallery(p)}
<div class="ch"><div><h2>${esc(p.n)}</h2><div class="loc">${esc(p.loc)} (${p.c})${p.known ? '<span class="tag">waren wir</span>' : ''}</div></div>${ring(p.sc)}</div>
<div class="seg2" role="tablist" aria-label="Steckbrief">${DTABS.map(([k, n]) => `<button type="button" role="tab" data-dt="${k}" aria-selected="${k === dtab}">${n}</button>`).join('')}</div>
<div class="dtb">${tabs[dtab]}</div></article>`;
}
let detailId = null;
function renderDetail() {
  const p = ranked.find(x => x.id === detailId) || (() => { const q = P.find(x => x.id === detailId); return q && { ...q, sc: q.s.reduce((a, v, i) => a + w[i] * val(v), 0) / sw(), r: '–' }; })();
  if (!p) { location.hash = '#parks'; return; }
  $('detail').innerHTML = detail(p); $('abTitle').textContent = p.n;
  const sel = $('detail').querySelector('.seg2 [aria-selected=true]'); if (sel) sel.parentNode.scrollLeft = sel.offsetLeft - 8;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-dt]'); if (!b) return; dtab = b.dataset.dt; renderDetail(); const s = $('detail').querySelector('.seg2'); if (s.getBoundingClientRect().top < 60) s.scrollIntoView(); });
function renderTop3() {
  const pp = cur();
  $('topLead').textContent = `Nach eurer Gewichtung im Profil „${pp.name}“ – die Bahn führt von Platz 1 abwärts.`;
  $('top3').innerHTML = `<svg class="rvsvg" aria-hidden="true"></svg>` + ranked.slice(0, 3).map(p => { const best = bestFit(p.id);
    return `<a class="t3" href="#park/${p.id}"><div class="th"><div><h3>${esc(p.n)}</h3><div class="loc">${esc(p.loc)}</div></div>${ring(p.sc)}</div>
<p>${esc(p.v)}</p><div class="kp"><span>${p.d} Fahrt</span><span>Wildwasser ${st(p.s[0])}</span>${best ? `<span>ab ${eur(best.h.at(-1)[1])}</span>` : ''}${p.known ? '<span>waren wir</span>' : ''}</div></a>`; }).join('');
  requestAnimationFrame(drawSlide3);
}
/* Die Top 3 als Wildwasserbahn: links läuft die Bahn, an jeder Karte ein Floß mit Platzziffer */
function drawSlide3() {
  const box = $('top3'), svg = box && box.querySelector('.rvsvg'); if (!svg || !box.offsetHeight) return;
  const H = box.offsetHeight, cards = [...box.querySelectorAll('.t3')], W = 64, L = 18, R = 46;
  const ys = cards.map(c => c.offsetTop + Math.min(54, c.offsetHeight / 2));
  let d = `M ${L} 0`, px = L, py = 0;
  ys.forEach((y, i) => { const x = i % 2 ? R : L; d += ` C ${px} ${py + (y - py) * .55}, ${x} ${y - (y - py) * .55}, ${x} ${y}`; px = x; py = y; });
  d += ` C ${px} ${py + 60}, ${(L + R) / 2} ${H - 40}, ${(L + R) / 2} ${H}`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px';
  svg.innerHTML = `<path d="${d}" fill="none" stroke="var(--rv-sh)" stroke-width="30" stroke-linecap="round" transform="translate(3 5)"/>
<path d="${d}" fill="none" stroke="#19b3b8" stroke-width="26" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="#7fe3e0" stroke-width="11" stroke-linecap="round" opacity=".6"/>
<path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="12 40" stroke-linecap="round" opacity=".9"/>
${ys.map((y, i) => { const x = i % 2 ? R : L; return `<circle cx="${x}" cy="${y}" r="16" fill="#ff6b57" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" fill="#fff" style="font:800 16px var(--disp),system-ui,sans-serif">${i + 1}</text>`; }).join('')}`;
}
new ResizeObserver(() => drawSlide3()).observe($('top3'));



/* ---------- Direktvergleich ---------- */
let pickQ = '', pickAll = false;
function renderPick() {
  if (!Array.isArray(sel) || !sel.length) sel = ranked.slice(0, 3).map(p => p.id);
  const q = pickQ.trim().toLowerCase();
  const list = q ? ranked.filter(p => (p.n + ' ' + p.loc).toLowerCase().includes(q)) : ranked.filter((p, i) => pickAll || i < 10 || sel.includes(p.id));
  const btn = p => { const on = sel.includes(p.id); return `<button type="button" data-id="${p.id}" aria-pressed="${on}" ${!on && sel.length >= 3 ? 'disabled' : ''}>${on ? '✓ ' : ''}${esc(p.n)}</button>`; };
  $('pick').innerHTML = (list.length ? list.map(btn).join('') : '<span class="note">Kein Park gefunden.</span>')
    + (!q && ranked.length > 10 ? `<button type="button" class="more" data-more="1">${pickAll ? 'Nur Top 10 zeigen' : `Alle ${ranked.length} zeigen`}</button>` : '');
  $('pickInfo').textContent = `${sel.length} von 3 gewählt` + (sel.length >= 3 ? ' – zum Tauschen erst einen abwählen.' : '');
}
function renderCmp() {
  const ps = sel.map(id => ranked.find(p => p.id === id)).filter(Boolean);
  const box = $('cmp');
  if (!ps.length) { box.innerHTML = '<div style="padding:20px">Wähle oben mindestens einen Park.</div>'; return; }
  box.style.setProperty('--cols', `repeat(${ps.length},minmax(0,1fr))`);
  const best = (vals, hi = true) => { const ok = vals.filter(v => v != null); const b = hi ? Math.max(...ok) : Math.min(...ok); return vals.map(v => ps.length > 1 && v === b); };
  const row = (label, cells, marks) => `<div class="lab">${label}</div><div class="row">${cells.map((c, i) => `<div class="${marks && marks[i] ? 'best' : ''}">${c}</div>`).join('')}</div>`;
  const bf = ps.map(p => bestFit(p.id));
  let h = `<div class="hd">${ps.map(p => `<div>${esc(p.n)}<small>${p.c} · Platz ${p.r}${p.known ? ' · waren wir' : ''}</small></div>`).join('')}</div>`;
  h += row('Gesamtnote', ps.map(p => `<span class="big">${fmt(p.sc)}</span>`), best(ps.map(p => +p.sc.toFixed(2))));
  h += row('Fahrzeit ab Leverkusen', ps.map(p => p.d), best(ps.map(p => mins(p.d)), false));
  h += row('Wildwasserbahn', ps.map(p => `<span class="stars">${st(p.s[0])}</span><br>${esc(p.ww)}`), best(ps.map(p => p.s[0])));
  h += row('Aqua Mundo', ps.map(p => `<span class="stars">${st(p.s[1])}</span>`), best(ps.map(p => p.s[1])));
  h += row('Zustand der Häuser', ps.map(p => `<span class="stars">${st(p.s[2])}</span>`), best(ps.map(p => p.s[2])));
  h += row('Besondere Häuser für 6', ps.map(p => `<span class="stars">${st(p.s[3])}</span><br>${esc(p.h)}`), best(ps.map(p => p.s[3])));
  h += row('Restaurants', ps.map(p => `${p.food.length} insgesamt<br>Veggie: ${p.food.filter(f => f[2] === 'v').map(f => esc(f[0])).join(', ') || 'nicht ausdrücklich'}`), best(ps.map(p => p.food.length)));
  h += row('Essen für Vegetarier', ps.map(p => `<span class="stars">${st(p.s[6])}</span>`), best(ps.map(p => p.s[6])));
  h += row('Supermarkt in der Nähe', ps.map(p => `<span class="stars">${st(p.s[7])}</span><br>${p.sm.slice(0, 3).map(m => `${esc(m[0])} (${km(m[2])})`).join('<br>')}`), best(ps.map(p => p.s[7])));
  h += row('Größe', ps.map(p => p.houses ? esc(p.houses) : 'keine Angabe'));
  h += row(`Günstigster echter Preis (Haus für ${cur().pers}, ${cur().rooms} Schlafzimmer)`, bf.map(t => t ? bfTxt(t) : 'noch keine Daten'), best(bf.map(t => t ? t.h.at(-1)[1] : null), false));
  h += row('Gästenote Parkvakanties', ps.map(p => p.g), best(ps.map(p => p.g === '–' ? null : parseFloat(p.g.replace(',', '.')))));
  h += row('Beste Reisezeit', ps.map(p => esc(p.t)));
  h += row('Pro', ps.map(p => p.p.map(esc).join('<br>')));
  h += row('Contra', ps.map(p => p.cn.map(esc).join('<br>')));
  box.innerHTML = h;
}
$('pick').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.more) { pickAll = !pickAll; renderPick(); return; }
  const id = b.dataset.id; sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id].slice(0, 3);
  store.set('cpsel', sel); renderPick(); renderCmp();
});

/* ---------- Kostenrechner ---------- */
const cs = { park: 'kempervennen', h: 1, s: 0, y: 0 };
const seg = (el, opts, key) => { el.innerHTML = opts.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${cs[key] === i}">${o[0]}</button>`).join('');
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cs[key] = +b.dataset.i; el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); calc(); }); };
$('cPark').innerHTML = P.map(p => `<option value="${p.id}">${esc(p.n)}${p.known ? ' (waren wir)' : ''}</option>`).join('');
seg($('cHouse'), HOUSE, 'h'); seg($('cSeason'), SEASON, 's'); seg($('cStay'), STAY, 'y');
function calc() {
  const p = P.find(x => x.id === $('cPark').value) || P[0];
  const pers = Math.max(1, Math.min(12, +$("cPers").value || 4)), extra = Math.max(0, +$('cExtra').value || 0);
  const r = cost(p, cs.h, cs.s, cs.y, pers, extra);
  $('rTitle').textContent = `${p.n} · ${HOUSE[cs.h][0]} · ${STAY[cs.y][0]}`;
  $('rPP').innerHTML = `${eur(r.pp)} <small>pro Person</small>`;
  $('rRange').textContent = `Spanne etwa ${eur(r.lo)} bis ${eur(r.hi)} pro Person`;
  $('rTab').innerHTML = `<tr><td>Ferienhaus (${r.nights} Nächte, ${SEASON[cs.s][0]})</td><td>${eur(r.house)}</td></tr><tr><td>Kurtaxe (geschätzt, ${pers} Pers.)</td><td>${eur(r.tax)}</td></tr><tr><td>Extras</td><td>${eur(r.extra)}</td></tr><tr><td>Gesamt</td><td>${eur(r.total)}</td></tr>`;
  $('rLink').href = p.url;
  const f = fitOf(p.id), best = f && f.length ? f.reduce((m, t) => t.h.at(-1)[1] < m.h.at(-1)[1] ? t : m) : null;
  $('rReal').innerHTML = best ? `Echter Preis laut täglichem Check: <b>ab ${eur(best.h.at(-1)[1])}</b> für das ${esc(best.name)} (${best.pers} Pers., ${best.rooms} Schlafzimmer), ${dd(best.h.at(-1)[3])} – ${dd(best.h.at(-1)[4])}, ohne Kurtaxe.` : '';
  $('rReal').hidden = !best;
}
['cPark', 'cPers', 'cExtra'].forEach(id => $(id).addEventListener('input', calc));

/* ---------- Ferienkalender ---------- */
const Y0 = Date.UTC(2027, 0, 1), DAYS = 365;
const di = s => Math.round((Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) - Y0) / 864e5);
const dstr = i => { const d = new Date(Y0 + i * 864e5); return d.getUTCDate() + '.' + (d.getUTCMonth() + 1) + '.'; };
const wd = i => ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][new Date(Y0 + i * 864e5).getUTCDay()];
const HG = window.HGROUPS;
const BRIDGE = [['2027-02-06', '2027-02-10'], ['2027-05-06', '2027-05-09'], ['2027-05-15', '2027-05-17'], ['2027-05-27', '2027-05-30'], ['2027-10-01', '2027-10-03']];
let hon = store.get('cphol', {}); if (!hon || typeof hon !== 'object') hon = {};
let bridgeOn = store.get('cpbr', true) !== false;
const openG = new Set();
const isOn = h => hon[h.k] ?? h.on;
const pct = i => (i / DAYS * 100).toFixed(3) + '%';
const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
const bars = (rs, col) => rs.map(([a, b]) => `<i style="left:${pct(di(a))};width:${pct(di(b) - di(a) + 1)};background:${col}"></i>`).join('');
const daysOf = rs => { const d = new Array(DAYS).fill(false); rs.forEach(([a, b]) => { for (let i = di(a); i <= di(b); i++) d[i] = true; }); return d; };
const runs = d => { const out = []; let s = null; for (let i = 0; i <= DAYS; i++) { if (i < DAYS && d[i]) { if (s === null) s = i; } else if (s !== null) { out.push([s, i - 1]); s = null; } } return out; };
const iso = i => new Date(Y0 + i * 864e5).toISOString().slice(0, 10);
function renderCal() {
  const busy = new Array(DAYS).fill(false), cnt = new Array(DAYS).fill(0);
  HOL.forEach(h => { const d = daysOf(h.r); d.forEach((v, i) => { if (v) { cnt[i]++; if (isOn(h)) busy[i] = true; } }); });
  if (bridgeOn) daysOf(BRIDGE).forEach((v, i) => { if (v) busy[i] = true; });
  const free = runs(busy.map(v => !v));
  const max = HOL.length;
  const heat = cnt.map((c, i) => c ? `<i style="left:${pct(i)};width:${pct(1)};background:var(--raft);opacity:${(0.12 + c / max * 0.88).toFixed(2)}"></i>` : '').join('');
  const lane = (label, inner, cls = '') => `<div class="lane ${cls}"><b>${label}</b><div class="track">${inner}</div></div>`;
  let h = `<div class="mon"><span></span><div>${months.map(m => `<span>${m}</span>`).join('')}</div></div>`;
  h += lane('Wie viele Regionen haben Ferien?', heat, 'heat');
  HG.forEach(([g, gname]) => {
    const ls = HOL.filter(x => x.grp === g), col = ls[0].col;
    const uni = runs(ls.reduce((acc, x) => { daysOf(x.r).forEach((v, i) => { if (v) acc[i] = true; }); return acc; }, new Array(DAYS).fill(false))).map(([a, b]) => [iso(a), iso(b)]);
    const nOn = ls.filter(isOn).length;
    h += `<details class="hg" data-g="${g}"${openG.has(g) ? ' open' : ''}><summary>${lane(`${gname}<small>${ls.length > 1 ? `${nOn} von ${ls.length} zählen` : nOn ? 'zählt' : 'zählt nicht'}</small>`, bars(uni, col))}</summary>`;
    h += ls.map(x => lane(`<label><input type="checkbox" data-k="${x.k}"${isOn(x) ? ' checked' : ''}> ${esc(x.name)}${x.sub ? `<small class="sub">${esc(x.sub)}</small>` : ''}${x.est ? ` <em title="${esc(x.est)}">*</em>` : ''}</label>`, bars(x.r, x.col))).join('');
    h += `</details>`;
  });
  h += lane(`<label><input type="checkbox" id="brOn"${bridgeOn ? ' checked' : ''}> Brückentage und Karneval</label>`, bars(BRIDGE, '#8a7f74'));
  h += lane('Feiertage', FEAST.map(([d, n]) => `<span class="mk" title="${esc(n)}" style="left:${pct(di(d))}"></span>`).join(''));
  h += lane('<span style="color:var(--pine)">Frei</span>', free.map(([a, b]) => `<i style="left:${pct(a)};width:${pct(b - a + 1)};background:var(--pine)"></i>`).join(''));
  $('lanes').innerHTML = h;
  $('wins').innerHTML = free.filter(([a, b]) => b - a + 1 >= 7).map(([a, b]) => { const n = b - a + 1, t = winTeaser(a, b);
    return `<button type="button" class="win" data-a="${a}" data-b="${b}"><b>${wd(a)} ${dstr(a)} – ${wd(b)} ${dstr(b)}</b><span>${n >= 14 ? Math.floor(n / 7) + ' Wochen' : n + ' Tage'} ohne Ferien</span><em class="wt2">${t}</em></button>`; }).join('') || '<p class="note">Mit dieser Auswahl gibt es kein freies Fenster von einer Woche.</p>';
  const counted = HOL.filter(isOn).map(x => x.grp === 'DE' ? x.name : `${HG.find(g => g[0] === x.grp)[1]} ${x.name}`.replace('Belgien Flandern', 'Flandern'));
  $('wcount').textContent = counted.length ? `Gezählt: ${counted.join(', ')}${bridgeOn ? ' und die Brückentage' : ''}.` : 'Keine Region ausgewählt.';
  const tp = TIMES.find(t => t[0] === cur().time), M = tp[2];
  let pw = '';
  if (M.length) {
    const m0 = di(`2027-${String(M[0]).padStart(2, '0')}-01`), m1 = M.at(-1) === 12 ? di('2027-12-20') : di(`2027-${String(M.at(-1) + 1).padStart(2, '0')}-01`) - 1;
    const ws = free.map(([a, b]) => [Math.max(a, m0), Math.min(b, m1)]).filter(([a, b]) => b - a + 1 >= 4);
    pw = ws.length ? `<b>Freie Zeiten für „${esc(cur().name)}“ (${tp[1]} 2027)</b><span>${ws.map(([a, b]) => `${wd(a)} ${dstr(a)} – ${wd(b)} ${dstr(b)}`).join(' · ')}</span>${cur().time === 'dez' ? '<span>Danach beginnen die Weihnachtsferien. Mitte Dezember ist es erfahrungsgemäß am leersten, und viele Parks haben dann ihr Winterprogramm.</span>' : ''}` : `<b>${tp[1]} 2027: kein freies Fenster</b><span>Mit den ausgewählten Regionen liegen in dieser Zeit überall Ferien oder Brückentage.</span>`;
  }
  $('duoDec').innerHTML = pw; $('duoDec').hidden = !pw;
}
$('lanes').addEventListener('change', e => { const t = e.target; if (t.id === 'brOn') { bridgeOn = t.checked; store.set('cpbr', bridgeOn); } else if (t.dataset.k) { hon[t.dataset.k] = t.checked; store.set('cphol', hon); } else return; renderCal(); });
$('lanes').addEventListener('toggle', e => { const d = e.target; if (d.classList && d.classList.contains('hg')) d.open ? openG.add(d.dataset.g) : openG.delete(d.dataset.g); }, true);

/* ---------- Preise je freiem Fenster ---------- */
const WDS = s => ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][new Date(s + 'T12:00:00Z').getUTCDay()];
const vk = x => `${x.name}|${x.pers}|${x.rooms}`;
const fitV = x => { const pp = cur(); return x.pers >= pp.pers && x.rooms >= (pp.rooms || 1); };
let wMode = store.get('cpwm', 'fit'), wOpen = null;
function curWatch() { // je Park der neueste Lauf (höchstens 7 Tage alt), nur künftige Anreisen
  if (!PR || !PR.watch) return [];
  const all = Object.values(PR.watch), last = {}, lim = addD(PR.updated, -7);
  all.forEach(w => { if (!last[w.park] || w.seen > last[w.park]) last[w.park] = w.seen; });
  return all.filter(w => w.seen === last[w.park] && w.seen >= lim && w.arrive > PR.updated);
}
function winData(a, b) {
  const res = {};
  curWatch().forEach(w => {
    const s = di(w.arrive); if (s < a || s + w.nights - 1 > b) return;
    const Pk = res[w.park] = res[w.park] || { park: w.park, seen: w.seen, v: {} };
    const V = Pk.v[vk(w)] = Pk.v[vk(w)] || { name: w.name, pers: w.pers, rooms: w.rooms, d: [] };
    V.d.push(w);
  });
  Object.values(res).forEach(Pk => Object.values(Pk.v).forEach(V => { V.d.sort((x, y) => x.arrive < y.arrive ? -1 : 1); V.min = Math.min(...V.d.map(w => w.h.at(-1)[1])); }));
  return res;
}
const pName = id => (P.find(p => p.id === id) || { n: id }).n;
function winTeaser(a, b) {
  if (!PR) return '';
  const vs = Object.values(winData(a, b)).flatMap(Pk => Object.values(Pk.v).map(V => ({ ...V, park: Pk.park })));
  if (!vs.length) { const cw = curWatch(); if (!cw.length) return '';
    let fits = false; for (let i = a; i + 4 <= b; i++) if (['So', 'Mo'].includes(wd(i))) fits = true;
    if (!fits) return 'Zu kurz für 5 Nächte ab Sonntag oder Montag';
    const hz = cw.reduce((m, w) => w.arrive > m ? w.arrive : m, '');
    return iso(a) > hz ? `Noch keine Preise – der Check schaut bis ${ddS(hz)} voraus` : 'Keine freien Häuser gefunden'; }
  const f = vs.filter(fitV), m = (f.length ? f : vs).reduce((x, y) => y.min < x.min ? y : x);
  return `${f.length ? '' : 'nur andere Häuser: '}ab <b>${eur(m.min)}</b> · ${esc(pName(m.park))} – Preise ansehen ›`;
}
function renderWin() {
  if (!wOpen) return;
  const [a, b] = wOpen, pp = cur(), D = winData(a, b), cw = curWatch();
  const hz = cw.reduce((m, w) => w.arrive > m ? w.arrive : m, '');
  const watched = [...new Set(cw.map(w => w.park))];
  const parks = Object.values(D).map(Pk => { const vs = Object.values(Pk.v), f = vs.filter(fitV);
    return { ...Pk, vs: (wMode === 'fit' ? f : vs).sort((x, y) => x.min - y.min), nf: f.length, best: Math.min(...(wMode === 'fit' ? f : vs).map(V => V.min)) }; });
  const shown = parks.filter(Pk => Pk.vs.length).sort((x, y) => x.best - y.best);
  const other = parks.filter(Pk => !Pk.vs.length);
  const none = watched.filter(id => !D[id]);
  const nV = parks.reduce((n, Pk) => n + Object.keys(Pk.v).length, 0);
  const row = (V, park) => { const T = PR.parks[park] && PR.parks[park].types[vk(V)];
    return `<li class="${fitV(V) ? 'fit' : ''}"><div class="hn"><b>${esc(V.name)}</b><span>${V.pers} Pers. · ${V.rooms} Schlafzimmer${T && T.m2 ? ` · ${T.m2} m²` : ''}${fitV(V) ? ' · passt' : ''}</span></div>
<div class="ars">${V.d.map(w => { const p = w.h.at(-1)[1], lo = p === V.min; return `<span class="ar${lo ? ' lo' : ''}" title="${esc(trendTxt(w.h))}">${WDS(w.arrive)} ${ddS(w.arrive)}<b>${eur(p)}</b>${w.h.length > 1 && w.h.at(-1)[1] !== w.h.at(-2)[1] ? `<i class="${w.h.at(-1)[1] < w.h.at(-2)[1] ? 'dn' : 'up'}">${w.h.at(-1)[1] < w.h.at(-2)[1] ? '▼' : '▲'}</i>` : ''}</span>`; }).join('')}</div></li>`; };
  $('wTitle').textContent = `${wd(a)} ${dstr(a)} – ${wd(b)} ${dstr(b)}`;
  $('wBody').innerHTML = `<p class="note">Preis pro Haus für 5 Nächte ohne Kurtaxe, je Anreisetag im Fenster (Sonntag bis Freitag, in Parks ohne Sonntagsanreise Montag bis Samstag). Hervorgehoben: passt zum Profil „${esc(pp.name)}“ (mind. ${pp.pers} Pers., ${pp.rooms} Schlafzimmer). Günstigster Termin je Haus in Koralle.</p>
<div class="seg2 wseg" role="tablist" aria-label="Häuser"><button type="button" role="tab" data-wm="fit" aria-selected="${wMode === 'fit'}">Passende Häuser</button><button type="button" role="tab" data-wm="all" aria-selected="${wMode === 'all'}">Alle Varianten (${nV})</button></div>
${shown.map(Pk => `<div class="wp"><div class="wph"><a href="#park/${Pk.park}" data-close>${esc(pName(Pk.park))}</a><span>ab <b>${eur(Pk.best)}</b></span></div>${Pk.seen !== PR.updated ? `<p class="note">Stand ${dd(Pk.seen)} – heute nicht lesbar.</p>` : ''}<ul class="hl">${Pk.vs.map(V => row(V, Pk.park)).join('')}</ul></div>`).join('')
  || `<p class="note">${nV ? 'Kein passendes Haus mit Preis in diesem Fenster. Unter „Alle Varianten“ stehen die anderen.' : 'Für dieses Fenster gibt es noch keine Preise.'}</p>`}
${other.length ? `<p class="note">Nur andere Häuser gelesen: ${other.map(Pk => `${esc(pName(Pk.park))} (ab ${eur(Math.min(...Object.values(Pk.v).map(V => V.min)))})`).join(', ')}.</p>` : ''}
${none.length ? `<p class="note">Ohne Preis in diesem Fenster: ${none.map(id => esc(pName(id))).join(', ')}.</p>` : ''}
${hz && iso(b) > hz ? `<p class="note">Der tägliche Check schaut bis ${dd(hz)} voraus (montags weiter). Spätere Anreisen kommen nach und nach dazu.</p>` : ''}
<p class="note">Geprüft werden die Favoriten aus watch.json. Center Parcs zeigt pro Park nur wenige Häuser mit Kalender, deshalb sind je Park meist zwei bis drei Varianten dabei und nicht jeder Haustyp.</p>`;
}
const trendTxt = h => h.length > 1 ? `zuerst ${eur(h[0][1])} am ${ddS(h[0][0])}, günstigster Stand ${eur(Math.min(...h.map(e => e[1])))}` : `gesehen ab ${ddS(h[0][0])}`;
const wdlg = $('wDlg');
$('wins').addEventListener('click', e => { const bt = e.target.closest('.win'); if (!bt || !PR) return; wOpen = [+bt.dataset.a, +bt.dataset.b]; renderWin(); wdlg.showModal(); });
wdlg.addEventListener('click', e => { const m = e.target.closest('[data-wm]'); if (m) { wMode = m.dataset.wm; store.set('cpwm', wMode); renderWin(); return; }
  if (e.target === wdlg || e.target.closest('#wClose') || e.target.closest('[data-close]')) wdlg.close(); });
wdlg.addEventListener('close', () => { wOpen = null; });
renderCal();
$('feast').textContent = 'Brückentage: Karneval (6.–10.2.), die Wochenenden um Himmelfahrt (6.5.), Pfingsten (16./17.5.) und Fronleichnam (27.5.) sowie der 3. Oktober. Deutsche Schulen haben zusätzlich bewegliche Ferientage, die jede Schule selbst festlegt; einzelne davon sind oben schon enthalten. * = noch nicht amtlich oder geschätzt.';

/* ---------- Bedienung ---------- */
renderSlides();
$('wxm').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; wxMonth = +b.dataset.m; store.set('cpwxm', wxMonth); renderWx(); });
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); loadWx(); } }, { rootMargin: '400px' }).observe($('wx'));

/* ---------- App (PWA) ---------- */
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
let deferred = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
if (!standalone) {
  $('app').hidden = false;
  if (ios) $('appTxt').textContent = 'Auf dem iPhone in Safari auf „Teilen“ tippen und „Zum Home-Bildschirm“ wählen.';
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('appBtn').hidden = false; });
  $('appBtn').addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('appBtn').hidden = true; });
}
$('sl').addEventListener('input', e => { const i = +e.target.id.slice(1); w[i] = +e.target.value; cur().w = w.slice(); saveProf(); renderRank(); });
$('rst').addEventListener('click', () => { w = cur().w0.slice(); cur().w = w.slice(); saveProf(); syncSliders(); renderRank(); });
function syncSliders() { K.forEach((k, i) => { $('w' + i).value = w[i]; $('o' + i).textContent = w[i]; }); }
const vegTxt = p => p.veg <= 0 ? 'niemand vegetarisch' : p.veg >= p.pers ? (p.pers === 1 ? 'vegetarisch' : p.pers === 2 ? 'beide vegetarisch' : 'alle vegetarisch') : `${p.veg} vegetarisch, ${p.pers - p.veg} nicht`;
function renderProfile() {
  const p = cur();
  $('mode').innerHTML = prof.list.map(x => `<button type="button" data-p="${esc(x.id)}" aria-pressed="${x.id === p.id}">${esc(x.name)}</button>`).join('') + `<button type="button" class="pe" id="pEdit" aria-label="Profil einstellen">Einstellen</button>`;
  $('sProf').innerHTML = prof.list.map(x => `<button type="button" data-p="${esc(x.id)}" aria-pressed="${x.id === p.id}">${esc(x.name)}</button>`).join('');
  $('profBtn').textContent = p.name;
  $('pIntro').textContent = p.intro || '';
  $('pIntro').hidden = !p.intro;
  const f = [`${p.pers} ${p.pers === 1 ? 'Person' : 'Personen'}${p.rooms ? `, ${p.rooms} ${p.rooms === 1 ? 'Schlafzimmer' : 'Schlafzimmer'}` : ''}`, 'ab Leverkusen', TIMES.find(t => t[0] === p.time)[1], vegTxt(p)];
  if (p.maxd) f.push('Fahrt ' + MAXD.find(m => m[0] === p.maxd)[1]);
  if (p.ww) f.push('nur mit Wildwasserbahn');
  $('pFacts').innerHTML = f.map(x => `<span>${esc(x)}</span>`).join('');
}
function applyProfile() {
  w = loadW(); syncSliders(); renderProfile();
  $('cPers').value = Math.min(12, cur().pers); calc(); renderRank(); renderCal();
}
$('mode').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'pEdit') return openEditor(false);
  if (b.dataset.p === prof.active) return;
  prof.active = b.dataset.p; saveProf(); applyProfile();
});
/* Profil-Editor */
const dlg = $('pDlg'), pf = $('pForm');
$('pfTime').innerHTML = TIMES.map(t => `<option value="${t[0]}">${t[1]}</option>`).join('');
$('pfMax').innerHTML = MAXD.map(m => `<option value="${m[0]}">${m[1]}</option>`).join('');
let editNew = false;
function openEditor(asNew) {
  editNew = asNew;
  const p = asNew ? { name: '', pers: 4, rooms: 2, veg: 0, time: 'neben', maxd: 0, ww: false, intro: '' } : cur();
  $('pTitle').textContent = asNew ? 'Neues Profil' : 'Profil einstellen';
  pf.pfName.value = p.name; pf.pfPers.value = p.pers; pf.pfRooms.value = p.rooms; pf.pfVeg.value = p.veg;
  pf.pfTime.value = p.time; pf.pfMax.value = p.maxd; pf.pfWw.checked = !!p.ww; pf.pfIntro.value = p.intro || '';
  $('pDel').hidden = asNew || prof.list.length < 2;
  $('pNew').hidden = asNew;
  $('pErr').textContent = '';
  dlg.showModal(); if (asNew) pf.pfName.focus();
}
$('pNew').addEventListener('click', () => openEditor(true));
$('pCancel').addEventListener('click', () => dlg.close());
pf.addEventListener('submit', e => {
  e.preventDefault();
  const name = pf.pfName.value.trim();
  if (!name) { $('pErr').textContent = 'Gib dem Profil einen Namen, zum Beispiel „Familie“.'; pf.pfName.focus(); return; }
  const pers = Math.max(1, Math.min(12, +pf.pfPers.value || 1));
  const v = { name, pers, rooms: Math.max(1, Math.min(6, +pf.pfRooms.value || 1)), veg: Math.max(0, Math.min(pers, +pf.pfVeg.value || 0)), time: pf.pfTime.value, maxd: +pf.pfMax.value, ww: pf.pfWw.checked, intro: pf.pfIntro.value.trim() };
  if (editNew) { const id = 'p' + Date.now().toString(36); prof.list.push({ id, ...v, w: w.slice(), w0: w.slice() }); prof.active = id; }
  else Object.assign(cur(), v);
  saveProf(); dlg.close(); applyProfile();
});
$('pDel').addEventListener('click', () => {
  if (!confirm(`Profil „${cur().name}“ löschen?`)) return;
  prof.list = prof.list.filter(x => x.id !== prof.active); prof.active = prof.list[0].id;
  saveProf(); dlg.close(); applyProfile();
});
$('pReset').addEventListener('click', () => {
  if (!confirm('Alle Profile auf die beiden Standardprofile zurücksetzen? Eigene Profile werden gelöscht.')) return;
  prof = { active: 'group', list: BUILTIN.map(b => ({ ...b, w: b.w.slice(), w0: b.w0.slice() })) }; saveProf(); dlg.close(); applyProfile();
});
renderProfile(); $('cPers').value = Math.min(12, cur().pers);
$('flt').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; document.querySelectorAll('#flt button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderRank(); });
$('pickQ').addEventListener('input', e => { pickQ = e.target.value; renderPick(); });
/* ---------- Ansichten ---------- */
let view = 'start', zeigeAb = () => {};
const VT = { start: '', parks: 'Parks', park: '', vergleich: 'Vergleich', preise: 'Preise', planen: 'Planen', abstimmen: 'Abstimmen' };
const LEGACY = { rangliste: 'parks', kosten: 'planen/kosten', kalender: 'planen/kalender' };
function setPlan(k) { document.querySelectorAll('#planSeg button').forEach(b => b.setAttribute('aria-selected', b.dataset.p === k)); document.querySelectorAll('#planen .panel').forEach(x => x.hidden = x.dataset.panel !== k); }
function route() {
  let h = location.hash.slice(1) || 'start';
  if (LEGACY[h]) h = LEGACY[h];
  if (P.some(p => p.id === h)) h = 'park/' + h;
  let [v, sub] = h.split('/');
  if (!VT.hasOwnProperty(v)) v = 'start';
  const prev = view + (detailId || ''); view = v;
  document.querySelectorAll('.view').forEach(s => s.hidden = s.dataset.view !== v);
  document.querySelectorAll('.tabs a').forEach(t => t.classList.toggle('on', t.dataset.v === (v === 'park' ? 'parks' : v === 'abstimmen' ? 'start' : v)));
  $('abTitle').textContent = VT[v];
  if (v === 'park') { if (detailId !== sub) dtab = 'ueberblick'; detailId = sub; renderDetail(); } else detailId = null;
  if (v === 'abstimmen') zeigeAb();
  if (v === 'planen') setPlan(sub || document.querySelector('#planSeg [aria-selected=true]').dataset.p);
  if (prev !== view + (detailId || '')) scrollTo(0, 0);
}
addEventListener('hashchange', route);
$('cmpSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; document.querySelectorAll('#cmpSeg button').forEach(x => x.setAttribute('aria-selected', x === b)); document.querySelectorAll('[data-cpanel]').forEach(x => x.hidden = x.dataset.cpanel !== b.dataset.c); });
$('planSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) history.replaceState(null, '', '#planen/' + b.dataset.p), setPlan(b.dataset.p); });
/* Einstellungen */
const sd = $('sDlg');
document.addEventListener('click', e => { if (e.target.closest('[data-open=settings]')) { renderProfile(); sd.showModal(); } });
$('sClose').addEventListener('click', () => sd.close());
sd.addEventListener('click', e => { if (e.target === sd) sd.close(); });
$('sProf').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.p === prof.active) return; prof.active = b.dataset.p; saveProf(); applyProfile(); });
$('sEdit').addEventListener('click', () => { sd.close(); openEditor(false); });
$('sNew').addEventListener('click', () => { sd.close(); openEditor(true); });


/* Gemeinsam entscheiden: Die Gruppe füllt einen Fragebogen aus, daraus entstehen gemeinsame Gewichtung, Parkliste und Termin.
   Nur im Tom-Hub, der Link selbst geht ohne Anmeldung. Gerechnet wird im Hub, damit alle dasselbe sehen. */
(() => {
  const HILFE = ['Lang, kurvig, am besten draußen', 'Größe und Auswahl im Schwimmbad', 'Wie neu und gepflegt die Häuser sind', 'Hausboot, Baumhaus, Sauna im Haus', 'Je näher, desto besser', 'Je günstiger, desto besser', 'Wie gut man vor Ort vegetarisch isst', 'Ein guter Supermarkt in der Nähe'];
  const box = $('abstimmen'), imHub = () => !!(window.HubSpeicher && window.HubSpeicher.app === 'centerparcs');
  let d = null, offen = '', neu = null, fehler = '', laeuft = false, sicher = '', R = null, reise = null;
  const spanne = t => `${WDS(t.von)} ${dd(t.von)} bis ${WDS(t.bis)} ${ddY(t.bis)}`;
  async function ruf(b, weg = 'umfragen') {
    laeuft = true; fehler = '';
    try {
      const r = await fetch(`/api/${weg}`, { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ app: 'centerparcs', ...b }) });
      if (r.type === 'opaqueredirect') throw new Error('Deine Anmeldung ist abgelaufen. Öffne den Hub neu.');
      const o = await r.json().catch(() => ({})); if (!r.ok) throw new Error(o.error || 'Das hat nicht geklappt. Versuch es gleich noch einmal.');
      if (weg === 'reisen') R = o; else d = o; return o;
    } catch (e) { fehler = e instanceof TypeError ? 'Keine Verbindung. Abstimmen geht nur online.' : e.message; return null; } finally { laeuft = false; }
  }
  /** Freie Fenster aus dem Kalender als fertige Termine, Sonntag bis Freitag, möglichst mit Preis */
  function vorschlaege() {
    const heute = new Date().toISOString().slice(0, 10), je = new Map();
    for (const x of curWatch().filter(fitV)) { const p = x.h.at(-1)[1], a = je.get(x.arrive); if (!a || p < a.p) je.set(x.arrive, { von: x.arrive, bis: addD(x.arrive, x.nights), p }); }
    return [...je.values()].filter(x => x.von > heute && !neu.termine.some(t => t.von === x.von)).sort((a, b) => a.p - b.p).slice(0, 8).sort((a, b) => a.von < b.von ? -1 : 1);
  }
  /** Günstigster beobachteter Preis für Park und Termin, falls es einen gibt */
  function preis(park, t) { const a = di(t.von), b = di(t.bis); const W = winData(a, b)[park]; if (!W) return null; const v = Object.values(W.v).filter(fitV); return v.length ? Math.min(...v.map(x => x.min)) : null; }
  const meld = () => fehler ? `<p class="abf" role="alert">${esc(fehler)}</p>` : '';
  function formular() {
    const v = vorschlaege();
    return `<button type="button" class="btn" data-ab="zurueck">‹ Zurück</button><h2>Neue Abstimmung</h2>
<form id="abForm" novalidate><div class="two"><label>Name der Reise<input id="abTitel" type="text" maxlength="60" value="${esc(neu.titel)}"></label><label>Wie viele stimmen ab?<input id="abPers" type="number" min="1" max="20" inputmode="numeric" value="${esc(neu.personen)}"></label></div>
<h3>Mögliche Termine</h3><ul class="abl">${neu.termine.map((t, i) => `<li><span>${spanne(t)}</span><button type="button" class="x" data-ab="tweg" data-i="${i}" aria-label="${spanne(t)} entfernen">✕</button></li>`).join('') || '<li class="note">Noch kein Termin. Nimm einen Vorschlag oder trag selbst einen ein.</li>'}</ul>
${v.length && neu.termine.length < 12 ? `<p class="note">Mit beobachteten Preisen, antippen zum Übernehmen:</p><div class="chips abv">${v.map(x => `<button type="button" data-ab="vor" data-von="${x.von}" data-bis="${x.bis}">${WDS(x.von)} ${dd(x.von)} · ab ${eur(x.p)}</button>`).join('')}</div>` : ''}
${neu.termine.length < 12 ? `<div class="two abt"><label>Anreise<input id="abVon" type="date"></label><label>Abreise<input id="abBis" type="date"></label></div><button type="button" class="btn" data-ab="tdazu">Termin hinzufügen</button>` : ''}
${meld()}<button class="btn fill" type="submit" ${neu.termine.length ? '' : 'disabled'}>Link erstellen</button></form>`;
  }
  const balken = e => `<div class="abb">${e.gewichte.map((g, i) => ({ ...g, c: COL[i] })).sort((a, b) => b.wert - a.wert).map(g => `<div><span>${esc(g.n)}<small>${g.von === g.bis ? `alle ${g.von}` : `von ${g.von} bis ${g.bis}`}</small></span><b>${fmt(g.wert)}</b><i><u style="width:${g.wert * 10}%;background:${g.c}"></u></i></div>`).join('')}</div>`;
  function ergebnis(u) {
    const e = u.ergebnis; if (!e) return '<p class="lead">Noch keine Antwort. Schick den Link an eure Gruppe.</p>';
    const t = e.termine[0], top = e.auswahl[0], geld = preis(top.id, t);
    return `${u.fertig ? '' : '<p class="note">Zwischenstand, nur du siehst ihn. Die anderen sehen das Ergebnis, sobald alle geantwortet haben oder du beendest.</p>'}
<div class="res"><div style="color:#bfe9e7;font-weight:700">Am besten passt</div><div class="abtop">${esc(top.n)}</div><div class="rng">${spanne(t)}${geld ? ` · Haus ab ${eur(geld)}` : ''}</div>${top.gegen.length ? `<p class="note">Aber: ${esc(top.gegen.join(', '))}.</p>` : ''}${t.nein.length ? `<p class="note">Der Termin geht nicht für ${esc(t.nein.join(', '))}.</p>` : ''}<div class="startacts"><a class="btn" href="#park/${esc(top.id)}">Zum Steckbrief</a>${u.fertig ? '<button type="button" class="btn" data-ab="reaus">Reise daraus machen</button>' : ''}</div></div>
<h3>Eure gemeinsame Gewichtung</h3><p class="note">Jede Person zählt gleich viel, auch wenn jemand überall hohe Werte vergibt.</p>${balken(e)}<button type="button" class="btn" data-ab="nimm">Als Gewichtung für „${esc(cur().name)}“ übernehmen</button>
<h3>Die Parks</h3>${e.auswahl.slice(0, 8).map((p, i) => `<a class="lr" href="#park/${esc(p.id)}"><span class="n">${i + 1}</span><span class="nm">${esc(p.n)}<small>${e.namen.map((n, j) => `${esc(n)} ${fmt(p.je[j])}`).join(' · ')}</small>${p.gegen.length ? `<small class="abno">${esc(p.gegen.join(', '))}</small>` : ''}</span><span class="v">${fmt(p.note)}</span></a>`).join('')}
<h3>Die Termine</h3><ul class="abl">${e.termine.map(t => `<li><span><b>${spanne(t)}</b><small>${[t.ja.length && `passt: ${t.ja.join(', ')}`, t.zurnot.length && `zur Not: ${t.zurnot.join(', ')}`, t.nein.length && `geht nicht: ${t.nein.join(', ')}`].filter(Boolean).map(esc).join(' · ')}</small></span></li>`).join('')}</ul>`;
  }
  function einzeln(u) {
    const m = u.stimmen.filter(s => s.notiz);
    return `<button type="button" class="btn" data-ab="zurueck">‹ Alle Abstimmungen</button><h2>${esc(u.titel)}</h2><p class="lead">${u.zu ? 'Beendet. ' : ''}${u.stimmen.length} von ${Math.max(u.personen, u.stimmen.length)} haben abgestimmt.</p>
${u.zu ? '' : `<div class="startacts"><button type="button" class="btn fill" data-ab="teilen">Link verschicken</button></div><p class="note ablink">${esc(d.adresse + u.id)}</p>`}${ergebnis(u)}
${m.length ? `<h3>Nachrichten an dich</h3>${m.map(s => `<p><b>${esc(s.name)}:</b> ${esc(s.notiz)}</p>`).join('')}` : ''}
${u.stimmen.length ? `<h3>Wer hat abgestimmt?</h3><ul class="abl">${u.stimmen.map(s => `<li><span>${esc(s.name)}</span><button type="button" class="x" data-ab="streichen" data-id="${s.id}" aria-label="Stimme von ${esc(s.name)} löschen">${sicher === `s${s.id}` ? 'Wirklich?' : '✕'}</button></li>`).join('')}</ul>` : ''}${meld()}
<div class="startacts"><button type="button" class="btn" data-ab="${u.zu ? 'oeffnen' : 'schliessen'}">${u.zu ? 'Wieder öffnen' : 'Abstimmung beenden'}</button><button type="button" class="btn" data-ab="weg">${sicher === 'weg' ? 'Wirklich löschen?' : 'Löschen'}</button></div>`;
  }
  /** Reise nach der Abstimmung: Packliste und Kosten laufen auf einer Seite, die alle ohne Anmeldung öffnen */
  const rForm = () => `<button type="button" class="btn" data-ab="zurueck">‹ Zurück</button><h2>${reise.id ? 'Reise ändern' : 'Neue Reise'}</h2><p class="lead">Alle mit dem Link tragen ein, wer was mitbringt und wer was bezahlt hat. Wer wem etwas schuldet, rechnet die Seite aus.</p>
<form id="reForm" novalidate><div class="two"><label>Name der Reise<input id="reTitel" type="text" maxlength="60" value="${esc(reise.titel)}"></label><label>Park<input id="reOrt" type="text" maxlength="80" value="${esc(reise.ort)}"></label></div><div class="two"><label>Anreise<input id="reVon" type="date" value="${esc(reise.von)}"></label><label>Abreise<input id="reBis" type="date" value="${esc(reise.bis)}"></label></div>
${reise.id ? '' : `<label>Wer fährt mit?<input id="rePers" type="text" maxlength="400" placeholder="Namen mit Komma getrennt" value="${esc(reise.personen)}"></label>`}${meld()}<button class="btn fill" type="submit">${reise.id ? 'Speichern' : 'Reise anlegen'}</button>${reise.id ? `<button type="button" class="btn" data-ab="reweg">${sicher === 'reweg' ? 'Wirklich löschen? Packliste und Kosten sind dann weg.' : 'Reise löschen'}</button>` : ''}</form>`;
  const rListe = () => !R || !R.reisen.length ? '' : `<h3>Eure Reisen</h3>${R.reisen.map(x => `<div class="abz reise"><b>${esc(x.titel)}</b><small>${esc([x.ort, spanne(x)].filter(Boolean).join(', '))}</small><small>${x.dinge ? `${x.dinge} auf der Packliste${x.ohne ? `, ${x.ohne} noch ohne Namen` : ''}` : 'Packliste noch leer'} · ${x.gesamt ? `${eur(x.gesamt / 100)} ausgegeben${x.offen ? '' : ', alles ausgeglichen'}` : 'noch keine Kosten'}</small><div class="startacts"><a class="btn fill" href="${esc(R.adresse + x.id)}" target="_blank" rel="noopener">Packliste und Kosten</a><button type="button" class="btn" data-ab="reteilen" data-id="${x.id}">Link verschicken</button><button type="button" class="btn" data-ab="reauf" data-id="${x.id}">Ändern</button></div></div>`).join('')}`;
  function male() {
    if (view !== 'abstimmen') return; let h;
    const u = d && d.umfragen.find(x => x.id === offen);
    if (!imHub()) h = '<h2>Gemeinsam entscheiden</h2><p class="lead">Abstimmungen gibt es im Tom-Hub.</p>';
    else if (reise) h = rForm();
    else if (neu) h = formular();
    else if (u) h = einzeln(u);
    else h = `<h2>Gemeinsam entscheiden</h2><p class="lead">Alle sagen auf ihrem Handy, was ihnen von 1 bis 10 wichtig ist und wann sie können. Daraus entstehen eure gemeinsame Gewichtung, der passende Park und der beste Termin. Ein Zugang zum Hub ist dafür nicht nötig.</p><div class="startacts"><button type="button" class="btn fill" data-ab="neu">Neue Abstimmung</button><button type="button" class="btn" data-ab="reneu">Reise anlegen</button></div>${meld()}${fehler ? '<button type="button" class="btn" data-ab="laden">Noch einmal versuchen</button>' : ''}
${!d ? (fehler ? '' : '<p class="note">Lädt …</p>') : d.umfragen.map(x => `<button type="button" class="abz" data-ab="auf" data-id="${x.id}"><b>${esc(x.titel)}</b><small>${x.fertig ? 'Ergebnis steht' : `${x.stimmen.length} von ${x.personen} haben abgestimmt`}</small></button>`).join('')}${rListe()}`;
    box.innerHTML = h;
  }
  async function zeige() { male(); if (imHub() && !neu && !reise && !laeuft) { const a = await ruf({ aktion: 'liste' }); if (a) await ruf({ aktion: 'liste' }, 'reisen'); if (!neu && !reise) male(); } }
  const merke = () => { if (neu && $('abTitel')) { neu.titel = $('abTitel').value; neu.personen = $('abPers').value; } };
  const TUN = {
    reneu() { reise = { titel: 'Center Parcs', ort: '', von: '', bis: '', personen: '' }; fehler = ''; male(); scrollTo(0, 0); },
    reaus() { const u = d.umfragen.find(x => x.id === offen), e = u.ergebnis, t = e.termine[0]; reise = { titel: u.titel, ort: e.auswahl[0].n, von: t.von, bis: t.bis, personen: e.namen.join(', ') }; fehler = ''; male(); scrollTo(0, 0); },
    reauf(b) { const x = R.reisen.find(y => y.id === b.dataset.id); reise = { id: x.id, titel: x.titel, ort: x.ort, von: x.von, bis: x.bis }; fehler = ''; male(); scrollTo(0, 0); },
    async reweg() { if (sicher !== 'reweg') { sicher = 'reweg'; rMerke(); male(); return; } sicher = ''; if (await ruf({ aktion: 'weg', id: reise.id }, 'reisen')) reise = null; male(); },
    async reteilen(b) { const x = R.reisen.find(y => y.id === b.dataset.id), url = R.adresse + x.id; try { if (navigator.share) await navigator.share({ title: x.titel, text: `${x.titel}: Hier steht, wer was mitbringt und wer was bezahlt hat.`, url }); else { await navigator.clipboard.writeText(url); b.textContent = 'Link kopiert'; } } catch (e) { /* abgebrochen */ } },
    zurueck() { if (reise) reise = null; else if (neu) neu = null; else offen = ''; fehler = ''; zeige(); scrollTo(0, 0); }, laden: zeige,
    neu() { neu = { titel: `Center Parcs ${new Date().getFullYear()}`, personen: String(cur().pers), termine: [] }; fehler = ''; male(); scrollTo(0, 0); },
    auf(b) { offen = b.dataset.id; fehler = ''; male(); scrollTo(0, 0); },
    tweg(b) { merke(); neu.termine.splice(+b.dataset.i, 1); male(); }, vor(b) { merke(); dazu(b.dataset.von, b.dataset.bis); },
    tdazu() { merke(); const a = $('abVon').value, b = $('abBis').value; if (!a || !b) fehler = 'Wähle An- und Abreise.'; else if (a >= b) fehler = 'Die Abreise muss nach der Anreise liegen.'; else if (a <= new Date().toISOString().slice(0, 10)) fehler = 'Dieser Termin ist schon vorbei.'; else if (neu.termine.some(t => t.von === a && t.bis === b)) fehler = 'Diesen Termin gibt es schon.'; else return dazu(a, b); male(); },
    async teilen() { const u = d.umfragen.find(x => x.id === offen), url = d.adresse + u.id; try { if (navigator.share) await navigator.share({ title: u.titel, text: `${u.titel}: Sag in zwei Minuten, was dir wichtig ist und wann du kannst.`, url }); else { await navigator.clipboard.writeText(url); fehler = ''; document.querySelector('[data-ab=teilen]').textContent = 'Link kopiert'; } } catch (e) { /* abgebrochen, der Link steht darunter */ } },
    nimm() { const e = d.umfragen.find(x => x.id === offen).ergebnis; w = e.gewichte.map(g => Math.round(g.wert / 10 * 6)); cur().w = w.slice(); saveProf(); syncSliders(); renderRank(); document.querySelector('[data-ab=nimm]').textContent = 'Übernommen'; },
    async schliessen() { await ruf({ aktion: 'schliessen', id: offen }); male(); }, async oeffnen() { await ruf({ aktion: 'oeffnen', id: offen }); male(); },
    async weg() { if (sicher !== 'weg') { sicher = 'weg'; male(); return; } sicher = ''; if (await ruf({ aktion: 'weg', id: offen })) offen = ''; male(); },
    async streichen(b) { const k = `s${b.dataset.id}`; if (sicher !== k) { sicher = k; male(); return; } sicher = ''; await ruf({ aktion: 'streichen', stimme: +b.dataset.id }); male(); }
  };
  const rMerke = () => { if (reise && $('reTitel')) Object.assign(reise, { titel: $('reTitel').value, ort: $('reOrt').value, von: $('reVon').value, bis: $('reBis').value }, $('rePers') && { personen: $('rePers').value }); };
  function dazu(von, bis) { neu.termine.push({ von, bis }); neu.termine.sort((a, b) => a.von < b.von ? -1 : 1); fehler = ''; male(); }
  box.addEventListener('click', e => { const b = e.target.closest('[data-ab]'); if (!b || laeuft) return; if (!['weg', 'streichen', 'reweg'].includes(b.dataset.ab)) sicher = ''; TUN[b.dataset.ab](b); });
  box.addEventListener('submit', async e => {
    e.preventDefault(); if (laeuft) return;
    if (reise) { rMerke(); const o = await ruf({ aktion: reise.id ? 'aendern' : 'anlegen', ...reise, personen: (reise.personen || '').split(',').map(x => x.trim()).filter(Boolean) }, 'reisen'); if (o) { reise = null; offen = ''; scrollTo(0, 0); } male(); return; }
    merke();
    const r = await ruf({ aktion: 'anlegen', titel: neu.titel, personen: Number(neu.personen), kriterien: K.map((n, i) => ({ n, hilfe: HILFE[i] })), auswahl: P.map(p => ({ id: p.id, n: p.n, ort: p.loc, minuten: mins(p.d), neu: !p.known, w: p.s.map(v => v ?? null) })), termine: neu.termine });
    if (r) { neu = null; offen = r.id; scrollTo(0, 0); } male();
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && view === 'abstimmen' && !neu && !reise) zeige(); });
  if (imHub()) document.querySelectorAll('[data-nurhub]').forEach(x => x.hidden = false);
  zeigeAb = zeige;
})();

route(); renderRank(); calc(); loadPrices();
}
