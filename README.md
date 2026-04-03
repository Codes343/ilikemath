# 🎮 GameVault

A mobile-first unblocked gaming portal built for GitHub Pages.

## Deploy to GitHub Pages

1. Create a new repo on GitHub (e.g. `gamevault`)
2. Upload all files — keep the folder structure intact:
   ```
   index.html
   favorites.html
   .nojekyll
   games/
     polytrack.html
     retrobowl.html
     ... (all game files)
   ```
3. Go to **Settings → Pages → Source: Deploy from branch → main → / (root)**
4. Your site will be live at `https://yourusername.github.io/gamevault/`

## How It Works

- **Each game has its own standalone HTML page** in `/games/`
- If a game site gets blocked, the individual page still loads — just the iframe content may be affected
- Games are embedded via `<iframe>` with full `allow` and `sandbox` permissions
- The loading screen auto-hides when the game loads
- If a game fails to load after 12 seconds, an error screen appears with a back button
- Tab clock updates every second in the browser tab title
- Favorites are saved in `localStorage`
- Settings (scanlines, clock, animations) persist via `localStorage`

## Adding New Games

Copy any game page from `/games/` and update:
- `src` on the iframe to the new game URL
- The emoji, name, category
- Add the card to `index.html` in the `games` array

## Mobile Features

- Sticky topbar with back button on every game page
- Touch-optimized controls (no hover dependencies)
- Fullscreen button on every game
- Bottom nav bar
- No zoom (max-scale=1.0)
- Safe area insets for notched phones
