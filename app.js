(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- boot / gate ---------- */
const boot = $('#boot'), enter = $('#enter'), gate = $('#gate');
const bootBar = $('#bootBar'), bootPct = $('#bootPct');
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
  if (li >= lines.length) { if (bootBar) bootBar.style.width = '100%'; if (bootPct) bootPct.textContent = '100%'; enter.classList.add('show'); return; }
  if (bootBar) bootBar.style.width = Math.round(li / lines.length * 100) + '%';
  if (bootPct) bootPct.textContent = String(Math.round(li / lines.length * 100)).padStart(2, '0') + '%';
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
const cv = $('#bg'), cx = cv.getContext('2d');
let W, H, pts = [];
const mouse = { x: -999, y: -999 };
function size() {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  const n = Math.min(90, Math.floor(W * H / 16000));
  pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: Math.random() * 1.4 + .5 }));
}
addEventListener('resize', size); size();
addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
function frame() {
  cx.clearRect(0, 0, W, H);
  for (const p of pts) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;
    cx.fillStyle = 'rgba(255,50,65,.7)';
    cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
  }
  for (let a = 0; a < pts.length; a++) {
    for (let b = a + 1; b < pts.length; b++) {
      const dx = pts[a].x - pts[b].x, dy = pts[a].y - pts[b].y, d = Math.hypot(dx, dy);
      if (d < 140) { cx.strokeStyle = `rgba(255,30,45,${.22 * (1 - d / 140)})`; cx.lineWidth = .6; cx.beginPath(); cx.moveTo(pts[a].x, pts[a].y); cx.lineTo(pts[b].x, pts[b].y); cx.stroke(); }
    }
    const dm = Math.hypot(pts[a].x - mouse.x, pts[a].y - mouse.y);
    if (dm < 170) { cx.strokeStyle = `rgba(255,70,80,${.5 * (1 - dm / 170)})`; cx.beginPath(); cx.moveTo(pts[a].x, pts[a].y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); }
  }
  if (!reduce) requestAnimationFrame(frame);
}
frame();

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
$('#burger').onclick = () => $('#nav').classList.toggle('open');
$$('#nav a').forEach(a => a.onclick = () => $('#nav').classList.remove('open'));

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
  help: () => `<span class="c">commands</span>\n  whoami     identity and role\n  projects   portfolio project list\n  repos      open GitHub repositories\n  skills     technology stack\n  contact    contact links\n  social     social profiles\n  visitor    visitor counter info\n  matrix     visual matrix simulation\n  date       current time\n  sudo hack  harmless fake access animation\n  clear      clear terminal`,
  whoami: () => `<span class="c">ROH4N</span> // coder · Telegram bot builder\nfounder of Apex Network\nlives in Python, ships on free tiers, never stops learning.`,
  projects: () => `<span class="c">~/projects</span>\n  runak-userbot   telethon userbot, 60+ plugins\n  runak-bot       group management + games\n  runak-music     web music player, 50+ sources\n  elina / roxy / ruhi   music bots\n  sneha-ai        Hinglish Groq chatbot\n  stranger-chaos  anonymous chat bot\n  nexora-ai       my own AI assistant\n  runaksta        Instagram alternative\n  runakrc         Unity racing game\n<span class="m">scroll up to ./projects for the full cards</span>`,
  skills: () => `<span class="c">stack</span>\n  python, telethon, pyrogram, aiogram\n  node, firebase, vercel, render\n  unity c#, three.js, github actions\n  llm apis (groq & more)`,
  contact: () => `<span class="c">reach me</span>\n  telegram  <a href="https://t.me/Xz_roh4n" target="_blank">@Xz_roh4n</a> / <a href="https://t.me/rohon_x04" target="_blank">@rohon_x04</a>\n  channel   <a href="https://t.me/apex2network" target="_blank">Apex Network</a>`,
  social: () => `  <a href="https://github.com/ezxrohon" target="_blank">github/ezxrohon</a>\n  <a href="https://github.com/rohon-x04" target="_blank">github/rohon-x04</a>\n  <a href="https://youtube.com/@rohon_zc" target="_blank">youtube/@rohon_zc</a>\n  <a href="https://www.instagram.com/rohon_x4_" target="_blank">instagram/@rohon_x4_</a>\n  <a href="https://www.instagram.com/roh4n_editz" target="_blank">instagram/@roh4n_editz</a>`,
  date: () => new Date().toString(),
  repos: () => `GitHub accounts\n  <a href="https://github.com/rohon-x04?tab=repositories" target="_blank" rel="noopener">github.com/rohon-x04</a>\n  <a href="https://github.com/ezxrohon?tab=repositories" target="_blank" rel="noopener">github.com/ezxrohon</a>`,
  visitor: () => `Visitor counter is supplied by Visitor Badge.\nThe displayed figure is a page-view count, not a verified unique-person count.`,
  matrix: () => `MATRIX SIMULATION\n${Array.from({length:5},()=>Array.from({length:24},()=>Math.random()>.5?'1':'0').join('')).join('\n')}\n<span class="m">visual effect only — no system access is performed</span>`,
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
  const safeQ = q.replace(/[&<>\"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[ch]));
  print(`<span class="c">guest@roh4n:~$</span> ${safeQ}`);
  hist.push(q); hp = hist.length;
  const k = q.toLowerCase();
  let r;
  if (k === 'sudo hack' || k === 'hack') r = hack();
  else if (k.startsWith('sudo')) r = 'guest is not in the sudoers file. This incident will be reported.';
  else if (C[k]) r = C[k]();
  else if (k === 'rm -rf /') r = 'nice try.';
  else r = `command not found: ${safeQ}  (type <span class="c">help</span>)`;
  if (r) print(r);
}
print('<span class="c">ROH4N-OS v1.0</span>  type <span class="c">help</span> to begin.');
inp.addEventListener('keydown', e => {
  if (e.key === 'Enter') { run(inp.value); inp.value = ''; }
  else if (e.key === 'ArrowUp') { if (hp > 0) inp.value = hist[--hp]; e.preventDefault(); }
  else if (e.key === 'ArrowDown') { inp.value = hp < hist.length - 1 ? hist[++hp] : (hp = hist.length, ''); e.preventDefault(); }
  else if (e.key === 'Tab') { e.preventDefault(); const cmds = ['help','whoami','projects','repos','skills','contact','social','visitor','matrix','date','sudo hack','clear']; const match = cmds.find(x => x.startsWith(inp.value.toLowerCase())); if (match) inp.value = match; }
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



/* ---------- live GitHub showcase: public repos from both accounts ---------- */
const ghGrid = $('#ghGrid'), ghStatus = $('#ghStatus'), ghSearch = $('#ghSearch'), ghOwner = $('#ghOwner');
const GH_USERS = ['rohon-x04', 'ezxrohon'];
let GH_REPOS = [];
const GH_CACHE_KEY = 'roh4n_public_repos_v1';
const GH_CACHE_TTL = 10 * 60 * 1000;
function ghStatusText(message, error = false) {
  ghStatus.textContent = message;
  ghStatus.classList.toggle('error', error);
}
function ghCard(repo) {
  const card = el('article', 'gh-card');
  const top = el('div', 'gh-card-top');
  top.appendChild(el('span', 'gh-owner', repo.owner.login.toUpperCase()));
  top.appendChild(el('span', 'st', repo.private ? 'PRIVATE' : 'PUBLIC'));
  const title = el('h3', '', repo.name);
  const desc = el('p', '', repo.description || 'No repository description provided.');
  const meta = el('div', 'gh-meta');
  const stars = el('span', '', '★ ' + repo.stargazers_count);
  const forks = el('span', '', '⑂ ' + repo.forks_count);
  const lang = el('span');
  const dot = el('i', 'gh-lang');
  lang.append(dot, document.createTextNode(repo.language || 'Other'));
  meta.append(stars, forks, lang);
  const link = el('a', 'gh-link', 'OPEN REPOSITORY ↗');
  link.href = repo.html_url; link.target = '_blank'; link.rel = 'noopener noreferrer';
  card.append(top, title, desc, meta, link);
  return card;
}
function renderGitHub() {
  if (!ghGrid) return;
  const owner = ghOwner.value;
  const term = ghSearch.value.trim().toLowerCase();
  const filtered = GH_REPOS.filter(r => (owner === 'all' || r.owner.login.toLowerCase() === owner) &&
    (r.name.toLowerCase().includes(term) || (r.description || '').toLowerCase().includes(term) || (r.language || '').toLowerCase().includes(term)));
  ghGrid.textContent = '';
  if (!filtered.length) { ghGrid.appendChild(el('div', 'gh-empty', GH_REPOS.length ? 'No repositories match this search.' : 'No public repositories were returned.')); return; }
  const frag = document.createDocumentFragment();
  filtered.forEach(r => frag.appendChild(ghCard(r)));
  ghGrid.appendChild(frag);
  ghStatusText(`${filtered.length} public repositories shown · ${new Set(GH_REPOS.map(r => r.owner.login)).size} GitHub accounts · sorted by recent update`);
}
async function fetchGitHubRepos(force = false) {
  if (!ghGrid) return;
  if (!force) {
    try {
      const cached = JSON.parse(localStorage.getItem(GH_CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.savedAt < GH_CACHE_TTL && Array.isArray(cached.repos)) {
        GH_REPOS = cached.repos; renderGitHub(); return;
      }
    } catch { /* ignore invalid browser cache */ }
  }
  ghStatusText('Fetching public repositories from GitHub…');
  ghGrid.textContent = '';
  try {
    const results = await Promise.all(GH_USERS.map(async user => {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?type=public&sort=updated&per_page=100`, {
        headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store'
      });
      if (!response.ok) throw new Error(`${user}: GitHub API returned ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error(`${user}: unexpected GitHub API response`);
      return data.map(r => ({
        id: r.id, name: r.name, description: r.description, html_url: r.html_url,
        stargazers_count: r.stargazers_count, forks_count: r.forks_count,
        language: r.language, updated_at: r.updated_at, owner: { login: r.owner.login }, private: r.private
      }));
    }));
    GH_REPOS = results.flat().sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos: GH_REPOS }));
    renderGitHub();
  } catch (err) {
    ghStatusText('Could not reach GitHub right now. Check your connection or try refresh. Existing project cards are unchanged.', true);
    ghGrid.appendChild(el('div', 'gh-empty', err.message || 'GitHub API unavailable.'));
  }
}
if (ghGrid) {
  ghSearch.addEventListener('input', renderGitHub);
  ghOwner.addEventListener('change', renderGitHub);
  $('#ghRefresh').addEventListener('click', () => fetchGitHubRepos(true));
  fetchGitHubRepos();
}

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
// section headings: mark .sh as revealed (for the line draw)
$$('.sh').forEach(h => { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { h.classList.add('in'); o.disconnect(); } }, { threshold: .5 }); o.observe(h); });

})();
