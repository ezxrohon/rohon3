(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- boot / gate ---------- */
const boot = $('#boot'), enter = $('#enter'), gate = $('#gate');
const lines = [
  ['$ ssh guest@roh4n.dev', ''],
  ['[ .. ] establishing secure connection', 'dim'],
  ['[ ok ] handshake complete', 'ok'],
  ['[ ok ] loading modules: userbots, music, ai', 'ok'],
  ['[ !! ] firewall bypassed (just kidding)', 'dim'],
  ['[ ok ] identity: ROH4N / Apex Network', 'ok'],
  ['', ''],
  ['ACCESS GRANTED', 'ok'],
];
let li = 0;
function bootLine() {
  if (li >= lines.length) { enter.classList.add('show'); return; }
  const [t, c] = lines[li++];
  const d = document.createElement('div');
  if (c) d.className = c;
  boot.appendChild(d);
  let i = 0;
  const iv = setInterval(() => {
    d.textContent = t.slice(0, ++i);
    if (i >= t.length) { clearInterval(iv); setTimeout(bootLine, reduce ? 0 : 160); }
  }, reduce ? 0 : 14);
  if (!t) { clearInterval(iv); setTimeout(bootLine, 80); }
}
bootLine();

const bgm = $('#bgm'), snd = $('#snd');
let playing = false;
function setSnd() { snd.innerHTML = `<i class="fa-solid ${playing ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>`; }
function play() { bgm.volume = .5; bgm.play().then(() => { playing = true; setSnd(); }).catch(() => { playing = false; setSnd(); }); }
snd.onclick = () => { if (playing) { bgm.pause(); playing = false; setSnd(); } else play(); };

function openSite() {
  gate.classList.add('out');
  setTimeout(() => gate.remove(), 750);
  play();
  typeRole();
}
enter.onclick = openSite;
addEventListener('keydown', e => { if (e.key === 'Enter' && document.body.contains(gate) && enter.classList.contains('show') && document.activeElement !== $('#cmd')) openSite(); });

/* ---------- role typer ---------- */
const roles = ['Telegram Bot Developer', 'Userbot Architect', 'Music App Builder', 'Full-stack Tinkerer', 'AI Builder', 'Apex Network Founder'];
let ri = 0, ci = 0, del = false, started = false;
function typeRole() {
  if (started) return; started = true;
  const el = $('#role');
  (function tick() {
    const w = roles[ri];
    el.textContent = w.slice(0, ci);
    if (!del && ci < w.length) { ci++; setTimeout(tick, 70); }
    else if (!del) { del = true; setTimeout(tick, 1600); }
    else if (ci > 0) { ci--; setTimeout(tick, 35); }
    else { del = false; ri = (ri + 1) % roles.length; setTimeout(tick, 300); }
  })();
}

/* ---------- background: falling lines + constellation (red) ---------- */
const vl = $('#vlines');
for (let i = 0; i < 26; i++) {
  const s = document.createElement('span');
  s.style.left = Math.random() * 100 + 'vw';
  s.style.animationDuration = (Math.random() * 3 + 2.5) + 's';
  s.style.animationDelay = (-Math.random() * 6) + 's';
  s.style.opacity = Math.random() * .4 + .08;
  vl.appendChild(s);
}
const cv = $('#bg'), cx = cv.getContext('2d', { alpha: true });
let W = 0, H = 0, pts = [], raf = 0, lastFrame = 0;
const mouse = { x: -999, y: -999 };
const compact = matchMedia('(max-width: 700px)').matches || matchMedia('(pointer: coarse)').matches;
const lowMotion = reduce || matchMedia('(prefers-reduced-data: reduce)').matches;
function size() {
  const dpr = Math.min(devicePixelRatio || 1, compact ? 1 : 1.5);
  W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = lowMotion ? 0 : Math.min(compact ? 28 : 58, Math.floor(W * H / (compact ? 28000 : 21000)));
  pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32, r: Math.random() * 1.2 + .45 }));
}
function stopCanvas() { if (raf) cancelAnimationFrame(raf); raf = 0; }
function startCanvas() { if (!lowMotion && !document.hidden && !raf) raf = requestAnimationFrame(frame); }
addEventListener('resize', () => { size(); stopCanvas(); startCanvas(); }, { passive: true });
addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { mouse.x = e.clientX; mouse.y = e.clientY; } }, { passive: true });
document.addEventListener('visibilitychange', () => document.hidden ? stopCanvas() : startCanvas());
function frame(now) {
  raf = 0;
  if (document.hidden || lowMotion) return;
  // Cap background work to ~30fps; the page's foreground interactions remain smooth.
  if (now - lastFrame < 32) { raf = requestAnimationFrame(frame); return; }
  lastFrame = now;
  cx.clearRect(0, 0, W, H);
  for (const p of pts) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;
    cx.fillStyle = 'rgba(255,50,65,.7)'; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
  }
  for (let a = 0; a < pts.length; a++) {
    for (let b = a + 1; b < pts.length; b++) {
      const dx = pts[a].x - pts[b].x, dy = pts[a].y - pts[b].y, d2 = dx * dx + dy * dy;
      if (d2 < 19600) { const d = Math.sqrt(d2); cx.strokeStyle = `rgba(255,30,45,${.2 * (1 - d / 140)})`; cx.lineWidth = .6; cx.beginPath(); cx.moveTo(pts[a].x, pts[a].y); cx.lineTo(pts[b].x, pts[b].y); cx.stroke(); }
    }
    const dx = pts[a].x - mouse.x, dy = pts[a].y - mouse.y, dm2 = dx * dx + dy * dy;
    if (dm2 < 28900) { const dm = Math.sqrt(dm2); cx.strokeStyle = `rgba(255,70,80,${.4 * (1 - dm / 170)})`; cx.beginPath(); cx.moveTo(pts[a].x, pts[a].y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); }
  }
  raf = requestAnimationFrame(frame);
}
size(); startCanvas();

/* ---------- cursor ---------- */
if (matchMedia('(pointer:fine)').matches) {
  document.body.classList.add('cur');
  const d = $('#cd'), o = $('#co');
  addEventListener('pointermove', e => {
    d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px';
    o.animate({ left: e.clientX + 'px', top: e.clientY + 'px' }, { duration: 350, fill: 'forwards' });
  });
  document.addEventListener('pointerover', e => {
    const big = e.target.closest('a,button,input,.card');
    o.style.width = o.style.height = big ? '54px' : '34px';
    o.style.background = big ? 'rgba(255,30,45,.08)' : 'transparent';
  });
}

/* ---------- nav ---------- */
const burger = $('#burger'), nav = $('#nav');
burger.setAttribute('aria-expanded', 'false');
burger.setAttribute('aria-controls', 'nav');
function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
burger.onclick = () => { const open = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(open)); };
$$('#nav a').forEach(a => a.onclick = closeNav);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target) && !burger.contains(e.target)) closeNav(); });

/* ---------- reveal, counters, meters ---------- */
function count(el) {
  const n = +el.dataset.n, s = el.dataset.s || '';
  const t0 = performance.now(), D = 1400;
  (function step(t) {
    const k = Math.min(1, (t - t0) / D);
    el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + (k === 1 ? s : '');
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('[data-n]', e.target).forEach(count);
  $$('.meter i', e.target).forEach(i => i.style.width = i.dataset.w + '%');
  io.unobserve(e.target);
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------- project filters + card glow ---------- */
$$('.chip').forEach(c => c.onclick = () => {
  $$('.chip').forEach(x => x.classList.remove('on')); c.classList.add('on');
  const f = c.dataset.f;
  $$('.card').forEach(k => k.classList.toggle('hide', f !== 'all' && !k.dataset.c.split(' ').includes(f)));
});
$$('.card').forEach(k => k.addEventListener('pointermove', e => {
  const r = k.getBoundingClientRect();
  k.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  k.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));

/* ---------- interactive terminal ---------- */
const out = $('#out'), inp = $('#cmd');
const hist = []; let hp = 0;
function print(html) { out.insertAdjacentHTML('beforeend', html + '\n'); out.scrollTop = out.scrollHeight; }
const C = {
  help: () => `<span class="c">commands</span>\n  whoami     who am i\n  projects   list everything I build\n  skills     my stack\n  contact    how to reach me\n  social     all links\n  date       current time\n  sudo hack  try it\n  clear      wipe the screen`,
  whoami: () => `<span class="c">ROH4N</span> // coder · Telegram bot builder\nfounder of Apex Network\nlives in Python, ships on free tiers, never stops learning.`,
  projects: () => `<span class="c">~/projects</span>\n  runak-userbot   telethon userbot, 60+ plugins\n  runak-bot       group management + games\n  runak-music     web music player, 50+ sources\n  elina / roxy / ruhi   music bots\n  sneha-ai        Hinglish Groq chatbot\n  stranger-chaos  anonymous chat bot\n  nexora-ai       my own AI assistant\n  runaksta        Instagram alternative\n  runakrc         Unity racing game\n<span class="m">scroll up to ./projects for the full cards</span>`,
  skills: () => `<span class="c">stack</span>\n  python, telethon, pyrogram, aiogram\n  node, firebase, vercel, render\n  unity c#, three.js, github actions\n  llm apis (groq & more)`,
  contact: () => `<span class="c">reach me</span>\n  telegram  <a href="https://t.me/Xz_roh4n" target="_blank">@Xz_roh4n</a> / <a href="https://t.me/rohon_x04" target="_blank">@rohon_x04</a>\n  channel   <a href="https://t.me/apex2network" target="_blank">Apex Network</a>`,
  social: () => `  <a href="https://github.com/ezxrohon" target="_blank">github/ezxrohon</a>\n  <a href="https://github.com/rohon-x04" target="_blank">github/rohon-x04</a>\n  <a href="https://youtube.com/@rohon_zc" target="_blank">youtube/@rohon_zc</a>\n  <a href="https://www.instagram.com/rohon_x4_" target="_blank">instagram/@rohon_x4_</a>\n  <a href="https://www.instagram.com/roh4n_editz" target="_blank">instagram/@roh4n_editz</a>`,
  date: () => new Date().toString(),
  ls: () => 'runak-userbot  runak-bot  runak-music  nexora-ai  runaksta  runakrc  ...',
  clear: () => { out.innerHTML = ''; return null; },
};
function hack() {
  const steps = ['[*] scanning ports ........ done', '[*] injecting payload ..... done', '[*] bypassing firewall ... done', '[*] decrypting vault ..... done', '<span class="c">[+] ACCESS GRANTED</span>', '<span class="m">...relax. nothing was touched. this is a portfolio :)</span>'];
  steps.forEach((s, i) => setTimeout(() => print(s), 420 * (i + 1)));
  return null;
}
function run(raw) {
  const q = raw.trim(); if (!q) return;
  print(`<span class="c">guest@roh4n:~$</span> ${q.replace(/</g, '&lt;')}`);
  hist.push(q); hp = hist.length;
  const k = q.toLowerCase();
  let r;
  if (k === 'sudo hack' || k === 'hack') r = hack();
  else if (k.startsWith('sudo')) r = 'guest is not in the sudoers file. This incident will be reported.';
  else if (C[k]) r = C[k]();
  else if (k === 'rm -rf /') r = 'nice try.';
  else r = `command not found: ${q.replace(/</g, '&lt;')}  (type <span class="c">help</span>)`;
  if (r) print(r);
}
print('<span class="c">ROH4N-OS v1.0</span>  type <span class="c">help</span> to begin.');
inp.addEventListener('keydown', e => {
  if (e.key === 'Enter') { run(inp.value); inp.value = ''; }
  else if (e.key === 'ArrowUp') { if (hp > 0) inp.value = hist[--hp]; e.preventDefault(); }
  else if (e.key === 'ArrowDown') { inp.value = hp < hist.length - 1 ? hist[++hp] : (hp = hist.length, ''); e.preventDefault(); }
});
$$('[data-run]').forEach(b => b.onclick = () => run(b.dataset.run));
/* ---------- bot panel ---------- */
const FALLBACK = [
  { id: 'runak-userbot', name: 'Runak Userbot', type: 'userbot', handle: '@Runak_userbot', link: 'https://t.me/Runak_userbot', status: 'online', note: 'Telethon · 60+ plugins' },
  { id: 'runak-bot', name: 'Runak Bot', type: 'group bot', handle: '@Im_runakbot', link: 'https://t.me/Im_runakbot', status: 'online', note: 'moderation · games' },
  { id: 'elina', name: 'Elina X Music', type: 'music bot', handle: '@ELINAMUSICBOT', link: 'https://t.me/ELINAMUSICBOT', status: 'online', note: 'voice-chat music' },
];
const LBL = { online: '● ONLINE', offline: '● OFFLINE', maintenance: '◐ MAINTENANCE', check: '… CHECKING' };
let BOTS = [];
async function loadBots() {
  try { const r = await fetch('bots.json?_=' + Date.now(), { cache: 'no-store' }); BOTS = (await r.json()).bots; }
  catch { BOTS = FALLBACK; }
  BOTS.forEach(b => b.live = b.ping ? 'check' : b.status);
  renderPanel();
  await checkPings();
}
function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
function renderPanel() {
  const list = $('#pList'); list.textContent = '';
  BOTS.forEach(b => {
    const row = el('div', 'prow ' + b.live); row.style.setProperty('--rd', (BOTS.indexOf(b) * 0.07) + 's');
    row.appendChild(el('span', 'dot'));
    const n = el('div', 'pn'); n.appendChild(el('b', '', b.name));
    if (b.handle && /^https:\/\//.test(b.link || '')) { const a = el('a', '', b.handle); a.href = b.link; a.target = '_blank'; a.rel = 'noopener'; n.appendChild(a); }
    else n.appendChild(el('small', '', b.handle || 'private'));
    row.appendChild(n);
    row.appendChild(el('span', 'pt', b.type || 'bot'));
    row.appendChild(el('span', 'pnote', b.note || ''));
    if (b.live === 'online') { const ns = 'http://www.w3.org/2000/svg', sv = document.createElementNS(ns, 'svg'); sv.setAttribute('viewBox', '0 0 80 20'); sv.setAttribute('class', 'ecg'); const pl = document.createElementNS(ns, 'polyline'); pl.setAttribute('points', '0,10 15,10 20,10 24,2 29,18 34,10 50,10 54,6 58,10 80,10'); pl.style.animationDelay = (BOTS.indexOf(b) * -.3) + 's'; sv.appendChild(pl); row.appendChild(sv); }
    row.appendChild(el('span', 'pst', LBL[b.live] || LBL.offline));
    list.appendChild(row);
  });
  const on = BOTS.filter(b => b.live === 'online').length;
  $('#pOn').textContent = on; $('#pAll').textContent = BOTS.length;
  $('#pBar').style.width = (BOTS.length ? on / BOTS.length * 100 : 0) + '%';
  $$('.card[data-bot]').forEach(c => {
    const b = BOTS.find(x => x.id === c.dataset.bot), st = $('.st', c);
    if (!b || !st) return;
    st.className = 'st ' + (b.live === 'online' ? 'live' : b.live === 'maintenance' ? 'build' : 'priv');
    st.textContent = b.live === 'online' ? '● ONLINE' : b.live === 'maintenance' ? '◐ MAINTENANCE' : b.live === 'check' ? '… CHECKING' : '● OFFLINE';
  });
}
async function ping(url) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
  try { await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: c.signal }); return 'online'; }
  catch { return 'offline'; } finally { clearTimeout(t); }
}
async function checkPings() {
  await Promise.all(BOTS.filter(b => b.ping).map(async b => { b.live = await ping(b.ping); renderPanel(); }));
  $('#pTime').textContent = 'checked ' + new Date().toLocaleTimeString();
}
$('#pRef').onclick = () => { BOTS.forEach(b => { if (b.ping) b.live = 'check'; }); renderPanel(); checkPings(); };
loadBots(); setInterval(() => BOTS.some(b => b.ping) && checkPings(), 60000);

/* ---------- intro card copy ---------- */
$('#icCopy').onclick = async () => {
  const rows = $$('#icRows div').map(d => `│• ${$('span', d).textContent} : ${$('b', d).textContent}`).join('\n');
  const txt = `╭──────────────────╮\n│  *꒷꒦ ♡ 𝐈𝗻𝘁𝗿𝙤 𝐂𝙖𝗿𝐝 ♡꒦꒷*\n│╭──────꒷꒦♡꒦꒷─────\n${rows}\n│╰──────────────\n╰─────────────────╯`;
  const b = $('#icCopy');
  try { await navigator.clipboard.writeText(txt); b.textContent = '✓ copied'; } catch { b.textContent = 'copy blocked'; }
  setTimeout(() => b.textContent = '⧉ copy card', 1800);
};

/* ---------- extra animation ---------- */
// scroll progress + scrollspy
const prog = $('#prog'), links = $$('#nav a'), secs = links.map(a => $(a.getAttribute('href')));
function onScroll() {
  const h = document.documentElement;
  prog.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - innerHeight) * 100) + '%';
  let cur = 0; secs.forEach((sc, i) => { if (sc && sc.getBoundingClientRect().top < innerHeight * .4) cur = i; });
  links.forEach((a, i) => a.classList.toggle('on', i === cur));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

if (!reduce) {
  // floating code glyphs
  const gl = $('#glyphs'), G = ['{ }', '</>', '01', '0x', '&&', '#!', '>_', ';', '[]', '::', 'sudo', 'py', '404', '=>'];
  for (let i = 0; i < 16; i++) {
    const e = document.createElement('span'); e.textContent = G[i % G.length];
    e.style.left = Math.random() * 100 + 'vw'; e.style.setProperty('--s', (11 + Math.random() * 14) + 'px');
    e.style.setProperty('--d', (14 + Math.random() * 14) + 's'); e.style.setProperty('--dl', (-Math.random() * 20) + 's');
    e.style.setProperty('--r', (Math.random() * 120 - 60) + 'deg'); gl.appendChild(e);
  }
  // heading scramble
  const CH = '█▓▒░#$%&@01<>/\\';
  function scramble(h) {
    const t = h.textContent; let f = 0;
    const iv = setInterval(() => {
      h.textContent = [...t].map((c, i) => c === ' ' ? c : (i < f / 2 ? c : CH[Math.random() * CH.length | 0])).join('');
      if (++f > t.length * 2 + 2) { clearInterval(iv); h.textContent = t; }
    }, 40);
  }
  const hio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { scramble($('h2', e.target)); hio.unobserve(e.target); } }), { threshold: .6 });
  $$('.sh').forEach(h => hio.observe(h));
  // stagger card reveal
  $$('.card').forEach((c, i) => c.style.transitionDelay = ((i % 3) * 90) + 'ms');
  // 3D tilt
  $$('.id-card, .icard').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transition = 'transform .1s'; c.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    c.addEventListener('pointerleave', () => { c.style.transition = 'transform .5s'; c.style.transform = ''; });
  });
  // click burst
  addEventListener('pointerdown', e => {
    for (let i = 0; i < 9; i++) {
      const b = document.createElement('i'); b.className = 'burst';
      const a = i / 9 * 6.283, d = 26 + Math.random() * 26;
      b.style.left = e.clientX + 'px'; b.style.top = e.clientY + 'px';
      b.style.setProperty('--x', Math.cos(a) * d + 'px'); b.style.setProperty('--y', Math.sin(a) * d + 'px');
      document.body.appendChild(b); setTimeout(() => b.remove(), 650);
    }
  });
}
// compact back-to-top control; shown only after the visitor scrolls.
const topButton = $('#toTop');
if (topButton) {
  const syncTopButton = () => topButton.classList.toggle('visible', scrollY > 520);
  addEventListener('scroll', syncTopButton, { passive: true }); syncTopButton();
  topButton.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
}

// section headings: mark .sh as revealed (for the line draw)
$$('.sh').forEach(h => { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { h.classList.add('in'); o.disconnect(); } }, { threshold: .5 }); o.observe(h); });

})();
