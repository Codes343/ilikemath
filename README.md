# GameVault 🎮

> 40+ unblocked games, always accessible, mobile-first.

## Deploy to GitHub Pages in 3 steps

1. Create a new GitHub repository (any name, e.g. `gamevault`)
2. Upload all files **preserving the folder structure**:
   ```
   index.html
   search.html
   favorites.html
   gamevault.js
   gamevault.css
   .nojekyll
   games/
     proxy.html
   img/
     polytrack.svg
     slope.svg
     ... (all .svg files)
   ```
3. Go to **Settings → Pages → Branch: main → Folder: / (root) → Save**

Your site will be live at:
`https://YOUR-USERNAME.github.io/REPO-NAME/`

## Features

- **40+ games** hosted on GitHub mirrors — unblocked anywhere
- **Favorites** — star any game, saved in localStorage
- **Search page** — full-text search by name, category, or controls
- **Tab clock** — live time shown in browser tab; fully customizable title
- **about:blank mode** — toggle: all game clicks open in blank-looking tab
  - Or use the **⬜ Blank Tab** button on any game card for one-off stealth
- **Live chat** — localStorage-based with bot activity
- **Category filters** — Racing, Sports, Platformer, Puzzle, Action, and more
- **Settings panel** — clock on/off, tab format, blank mode, scanlines, animations
- **Mobile-first** — works great on phones

## Tab Title Presets

| Preset | Tab shows |
|--------|-----------|
| Default | `14:32:07 · GameVault` |
| Stealth | `New Tab` |
| Study Mode | `14:32:07 — studying 📚` |
| Google Classroom | `Google Classroom` |
| Gmail | `Gmail` |
| Clock Only | `14:32:07` |

## Adding More Games

Edit `GAMES` array in `gamevault.js`:
```js
{
  id:'mygame',       // unique slug
  name:'My Game',    // display name
  cat:'action',      // category
  emoji:'🎮',        // fallback icon
  bg:'bg-blue',      // card gradient
  hot:true,          // show in Hot section
  src:'https://...',  // game URL
  tip:'Controls...',  // shown on loading screen
  isNew:true         // shows NEW badge (optional)
}
```

Add a matching `img/mygame.svg` for a custom thumbnail.

## File Structure

```
gamevault/
├── index.html       ← Homepage
├── search.html      ← Dedicated search page
├── favorites.html   ← Starred games
├── gamevault.js     ← All game data + shared logic
├── gamevault.css    ← CSS variables
├── .nojekyll        ← GitHub Pages config
├── games/
│   └── proxy.html   ← Universal game launcher
└── img/
    └── *.svg        ← Custom game thumbnails
```
