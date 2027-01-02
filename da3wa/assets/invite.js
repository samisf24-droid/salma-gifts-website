/* Salma Gifts digital invitation — renders window.INV into the page */
(() => {
const D = window.INV || {};
const L = D.lang === 'en' ? 'en' : 'ar';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nl = s => esc(s).replace(/\n/g, '<br>');
const arN = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const num = n => L === 'ar' ? arN(n) : String(n);
const kash = s => L === 'ar' && D.kashida === true ? s.replace(/([بتثجحخسشصضطظعغفقكلمنهي])(?=[ء-ي])(?!.*[بتثجحخسشصضطظعغفقكلمنهي](?=[ء-ي]))/, '$1ـــ') : s;

const T = {
  ar: {pre:'دعوة زفاف', hint:'اضغط على الظرف لفتح الدعوة', bism:'بسم الله الرحمن الرحيم',
    verse:'﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾',
    lead:'بقلوبٍ يملؤها الحبّ والفرح<br>نتشرّف بدعوتكم لحضور حفل زفاف',
    msgT:'رسالتنا لكم', msgS:'كلمة من القلب',
    dateT:'موعد فرحتنا', dateS:'بانتظاركم لنكتب معاً أجمل الذكريات', left:'باقي على فرحتنا', done:'اليوم يوم فرحتنا ✨',
    units:['يوم','ساعة','دقيقة','ثانية'], cal:'أضف الموعد لتقويمك',
    venT:'نلتقي هنا', venS:'مكان الفرح', map:'موقع الحفل',
    notesT:'ملاحظات مهمة', notesS:'حتى تكتمل فرحتنا', music:'تشغيل الموسيقى',
    progT:'برنامج الزفاف', progS:'مواعيد مهمة', rsvpT:'تأكيد الحضور', rsvpS:'يسعدنا معرفة حضوركم', rsvpB:'أكّد حضورك على واتساب', rsvpMsg:(g,b)=>`مرحباً، بأكّد حضوري لزفاف ${g} و${b} إن شاء الله 🤍`,
    kids:{sleep:'نتمنى لأطفالكم نوماً هادئاً 🤍', none:'يُرجى عدم اصطحاب الأطفال، شاكرين تفهّمكم', welcome:'أطفالكم أهلاً وسهلاً بهم، فرحتنا فرحتهم'},
    t1:'بكل محبة', t2:'وجودكم معنا يكمّل فرحتنا، ويزيد يومنا جمالاً وبهجة. شكراً لمحبتكم 🤍',
    foot:'دعوة مُهداة من',
    months:['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'],
    days:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'], dayP:'يوم ',
    time:(h,m)=>`الساعة ${arN(((h+11)%12)+1)}:${arN(String(m).padStart(2,'0'))} ${h<12?'صباحاً':'مساءً'}`},
  en: {pre:'Wedding Invitation', hint:'Tap the envelope to open', bism:'', verse:'',
    lead:'Together with their families<br>request the pleasure of your company<br>at the celebration of their marriage',
    msgT:'A Note to You', msgS:'from our hearts',
    dateT:'Save the Date', dateS:'We can’t wait to celebrate with you', left:'Counting down to our day', done:'Today is our day ✨',
    units:['Days','Hours','Minutes','Seconds'], cal:'Add to calendar',
    venT:'Where', venS:'The venue', map:'Open in Maps',
    notesT:'Kindly Note', notesS:'a few little details', music:'Play music',
    progT:'Wedding Program', progS:'important times', rsvpT:'RSVP', rsvpS:'kindly let us know', rsvpB:'Confirm on WhatsApp', rsvpMsg:(g,b)=>`Hi! I'd love to confirm my attendance at ${g} & ${b}'s wedding 🤍`,
    kids:{sleep:'Wishing your little ones a peaceful night’s sleep 🤍', none:'We kindly request an adults-only celebration', welcome:'Little ones are warmly welcome'},
    t1:'With Love', t2:'Your presence is the greatest gift. Thank you for sharing our joy 🤍',
    foot:'A gift from',
    months:['January','February','March','April','May','June','July','August','September','October','November','December'],
    days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], dayP:'',
    time:(h,m)=>`${((h+11)%12)+1}:${String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`}
}[L];

const TY = {
  ar: {wedding:['دعوة زفاف','لحضور حفل زفاف','برنامج الزفاف','زفاف'],
       katb:['دعوة عقد قران','لحضور عقد قران','برنامج الحفل','عقد قران'],
       engagement:['دعوة خطوبة','لحضور حفل خطوبة','برنامج الحفل','خطوبة'],
       henna:['دعوة حنّة','لمشاركتنا ليلة الحنّة','برنامج الحفل','حنّة']},
  en: {wedding:['Wedding Invitation','at the celebration of their marriage','Wedding Program','Wedding of'],
       katb:['Katb Kitab Invitation','at their Katb Al-Kitab','The Program','Katb Kitab of'],
       engagement:['Engagement Invitation','at the celebration of their engagement','The Program','Engagement of'],
       henna:['Henna Night Invitation','at their Henna Night','The Program','Henna Night of']}
}[L];
const TYP = TY[D.type] || TY.wedding;
T.pre = TYP[0]; T.progT = TYP[2];
T.lead = L === 'ar' ? 'بقلوبٍ يملؤها الحبّ والفرح<br>نتشرّف بدعوتكم ' + TYP[1] : 'Together with their families<br>request the pleasure of your company<br>' + TYP[1];
const EVN = L === 'ar' ? {henna:'حفلة الحنّة', youth:'سهرة الشباب', women:'حفلة النساء'} : {henna:'Henna Night', youth:"Groom's Night", women:"Ladies' Night"};
const EVS = L === 'ar' ? ['حفلات أخرى','بانتظاركم أيضاً'] : ['More Celebrations','join us for these too'];

const IC = {
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/><path d="M16 4.5v3M14.5 6h3"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.6 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5Zm0 17.1a7.7 7.7 0 0 1-3.9-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.6Zm4.2-5.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c1.6 3 1.6 6 0 9-1.6-3-1.6-6 0-9Zm0 18c-1.6-3-1.6-6 0-9 1.6 3 1.6 6 0 9ZM3 12c3-1.6 6-1.6 9 0-3 1.6-6 1.6-9 0Zm18 0c-3 1.6-6 1.6-9 0 3-1.6 6-1.6 9 0Z" opacity=".8"/></svg>'
};

document.documentElement.lang = L;
document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
document.documentElement.classList.add('js');
const TH = ['khamri', 'dhahabi'].includes(D.theme) ? D.theme : '';
if (TH) document.documentElement.classList.add('t-' + TH);
const AS = n => TH ? `/da3wa/assets/themes/${TH}/${n}.webp` : `/da3wa/assets/${n === 'envelope' ? 'envelope2' : n}.webp`;

const [y, mo, d] = (D.date || '').split('-').map(Number);
const [hh, mm] = (D.time || '').split(':').map(Number);
const hasT = !!D.time && !isNaN(hh);
const wd = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
const ini = s => (String(s || '').trim().match(/\S/) || [''])[0];
const showG = D.nameMode === 'initials' ? ini(D.groom) : (D.groom || ''), showB = D.nameMode === 'initials' ? ini(D.bride) : (D.bride || '');
const groom = esc(showG), bride = esc(showB);
const dShort = [d, mo, y].map(v => num(String(v).padStart(2,'0'))).join(L === 'ar' ? ' / ' : '.');
const flw = (cls) => `<img class="fl ${cls}" src="${AS('flowers')}" alt="" aria-hidden="true">`;

const mapHref = (name, url) => esc(url || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name || ''));
const V2 = D.venue2 || null;

/* «royal» is a separate design: same data and texts, its own page in assets/royal/ */
if (D.theme === 'royal') {
  window.INVR = {D, L, T, TYP, EVN, EVS, num, esc, nl, ini, showG, showB, y, mo, d, hh, mm, hasT, wd, mapHref, V2, IC};
  const old = document.querySelector('link[href*="/invite.css"]'), css = document.createElement('link'), js = document.createElement('script');
  document.documentElement.style.background = '#3e0e17'; document.body.style.visibility = 'hidden';
  css.rel = 'stylesheet'; css.href = '/da3wa/assets/royal/royal.css?v=1'; js.src = '/da3wa/assets/royal/royal.js?v=1';
  css.onload = () => { if (old) old.disabled = true; document.body.style.visibility = ''; document.body.append(js); };
  document.head.append(css); return;
}
let h = `
<div id="cover">
  <p class="pre">${T.pre}</p>
  <button class="envbtn" id="open" aria-label="${T.hint}"><img src="${AS('envelope')}" alt="" width="1024" height="1024">
    ${D.envNames === false ? '' : `<span class="on-names">${groom} &amp; ${bride}</span><span class="on-date">${dShort}</span>
    <span class="on-seal" aria-hidden="true">${esc(ini(D.groom))}${L==='ar'?' ':'&amp;'}${esc(ini(D.bride))}</span>`}</button>
  <span class="hint">${T.hint}</span>
</div>
<main>
<section class="hero">${flw('tr')}${flw('bl')}<div class="wrap">
  ${L === 'ar' && D.bism !== false ? `<p class="bism rv">${T.bism}</p>` : ''}
  ${L === 'ar' && D.verse !== false ? `<p class="verse rv">${T.verse}</p>` : ''}
  ${D.families ? `<p class="fam rv">${nl(D.families)}</p>` : ''}
  <p class="lead rv">${T.lead}</p>
  <h1 class="names rv">${esc(kash(showG))}<span class="amp">&amp;</span>${esc(kash(showB))}</h1>
  ${D.groomAlt && D.brideAlt && D.nameMode !== 'initials' ? `<p class="alt rv">${esc(D.groomAlt)} &amp; ${esc(D.brideAlt)}</p>` : ''}
  <div class="divider rv" aria-hidden="true"><i></i>${IC.leaf}<i></i></div>
</div></section>`;

if (D.message) h += `
<section class="sec wrap"><h2 class="rv">${T.msgT}</h2><p class="sub rv">${T.msgS}</p>
  <div class="panel letter rv"><span class="q" aria-hidden="true">“</span><p>${nl(D.message)}</p>
  <span class="sig">${groom} &amp; ${bride}</span></div></section>`;

h += `
<section class="sec wrap"><h2 class="rv">${T.dateT}</h2><p class="sub rv">${T.dateS}</p>
  <div class="panel rv">
    <p class="bigd">${num(d)}</p><p class="mon">${T.months[mo - 1]}</p><p class="yr">${num(y)}</p>
    <div class="chips"><span class="chip">${T.dayP}${T.days[wd]}</span>${hasT ? `<span class="chip">${IC.clock}${T.time(hh, mm || 0)}</span>` : ''}</div>
    <p class="left">${T.left}</p><div class="cd" id="cd" aria-live="polite"></div>
    <p class="done" id="done" hidden>${T.done}</p>
    <div class="btns"><a class="btn ghost" id="cal" target="_blank" rel="noopener">${IC.cal}${T.cal}</a></div>
  </div></section>`;

if (D.venue) h += `
<section class="sec wrap"><h2 class="rv">${T.venT}</h2><p class="sub rv">${T.venS}</p>
  <div class="panel arch rv"><img class="pin" src="${AS('pin')}" alt="" aria-hidden="true" width="700" height="700">
    <p class="venue">${esc(D.venue)}</p>${(D.venueDetail||D.city) ? `<p class="city">${esc(D.venueDetail||D.city)}</p>` : ''}
    <div class="btns"><a class="btn solid" target="_blank" rel="noopener" href="${mapHref(D.venue, D.mapUrl)}">${IC.pin}${T.map}</a></div>
  </div>${V2 && V2.name ? `
  <div class="panel v2 rv">${V2.label ? `<span class="chip">${esc(V2.label)}</span>` : ''}<p class="venue sm">${esc(V2.name)}</p>${V2.detail ? `<p class="city">${esc(V2.detail)}</p>` : ''}
    <div class="btns"><a class="btn ghost" target="_blank" rel="noopener" href="${mapHref(V2.name, V2.mapUrl)}">${IC.pin}${T.map}</a></div></div>` : ''}</section>`;

const EV = (Array.isArray(D.events) ? D.events : []).filter(e => e && (e.date || e.venue || e.details)).sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
if (EV.length) h += `
<section class="sec wrap"><h2 class="rv">${EVS[0]}</h2><p class="sub rv">${EVS[1]}</p>
  <div class="evs">${EV.map(e => { const [ey, em, ed] = String(e.date || '').split('-').map(Number); const [eh, en] = String(e.time || '').split(':').map(Number);
    const ewd = ey ? new Date(Date.UTC(ey, em - 1, ed)).getUTCDay() : null;
    return `<div class="panel ev rv"><h3>${esc(e.title || EVN[e.type] || '')}</h3>
      <div class="chips">${ey ? `<span class="chip">${T.days[ewd]} · ${num(ed)} ${T.months[em - 1]}</span>` : ''}${!e.time || isNaN(eh) ? '' : `<span class="chip">${IC.clock}${T.time(eh, en || 0)}</span>`}</div>
      ${e.venue ? `<p class="venue sm">${esc(e.venue)}</p>` : ''}${e.venueDetail ? `<p class="city">${esc(e.venueDetail)}</p>` : ''}
      ${e.details ? `<p class="evd">${nl(e.details)}</p>` : ''}
      ${e.venue || e.mapUrl ? `<div class="btns"><a class="btn ghost" target="_blank" rel="noopener" href="${mapHref(e.venue, e.mapUrl)}">${IC.pin}${T.map}</a></div>` : ''}</div>`; }).join('')}</div></section>`;

if (Array.isArray(D.program) && D.program.length) h += `
<section class="sec wrap"><h2 class="rv">${T.progT}</h2><p class="sub rv">${T.progS}</p>
  <div class="prog panel rv">${D.program.map(p => `<div class="pi"><span class="pt">${(()=>{const [a,b]=String(p.time||'').split(':').map(Number);return !p.time||isNaN(a)?esc(p.time||''):T.time(a,b||0).replace('الساعة ','')})()}</span><span class="pd" aria-hidden="true"></span><span class="pn">${esc(p.title||'')}</span></div>`).join('')}</div></section>`;

const notes = [].concat(D.notes || [], D.note ? [D.note] : []).filter(Boolean).map(esc);
if (D.kids && T.kids[D.kids]) notes.push(T.kids[D.kids]);
if (notes.length) h += `
<section class="sec wrap"><h2 class="rv">${T.notesT}</h2>
  <ul class="nlist panel rv">${notes.map(t => `<li>${t}</li>`).join('')}</ul></section>`;

h += `
<section class="thanks">${flw('tr')}<div class="wrap"><p class="t1 rv">${T.t1}</p><p class="t2 rv">${D.closing ? nl(D.closing) : T.t2}</p></div></section>
<footer><a href="https://salmagifts.com/?utm_source=invitation&amp;utm_medium=da3wa"><span>${T.foot}</span><img src="/assets/img/logo.webp" alt="" width="22" height="22"><b>Salma Gifts</b></a></footer>
</main>`;

const TRACKS = {gymnopedie: '/da3wa/assets/music/gymnopedie.mp3', clairdelune: '/da3wa/assets/music/clairdelune.mp3'};
const track = D.music === 'none' ? null : TRACKS[D.music] || TRACKS.gymnopedie;
if (track) h += `<button class="mus" id="mus" aria-label="${T.music}" aria-pressed="false"><i></i><i></i><i></i><i></i></button><audio id="aud" src="${track}" loop preload="none"></audio>`;
if (D.noCover) h = h.replace(/<div id="cover">[\s\S]*?<\/div>\n<main>/, '<main>');
if (!D.noCover) document.body.classList.add('locked');
document.body.insertAdjacentHTML('afterbegin', h);
if (D.noCover) { document.querySelectorAll('.rv').forEach(e => e.classList.add('in')); }
if (!D.noCover && D.envNames !== false) { const n = document.querySelector('.on-names'), box = document.getElementById('open');
  const fit = () => { n.style.fontSize = ''; let s = parseFloat(getComputedStyle(n).fontSize); const max = box.clientWidth * 0.64; while (n.scrollWidth > max && s > 8) { s -= 1; n.style.fontSize = s + 'px'; } };
  fit(); if (document.fonts) document.fonts.ready.then(fit); addEventListener('resize', fit); }
const aud = document.getElementById('aud'), mus = document.getElementById('mus');
const setPlay = on => { if (!aud) return; mus.classList.toggle('on', on); mus.setAttribute('aria-pressed', on);
  if (on) { aud.volume = 0.55; const p = aud.play(); if (p) p.catch(() => mus.classList.remove('on')); } else aud.pause(); };
if (mus) mus.addEventListener('click', () => setPlay(aud.paused));

const cover = document.getElementById('cover');
if (cover) document.getElementById('open').addEventListener('click', () => {
  cover.classList.add('open'); setPlay(true);
  setTimeout(() => { document.body.classList.remove('locked'); cover.remove(); }, 1900);
  reveal();
});

// event time: Jordan is UTC+3
const startH = hasT ? hh : 0, startM = hasT ? (mm || 0) : 0;
const t0 = Date.UTC(y, mo - 1, d, startH - 3, startM);
const z = n => String(n).padStart(2, '0');
const f = ms => { const x = new Date(ms); return `${x.getUTCFullYear()}${z(x.getUTCMonth() + 1)}${z(x.getUTCDate())}T${z(x.getUTCHours())}${z(x.getUTCMinutes())}00Z`; };
const day = n => new Date(Date.UTC(y, mo - 1, d + n)).toISOString().slice(0, 10).replace(/-/g, '');
const title = TYP[3] + ' ' + showG + (L === 'ar' ? ' و' : ' & ') + showB;
document.getElementById('cal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + (hasT ? f(t0) + '/' + f(t0 + 4 * 3600e3) : day(0) + '/' + day(1)) + (D.venue ? '&location=' + encodeURIComponent(D.venue) : '');

const cd = document.getElementById('cd');
const tick = () => {
  const s = Math.max(0, Math.floor((t0 - Date.now()) / 1000));
  if (!s) { cd.hidden = true; const dn = document.getElementById('done'); dn.hidden = false; if (Date.now() > Date.UTC(y, mo - 1, d + 1, 3)) dn.textContent = L === 'ar' ? 'شكراً لكل مين شاركنا فرحتنا 🤍' : 'Thank you for celebrating with us 🤍'; document.querySelector('.left').hidden = true; return; }
  cd.innerHTML = [s / 86400 | 0, s % 86400 / 3600 | 0, s % 3600 / 60 | 0, s % 60].map((n, i) => `<div><b>${num(z(n))}</b><small>${T.units[i]}</small></div>`).join('');
};
tick(); setInterval(tick, 1000);

function reveal() {
  const els = [...document.querySelectorAll('.rv')];
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .15});
  els.forEach((e, i) => { if (e.closest('.hero')) e.style.transitionDelay = (i * .18 + .6) + 's'; io.observe(e); });
}
})();

/* open counter: one count per device per invitation (Apps Script «Opens» tab) */
(() => {
  try {
    const m = location.pathname.match(/^\/da3wa\/([a-z0-9-]{3,80})\/?$/);
    if (!m || ['form', 'preview', 'assets'].includes(m[1]) || location.hostname !== 'salmagifts.com') return;
    const slug = m[1], flag = 'sg_open_' + slug;
    if (localStorage.getItem(flag)) return;
    let vid = localStorage.getItem('sg_vid');
    if (!vid) { vid = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('sg_vid', vid); }
    const API = 'https://script.google.com/macros/s/AKfycbzS3YJL6h0cAmChBHfsN40ITQ1GnMIVRNrant01nOF6NnmnFUsCaidKDn6cgx43rtYcLw/exec';
    fetch(API + '?open=' + slug + '&d=' + vid).then(r => r.json()).then(r => { if (r && r.counted) localStorage.setItem(flag, '1'); }).catch(() => {});
  } catch (e) {}
})();
