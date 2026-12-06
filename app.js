const D = PORTFOLIO_DATA, P = D.person;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T = s => esc(s).replace(/\[[^\]]*\]/g, m => `<span class="ph">${m}</span>`);
const real = u => /^https?:\/\//.test(u || '') && !/[\[\]]/.test(u);

function px(map, pal, label) {
  const h = map.length, w = map[0].length; let r = '';
  map.forEach((row, y) => { for (let x = 0; x < w; x++) { const c = row[x]; if (c !== '.' && pal[c]) r += `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${pal[c]}"/>`; } });
  return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${r}</svg>`;
}
const IC = {
  mail: ["########","##....##","#.#..#.#","#..##..#","#......#","########"],
  phone: ["..####..","..#..#..","..#..#..","..#..#..","..#..#..","..####..","..#..#..","..####.."],
  web: [".######.","#..##..#","#.####.#","########","#.####.#","#..##..#",".######."],
  dl: ["...##...","...##...","...##...","#..##..#",".######.","..####..","...##...","########"],
  eye: ["..####..",".#....#.","#..##..#",".#....#.","..####.."],
  x: ["#.....#",".#...#.","..#.#..","...#...","..#.#..",".#...#.","#.....#"],
  l: ["...#","..##",".###","####",".###","..##","...#"],
  r: ["#...","##..","###.","####","###.","##..","#..."]
};
const ic = n => px(IC[n], {'#': 'currentColor'}).replace('<svg', '<svg class="ic"');

// pixel art
const AV = [".....oooooo.....","...ooHHHHHHoo...","..oHHHHHHHHHHo..",".oHHHHHhhHHHHHo.",".oHHHkkkkkkHHHo.",".oHHkkkkkkkkHHo.",".oHHkekkkkekHHo.",".oHHkbkkkkbkHHo.",".oHHkkkmmkkkHHo.",".oHHHkkkkkkHHHo.","oHHHHHkkkkHHHHHo","oHHHHHHHHHHHHHHo","oHHHHHHhhHHHHHHo","oHHssHHHHHHssHHo",".oTTTTTTTTTTTTo.",".oTTtTTTTTTtTTo.",".okTTTTTTTTTTko.",".oTTTTTTTTTTTTo.","..oTTTTTTTTTTo..","...oooooooooo..."];
const AVP = {o:'#1b1033',H:'#4fc3a8',h:'#8ee6cf',s:'#2f8f7e',k:'#f4c9a0',e:'#1b1033',b:'#f08a8a',m:'#c4575a',T:'#f27fa5',t:'#c9587f'};
const PAL = {o:'#0b1630',B:'#d9622f',W:'#fff4dc',n:'#234b78',y:'#ffd34d',M:'#2fa37a',R:'#e0457b',b:'#4aa3df',f:'#ff7a45'};
const ART = {
  skills: [".........oo.",".........Wo.",".....oo..Wo.",".....Wo..Wo.",".oo..Wo..Wo.",".Wo..Wo..Wo.",".Wo..Wo..Wo.","oooooooooooo"],
  experience: ["....oooo....","....o..o....",".oooooooooo.",".oBBBBBBBBo.",".oBBBWWBBBo.",".oBBBBBBBBo.",".oBBBBBBBBo.",".oooooooooo."],
  education: [".....yy.....","...onnnno...","..onnnnnno..",".onnnnnnnno.","oooooooooooo","..on....no..","..onnnnnno..","...oooooo..."],
  certification: ["...oooooo...","..oMMMMMMo..",".oMMMyyMMMo.",".oMMyyyyMMo.",".oMMMyyMMMo.","..oMMMMMMo..","...oooooo...","...oR..Ro...","...oR..Ro..."],
  projects: [".....oo.....","....oWWo....","...oWWWWo...","...oWbbWo...","...oWbbWo...","...oWWWWo...","..oRoWWoRo..","..oR.oo.Ro..",".....ff....."]
};
const STAR = ["...y...","..yyy..","yyyyyyy",".yyyyy.","..yyy..",".yy.yy.","yy...yy"];
const CARDS = [
  {k:'about', t:'ABOUT', r:'LEGENDARY', c:'#ff7a45'},
  {k:'skills', t:'SKILLS', r:'RARE', c:'#c9b8ff'},
  {k:'experience', t:'EXPERIENCE', r:'EPIC', c:'#ffd34d'},
  {k:'education', t:'EDUCATION', r:'RARE', c:'#7bd9a8'},
  {k:'certification', t:'CERTIFICATION', r:'RARE', c:'#ff9cc2'},
  {k:'projects', t:'PROJECTS', r:'EPIC', c:'#7cc7ff'}
];
const photo = () => (P.photo && !/[\[\]]/.test(P.photo)) ? P.photo : '';
const face = () => photo() ? `<img src="${esc(photo())}" alt="${esc(P.name)}">` : px(AV, AVP, 'Pixel art character wearing a hijab');

// highlights (manual, else derived from details)
const DER = {
  about: d => [P.role, P.location].concat(d.details || []),
  skills: d => d.items,
  experience: d => d.items.map(i => `${i.role} at ${i.company}`),
  education: d => d.items.map(i => `${i.degree}, ${i.school}`),
  certification: d => d.items.map(i => `${i.name} (${i.issuer})`),
  projects: d => d.items.map(i => i.name)
};
const hl = k => { const d = D[k]; return (d.highlights && d.highlights.length ? d.highlights : DER[k](d)).slice(0, 3); };

// contact + links
const lnk = (l, u) => real(u) ? `<a class="btn sm alt" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${ic('web')}${l}</a>` : `<span class="btn sm off" aria-disabled="true"><span class="ph">${l}</span></span>`;
const FORM_OK = () => /^https:\/\/formspree\.io\/f\/\w+$/.test((D.contact || {}).formEndpoint || '');
const contactHTML = () => `<form class="cform" id="cform" novalidate>
  <h2 class="ch">SEND ME A MESSAGE</h2>
  <div class="frow">
    <label>NAME<input name="name" type="text" maxlength="80" autocomplete="name" required></label>
    <label>YOUR EMAIL<input name="email" type="email" maxlength="120" autocomplete="email" required></label>
  </div>
  <label>MESSAGE<textarea name="message" rows="3" maxlength="2000" required></textarea></label>
  <input name="_gotcha" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
  <button class="btn" type="submit" id="csend">${ic('mail')}SEND</button>
</form>`;

// details for inspection mode
const lis = a => `<ul>${(a || []).map(x => `<li>${T(x)}</li>`).join('')}</ul>`;
const DET = {
  about: d => `<p>${T(d.summary)}</p>${lis(d.details)}`,
  skills: d => `<p>${T(d.summary)}</p><ul class="chips">${d.items.map(s => `<li>${T(s)}</li>`).join('')}</ul>`,
  experience: d => `<p>${T(d.summary)}</p>` + d.items.map(i => `<article class="it"><h4>${T(i.role)} at ${T(i.company)}</h4><p class="meta">${T(i.period)}</p>${lis(i.points)}</article>`).join(''),
  education: d => `<p>${T(d.summary)}</p>` + d.items.map(i => `<article class="it"><h4>${T(i.degree)}</h4><p class="meta">${T(i.school)}, ${T(i.period)}</p><p>${T(i.activities)}</p></article>`).join(''),
  certification: d => `<p>${T(d.summary)}</p>` + d.items.map(i => `<article class="it"><h4>${T(i.name)}</h4><p class="meta">${T(i.issuer)}, ${T(i.year)}</p></article>`).join(''),
  projects: d => `<p>${T(d.summary)}</p>` + d.items.map(i => `<article class="it"><h4>${T(i.name)}</h4><ul class="chips">${(i.tech || []).map(t => `<li>${T(t)}</li>`).join('')}</ul><p>${T(i.desc)}</p>${real(i.link) ? `<a class="btn sm" href="${esc(i.link)}" target="_blank" rel="noopener noreferrer">${ic('web')}VIEW PROJECT</a>` : `<span class="ph">${esc(i.link)}</span>`}</article>`).join('')
};

// ===================== BUILD =====================
function build() {
  const ok = !/[\[\]]/.test(P.name + P.role);
  if (P.title) document.title = P.title; else if (ok) document.title = `${P.name} | ${P.role}`;
  $('#logo').innerHTML = T(P.name);
  $('#name').innerHTML = T(P.name); $('#role').innerHTML = T(P.role); $('#intro').innerHTML = T(P.intro);
  const ha = $('#heroAvatar'); if (ha) ha.innerHTML = face();
  $('#cv').innerHTML = ic('dl') + 'DOWNLOAD CV';
  if (P.cv && !/[\[\]]/.test(P.cv)) $('#cv').href = P.cv;
  $('#contactBox').innerHTML = contactHTML();
  $('#loc').innerHTML = T(P.location); $('#loc').hidden = !P.location;
  const ext = [['GitHub', D.links.github], ['LinkedIn', D.links.linkedin], ['Portfolio', D.links.portfolio]].filter(([, u]) => real(u));
  $('#navExt').innerHTML = ext.length ? '<span class="sep" aria-hidden="true">|</span>' + ext.map(([l, u]) => `<a class="ext" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${l}</a>`).join('') : '';
  $('#caps').innerHTML = [[11,19],[16,21],[22,19],[28,21],[33,17],[14,13],[20,14],[26,12],[31,12]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="4" height="2" fill="${CARDS[i % CARDS.length].c}"/><rect x="${x}" y="${y + 2}" width="4" height="2" fill="#fff4dc"/>`).join('');
  $('#dx').innerHTML = ic('x'); $('#dp').innerHTML = ic('l') + 'PREV'; $('#dnx').innerHTML = 'NEXT' + ic('r').replace('class="ic"', 'class="ic" style="margin:0 0 0 .5em"');
  $('#deck').innerHTML = CARDS.map((c, i) => {
    const d = D[c.k];
    return `<article class="card" style="--c:${c.c}" aria-label="${c.t} card"><div class="flip">
      <div class="face back" aria-hidden="true">${px(STAR, {y: '#ffd34d'})}<span>CARD ${i + 1}</span></div>
      <div class="face front" inert>
        <div class="ch"><span>No. ${i + 1}/${CARDS.length}</span><span class="badge">${c.r}</span></div>
        <div class="art">${c.k === 'about' ? face() : px(ART[c.k], PAL)}</div>
        <h3 class="ct">${c.t}</h3>
        <p class="stx">${T(d.summary)}</p>
        <ul class="hl">${hl(c.k).map(h => `<li>${T(h)}</li>`).join('')}</ul>
        <button class="btn sm insp" type="button" data-open="${i}">${ic('eye')}INSPECT</button>
      </div></div></article>`;
  }).join('');
}
build();

// ===================== TOAST + COPY =====================
let tt;
function toast(m) {
  const t = $('#toast'); t.textContent = m;
  try { t.showPopover(); } catch (e) {}
  t.classList.add('on'); clearTimeout(tt);
  tt = setTimeout(() => { t.classList.remove('on'); try { t.hidePopover(); } catch (e) {} }, 1900);
}
async function copy(v, msg) {
  try { await navigator.clipboard.writeText(v); }
  catch (e) { const a = document.createElement('textarea'); a.value = v; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (_) {} a.remove(); }
  toast(msg);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-copy]');
  if (b) { const k = b.dataset.copy; copy(atob(P[k]), k === 'email' ? 'EMAIL COPIED!' : 'PHONE NUMBER COPIED!'); }
  const o = e.target.closest('[data-open]');
  if (o) { show(+o.dataset.open); dlg.showModal(); }
});
$('#cv').addEventListener('click', e => { if (!P.cv || /[\[\]]/.test(P.cv)) { e.preventDefault(); toast('ADD YOUR CV PATH FIRST'); } });

// ===================== GACHA =====================
let revealed = false, busy = false;
const upd = () => { $('#replay').disabled = !revealed || busy; };
function setUp(on, step) {
  $$('.card').forEach((c, i) => {
    c.querySelector('.flip').style.transitionDelay = (reduce ? 0 : i * (step || 120)) + 'ms';
    c.classList.toggle('up', on);
    c.querySelector('.front').inert = !on;
  });
}
function toGacha() {
  const el = $('#gacha');
  if (reduce || Math.abs(el.getBoundingClientRect().top) < 8) { el.scrollIntoView({behavior: 'auto'}); return Promise.resolve(); }
  el.scrollIntoView({behavior: 'smooth', block: 'start'});
  return Promise.race([new Promise(r => addEventListener('scrollend', r, {once: true})), wait(1100)]);
}
async function play() {
  if (busy || revealed) return;
  busy = true; upd();
  if (reduce) { $('#gacha').classList.add('open'); $('#deckwrap').hidden = false; setUp(true); revealed = true; busy = false; upd(); return; }
  const m = $('#machine'), cap = $('.cap'), t = $('.cap .t'), b = $('.cap .b');
  t.style.background = CARDS[Math.floor(Math.random() * CARDS.length)].c;
  m.classList.add('shake');
  $('#knob').animate([{transform: 'rotate(0)'}, {transform: 'rotate(540deg)'}], {duration: 800, easing: 'ease-in-out'});
  await wait(850); m.classList.remove('shake');
  const k = m.offsetWidth / 240;
  cap.style.opacity = 1;
  await cap.animate([
    {transform: 'translateY(0)', offset: 0, easing: 'ease-in'},
    {transform: 'translateY(' + 70 * k + 'px)', offset: .6, easing: 'ease-out'},
    {transform: 'translateY(' + 56 * k + 'px)', offset: .8, easing: 'ease-in'},
    {transform: 'translateY(' + 70 * k + 'px)', offset: 1}
  ], {duration: 700, fill: 'forwards'}).finished;
  const r = cap.getBoundingClientRect();
  t.animate([{transform: 'translateY(0)', opacity: 1}, {transform: 'translateY(' + -34 * k + 'px) rotate(-24deg)', opacity: 0}], {duration: 420, fill: 'forwards'});
  b.animate([{transform: 'translateY(0)', opacity: 1}, {transform: 'translateY(' + 24 * k + 'px) rotate(18deg)', opacity: 0}], {duration: 420, fill: 'forwards'});
  $('.burst').animate([{opacity: .9, transform: 'scale(.5)'}, {opacity: 0, transform: 'scale(7)'}], {duration: 420});
  if (window.confetti) confetti({particleCount: 80, spread: 85, startVelocity: 32, origin: {x: (r.left + r.width / 2) / innerWidth, y: (r.top + 20) / innerHeight}, colors: CARDS.map(c => c.c).concat('#fff4dc'), shapes: ['square'], scalar: 1.1, ticks: 120});
  await wait(280);
  $('#gacha').classList.add('open');
  $('#deckwrap').hidden = false;
  $$('.card').forEach((c, i) => c.animate([{opacity: 0, transform: 'translateY(-70px) scale(.5)'}, {opacity: 1, transform: 'none'}], {duration: 380, delay: i * 90, easing: 'ease-out', fill: 'backwards'}));
  $('#deckwrap').scrollIntoView({behavior: 'smooth', block: 'nearest'});
  await wait(380 + (CARDS.length - 1) * 90 + 250);
  setUp(true);
  await wait(1000);
  $$('.cap, .cap i').forEach(e => e.getAnimations().forEach(a => a.cancel()));
  cap.style.opacity = 0;
  revealed = true; busy = false; upd();
}
$('#machine').addEventListener('click', play);
$('#viewBtn').addEventListener('click', async () => { await toGacha(); if (!revealed) play(); });
$('#replay').addEventListener('click', async () => {
  if (busy || !revealed) return;
  busy = true; upd(); setUp(false, 60);
  await wait(reduce ? 0 : 900);
  await toGacha();
  $('#deckwrap').hidden = true; $('#gacha').classList.remove('open');
  revealed = false; busy = false; play();
});

// ===================== INSPECT MODAL =====================
const dlg = $('#dlg'); let cur = 0;
function show(i) {
  cur = (i + CARDS.length) % CARDS.length; const c = CARDS[cur];
  dlg.style.setProperty('--c', c.c);
  $('#dn').textContent = `No. ${cur + 1}/${CARDS.length}`; $('#dr').textContent = c.r; $('#dt').textContent = c.t;
  $('#db').innerHTML = (c.k === 'about' ? `<div class="mav">${face()}</div>` : '') + DET[c.k](D[c.k]);
  $('#dc').textContent = `${cur + 1} / ${CARDS.length}`; $('#mw').scrollTop = 0;
}
$('#dx').onclick = () => dlg.close();
$('#dp').onclick = () => show(cur - 1);
$('#dnx').onclick = () => show(cur + 1);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });

// ===================== NIGHT SKY =====================
(function () {
  const cv = $('#sky'), g = cv.getContext('2d'), S = 4, rnd = n => Math.random() * n;
  let W, H, stars, clouds, shoot = null, last = 0;
  function init() {
    W = cv.width = Math.ceil(innerWidth / S); H = cv.height = Math.ceil(innerHeight / S);
    stars = Array.from({length: Math.round(W * H / 85)}, () => ({x: rnd(W) | 0, y: rnd(H * .9) | 0, p: rnd(6), s: Math.random() < .1 ? 2 : 1}));
    clouds = Array.from({length: 4}, () => ({x: rnd(W), y: H * .12 + rnd(H * .55), w: 16 + rnd(18), v: .004 + rnd(.01)}));
  }
  function draw(t) {
    g.clearRect(0, 0, W, H);
    stars.forEach(s => { g.fillStyle = `rgba(255,244,214,${reduce ? .8 : .3 + .7 * Math.abs(Math.sin(t / 900 + s.p))})`; g.fillRect(s.x, s.y, s.s, s.s); });
    const mx = Math.round(W * .5), my = 26, R = 8;
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++)
      if (x * x + y * y <= R * R && (x - 4) * (x - 4) + (y + 1) * (y + 1) > R * R * .8) { g.fillStyle = (x + y) % 5 ? '#ffe9a8' : '#f5d27a'; g.fillRect(mx + x, my + y, 1, 1); }
    g.fillStyle = 'rgba(150,185,230,.16)';
    clouds.forEach(c => { const x = Math.round(c.x); g.fillRect(x, c.y, c.w, 3); g.fillRect(x + 3, c.y - 2, c.w - 8, 2); g.fillRect(x + 7, c.y - 4, c.w / 2 - 4, 2); });
    if (shoot) { for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(255,244,214,${1 - i / 7})`; g.fillRect(Math.round(shoot.x - i), Math.round(shoot.y - i / 2), 1, 1); } }
  }
  function tick(t) {
    if (t - last > 80) {
      last = t;
      clouds.forEach(c => { c.x += c.v * 80; if (c.x > W) c.x = -c.w; });
      if (shoot) { shoot.x += 2.4; shoot.y += 1.2; if (++shoot.n > 26) shoot = null; }
      else if (Math.random() < .012) shoot = {x: rnd(W * .6), y: rnd(H * .35), n: 0};
      draw(t);
    }
    requestAnimationFrame(tick);
  }
  init(); draw(0);
  if (!reduce) requestAnimationFrame(tick);
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { init(); draw(0); }, 200); });
})();

document.addEventListener('submit', async e => {
  if (e.target.id !== 'cform') return;
  e.preventDefault();
  const f = e.target, btn = $('#csend');
  if (!FORM_OK()) { toast('FORM NOT CONNECTED YET'); return; }
  if (!f.checkValidity()) { f.reportValidity(); return; }
  btn.disabled = true;
  try {
    const r = await fetch(D.contact.formEndpoint, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
    if (r.ok) { f.reset(); toast('MESSAGE SENT! THANK YOU'); } else toast('FAILED, TRY AGAIN LATER');
  } catch (_) { toast('NETWORK ERROR, TRY AGAIN'); }
  btn.disabled = false;
});
