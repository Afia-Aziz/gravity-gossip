# Gravity Gossip

Short Phaser 3 playable. You’re working a café shift where gossip notes sit on tables, and each table has its own gravity. Flip a table and the notes fly to the table paired with it (above or below). Then tap a guest to share whatever note landed on their table.

Goal is simple: get 3 correct secrets across before you make 3 mistakes or the timer hits zero.

I built this for a playable-ad style brief (single HTML, small file size, works on phones). Guests, outfits, accessories, and which secret each person wants all reshuffle every round so it doesn’t feel copy-pasted.

## How to play

1. Look at the icon in each guest’s bubble — that’s what they want.
2. Tap a **table** to flip gravity and move notes.
3. Tap a **guest** to share the note currently on their table.
4. Match icon → score. Wrong note → drama.

- Win: 3 correct shares
- Lose: 3 wrong shares, or 60 seconds run out

Controls are also shown on the menu and at the bottom of the game screen.

## Setup

Needs Node.js (recent LTS is fine).

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:8080`).

To check the production build:

```bash
npm run build
npm run preview
```

## AppLovin HTML build

```bash
npm run build
```

That outputs one self-contained HTML file with JS, CSS, and images inlined as base64. No external asset requests.

Use either:

- `dist/index.html`
- `submission/GravityGossip-AppLovin.html` (same build, copied for handoff)

File size is about 1.2 MB, under the 5 MB limit.

## What’s in the repo

```text
src/
  main.js
  style.css
  config/gameConfig.js
  assets/base64Assets.js
  scenes/
  objects/
  systems/
  ui/
  utils/
scripts/generate-assets.mjs
submission/GravityGossip-AppLovin.html
```

- `scenes` — boot, menu, game, result
- `objects` — tables, guests, notes, props
- `systems` — round setup + gravity launches
- `assets/base64Assets.js` — embedded images

Optional: `npm run generate-assets` if you want to regenerate the tiny PNGs.

## Assumptions

- Designed at 720×1280 (portrait). Phaser FIT scaling keeps it playable on phones, tablets, and desktops. Landscape just letterboxes.
- Gravity only moves notes between vertical pairs. That kept the puzzle readable for a short playable.
- You tap the guest to share on purpose. Notes can pass a wrong table without auto-scoring.
- Art is small generated PNGs plus shapes drawn in code, so the package stays light and license-safe.
- No audio. Avoids mute/autoplay issues on ad networks and saves size.
- Install CTA points at `https://playables42.com/` for now. Change `CTA_URL` in `src/config/gameConfig.js` for a real store link. Uses `mraid.open` when MRAID exists, otherwise `window.open`.

## Trade-offs

I kept one clear mechanic and a short round instead of adding levels, story, or full physics. That fits a playable better and made it easier to stay under 5 MB.

Also skipped custom font files and heavy effects for the same reason — size and reliability inside an ad webview.

## If I had more time

- A short first-run pointer tutorial
- A couple of SFX after the first tap
- A harder layout / second café floor
- More feedback juice on correct deliveries
- Basic automated smoke tests in CI

## Stack

Phaser 3.80.1, Vite, vite-plugin-singlefile.
