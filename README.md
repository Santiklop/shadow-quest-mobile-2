# Shadow Quest

A tiny browser puzzle game built together by a dad and his 12-year-old daughter.

A girl explores a shadowy dungeon, solves three logical puzzles to earn three coins, then visits the Summoning Altar to choose a companion — a **cat** or a **dog** — who follows her on her adventure. Visual style inspired by *Solo Leveling*.

## How to play

- **Desktop move:** Arrow keys or `WASD`
- **Desktop interact:** `SPACE` or `ENTER` when near a glowing object
- **Mobile move:** Drag the on-screen joystick
- **Mobile interact:** Tap the `Interact` button when near a glowing object
- Solve the three puzzles (blue glowing circles):
  1. **Rune Sequence** — memorize and repeat the order.
  2. **Arcane Lock** — decipher a 3-digit code from riddles.
  3. **Shadow Pairs** — match three pairs of shadow symbols.
- Once you have 3 coins, the purple altar awakens — walk to it and choose a pet.
- Keep running around the dungeon with your new companion!

## Run locally

For the best mobile and installable experience, serve the folder over HTTP instead of opening `index.html` directly so the service worker and manifest can load.

Examples:

- `python -m http.server 8080`
- `npx serve .`

Then open `http://localhost:8080/`.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, pick the main branch and `/` (root).
4. Save. Your game will be live at `https://<username>.github.io/<repo>/`.
5. Open that HTTPS URL in iPhone Safari.
6. Optional: use **Share → Add to Home Screen** to launch it like a small app.

## Mobile notes

- The game now scales to smaller screens and is tuned for **landscape** orientation on phones.
- Safari audio starts after the first touch on the joystick or buttons.
- A manifest and service worker are included so the hosted version can be installed and cached for quicker repeat launches.

## Files

- `index.html` — page and puzzle UI
- `style.css` — dark blue/purple "System" theme and mobile layout
- `game.js` — world, movement, puzzles, shop, pet following, and touch controls
- `manifest.webmanifest` / `sw.js` — install/offline support for hosted builds
