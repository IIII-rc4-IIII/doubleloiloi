---
name: doubleloiloi-dev
description: >-
  Runbook for serving, headless-testing, calibrating hitboxes/coordinates, and
  deploying the Double Loi Loi Phaser game. Use when starting the local game server,
  inspecting runtime game state with Puppeteer, calibrating stage background coordinates,
  or deploying to Firebase.
---

# Double Loi Loi Development & Testing Skill

## 1. Starting the Local No-Cache Server
`index.html` blocks `file://` execution. To serve the game locally with `Cache-Control: no-store`:

1. Read the configured port from `game-config.js` (`window.GameConfig.server.port`, default `8000`).
2. Free any existing process bound to port `8000` (as done in [`run_game.sh`](../../../run_game.sh)):
   ```bash
   lsof -ti tcp:8000 | xargs kill -9 2>/dev/null || true
   ```
3. Start the Python no-cache server (without opening a browser window when running headlessly):
   ```bash
   python3 -c "
   import http.server, socketserver
   class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
       def end_headers(self):
           self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
           self.send_header('Pragma', 'no-cache')
           self.send_header('Expires', '0')
           super().end_headers()
   socketserver.TCPServer.allow_reuse_address = True
   with socketserver.TCPServer(('', 8000), NoCacheHandler) as httpd:
       httpd.serve_forever()
   "
   ```

## 2. Automated Headless Verification (Puppeteer)
Use a local Puppeteer test script (e.g., an optional untracked `tools/test_game.js` script outside version control) to verify runtime state, physics bodies, stage selection, and scene transitions:

1. Ensure the local server is running on `http://localhost:8000`.
2. In Puppeteer (`page.evaluate`), `window.game` exposes the Phaser instance:
   - Retrieve scenes by key: `window.game.scene.getScene('MenuScene')` or `window.game.scene.getScene('GameScene')`.
   - **Stage Selection in Tests**: From `MenuScene`, call `menuScene.selectLevel(idx)` (or press keys `1`, `2`, `3`, `4` / `LEFT`, `RIGHT`) and `menuScene.startGame('loiloi_inside')` (valid IDs: `'loiloi'`, `'loiloi_inside'`, `'lamlam_outside'`, `'lamlam_inside'`).
   - **Inspecting Wave & Cooldown State**: In `GameScene`, inspect `scene.currentLevel`, `scene.wave`, `scene.totalEnemiesToSpawn`, `scene.player.getSpringRollCooldownProgress()`, and `scene.enemies.getChildren()`.
3. Debug hotkeys available in `GameScene` when `window.GameConfig.display.debug === true`:
   - `L`: Debug hook
   - `K`: Deal `1000` damage to all active enemies (`killAll`)
   - `P`: Pause / Resume
   - `M`: Toggle 8-bit MusicEngine

## 3. Calibrating Stage Background Coordinates (`1024x1024`)
All stage backgrounds in `assets/` (`Street.png`, `LoiLoiInside.png`, `LamLamOutside.png`, `LamLamInside.png`) are `1024x1024` with horizontal origin centered (`0.5, 0`).
- Asset-space coordinates `(assetX, assetY)` map to pixel coordinates on the `1024x1024` image via:
  - `pixel_x = 512 + assetX`
  - `pixel_y = assetY`
- Current calibrated `restaurantHitbox` values in [`game-config.js`](../../../game-config.js) (`window.GameConfig.levels`):
  - **`loiloi`** (`Street.png`): `assetX: -200, assetY: 500, assetWidth: 80, assetHeight: 160`
  - **`loiloi_inside`** (`LoiLoiInside.png`): `assetX: -112, assetY: 525, assetWidth: 250, assetHeight: 110`
  - **`lamlam_outside`** (`LamLamOutside.png`): `assetX: -212, assetY: 490, assetWidth: 80, assetHeight: 160`
  - **`lamlam_inside`** (`LamLamInside.png`): `assetX: -144, assetY: 535, assetWidth: 260, assetHeight: 110`
- Use optional local helper scripts under `tools/` (gitignored; e.g., `tools/find_coords.py`, `tools/test_coords.py` with `PIL.ImageDraw`, or `tools/coords.html`) to visually verify bounding boxes before updating `window.GameConfig.levels` in [`game-config.js`](../../../game-config.js).

## 4. Firebase Leaderboard & Hosting Deployment
- **Zero-Secrets Hosting Init**: `index.html` automatically loads Firebase configuration at runtime from `/__/firebase/init.json` on Firebase Hosting (and `firebase serve`), falling back gracefully to offline mode when running locally via `./run_game.sh` without a gitignored `firebase-config.js`. Keep `.firebaserc` local/gitignored (see `.firebaserc.example`).
- **Firestore Security Rules** ([`firestore.rules`](../../../firestore.rules)):
  - Collection `highscores/{scoreId}` allows public `read` and validated `create` only (`name` string 1–12 chars, `score` number `0 <= score < 500000`, `date` timestamp; `update` and `delete` are denied).
  - Client-side validation in `window.submitHighScore` enforces `/^[a-zA-Z0-9 ]{1,12}$/` and uppercases `name`.
- **Hosting Config** ([`firebase.json`](../../../firebase.json)):
  - Deploys `.` as public root (including `index.html`, `game-config.js`, `PATCH_NOTES.html`, and `assets/`) while ignoring dev files, `.example` templates, and markdown docs (`tools/**`, `run_game.sh`, `test_hitbox.js`, `firestore.rules`, `AGENTS.md`, `README.md`, `PATCH_NOTES.md`, `firebase-config.example.js`, `.firebaserc.example`, `**/.*/**`).
