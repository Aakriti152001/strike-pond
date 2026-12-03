# Strike Pond (Stillwater – Koi Garden)

A top-down koi pond game: strike the crocodiles and frogs with pebbles, with
Day, Night, Autumn and Spring modes. This project is the exact game from the
Claude Artifact, packaged as a standalone Vite site ready for Netlify.

## Project layout

```
index.html          page markup (HUD, canvas, mode dock)
src/style.css       all styles (bundled by Vite)
public/game.js     the complete game: art, animation, sound, gameplay
public/favicon.svg  favicon
netlify.toml        Netlify build + headers config
vite.config.js      Vite config
prebuilt/           ready-to-upload copy of the site (see "Option A")
```

There are no image or audio files to ship: all artwork is drawn in code and all
sound (music, water, frogs, birds, wind, effects) is synthesised in the browser
with the Web Audio API. The only external files are the two Google Fonts
(Fraunces, Nunito); the page falls back to Georgia / system fonts without them.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
npm run preview    # serves dist/ locally
```

Node 18 or newer is required (Node 20 is set in `.nvmrc` and `netlify.toml`).

## Deploy to Netlify

### Option A: drag and drop (fastest, no build needed)
1. Go to https://app.netlify.com/drop
2. Drag the **`prebuilt`** folder onto the page.
3. Netlify gives you a public `https://<name>.netlify.app` URL.

### Option B: from Git (recommended, auto-redeploys on every push)
1. Put this folder in a GitHub / GitLab / Bitbucket repository.
2. In Netlify: **Add new site -> Import an existing project**, pick the repo.
3. Settings are read from `netlify.toml` and should show as:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy**. Done.

### Option C: Netlify CLI
```bash
npm install
npm run build
npx netlify-cli deploy --prod --dir=dist
```

## Notes
- **Sound** starts automatically, but browsers only allow audio after the first
  tap, click or key press on a page. If sound is blocked, the first interaction
  starts it (a hint appears after a few seconds).
- **Camera hand-strike** code is included and works over HTTPS (Netlify serves
  HTTPS). The Camera button was removed from the dock earlier in the design, so
  there is no on-screen toggle, same as the Artifact.
- The game saves nothing; there is no backend.
