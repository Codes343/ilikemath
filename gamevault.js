// ══════════════════════════════════════════════════════════════
// GameVault v2.0 — gamevault.js  (shared across all pages)
// ══════════════════════════════════════════════════════════════

// ─── GAME CATALOG ────────────────────────────────────────────
const GAMES = [
  // RACING
  {id:'polytrack',    name:'Polytrack',            cat:'racing',     emoji:'🏎️', bg:'bg-blue',   hot:true,  src:'https://yinnotayl.github.io/Polytrack/',                         tip:'WASD / Arrows to drive · R to restart'},
  {id:'slope',        name:'Slope',                cat:'racing',     emoji:'🔵', bg:'bg-teal',   hot:true,  src:'https://slope-online.github.io/',                                 tip:'← → to steer the ball · avoid red blocks'},
  {id:'hillclimb',    name:'Hill Climb Racing',    cat:'racing',     emoji:'🚗', bg:'bg-orange', hot:false, src:'https://htmlunblockedgames.github.io/hill-climb-racing/',         tip:'Tap left/right pedals · tilt to balance'},
  {id:'moto',         name:'Moto X3M',             cat:'racing',     emoji:'🏍️', bg:'bg-red',    hot:false, src:'https://htmlunblockedgames.github.io/moto-x3m/',                  tip:'↑ Gas · ↓ Brake · ← → Balance'},
  {id:'driftboss',    name:'Drift Boss',           cat:'racing',     emoji:'💨', bg:'bg-dark',   hot:false, src:'https://htmlunblockedgames.github.io/drift-boss/',                tip:'Tap to drift right · release for left'},
  // SPORTS
  {id:'retrobowl',    name:'Retro Bowl',           cat:'sports',     emoji:'🏈', bg:'bg-green',  hot:true,  src:'https://3kh0.github.io/retro-bowl/',                              tip:'Swipe to pass · Tap to run / juke'},
  {id:'retrobowlc',   name:'Retro Bowl College',   cat:'sports',     emoji:'🏟️', bg:'bg-lime',   hot:false, src:'https://retrobowlonlines.github.io/',                             tip:'Swipe to pass · Tap to run',isNew:true},
  {id:'basketball',   name:'Basketball Stars',     cat:'sports',     emoji:'🏀', bg:'bg-orange', hot:true,  src:'https://htmlunblockedgames.github.io/basketball-stars/',          tip:'WASD move · Space to shoot/steal'},
  {id:'basketrandom', name:'Basket Random',        cat:'sports',     emoji:'🎯', bg:'bg-yellow', hot:true,  src:'https://htmlunblockedgames.github.io/basket-random/',             tip:'W = P1 jump · ↑ = P2 jump',isNew:true},
  // PLATFORMER
  {id:'ovo',          name:'OvO',                  cat:'platformer', emoji:'🤸', bg:'bg-dark',   hot:true,  src:'https://ovo-gamex.github.io/',                                    tip:'← → Move · Space/↑ Jump · ↓ Slide · Shift Dash'},
  {id:'ovo2',         name:'OvO 2',                cat:'platformer', emoji:'🤸', bg:'bg-purple', hot:true,  src:'https://ovo-gamex.github.io/',                                    tip:'← → Move · Space/↑ Jump · ↓ Slide',isNew:true},
  {id:'whg',          name:"World's Hardest Game", cat:'platformer', emoji:'🟥', bg:'bg-red',    hot:true,  src:'https://tgcofficial.github.io/flash-games/worlds-hardest-game/', tip:'Arrows to move · collect coins · don\'t touch blue'},
  {id:'justfall',     name:'JustFall.lol',         cat:'platformer', emoji:'🫘', bg:'bg-blue',   hot:true,  src:'https://just-fall-online.github.io/',                             tip:'← → to move · survive the fall!',isNew:true},
  {id:'buildcrush',   name:'Build and Crush',      cat:'platformer', emoji:'🏗️', bg:'bg-orange', hot:false, src:'https://htmlunblockedgames.github.io/build-and-crush/',           tip:'Build phase then crush others!'},
  {id:'geometrydash', name:'Geometry Dash',        cat:'platformer', emoji:'🔷', bg:'bg-navy',   hot:false, src:'https://htmlunblockedgames.github.io/geometry-dash/',             tip:'Tap / Space to jump · match the rhythm'},
  {id:'doodlejump',   name:'Doodle Jump',          cat:'platformer', emoji:'🐸', bg:'bg-lime',   hot:false, src:'https://htmlunblockedgames.github.io/doodle-jump/',               tip:'Tilt / ← → to aim · shoot monsters'},
  // SIM
  {id:'bitlife',      name:'BitLife Simulator',    cat:'sim',        emoji:'🧬', bg:'bg-teal',   hot:true,  src:'https://bitlifeunblock.github.io/',                               tip:'Tap choices to live your life!',isNew:true},
  {id:'moneyclick',   name:'Money Clicker',        cat:'sim',        emoji:'💰', bg:'bg-yellow', hot:false, src:'https://htmlunblockedgames.github.io/money-clicker/',             tip:'Click to earn · buy upgrades!'},
  {id:'monkeymart',   name:'Monkey Mart',          cat:'sim',        emoji:'🐒', bg:'bg-lime',   hot:false, src:'https://htmlunblockedgames.github.io/monkey-mart/',               tip:'WASD or tap to move your monkey'},
  // CLICKER
  {id:'cookie',       name:'Cookie Clicker',       cat:'clicker',    emoji:'🍪', bg:'bg-yellow', hot:true,  src:'https://orteil.dashnet.org/cookieclicker/',                       tip:'Click the big cookie to start!'},
  {id:'idledice',     name:'Idle Dice',            cat:'clicker',    emoji:'🎲', bg:'bg-purple', hot:false, src:'https://htmlunblockedgames.github.io/idle-dice/',                 tip:'Click to roll · idle away'},
  // PUZZLE
  {id:'2048',         name:'2048',                 cat:'puzzle',     emoji:'🔢', bg:'bg-yellow', hot:true,  src:'https://play2048.co/',                                            tip:'Swipe to slide tiles · reach 2048!'},
  {id:'wordle',       name:'Wordle',               cat:'puzzle',     emoji:'📝', bg:'bg-green',  hot:true,  src:'https://wordlegame.org/',                                         tip:'Type a 5-letter word · press Enter'},
  {id:'connections',  name:'Connections',          cat:'puzzle',     emoji:'🔗', bg:'bg-purple', hot:false, src:'https://connections.swellgarfo.com/',                             tip:'Tap 4 related words then Submit',isNew:true},
  {id:'minesweeper',  name:'Minesweeper',          cat:'puzzle',     emoji:'💣', bg:'bg-teal',   hot:false, src:'https://minesweeper.online/',                                     tip:'Tap to reveal · long-press to flag'},
  // ACTION
  {id:'shellshock',   name:'Shell Shockers',       cat:'action',     emoji:'🥚', bg:'bg-red',    hot:true,  src:'https://shellshock.io/',                                          tip:'WASD move · Mouse aim · Click shoot'},
  {id:'slither',      name:'Slither.io',           cat:'action',     emoji:'🐍', bg:'bg-teal',   hot:true,  src:'https://slither.io/',                                             tip:'Touch drag to steer · double-tap boost'},
  {id:'surviv',       name:'Surviv.io',            cat:'action',     emoji:'🔫', bg:'bg-green',  hot:false, src:'https://surviv.io/',                                              tip:'WASD move · mouse aim · click shoot'},
  {id:'stickman',     name:'Stickman Hook',        cat:'action',     emoji:'🕷️', bg:'bg-dark',   hot:false, src:'https://htmlunblockedgames.github.io/stickman-hook/',             tip:'Tap and hold to swing!'},
  // FUN
  {id:'nealspend',    name:"Spend Bill Gates $",   cat:'fun',        emoji:'💸', bg:'bg-green',  hot:true,  src:'https://neal.fun/spend/',                                         tip:'Tap items to buy · spend $100 billion!'},
  {id:'quickdraw',    name:'Quick, Draw!',         cat:'fun',        emoji:'🎨', bg:'bg-purple', hot:false, src:'https://quickdraw.withgoogle.com/',                               tip:'Draw with your finger · AI guesses!'},
  {id:'plink',        name:'Plink',                cat:'fun',        emoji:'🎵', bg:'bg-blue',   hot:false, src:'https://plink.in-spirit.de/',                                     tip:'Tap to drop musical marbles'},
  {id:'dangerwrite',  name:'Dangerous Writing',    cat:'fun',        emoji:'✍️', bg:'bg-dark',   hot:false, src:'https://www.squibler.io/dangerous-writing-prompt-app',            tip:'Type nonstop or lose everything!'},
  // RETRO
  {id:'tetris',       name:'Tetris',               cat:'retro',      emoji:'🧱', bg:'bg-blue',   hot:true,  src:'https://jstris.jezevec10.com/',                                   tip:'← → Move · ↑ Rotate · ↓ Drop · Space Hard Drop'},
  {id:'flappy',       name:'Flappy Bird',          cat:'retro',      emoji:'🐤', bg:'bg-yellow', hot:false, src:'https://htmlunblockedgames.github.io/flappy-bird/',               tip:'Tap anywhere to flap!'},
  {id:'run3',         name:'Run 3',                cat:'retro',      emoji:'👟', bg:'bg-navy',   hot:true,  src:'https://htmlunblockedgames.github.io/run-3/',                     tip:'← → steer · Space jump'},
  {id:'minecraft',    name:'Minecraft Classic',    cat:'retro',      emoji:'⛏️', bg:'bg-lime',   hot:true,  src:'https://htmlunblockedgames.github.io/minecraft-classic/',         tip:'WASD move · Mouse look · Click build/break'},
  {id:'snake',        name:'Snake',                cat:'retro',      emoji:'🐍', bg:'bg-green',  hot:false, src:'https://htmlunblockedgames.github.io/snake/',                     tip:'Arrow keys / swipe to turn'},
  // STRATEGY
  {id:'chess',        name:'Chess',                cat:'strategy',   emoji:'♟️', bg:'bg-dark',   hot:false, src:'https://www.chess.com/play/computer',                             tip:'Tap a piece then tap destination'},
  {id:'checkers',     name:'Checkers',             cat:'strategy',   emoji:'🔴', bg:'bg-red',    hot:false, src:'https://htmlunblockedgames.github.io/checkers/',                  tip:'Tap piece then tap where to jump'},
  {id:'bloons',       name:'Bloons TD 5',          cat:'strategy',   emoji:'🎈', bg:'bg-pink',   hot:false, src:'https://htmlunblockedgames.github.io/bloons-td-5/',               tip:'Tap to place towers · pop the bloons!'},
];

// Games that have custom SVG thumbnails
const HAS_THUMB = new Set(['polytrack','slope','retrobowl','ovo','whg','justfall','basketball',
  'basketrandom','buildcrush','bitlife','cookie','tetris','2048','minesweeper','chess','run3',
  'minecraft','shellshock','slither','wordle','nealspend','flappy','geometrydash']);

// ─── STATE ───────────────────────────────────────────────────
const S = {
  get favs()   { try { return JSON.parse(localStorage.getItem('gv_favs') || '[]'); } catch { return []; } },
  set favs(v)  { localStorage.setItem('gv_favs', JSON.stringify(v)); },
  get blank()  { return localStorage.getItem('gv_blank') === 'true'; },
  set blank(v) { localStorage.setItem('gv_blank', String(v)); },
  get clock()  { return localStorage.getItem('gv_clock') !== 'false'; },
  set clock(v) { localStorage.setItem('gv_clock', String(v)); },
  get fmt()    { return localStorage.getItem('gv_fmt') || '{time} · GameVault'; },
  set fmt(v)   { localStorage.setItem('gv_fmt', v); },
  get scan()   { return localStorage.getItem('gv_scan') !== 'false'; },
  set scan(v)  { localStorage.setItem('gv_scan', String(v)); },
  get anim()   { return localStorage.getItem('gv_anim') !== 'false'; },
  set anim(v)  { localStorage.setItem('gv_anim', String(v)); },
};

// ─── OPEN GAME ───────────────────────────────────────────────
function openGame(src, id) {
  if (S.blank) { openBlank(src, id); }
  else { location.href = `games/proxy.html?url=${encodeURIComponent(src)}&id=${encodeURIComponent(id||'')}`; }
}

function openBlank(src, id) {
  const w = window.open('about:blank', '_blank');
  if (!w) { alert('Please allow popups for this site to use about:blank mode.'); return; }
  const gameName = id ? (GAMES.find(g=>g.id===id)||{}).name || 'Game' : 'Game';
  const rawFmt = S.fmt;
  let tabTitle = rawFmt.replace('{time}', '').replace('{game}', gameName).trim();
  if (!tabTitle || tabTitle === '·' ) tabTitle = 'New Tab';
  // Keep only static text for about:blank tab title (no clock in blank tabs)
  const staticFmt = rawFmt.replace(/\{time\}/g,'').replace(/\{game\}/g, gameName).trim().replace(/^\W+|\W+$/g,'') || 'New Tab';

  w.document.write(`<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>${staticFmt}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
html,body{height:100%;overflow:hidden;background:#000;}
.bar{position:fixed;top:0;left:0;right:0;height:36px;background:rgba(0,0,0,.94);display:flex;align-items:center;padding:0 8px;gap:5px;z-index:99;border-bottom:1px solid #1a1a1a;font-family:-apple-system,sans-serif;}
.bar-btn{background:#1a1a1a;border:1px solid #2a2a2a;color:#aaa;border-radius:4px;padding:3px 8px;cursor:pointer;font-size:11px;line-height:1.4;white-space:nowrap;}
.bar-btn:hover{background:#2a2a2a;color:#fff;}
.wrap{position:fixed;top:36px;bottom:0;left:0;right:0;}
iframe{width:100%;height:100%;border:none;display:block;}
</style>
</head><body>
<div class="bar">
  <button class="bar-btn" onclick="window.close()">✕</button>
  <button class="bar-btn" onclick="fs()">⛶</button>
  <button class="bar-btn" onclick="rl()">↺</button>
  <button class="bar-btn" onclick="this.closest('.bar').style.display='none'">Hide Bar</button>
</div>
<div class="wrap"><iframe id="f" src="${src}"
  allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;pointer-lock;gamepad"
  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-pointer-lock allow-top-navigation-by-user-activation">
</iframe></div>
<script>
function fs(){var el=document.querySelector('.wrap');if(el.requestFullscreen)el.requestFullscreen();}
function rl(){var f=document.getElementById('f');f.src=f.src;}
<\/script>
</body></html>`);
  w.document.close();
}

// ─── CARD RENDERING ──────────────────────────────────────────
// Determine the img folder prefix based on current page
const IMG_PREFIX = location.pathname.includes('/games/') ? '../img/' : 'img/';
const PROXY_PREFIX = location.pathname.includes('/games/') ? 'proxy.html' : 'games/proxy.html';

function cardHTML(g) {
  const isFav = S.favs.includes(g.id);
  const thumbInner = HAS_THUMB.has(g.id)
    ? `<img src="${IMG_PREFIX}${g.id}.svg" alt="${g.name}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
       <div class="thumb-fallback" style="display:none">${g.emoji}</div>`
    : `<div class="thumb-fallback">${g.emoji}</div>`;

  return `<div class="game-card ${g.hot?'hot':''} ${g.isNew?'isnew':''}"
    data-cat="${g.cat}" data-name="${g.name.toLowerCase()}" data-desc="${(g.tip||'').toLowerCase()}"
    data-id="${g.id}" data-src="${g.src}">
  <div class="game-thumb ${g.bg}">
    ${thumbInner}
    <span class="fav-star ${isFav?'active':''}" data-fav="${g.id}">${isFav?'★':'☆'}</span>
    <div class="thumb-overlay"><div class="play-btn">▶</div></div>
  </div>
  <div class="game-info">
    <div class="game-name">${g.name}</div>
    <div class="game-meta">
      <span class="game-cat">${g.cat}</span>
      <span class="game-mobile">📱</span>
    </div>
  </div>
  <div class="open-choice">
    <div class="open-btn play-now" data-id="${g.id}" data-src="${g.src}">▶ Play</div>
    <div class="open-divider"></div>
    <div class="open-btn blank-btn" data-src="${g.src}" data-id="${g.id}">⬜ Blank Tab</div>
  </div>
</div>`;
}

// ─── RENDER INTO GRIDS ───────────────────────────────────────
function renderGrids() {
  const hg = document.getElementById('hotGrid');
  const ag = document.getElementById('allGrid');
  if (hg) hg.innerHTML = GAMES.filter(g=>g.hot).map(cardHTML).join('');
  if (ag) ag.innerHTML = GAMES.filter(g=>!g.hot).map(cardHTML).join('');
  applyCardState();
}

function applyCardState() {
  if (!S.anim) {
    document.querySelectorAll('.game-card').forEach(c=>c.style.transition='none');
  }
}

// ─── CLICK DELEGATION ────────────────────────────────────────
document.addEventListener('click', e => {
  // Fav star
  const star = e.target.closest('.fav-star');
  if (star) {
    e.stopPropagation();
    const id = star.dataset.fav;
    let favs = S.favs;
    if (favs.includes(id)) { favs = favs.filter(f=>f!==id); star.textContent='☆'; star.classList.remove('active'); }
    else { favs.push(id); star.textContent='★'; star.classList.add('active'); star.style.transform='scale(1.5)'; setTimeout(()=>star.style.transform='',250); }
    S.favs = favs;
    return;
  }
  // Play button
  const playBtn = e.target.closest('.play-now');
  if (playBtn) {
    e.stopPropagation();
    openGame(playBtn.dataset.src, playBtn.dataset.id);
    return;
  }
  // Blank tab button
  const blankBtn = e.target.closest('.blank-btn');
  if (blankBtn) {
    e.stopPropagation();
    openBlank(blankBtn.dataset.src, blankBtn.dataset.id);
    return;
  }
  // Card body click
  const card = e.target.closest('.game-card');
  if (card && !e.target.closest('.open-choice') && !e.target.closest('.fav-star')) {
    openGame(card.dataset.src, card.dataset.id);
  }
});

// ─── CLOCK ───────────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  const t = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
  const el = document.getElementById('clockDisplay');
  if (el) el.textContent = t;
  if (S.clock) {
    document.title = S.fmt.replace(/{time}/g, t).replace(/{game}/g, 'GameVault');
  } else {
    document.title = 'GameVault 🎮';
  }
}
updateClock();
setInterval(updateClock, 1000);

// ─── SETTINGS ────────────────────────────────────────────────
function openSettings() {
  const ov = document.getElementById('settingsOverlay');
  if (ov) ov.classList.add('open');
}
function closeSettings() {
  const ov = document.getElementById('settingsOverlay');
  if (ov) ov.classList.remove('open');
}

function initSettings() {
  const sb = document.getElementById('settingsBtn');
  if (sb) sb.addEventListener('click', openSettings);
  const ns = document.getElementById('navSettings');
  if (ns) ns.addEventListener('click', openSettings);
  const cd = document.getElementById('clockDisplay');
  if (cd) cd.addEventListener('click', openSettings);

  const ov = document.getElementById('settingsOverlay');
  if (ov) ov.addEventListener('click', e => { if (e.target===ov) closeSettings(); });

  function mkToggle(id, getter, setter, onChange) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('on', !!getter());
    el.addEventListener('click', () => {
      el.classList.toggle('on');
      const v = el.classList.contains('on');
      setter(v);
      if (onChange) onChange(v);
    });
  }

  mkToggle('tgClock', ()=>S.clock, v=>{ S.clock=v; });
  mkToggle('tgBlank', ()=>S.blank, v=>{ S.blank=v; });
  mkToggle('tgScan',  ()=>S.scan,  v=>{ S.scan=v; document.body.classList.toggle('scanlines',v); });
  mkToggle('tgAnim',  ()=>S.anim,  v=>{ S.anim=v; document.querySelectorAll('.game-card').forEach(c=>c.style.transition=v?'':'none'); });

  // Apply scanlines
  document.body.classList.toggle('scanlines', S.scan);

  // Clock format
  const fi = document.getElementById('clockFormat');
  if (fi) {
    fi.value = S.fmt;
    fi.addEventListener('input', () => { S.fmt = fi.value || '{time} · GameVault'; });
  }
  document.querySelectorAll('.preset').forEach(p => {
    p.addEventListener('click', () => {
      const fmt = p.dataset.fmt;
      S.fmt = fmt;
      if (fi) fi.value = fmt;
    });
  });
}

// ─── CATEGORY FILTER ─────────────────────────────────────────
function initCatFilter() {
  const cf = document.getElementById('catFilter');
  if (!cf) return;
  cf.addEventListener('click', e => {
    const p = e.target.closest('.cat-pill');
    if (!p) return;
    document.querySelectorAll('.cat-pill').forEach(x=>x.classList.remove('active'));
    p.classList.add('active');
    const cat = p.dataset.cat;
    let vis = 0;
    document.querySelectorAll('.game-card').forEach(c => {
      const show = cat==='all' || c.dataset.cat===cat;
      c.classList.toggle('hidden', !show);
      if (show) vis++;
    });
    const hh = document.getElementById('hotHeader');
    if (hh) hh.style.display = cat==='all' ? '' : 'none';
    const nr = document.getElementById('noResults');
    if (nr) nr.style.display = vis===0 ? 'block' : 'none';
  });
}

// ─── SEARCH (for search.html) ─────────────────────────────────
function initSearch() {
  const si = document.getElementById('searchInput');
  if (!si) return;
  const sg = document.getElementById('searchGrid');
  const nr = document.getElementById('noResults');
  const sp = document.getElementById('searchPlaceholder');

  // Render all cards initially hidden
  if (sg) sg.innerHTML = GAMES.map(cardHTML).join('');

  function doSearch(q) {
    q = q.toLowerCase().trim();
    if (!q) {
      document.querySelectorAll('.game-card').forEach(c=>c.classList.remove('hidden'));
      if (sg) sg.innerHTML = '';
      if (sp) sp.style.display = 'block';
      if (nr) nr.style.display = 'none';
      return;
    }
    if (sp) sp.style.display = 'none';
    let vis = 0;
    document.querySelectorAll('.game-card').forEach(c => {
      const match = c.dataset.name.includes(q) || c.dataset.cat.includes(q) || (c.dataset.desc||'').includes(q);
      c.classList.toggle('hidden', !match);
      if (match) vis++;
    });
    if (nr) nr.style.display = vis===0 ? 'block' : 'none';
  }

  si.addEventListener('input', ()=>doSearch(si.value));
  si.focus();

  // Check for ?q= in URL
  const params = new URLSearchParams(location.search);
  const q = params.get('q');
  if (q) { si.value = q; doSearch(q); }
}

// ─── LIVE CHAT ────────────────────────────────────────────────
const CHAT_KEY = 'gv_chat_v2';
const BOT_MSGS = [
  'Anyone tried JustFall yet? 😭','Slope high score??? Mine is 1847','Retro Bowl College is actually better than regular','tip: OvO slide-jump = max distance','World\'s Hardest Game level 5 took me 200 deaths lol','Cookie Clicker transcendence unlocked 🍪','Chess anyone? I need to practice openings','Basket Random is so chaotic I love it','BitLife just made me a convicted criminal 💀','Minecraft Classic still goes hard',
];
const FAKE_USERS = ['xXGamer99','CoolDude2025','SlimJim420','MidnightGamer','ProPlayer99','CasualVibes','SpeedRunner7','BasketballFan'];

function initChat() {
  const fab = document.getElementById('chatFab');
  const panel = document.getElementById('chatPanel');
  const msgsEl = document.getElementById('chatMsgs');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');
  const closeBtn = document.getElementById('chatClose');
  const badge = document.getElementById('unreadBadge');
  const onlineEl = document.getElementById('onlineCount');
  const navChat = document.getElementById('navChat');
  if (!fab || !panel) return;

  let open = false;
  const ME = (() => {
    let u = localStorage.getItem('gv_username');
    if (!u) { u = 'Player'+(Math.floor(Math.random()*9000)+1000); localStorage.setItem('gv_username',u); }
    return u;
  })();

  const SEED = [
    {user:'GameVault Bot', text:'👋 Welcome! Share scores & tips here.', time:Date.now()-200000},
    {user:'xXGamer99',     text:'Polytrack is absolutely goated', time:Date.now()-100000},
    {user:'CoolDude2025',  text:'anyone stuck on worlds hardest game 💀', time:Date.now()-55000},
    {user:'SlimJim420',    text:'slope score: 2,341 👑', time:Date.now()-20000},
  ];

  function getMsgs() {
    try { return JSON.parse(localStorage.getItem(CHAT_KEY) || 'null') || SEED; }
    catch { return SEED; }
  }
  function saveMsgs(m) { localStorage.setItem(CHAT_KEY, JSON.stringify(m.slice(-120))); }
  function fmtT(ts) { const d=new Date(ts); return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; }
  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function render() {
    if (!msgsEl) return;
    const msgs = getMsgs();
    msgsEl.innerHTML = msgs.map(m=>`
      <div class="msg ${m.user===ME?'mine':'theirs'}">
        <div class="msg-user">${m.user===ME?'You':esc(m.user)}</div>
        <div class="msg-bubble">${esc(m.text)}</div>
        <div class="msg-time">${fmtT(m.time)}</div>
      </div>`).join('');
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function send() {
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    const msgs = getMsgs();
    msgs.push({user:ME, text, time:Date.now()});
    saveMsgs(msgs);
    input.value = '';
    render();
  }

  function fakeBot() {
    const msgs = getMsgs();
    msgs.push({user:FAKE_USERS[Math.floor(Math.random()*FAKE_USERS.length)], text:BOT_MSGS[Math.floor(Math.random()*BOT_MSGS.length)], time:Date.now()});
    saveMsgs(msgs);
    if (open) render();
    else if (badge) { badge.style.display='flex'; badge.textContent=(parseInt(badge.textContent||'0')||0)+1; }
  }

  function toggleChat() {
    open = !open;
    panel.classList.toggle('open', open);
    if (open) {
      if (badge) { badge.style.display='none'; badge.textContent='0'; }
      render();
      setTimeout(()=>{ if(input) input.focus(); }, 300);
    }
  }

  fab.addEventListener('click', toggleChat);
  if (navChat) navChat.addEventListener('click', toggleChat);
  if (closeBtn) closeBtn.addEventListener('click', ()=>{ open=false; panel.classList.remove('open'); });
  if (sendBtn) sendBtn.addEventListener('click', send);
  if (input) input.addEventListener('keydown', e=>{ if(e.key==='Enter') send(); });

  if (onlineEl) {
    function upOnline() { onlineEl.textContent=`${3+Math.floor(Math.random()*15)} online`; }
    upOnline(); setInterval(upOnline, 12000);
  }

  setInterval(()=>{ if(open) render(); }, 4000);
  setTimeout(fakeBot, 14000);
  setInterval(fakeBot, 25000+Math.random()*25000);
  setTimeout(()=>{ if(!open && badge){ badge.style.display='flex'; badge.textContent='1'; }}, 10000);
}

// ─── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.toggle('scanlines', S.scan);
  renderGrids();
  initCatFilter();
  initSettings();
  initSearch();
  initChat();
});
