# Double Loi Loi — Workspace Rules

## Architecture & Separation of Concerns
- **Zero-Build Stack**: The entire game runs from [`index.html`](./index.html) (loading Phaser `4.0.0` via CDN and Firebase `11.0.2` ES modules) paired with [`game-config.js`](./game-config.js). Do not introduce bundlers or build steps unless explicitly requested.
- **Configuration Decoupling**: All gameplay balance values, stage definitions (`levels`), entity stats, physics hitbox percentages, wave scaling parameters, and UI strings MUST be defined in [`game-config.js`](./game-config.js) under `window.GameConfig`—never hardcoded inside scene or entity logic in `index.html`. Keep Firebase credentials out of Git: production Hosting auto-loads `/__/firebase/init.json` (with optional gitignored `firebase-config.js` overrides documented in `firebase-config.example.js`).
- **Multi-Stage System (`GameConfig.levels`)**:
  - Playable stages (`loiloi`, `loiloi_inside`, `lamlam_outside`, `lamlam_inside`) are configured in `window.GameConfig.levels`, each defining its own `id`, `name`, `label`, `textureKey`, `backgroundImage`, `ruinedTextureKey`, `ruinedImage`, `restaurantHitbox`, and Game Over `newspaper` (`headline`, `image`, `caption`, `article`).
  - `LoadingScene` dynamically preloads each level's `backgroundImage` and `ruinedImage`.
  - `MenuScene` manages stage selection (`window.selectedLevelId`) and passes `{ levelId }` into `GameScene.init(data)`, which resolves `this.currentLevel`.
- **Enemy Roster & Wave Scaling**:
  - Enemies (`A`–`E` and `BOSS`) use weighted spawning via `GameConfig.level.enemies.spawnPool` and per-wave exponential stat/size scaling via `GameConfig.level.enemies.statScaling` (`hpGrowthRate`, `hpRandomVariance`, `speedGrowthRate`, `scalePerHpIncrease`, `maxScaleMultiplier`).
  - Individual enemy types may override default AI hitbox dimensions via a per-type `physics` block (`width_pct`, `height_pct`, `offset_x_pct`, `offset_y_pct`).
  - Boss waves (`wave % bossFrequency === 0`) spawn escalating counts of `BOSS` (`wrecking_ball`) units (`bossBaseCount + (bossWaveIndex - 1) * bossAdditionalPerBossWave`).
- **Combat & Throw Cooldown Mechanics**:
  - **Dual-Mode Throw**: Pressing Throw (`C` / `#btn-throw`) checks `Player.findGrabTarget()` first (`60px` radius). Close-range grapple throws have **no cooldown**, whereas ranged `SpringRoll` projectile throws require `canThrowSpringRoll()` (`cooldownMs: 3000`) and update both the canvas HUD (`updateSpringRollCooldownHUD`) and mobile button CSS (`#btn-throw` `--value` conic-gradient and `.on-cooldown`).
  - **Single-Hit Registration & Diagonal Normalization**: Melee attacks (`punch`, `kick`) track hit targets per swing in `this.attackHitbox.hitEnemies = new Set()`, and diagonal movement velocities are normalized by `Math.SQRT1_2`.
- **Audio Engine**: Sound effects and pentatonic background music are procedurally synthesized in real time via `MusicEngine` (Web Audio API oscillators and pre-allocated noise buffers). Avoid adding external audio files unless requested.
- **Object Pooling**: Enemies (`this.enemies`), projectiles (`this.projectiles`), and power-ups (`this.powerups`) use Phaser group pooling (`getFirstDead(false)` / `get()` + `.init(...)`). Never destroy pooled instances on death/despawn; deactivate them with `setActive(false).setVisible(false)` and `body.setEnable(false)`.

## Coordinate System, Viewport & Rendering Invariants
- **Logical World Space & Shared Viewport**:
  - All scenes (`LoadingScene`, `MenuScene`, `GameScene`) use a fixed `DESIGN_HEIGHT = 600` with horizontal origin centered at `cx = 0` and compute camera viewports via `computeSceneViewport(width, height, bgWidth, bgHeight, reserveControlsSpace)`.
  - `MIN_WORLD_WIDTH` equals `maxWorldWidth` so the full stage width remains visible in both landscape and mobile portrait orientations. In `GameScene` (`reserveControlsSpace = true`), portrait mode reserves top space for `#orientation-banner` and bottom space for `#touch-controls`.
- **Crisp Retina Text & WebGL Filtering**:
  - WebGL config uses `pixelArt: false`, `antialias: true`, and `roundPixels: true`.
  - Every Phaser text object must set its resolution via `getTextResolution(zoom)` and call `sharpenText(textObj, zoom)` on creation and inside `handleResize` so text remains sharp on high-DPR mobile screens.
- **Background-Relative Hitboxes**: Stage backgrounds (`1024x1024`) have origin `(0.5, 0)` at `x = 0`. Background-anchored hitboxes (`this.currentLevel.restaurantHitbox`) scale relative to `this.bg`:
  - `hx = this.bg.x + (rb.assetX * this.bg.scaleX)`
  - `hy = this.bg.y + (rb.assetY * this.bg.scaleY)`
- **Street Bounds & Depth Sorting**:
  - Walkable vertical street bounds are governed by `GameConfig.level.globals.streetYStart` (`410`) and `streetYEnd` (`580`).
  - All active entities (`player`, `enemies`, `projectiles`, `powerups`) must update their depth every frame to match their Y coordinate (`entity.setDepth(entity.y)`), while `this.bg` stays at `-1000` and HUD/overlays stay at `>= 1000`.
- **Input Normalization & Tap Guards**:
  - Always read player actions through `InputManager.getCommand(cursors, keys)` so desktop keyboard (`Arrow Keys`, `Z`, `X`, `C`) and mobile virtual touch controls (`#touch-controls`) stay in sync.
  - Interactive UI elements (`#leaderboard-overlay`, `#game-over-screen` form inputs, and `MenuScene` `interactiveLevelZones`) must stop event propagation or filter `currentlyOver` so taps do not accidentally start or restart the game.

## Asset & Config Cache-Busting & Patch Notes
- When modifying [`game-config.js`](./game-config.js) or replacing sprite/background assets in [`assets/`](./assets/), increment the `?v=` query parameter in [`index.html`](./index.html) (both `<script src="game-config.js?v=...">` and `LoadingScene` asset URLs) as well as level asset URLs in `game-config.js` (`levels[].backgroundImage`, `ruinedImage`, `newspaper.image`).
- Keep [`PATCH_NOTES.md`](./PATCH_NOTES.md) and [`PATCH_NOTES.html`](./PATCH_NOTES.html) in sync when documenting player-facing updates (`PATCH_NOTES.html` is deployed publicly via Firebase Hosting, while `PATCH_NOTES.md` is excluded in `firebase.json`).

## Environment Guardrails
- **Local Server Required**: `index.html` intentionally halts execution on `file://` URLs to prevent CORS failures. Always serve over HTTP (default port `8000`).
- **Xcode CLI License Note**: If `/usr/bin/git` or `xcrun` hangs prompting for the Xcode license agreement in non-interactive shells, avoid blocking on `git` commands until the license is accepted on the host machine.
