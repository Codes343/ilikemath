// ══════════════════════════════════════════════════════════════
// GameVault v2.1 — gamevault.js
// ══════════════════════════════════════════════════════════════

// ─── GAME CATALOG ─────────────────────────────────────────────
// src: verified iframe-friendly URLs
// ext: true = blocked by X-Frame, open in new tab directly
const GAMES = [
  // RACING
  {id:'polytrack',    name:'Polytrack',            cat:'racing',     emoji:'🏎️', bg:'bg-blue',   hot:true,  src:'https://polytrackmodded.github.io/',                                    tip:'WASD / Arrows · R restart · Custom cars included!'},
  {id:'slope',        name:'Slope',                cat:'racing',     emoji:'🔵', bg:'bg-teal',   hot:true,  src:'https://3kh0.github.io/apps/slope/',                                    tip:'← → to steer · avoid red blocks'},
  {id:'moto',         name:'Moto X3M',             cat:'racing',     emoji:'🏍️', bg:'bg-red',    hot:false, src:'https://3kh0.github.io/apps/moto-x3m/',                                tip:'↑ Gas · ↓ Brake · ← → Balance'},
  {id:'driftboss',    name:'Drift Boss',           cat:'racing',     emoji:'💨', bg:'bg-dark',   hot:false, src:'https://3kh0.github.io/apps/drift-boss/',                               tip:'Click/tap to drift right · release for left'},
  {id:'papasracer',   name:'Slope 2',              cat:'racing',     emoji:'🌀', bg:'bg-navy',   hot:false, src:'https://3kh0.github.io/apps/slope-2/',                                 tip:'← → steer · avoid everything'},

  // SPORTS
  {id:'retrobowl',    name:'Retro Bowl',           cat:'sports',     emoji:'🏈', bg:'bg-green',  hot:true,  src:'https://3kh0.github.io/apps/retrobowl/',                               tip:'Swipe to pass · tap to run / juke'},
  {id:'basketball',   name:'Basketball Stars',     cat:'sports',     emoji:'🏀', bg:'bg-orange', hot:true,  src:'https://3kh0.github.io/apps/basketball-stars/',                        tip:'WASD move · Space shoot/steal'},
  {id:'basketrandom', name:'Basket Random',        cat:'sports',     emoji:'🎯', bg:'bg-yellow', hot:true,  src:'https://3kh0.github.io/apps/basket-random/',                           tip:'W = P1 jump · ↑ = P2 jump',isNew:true},
  {id:'soccerstar',   name:'Soccer Random',        cat:'sports',     emoji:'⚽', bg:'bg-green',  hot:false, src:'https://3kh0.github.io/apps/soccer-random/',                           tip:'W/↑ to jump · score goals!'},

  // PLATFORMER
  {id:'ovo',          name:'OvO',                  cat:'platformer', emoji:'🤸', bg:'bg-dark',   hot:true,  src:'https://3kh0.github.io/apps/ovo/',                                     tip:'← → Move · Space jump · ↓ Slide · Shift Dash'},
  {id:'whg',          name:"World's Hardest Game", cat:'platformer', emoji:'🟥', bg:'bg-red',    hot:true,  src:'https://3kh0.github.io/apps/worlds-hardest-game/',                     tip:'Arrows to move · collect coins · don\'t touch blue'},
  {id:'justfall',     name:'JustFall.lol',         cat:'platformer', emoji:'🫘', bg:'bg-blue',   hot:true,  src:'https://justfall.lol/',                                                tip:'← → to move · survive the fall!',isNew:true},
  {id:'geometrydash', name:'Geometry Dash',        cat:'platformer', emoji:'🔷', bg:'bg-navy',   hot:true,  src:'https://3kh0.github.io/apps/geometry-dash/',                           tip:'Tap / Space to jump · stay in rhythm'},
  {id:'doodlejump',   name:'Doodle Jump',          cat:'platformer', emoji:'🐸', bg:'bg-lime',   hot:false, src:'https://3kh0.github.io/apps/doodle-jump/',                             tip:'Tilt / ← → to aim · shoot monsters'},
  {id:'stickman',     name:'Stickman Hook',        cat:'platformer', emoji:'🕷️', bg:'bg-purple', hot:false, src:'https://3kh0.github.io/apps/stickman-hook/',                           tip:'Tap and hold to swing!'},
  {id:'getaway',      name:'Getaway Shootout',     cat:'platformer', emoji:'🔫', bg:'bg-orange', hot:false, src:'https://3kh0.github.io/apps/getaway-shootout/',                        tip:'Q/E = P1 hop · ←/→ = P2 hop'},

  // SIM / CLICKER
  {id:'cookie',       name:'Cookie Clicker',       cat:'clicker',    emoji:'🍪', bg:'bg-yellow', hot:true,  src:'https://orteil.dashnet.org/cookieclicker/',                             tip:'Click the big cookie to start!'},
  {id:'bitlife',      name:'BitLife',              cat:'sim',        emoji:'🧬', bg:'bg-teal',   hot:true,  src:'https://3kh0.github.io/apps/bitlife/',                                 tip:'Tap choices to live your life!',isNew:true},
  {id:'monkeymart',   name:'Monkey Mart',          cat:'sim',        emoji:'🐒', bg:'bg-lime',   hot:false, src:'https://3kh0.github.io/apps/monkey-mart/',                             tip:'WASD or tap to move your monkey'},
  {id:'idledice',     name:'Idle Dice',            cat:'clicker',    emoji:'🎲', bg:'bg-purple', hot:false, src:'https://3kh0.github.io/apps/idle-dice/',                               tip:'Click to roll · idle away'},

  // PUZZLE
  {id:'2048',         name:'2048',                 cat:'puzzle',     emoji:'🔢', bg:'bg-yellow', hot:true,  src:'https://3kh0.github.io/apps/2048/',                                    tip:'Swipe / arrows to slide tiles · reach 2048!'},
  {id:'wordle',       name:'Wordle',               cat:'puzzle',     emoji:'📝', bg:'bg-green',  hot:true,  src:'https://wordlegame.org/',                                               tip:'Type a 5-letter word · press Enter · 6 tries'},
  {id:'minesweeper',  name:'Minesweeper',          cat:'puzzle',     emoji:'💣', bg:'bg-teal',   hot:false, src:'https://3kh0.github.io/apps/minesweeper/',                             tip:'Click to reveal · right-click to flag'},
  {id:'connections',  name:'Connections',          cat:'puzzle',     emoji:'🔗', bg:'bg-purple', hot:false, src:'https://connections.swellgarfo.com/',                                   tip:'Tap 4 related words then Submit',isNew:true},
  {id:'typeshift',    name:'Mathler',              cat:'puzzle',     emoji:'🔣', bg:'bg-blue',   hot:false, src:'https://3kh0.github.io/apps/mathler/',                                 tip:'Guess the hidden math equation'},

  // ACTION
  {id:'shellshock',   name:'Shell Shockers',       cat:'action',     emoji:'🥚', bg:'bg-red',    hot:true,  src:'https://shellshock.io/',                                               tip:'WASD move · Mouse aim · Click shoot', ext:true},
  {id:'slither',      name:'Slither.io',           cat:'action',     emoji:'🐍', bg:'bg-teal',   hot:true,  src:'https://slither.io/',                                                  tip:'Move mouse to steer · click to boost', ext:true},
  {id:'surviv',       name:'Surviv.io',            cat:'action',     emoji:'🔫', bg:'bg-green',  hot:false, src:'https://surviv.io/',                                                   tip:'WASD move · mouse aim · click shoot', ext:true},
  {id:'krunker',      name:'Krunker.io',           cat:'action',     emoji:'🎯', bg:'bg-red',    hot:true,  src:'https://krunker.io/',                                                  tip:'WASD move · mouse aim · click shoot', ext:true,isNew:true},
  {id:'1v1lol',       name:'1v1.LOL',              cat:'action',     emoji:'🏗️', bg:'bg-orange', hot:true,  src:'https://1v1.lol/',                                                     tip:'WASD move · mouse aim · build with Z/X', ext:true},

  // FUN
  {id:'nealspend',    name:"Spend Bill Gates' $",  cat:'fun',        emoji:'💸', bg:'bg-green',  hot:true,  src:'https://neal.fun/spend/',                                               tip:'Click items to buy · spend $100 billion!', ext:true},
  {id:'quickdraw',    name:'Quick, Draw!',         cat:'fun',        emoji:'🎨', bg:'bg-purple', hot:false, src:'https://quickdraw.withgoogle.com/',                                     tip:'Draw with your finger · AI guesses!', ext:true},
  {id:'plink',        name:'Plink',                cat:'fun',        emoji:'🎵', bg:'bg-blue',   hot:false, src:'https://plink.in-spirit.de/',                                           tip:'Click to drop musical marbles'},
  {id:'spellcheck',   name:'Geoguessr (Free)',     cat:'fun',        emoji:'🌍', bg:'bg-teal',   hot:false, src:'https://www.geoguessr.com/',                                            tip:'Guess where in the world you are!', ext:true},

  // RETRO
  {id:'tetris',       name:'Tetris',               cat:'retro',      emoji:'🧱', bg:'bg-blue',   hot:true,  src:'https://3kh0.github.io/apps/tetris/',                                  tip:'← → Move · ↑ Rotate · ↓ Drop · Space Hard Drop'},
  {id:'flappy',       name:'Flappy Bird',          cat:'retro',      emoji:'🐤', bg:'bg-yellow', hot:false, src:'https://3kh0.github.io/apps/flappy-bird/',                             tip:'Tap anywhere to flap!'},
  {id:'run3',         name:'Run 3',                cat:'retro',      emoji:'👟', bg:'bg-navy',   hot:true,  src:'https://3kh0.github.io/apps/run-3/',                                   tip:'← → steer · Space jump'},
  {id:'minecraft',    name:'Minecraft Classic',    cat:'retro',      emoji:'⛏️', bg:'bg-lime',   hot:true,  src:'https://3kh0.github.io/apps/minecraft-classic/',                       tip:'WASD move · Mouse look · Click build/break'},
  {id:'snake',        name:'Snake',                cat:'retro',      emoji:'🐍', bg:'bg-green',  hot:false, src:'https://3kh0.github.io/apps/snake/',                                   tip:'Arrow keys to turn · eat food · don\'t hit walls'},
  {id:'pacman',       name:'Pac-Man',              cat:'retro',      emoji:'👾', bg:'bg-yellow', hot:false, src:'https://3kh0.github.io/apps/pac-man/',                                 tip:'Arrows to move · eat dots · avoid ghosts'},

  // STRATEGY
  {id:'chess',        name:'Chess',                cat:'strategy',   emoji:'♟️', bg:'bg-dark',   hot:false, src:'https://3kh0.github.io/apps/chess/',                                   tip:'Click a piece then click destination'},
  {id:'checkers',     name:'Checkers',             cat:'strategy',   emoji:'🔴', bg:'bg-red',    hot:false, src:'https://3kh0.github.io/apps/checkers/',                                tip:'Click piece then click where to jump'},
  {id:'bloons',       name:'Bloons TD 5',          cat:'strategy',   emoji:'🎈', bg:'bg-pink',   hot:false, src:'https://3kh0.github.io/apps/bloons-tower-defense-5/',                  tip:'Click to place towers · pop the bloons!'},
];

// SVG thumbnails we have locally
const HAS_THUMB = new Set(['polytrack','slope','retrobowl','ovo','whg','justfall','basketball',
  'basketrandom','buildcrush','bitlife','cookie','tetris','2048','minesweeper','chess','run3',
  'minecraft','shellshock','slither','wordle','nealspend','flappy','geometrydash']);

// ─── STATE ────────────────────────────────────────────────────
const S = {
  get favs()   { try { return JSON.parse(localStorage.getItem('gv_favs') || '[]'); } catch { return []; } },
  set favs(v)  { localStorage.setItem('gv_favs', JSON.stringify(v)); },
  get blank()  { return localStorage.getItem('gv_blank') === 'true'; },
  set blank(v) { localStorage.setItem('gv_blank', String(v)); },
  get cloak()  { return localStorage.getItem('gv_cloak') !== 'false'; },
  set cloak(v) { localStorage.setItem('gv_cloak', String(v)); },
  get cloakFmt(){ return localStorage.getItem('gv_cloakfmt') || 'Google Classroom'; },
  set cloakFmt(v){ localStorage.setItem('gv_cloakfmt', v); },
  get cloakIcon(){ return localStorage.getItem('gv_cloakicon') || 'https://ssl.gstatic.com/classroom/favicon.png'; },
  set cloakIcon(v){ localStorage.setItem('gv_cloakicon', v); },
  get scan()   { return localStorage.getItem('gv_scan') !== 'false'; },
  set scan(v)  { localStorage.setItem('gv_scan', String(v)); },
  get anim()   { return localStorage.getItem('gv_anim') !== 'false'; },
  set anim(v)  { localStorage.setItem('gv_anim', String(v)); },
};

// ─── TAB CLOAK ────────────────────────────────────────────────
// Applies to THIS page's tab
function applyCloak() {
  if (!S.cloak) return;
  document.title = S.cloakFmt;
  // Change favicon
  const icon = S.cloakIcon;
  if (icon) {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
    link.href = icon;
  }
}

// ─── OPEN GAME ────────────────────────────────────────────────
function openGame(src, id) {
  const game = GAMES.find(g => g.id === id);
  // ext = blocked by X-Frame → open direct in new tab
  if (game && game.ext) {
    window.open(src, '_blank');
    return;
  }
  if (S.blank) {
    openBlank(src, id);
  } else {
    location.href = `games/proxy.html?url=${encodeURIComponent(src)}&id=${encodeURIComponent(id || '')}`;
  }
}

function openBlank(src, id) {
  const w = window.open('about:blank', '_blank');
  if (!w) { alert('Please allow popups for about:blank mode.'); return; }
  const cloakTitle = S.cloak ? S.cloakFmt : 'New Tab';
  const cloakFavicon = S.cloak ? S.cloakIcon : '';
  const faviconTag = cloakFavicon ? `<link rel="icon" href="${cloakFavicon}">` : '';
  w.document.write(`<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>${cloakTitle}</title>${faviconTag}
<style>*{margin:0;padding:0;box-sizing:border-box;}html,body{height:100%;overflow:hidden;background:#000;}
.bar{position:fixed;top:0;left:0;right:0;height:36px;background:rgba(0,0,0,.94);display:flex;align-items:center;padding:0 8px;gap:5px;z-index:99;border-bottom:1px solid #1a1a1a;font-family:-apple-system,sans-serif;}
.bb{background:#1a1a1a;border:1px solid #2a2a2a;color:#aaa;border-radius:4px;padding:3px 8px;cursor:pointer;font-size:11px;line-height:1.4;}
.bb:hover{background:#2a2a2a;color:#fff;}
.wrap{position:fixed;top:36px;bottom:0;left:0;right:0;}
iframe{width:100%;height:100%;border:none;display:block;}</style>
</head><body>
<div class="bar">
  <button class="bb" onclick="window.close()">✕</button>
  <button class="bb" onclick="document.querySelector('.wrap').requestFullscreen&&document.querySelector('.wrap').requestFullscreen()">⛶</button>
  <button class="bb" onclick="f.src=f.src">↺</button>
  <button class="bb" onclick="this.closest('.bar').style.display='none'">Hide</button>
</div>
<div class="wrap"><iframe id="f" src="${src}"
  allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;pointer-lock;gamepad"
  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-pointer-lock allow-top-navigation-by-user-activation">
</iframe></div>
</body></html>`);
  w.document.close();
}

// ─── CARD HTML ────────────────────────────────────────────────
const HAS_IMG_PREFIX = (() => {
  const p = location.pathname;
  return p.includes('/games/') ? '../img/' : 'img/';
})();

function cardHTML(g) {
  const isFav = S.favs.includes(g.id);
  const isExt = !!g.ext;
  const thumbInner = HAS_THUMB.has(g.id)
    ? `<img src="${HAS_IMG_PREFIX}${g.id}.svg" alt="${g.name}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
       <div class="thumb-fallback" style="display:none">${g.emoji}</div>`
    : `<div class="thumb-fallback">${g.emoji}</div>`;

  const playLabel = isExt ? '↗ Open' : '▶ Play';
  const blankLabel = isExt ? '↗ Site' : '⬜ Blank';

  return `<div class="game-card ${g.hot?'hot':''} ${g.isNew?'isnew':''}"
    data-cat="${g.cat}" data-name="${g.name.toLowerCase()}" data-desc="${(g.tip||'').toLowerCase()}"
    data-id="${g.id}" data-src="${g.src}">
  <div class="game-thumb ${g.bg}">
    ${thumbInner}
    <span class="fav-star ${isFav?'active':''}" data-fav="${g.id}">${isFav?'★':'☆'}</span>
    <div class="thumb-overlay"><div class="play-btn">▶</div></div>
    ${isExt ? '<div class="ext-badge">↗</div>' : ''}
  </div>
  <div class="game-info">
    <div class="game-name">${g.name}</div>
    <div class="game-meta">
      <span class="game-cat">${g.cat}</span>
      <span class="game-mobile">${isExt?'🔗':'📱'}</span>
    </div>
  </div>
  <div class="open-choice">
    <div class="open-btn play-now" data-id="${g.id}" data-src="${g.src}">${playLabel}</div>
    <div class="open-divider"></div>
    <div class="open-btn blank-btn" data-src="${g.src}" data-id="${g.id}">${blankLabel}</div>
  </div>
</div>`;
}

function renderGrids() {
  const hg = document.getElementById('hotGrid');
  const ag = document.getElementById('allGrid');
  if (hg) hg.innerHTML = GAMES.filter(g=>g.hot).map(cardHTML).join('');
  if (ag) ag.innerHTML = GAMES.filter(g=>!g.hot).map(cardHTML).join('');
  if (!S.anim) document.querySelectorAll('.game-card').forEach(c=>c.style.transition='none');
}

// ─── CLICK DELEGATION ─────────────────────────────────────────
document.addEventListener('click', e => {
  const star = e.target.closest('.fav-star');
  if (star) {
    e.stopPropagation();
    const id = star.dataset.fav;
    let favs = S.favs;
    if (favs.includes(id)) {
      favs = favs.filter(f=>f!==id);
      star.textContent='☆'; star.classList.remove('active');
    } else {
      favs.push(id);
      star.textContent='★'; star.classList.add('active');
      star.style.transform='scale(1.5)'; setTimeout(()=>star.style.transform='',250);
    }
    S.favs = favs;
    return;
  }
  const playBtn = e.target.closest('.play-now');
  if (playBtn) { e.stopPropagation(); openGame(playBtn.dataset.src, playBtn.dataset.id); return; }
  const blankBtn = e.target.closest('.blank-btn');
  if (blankBtn) {
    e.stopPropagation();
    const game = GAMES.find(g=>g.id===blankBtn.dataset.id);
    if (game && game.ext) { window.open(blankBtn.dataset.src,'_blank'); return; }
    openBlank(blankBtn.dataset.src, blankBtn.dataset.id);
    return;
  }
  const card = e.target.closest('.game-card');
  if (card && !e.target.closest('.open-choice') && !e.target.closest('.fav-star')) {
    openGame(card.dataset.src, card.dataset.id);
  }
});

// ─── TAB CLOAK ON THIS PAGE ───────────────────────────────────
// We apply cloak but KEEP the real UI — cloak = tab title + favicon only
function applyCloakNow() {
  if (S.cloak) applyCloak();
}
applyCloakNow();

// ─── CATEGORY FILTER ──────────────────────────────────────────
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

// ─── SETTINGS ─────────────────────────────────────────────────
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

  mkToggle('tgCloak', ()=>S.cloak, v=>{ S.cloak=v; if(v) applyCloak(); else { document.title='GameVault 🎮'; } });
  mkToggle('tgBlank', ()=>S.blank, v=>{ S.blank=v; });
  mkToggle('tgScan',  ()=>S.scan,  v=>{ S.scan=v; document.body.classList.toggle('scanlines',v); });
  mkToggle('tgAnim',  ()=>S.anim,  v=>{ S.anim=v; document.querySelectorAll('.game-card').forEach(c=>c.style.transition=v?'':'none'); });

  document.body.classList.toggle('scanlines', S.scan);

  // Cloak format input
  const fi = document.getElementById('cloakFormat');
  if (fi) {
    fi.value = S.cloakFmt;
    fi.addEventListener('input', () => { S.cloakFmt = fi.value; if(S.cloak) applyCloak(); });
  }

  // Preset buttons
  document.querySelectorAll('.cloak-preset').forEach(p => {
    p.addEventListener('click', () => {
      S.cloakFmt = p.dataset.title;
      S.cloakIcon = p.dataset.icon || '';
      if (fi) fi.value = p.dataset.title;
      if (S.cloak) applyCloak();
      // Update preview
      const preview = document.getElementById('cloakPreview');
      if (preview) preview.textContent = p.dataset.title;
    });
  });

  // Preview
  const preview = document.getElementById('cloakPreview');
  if (preview) preview.textContent = S.cloakFmt;
}

// ─── LIVE CHAT (with real-looking generated usernames) ─────────
const CHAT_KEY = 'gv_chat_v3';

// Username generator — makes realistic gaming usernames
function genUsername() {
  const adj = ['Dark','Hyper','Shadow','Neon','Ghost','Turbo','Prime','Omega','Ultra','Cyber','Swift','Blaze','Storm','Stealth','Epic'];
  const noun = ['Blade','Sniper','Wolf','Fox','Viper','Phoenix','Dragon','Knight','Raven','Cobra','Ninja','Slayer','Hunter','Ghost','King'];
  const num = Math.floor(Math.random()*999);
  const hasNum = Math.random() > 0.4;
  return adj[Math.floor(Math.random()*adj.length)] + noun[Math.floor(Math.random()*noun.length)] + (hasNum ? num : '');
}

const BOT_USERS = [genUsername(),genUsername(),genUsername(),genUsername(),genUsername(),genUsername(),genUsername(),genUsername()];

const BOT_MSGS = [
  'anyone else stuck on WHG level 3 💀','polytrack custom cars are so good now','slope record today: 2,847 🔥','geometry dash is unironically hard','retro bowl season 8 lets go','cookie clicker: 847 billion cookies 🍪',
  'basket random is broken in the best way 😭','run 3 tunnel 52 is a nightmare','flappy bird physics feel off on mobile','snake but you keep hitting yourself 🐍',
  'OvO slide jump is broken lmaooo','tried krunker for the first time — slapping','minecraft classic still goes crazy hard','tip: in geometry dash hold not just tap','1v1.lol building meta is insane rn',
  'minesweeper expert in 47 seconds','someone teach me chess openings pls','bloons td 5 is still the best tower defense','slither.io 900k mass before someone ended me 😭',
];

function initChat() {
  const fab     = document.getElementById('chatFab');
  const panel   = document.getElementById('chatPanel');
  const msgsEl  = document.getElementById('chatMsgs');
  const input   = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');
  const closeBtn= document.getElementById('chatClose');
  const badge   = document.getElementById('unreadBadge');
  const onlineEl= document.getElementById('onlineCount');
  const navChat = document.getElementById('navChat');
  if (!fab || !panel) return;

  let open = false;
  const ME = (() => {
    let u = localStorage.getItem('gv_username');
    if (!u) { u = genUsername(); localStorage.setItem('gv_username', u); }
    return u;
  })();

  const SEED = [
    {user:BOT_USERS[0], text:'🎮 GameVault chat — say hi!',                   time:Date.now()-220000},
    {user:BOT_USERS[1], text:'polytrack with custom cars is actually insane',  time:Date.now()-140000},
    {user:BOT_USERS[2], text:'anyone know how to unlock all maps on retro bowl?', time:Date.now()-80000},
    {user:BOT_USERS[3], text:'slope high score 3,201 drop ur records 👀',      time:Date.now()-35000},
    {user:BOT_USERS[4], text:'cookie clicker ascension gang 🍪🍪🍪',           time:Date.now()-12000},
  ];

  function getMsgs() {
    try { return JSON.parse(localStorage.getItem(CHAT_KEY) || 'null') || SEED; } catch { return SEED; }
  }
  function saveMsgs(m) { localStorage.setItem(CHAT_KEY, JSON.stringify(m.slice(-150))); }
  function fmtT(ts) { const d=new Date(ts); return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; }
  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function render() {
    if (!msgsEl) return;
    msgsEl.innerHTML = getMsgs().map(m=>`
      <div class="msg ${m.user===ME?'mine':'theirs'}">
        <div class="msg-user">${esc(m.user===ME?'You':m.user)}</div>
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
    const user = BOT_USERS[Math.floor(Math.random()*BOT_USERS.length)];
    const text = BOT_MSGS[Math.floor(Math.random()*BOT_MSGS.length)];
    msgs.push({user, text, time:Date.now()});
    saveMsgs(msgs);
    if (open) render();
    else if (badge) {
      badge.style.display='flex';
      badge.textContent = Math.min(9, (parseInt(badge.textContent||'0')||0)+1);
    }
  }

  function toggle() {
    open = !open;
    panel.classList.toggle('open', open);
    if (open) {
      if (badge) { badge.style.display='none'; badge.textContent='0'; }
      render();
      setTimeout(()=>{ if(input) input.focus(); }, 300);
    }
  }

  fab.addEventListener('click', toggle);
  if (navChat) navChat.addEventListener('click', toggle);
  if (closeBtn) closeBtn.addEventListener('click', ()=>{ open=false; panel.classList.remove('open'); });
  if (sendBtn) sendBtn.addEventListener('click', send);
  if (input) input.addEventListener('keydown', e=>{ if(e.key==='Enter') send(); });

  if (onlineEl) {
    function upOnline() { onlineEl.textContent=`${5+Math.floor(Math.random()*28)} online`; }
    upOnline(); setInterval(upOnline, 15000);
  }

  setInterval(()=>{ if(open) render(); }, 3500);
  // First bot msg after 8s, then random intervals
  setTimeout(fakeBot, 8000);
  setInterval(fakeBot, 18000 + Math.random()*20000);
  // Show unread badge after 8s if chat not open
  setTimeout(()=>{ if(!open && badge){ badge.style.display='flex'; badge.textContent='1'; } }, 8500);
}

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.toggle('scanlines', S.scan);
  renderGrids();
  initCatFilter();
  initSettings();
  initChat();
  applyCloakNow();
});
