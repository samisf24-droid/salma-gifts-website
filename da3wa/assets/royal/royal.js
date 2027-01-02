/* Royal burgundy invitation. invite.js reads the form data, puts the shared texts in window.INVR and loads this file. */
(() => {
const {D, L, T, TYP, EVN, EVS, num, esc, nl, ini, showG, showB, y, mo, d, hh, mm, hasT, wd, mapHref, V2, IC} = window.INVR;
const A = '/da3wa/assets/royal/', ar = L === 'ar', $ = i => document.getElementById(i);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const X = ar ? {hint: 'اضغط على الختم لفتح الدعوة', card: 'بكل حب ندعوكم', at: 'في رحاب', wk: ['أحد','اثن','ثلا','أرب','خمي','جمعة','سبت']}
             : {hint: 'Tap the seal to open', card: 'You are lovingly invited', at: 'at', wk: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']};
const named = D.envNames !== false, both = `${esc(showG)} &amp; ${esc(showB)}`, hr = '<i class="hr"></i>', orn = `<img class="orn r" src="${A}divider.webp" alt="">`;
const fl = c => `<img class="fl ${c}" src="${A}flowers.webp" alt="">`, fr = '<svg class="fr" aria-hidden="true"></svg>';
const size = s => s.length > 24 ? ' l' : s.length > 15 ? ' m' : '';
const map = (name, url, cls) => `<a class="btn ${cls}" target="_blank" rel="noopener" href="${mapHref(name, url)}">${T.map}${IC.pin}</a>`;
const dayLine = (Y, M, N, t) => { const w = T.days[new Date(Date.UTC(Y, M - 1, N)).getUTCDay()], [a, b] = String(t || '').split(':').map(Number), tt = t && !isNaN(a) ? T.time(a, b || 0) : '';
  return ar ? `${w} ${num(N)} ${T.months[M - 1]}${tt ? '، ' + tt : ''}` : `${w}, ${N} ${T.months[M - 1]}${tt ? ', ' + tt : ''}`; };

// ---- page ----
let h = '';
if (!D.noCover) h += `<div id="env"><div class="lin"></div>
<div id="card">${fr}<p>${X.card}</p>${named ? `<b class="fit">${esc(showG)}</b><em>&amp;</em><b class="fit">${esc(showB)}</b>${hr}<p>${dayLine(y, mo, d)}</p>` : `<b class="fit">${T.pre}</b>${hr}`}</div>
<div class="side pk"><div class="pp"></div></div><div class="side b pk"><div class="pp"></div></div>
<div class="bot pk"><div class="pp"></div><svg class="ln" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 99 46 52Q50 48.6 54 52L100 99"/></svg></div>
<div id="flap"><div class="fs"><div class="pp"></div></div><svg class="ln" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 46 54Q50 57.6 54 54L100 0"/></svg><div class="seal"><i></i></div></div>
<p id="hint">${X.hint}</p><button id="tap" aria-label="${X.hint}"></button></div>`;

h += `<canvas id="dust" aria-hidden="true"></canvas><main><section id="hero"${ar && D.bism !== false ? '' : ' class="nb"'}>
<svg id="arch" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b98542"/><stop offset=".35" stop-color="#fbe7b6"/><stop offset=".7" stop-color="#c08d49"/><stop offset="1" stop-color="#f3d79c"/></linearGradient></defs><path pathLength="1"/><path pathLength="1"/></svg>
${fl('b')}${fl('a')}${fl('d')}${fl('c')}<div class="in">
${ar && D.bism !== false ? `<p class="bs" style="--d:.5s">${T.bism}</p>` : ''}${ar && D.verse !== false ? `<p class="ay" style="--d:.9s">${T.verse}</p>` : ''}
${D.families ? `<p class="fam" style="--d:1.1s">${nl(D.families)}</p>` : ''}<p class="ld" style="--d:1.3s">${T.lead}</p>
<h1 style="--d:1.5s"><div class="w" style="--w:1.6s"><span class="foil fit">${esc(showG)}</span></div><em>&amp;</em><div class="w" style="--w:2.7s"><span class="foil fit">${esc(showB)}</span></div></h1>
${D.groomAlt && D.brideAlt && D.nameMode !== 'initials' ? `<p class="en${(D.groomAlt + D.brideAlt).length > 18 ? ' l' : ''}" dir="auto" style="--d:3.8s">${esc(ar ? D.groomAlt.toUpperCase() : D.groomAlt)} &amp; ${esc(ar ? D.brideAlt.toUpperCase() : D.brideAlt)}</p>` : ''}</div></section>`;

if (D.message) {
  const ls = String(D.message).split('\n').map(s => s.trim()).filter(Boolean), last = ls.length > 1 ? ls.pop() : '';
  h += `<section class="iv"><div class="in"><h2 class="r">${T.msgT}</h2><p class="sub r">${T.msgS}</p>
<div class="let r${String(D.message).length > 110 ? ' long' : ''}">${fr}${ls.map(l => `<p>${esc(l)}</p>`).join('')}${last ? hr + `<p>${esc(last)}</p>` : ''}<p class="who fit">${both}</p><i class="sl"></i></div></div></section>`;
}

const first = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay(), len = new Date(Date.UTC(y, mo, 0)).getUTCDate();
h += `<section id="date"><div class="in"><h2 class="foil r">${T.dateT}</h2><p class="sub r">${T.dateS}</p>${orn}
<div class="cal r"><h3>${T.months[mo - 1]} ${num(y)}</h3><div class="gr">${X.wk.map(w => `<small>${w}</small>`).join('')}${'<span></span>'.repeat(first)}${Array.from({length: len}, (_, i) => i + 1 === d
  ? `<span class="day"><svg viewBox="0 0 56 56" aria-hidden="true"><path fill="url(#gg)" d="M28 50C6 35 3 24 5 16 8 5 22 4 28 15 34 4 48 5 51 16c2 8-1 19-23 34z"/></svg>${num(d)}</span>` : `<span>${num(i + 1)}</span>`).join('')}</div></div>
<p class="when r">${dayLine(y, mo, d, D.time)}</p><div class="cd r" id="cd">${T.units.map(u => `<div><b></b><small>${u}</small></div>`).join('')}</div><p class="done" id="done" hidden></p>
<a class="btn o r" id="cal" target="_blank" rel="noopener">${T.cal}</a></div></section>`;

if (D.venue) h += `<section id="venue"><div class="in"><h2 class="foil r">${T.venT}</h2><p class="sub r">${T.venS}</p>
<div class="niche r"><small>${X.at}</small><p class="vn foil${size(D.venue)}">${esc(D.venue)}</p>${hr}${D.venueDetail || D.city ? `<p class="sub">${esc(D.venueDetail || D.city)}</p>` : ''}${map(D.venue, D.mapUrl, 'g')}</div>
${V2 && V2.name ? `<div class="pq r">${fr}${V2.label ? `<p class="dt">${esc(V2.label)}</p>` : ''}<h3 class="foil">${esc(V2.name)}</h3>${V2.detail ? `<p class="dd">${esc(V2.detail)}</p>` : ''}${map(V2.name, V2.mapUrl, 'o')}</div>` : ''}</div></section>`;

const PR = (Array.isArray(D.program) ? D.program : []).filter(p => p && p.title);
const NT = [].concat(D.notes || [], D.note ? [D.note] : []).filter(Boolean); if (D.kids && T.kids[D.kids]) NT.push(T.kids[D.kids].replace(/\s*🤍/, ''));
if (PR.length || NT.length) h += `<section class="iv"><div class="in">${PR.length ? `<h2 class="r">${T.progT}</h2><p class="sub r">${T.progS}</p>
<div class="tl">${PR.map(p => { const [a, b] = String(p.time || '').split(':').map(Number), t = !p.time || isNaN(a) ? esc(p.time || '') : T.time(a, b || 0).replace('الساعة ', ''); return `<div class="r">${t ? `<span>${t}</span>` : ''}<b class="${String(p.title).length > 18 ? 'l' : ''}">${esc(p.title)}</b></div>`; }).join('')}</div>` : ''}
${NT.length ? `<h2 class="r nh">${T.notesT}</h2><div class="nt">${NT.map(n => `<div class="r">${hr}<p class="${String(n).length > 60 ? 'l' : ''}">${nl(n)}</p></div>`).join('')}</div>` : ''}</div></section>`;

const EV = (Array.isArray(D.events) ? D.events : []).filter(e => e && (e.date || e.venue || e.details)).sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
if (EV.length) h += `<section id="evs"><div class="in"><h2 class="foil r">${EVS[0]}</h2><p class="sub r">${EVS[1]}</p>${EV.map(e => { const [a, b, c] = String(e.date || '').split('-').map(Number), [p, q] = String(e.time || '').split(':').map(Number);
  return `<div class="pq r">${fr}<h3 class="foil">${esc(e.title || EVN[e.type] || '')}</h3>${a ? `<p class="dt">${dayLine(a, b, c)}${e.time && !isNaN(p) ? '<br>' + T.time(p, q || 0) : ''}</p>` : e.time && !isNaN(p) ? `<p class="dt">${T.time(p, q || 0)}</p>` : ''}${e.venue || e.venueDetail || e.details ? hr : ''}
${e.venue ? `<p class="vn">${esc(e.venue)}</p>` : ''}${e.venueDetail ? `<p class="sub">${esc(e.venueDetail)}</p>` : ''}${e.details ? `<p class="dd">${nl(e.details)}</p>` : ''}${e.venue || e.mapUrl ? map(e.venue, e.mapUrl, 'o') : ''}</div>`; }).join('')}</div></section>`;

h += `<section id="end">${fl('c')}${fl('d')}<div class="in"><h2 class="foil r">${T.t1}</h2>${orn}<p class="r">${D.closing ? nl(D.closing) : T.t2.replace(/\s*🤍/, '')}</p></div>
<footer><a href="https://salmagifts.com/?utm_source=invitation&amp;utm_medium=da3wa"><span>${T.foot}</span><img src="/assets/img/logo.webp" alt=""><b>Salma Gifts</b></a></footer></section></main>`;
const track = D.music === 'none' ? '' : `/da3wa/assets/music/${D.music === 'clairdelune' ? 'clairdelune' : 'gymnopedie'}.mp3`;
if (track) h += `<button id="mus" aria-label="${T.music}" aria-pressed="false"><i></i><i></i><i></i><i></i></button><audio id="aud" src="${track}" loop preload="none"></audio>`;
if (!D.noCover) document.body.classList.add('lock');
document.body.insertAdjacentHTML('afterbegin', h);

// ---- drawn frames and fitted names ----
const arch = () => { const s = $('arch'), w = s.clientWidth, H = s.clientHeight, p = s.querySelectorAll('path'); s.setAttribute('viewBox', `0 0 ${w} ${H}`);
  [1, 9].forEach((o, i) => { const r = Math.min(w, 620) / 2 - o, t = o + r * .92; p[i].setAttribute('d', `M${w / 2} ${H - o}H${o}V${t}C${o} ${t - r * .55} ${w / 2 - r * .45} ${o + r * .1} ${w / 2} ${o}C${w / 2 + r * .45} ${o + r * .1} ${w - o} ${t - r * .55} ${w - o} ${t}V${H - o}H${w / 2}`); }); };
const frames = () => document.querySelectorAll('.fr').forEach(v => { const w = v.clientWidth, H = v.clientHeight; v.setAttribute('viewBox', `0 0 ${w} ${H}`);
  const sc = (o, r) => `M${o + r} ${o}H${w - o - r}A${r} ${r} 0 0 0 ${w - o} ${o + r}V${H - o - r}A${r} ${r} 0 0 0 ${w - o - r} ${H - o}H${o + r}A${r} ${r} 0 0 0 ${o} ${H - o - r}V${o + r}A${r} ${r} 0 0 0 ${o + r} ${o}Z`;
  const c = [[1, 1, 0, 0], [-1, 1, w, 0], [1, -1, 0, H], [-1, -1, w, H]].map(([a, b, x, z]) => `<g transform="translate(${x} ${z}) scale(${a} ${b})"><circle cx="17" cy="17" r="2.2" fill="#b08443" stroke="none"/><path stroke-width=".9" d="M50 31c-9 0-19 8-19 19M50 31c5 0 7 6 3 8s-7-2-5-4M31 50c0 5 6 7 8 3s-2-7-4-5M62 31c-4-4-8-4-12 0M31 62c-4-4-4-8 0-12"/></g>`).join('');
  v.innerHTML = `<path stroke-width="1.5" d="${sc(13, 20)}"/><path stroke-width=".7" d="${sc(19, 20)}"/>${c}`; });
const fit = () => { const E = [...document.querySelectorAll('.fit')]; E.forEach(e => e.style.fontSize = '');
  E.forEach(e => { let s = parseFloat(getComputedStyle(e).fontSize); while (e.scrollWidth > e.clientWidth + 1 && s > 14) e.style.fontSize = (s -= 2) + 'px'; });
  ['h1', '#card'].forEach(q => { const n = E.filter(e => e.closest(q)), m = Math.min(...n.map(e => parseFloat(getComputedStyle(e).fontSize))); n.forEach(e => e.style.fontSize = m + 'px'); }); };
const lay = () => { fit(); arch(); frames(); }; lay(); let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; lay(); } });

// ---- wax seal: the couple's initials are pressed into the gold ----
const sealOf = async () => {
  const face = ar ? '"Aref Ruqaa"' : '"Cormorant Garamond"', l1 = ini(D.groom), l2 = ini(D.bride), root = document.documentElement.style;
  if (!named || !l1 || !l2) { root.setProperty('--seal', `url(${A}seal-rose.webp)`); return; }
  try {
    const font = ar ? `700 168px ${face}` : `600 150px ${face}`, im = new Image(); im.src = A + 'seal-blank.webp';
    await Promise.all([im.decode(), document.fonts.load(font, l1 + l2)]);
    const N = 460, mk = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; }, c = mk(), t = mk(), x = c.getContext('2d'), q = t.getContext('2d');
    x.drawImage(im, 0, 0, N, N); q.font = font; q.textBaseline = 'alphabetic'; q.lineWidth = 3; q.lineJoin = 'round';
    const M = [l1, l2].map(s => { const m = q.measureText(s); return {s, l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, b: m.actualBoundingBoxDescent}; });
    const gap = 20, W = M.reduce((w, m) => w + m.l + m.r, gap), Hh = Math.max(M[0].a + M[0].b, M[1].a + M[1].b), k = Math.min(1, 176 / W, 138 / Hh);
    q.translate(N / 2, N * .485); q.scale(k, k); let px = -W / 2;
    (ar ? [M[1], M[0]] : M).forEach(m => { const by = (m.a - m.b) / 2; q.fillText(m.s, px + m.l, by); q.strokeText(m.s, px + m.l, by); px += m.l + m.r + gap; });
    const src = q.getImageData(0, 0, N, N).data, P = x.getImageData(0, 0, N, N), o = P.data; let a = new Float32Array(N * N), b = new Float32Array(N * N);
    for (let i = 0; i < a.length; i++) a[i] = src[i * 4 + 3] / 255; const hard = a.slice();
    for (let n = 0; n < 4; n++) { for (let i = N + 1; i < a.length - N - 1; i++) b[i] = (a[i] * 2 + a[i - 1] + a[i + 1] + a[i - N] + a[i + N]) / 6; [a, b] = [b, a]; }
    for (let Y = 90; Y < N - 90; Y++) for (let Xx = 90; Xx < N - 90; Xx++) { const i = Y * N + Xx, sh = a[i - 4 * N - 4]; if (a[i] < .004 && sh < .004) continue;
      const s = (a[i + 1] - a[i - 1]) + (a[i + N] - a[i - N]), f = 1 + .12 * a[i] + s * 1.15 - .45 * sh * (1 - hard[i]), g = Math.max(0, s) * 70, k2 = .46 * a[i], j = i * 4;
      o[j] = (o[j] * (1 - k2) + 246 * k2) * f + g; o[j + 1] = (o[j + 1] * (1 - k2) + 214 * k2) * f + g * .9; o[j + 2] = (o[j + 2] * (1 - k2) + 146 * k2) * f + g * .7; }
    x.putImageData(P, 0, 0); const B = await new Promise(r => c.toBlob(r)); root.setProperty('--seal', `url(${URL.createObjectURL(B)})`);
  } catch (e) { root.setProperty('--seal', `url(${A}seal-rose.webp)`); }
};
sealOf(); if (document.fonts) document.fonts.ready.then(lay);

// ---- countdown and calendar link (Jordan is UTC+3) ----
const t0 = Date.UTC(y, mo - 1, d, (hasT ? hh : 0) - 3, hasT ? mm || 0 : 0), nb = $('cd').querySelectorAll('b');
const tick = () => { const s = Math.max(0, Math.floor((t0 - Date.now()) / 1000));
  if (!s) { $('cd').hidden = true; $('done').hidden = false; $('done').textContent = (Date.now() > Date.UTC(y, mo - 1, d + 1, 3) ? (ar ? 'شكراً لكل مين شاركنا فرحتنا' : 'Thank you for celebrating with us') : T.done.replace(/\s*✨/, '')); return; }
  [s / 86400 | 0, s % 86400 / 3600 | 0, s % 3600 / 60 | 0, s % 60].forEach((n, i) => nb[i].textContent = num(String(n).padStart(2, '0'))); };
tick(); setInterval(tick, 1000);
const iso = v => new Date(v).toISOString().replace(/[-:]|\.\d+/g, ''), day = n => new Date(Date.UTC(y, mo - 1, d + n)).toISOString().slice(0, 10).replace(/-/g, '');
$('cal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(TYP[3] + ' ' + showG + (ar ? ' و' : ' & ') + showB) + '&dates=' + (hasT ? iso(t0) + '/' + iso(t0 + 4 * 3600e3) : day(0) + '/' + day(1)) + (D.venue ? '&location=' + encodeURIComponent(D.venue) : '');

// ---- motion: reveal on scroll, and animate only what is on screen ----
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), {threshold: .12});
const vis = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting)));
document.querySelectorAll('.foil,.fl,.day').forEach(e => vis.observe(e));
const aud = $('aud'), mus = $('mus'), play = on => { if (!aud) return; if (on) { aud.volume = .55; aud.play().then(() => { mus.classList.add('on'); mus.setAttribute('aria-pressed', true); }).catch(() => {}); } else { aud.pause(); mus.classList.remove('on'); mus.setAttribute('aria-pressed', false); } };
if (mus) mus.onclick = () => play(aud.paused);
const C = $('dust'), x = C.getContext('2d'), rs = () => { C.width = innerWidth; C.height = innerHeight; }; rs(); addEventListener('resize', rs);
const P = Array.from({length: 30}, () => ({x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.7, v: .00025 + Math.random() * .0006, p: Math.random() * 6}));
const draw = t => { if (!document.hidden) { x.clearRect(0, 0, C.width, C.height); x.fillStyle = '#f6d898'; for (const p of P) { p.y -= p.v; if (p.y < -.02) p.y = 1.02; x.globalAlpha = .2 + .6 * Math.abs(Math.sin(t / 1300 + p.p)); x.beginPath(); x.arc((p.x + Math.sin(t / 4000 + p.p) * .02) * C.width, p.y * C.height, p.r, 0, 7); x.fill(); } } requestAnimationFrame(draw); };
const show = () => { document.body.classList.remove('lock'); document.body.classList.add('go'); document.querySelectorAll('.r').forEach(e => io.observe(e)); if (!calm) requestAnimationFrame(draw); };
if (D.noCover) show();
else { let step = 0, tm = []; const E = $('env'), at = (ms, f) => tm.push(setTimeout(f, ms)), c = n => E.classList.add(n);
  const finish = () => { if (step > 1) return; step = 2; tm.forEach(clearTimeout); c('s4'); setTimeout(show, 350); setTimeout(() => E.remove(), 1100); };
  $('tap').onclick = () => { if (step) { if (E.classList.contains('s3')) finish(); return; } step = 1; play(true); scrollTo(0, 0); if (calm) { E.remove(); show(); return; }
    c('s1'); at(750, () => c('s2')); at(1550, () => c('s3')); at(5000, finish); }; }
})();
