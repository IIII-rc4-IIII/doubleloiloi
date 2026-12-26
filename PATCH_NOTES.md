# 🥟 Double Loi Loi — Patch Notes & AI Model History

Here's everything new in **Double Loi Loi**, plus the complete timeline of how the game evolved from its very first prototype to today—built iteratively in **Antigravity** as each new generation of **Gemini** models was released!

---

## 🎵 v2.1: The Lyria Arcade Soundtrack Update
**December 2026** · 🤖 **Models:** *Gemini 4 Neon & Lyria*

### 🎸 Remixed 16-Bit Arcade Soundtrack
- **Main Stage Tribute Theme**: Upgraded the original 8-bit A-minor pentatonic loop into a full Lyria-generated 90s arcade fighting-game remix (*Midnight Market Showdown*), blending retro chiptune leads, FM brass, funk-rock guitar, and plucked pipa accents.
- **Dynamic Boss Wave Music**: Every 5th wave (when the **Wrecking Ball** boss drops) automatically crossfades into a dedicated high-tempo boss battle theme, then smoothly crossfades back to the main track when the next normal wave starts.
- **Hybrid Web Audio Engine**: Routes looping MP3 tracks through Web Audio `GainNode` for consistent volume balance and smooth crossfades on both desktop and iOS Safari, while keeping real-time Web Audio combat SFX intact and retaining automatic fallback to the procedural 8-bit synth.
- **Pause & Mute Sync**: Pausing (`P` / `PAUSE`) or muting (`M` / `MUSIC`) cleanly pauses and resumes playback from the exact track position.

---

## 🚀 v2.0 — The Multi-Stage & Boss Expansion
**October – November 2026** · 🤖 **Models:** *Gemini 4 Argon, Gemini 3.8 Flash & Gemini 3.1 Flash Image*

### 🏮 4 Playable Stages
- **Pick Your Restaurant**: Choose from 4 stages right on the title screen (tap a card or press `1`–`4`):
  - **Loi Loi (Outside)** — The classic Melbourne storefront.
  - **Loi Loi (Inside)** — Defend the dining room, red *"Enjoy Ice Cold"* drink fridge, and gold wall characters!
  - **Lam Lam (Outside)** — Guard the iconic yellow Northcote shopfront.
  - **Lam Lam (Inside)** — Hold the line inside the dining room before they trash the kitchen counter!
- **Custom Game Over Editions**: Each stage has its own *Daily Pixel* newspaper front page, disaster photo, and story if the restaurant falls.

### 🚜 New Enemies & Wrecking Ball Bosses
- **New Threats & Fresh Enemy Art**:
  - **Refreshed Tradie Sprites** (including the new **Stop-Sign Traffic Controller**) and **Tougher Tradies** joining the crew from Wave 2.
  - **Speedy Property Developers** sprint in starting Wave 3.
  - **Bulldozers** rumble down the street from Wave 4 with massive health.
- **Escalating Wrecking Ball Boss Fights**: Every 5th wave brings in a giant **Wrecking Ball**—and each boss wave adds another one to the fight (1 on Wave 5, 2 on Wave 10, and so on).
- **Exponential Wave Scaling**: Enemies get faster, tougher, and visibly **bigger** in later waves so you can spot the heavy hitters at a glance.

### 🥊 Combat, Cooldowns & Art Polish
- **Spring Roll Cooldown & HUD Meter**:
  - Firing a heat-seeking **Spring Roll** from a distance now has a **3-second cooldown**, while close-range grapple throws can still be used anytime.
  - A **Spring Roll HUD badge** right under the health bar (plus the clock-style recharge ring on the mobile Throw button) shows your live cooldown pie and lights up **READY** when you're good to fire.
- **Smoother Homing & Boosts**: Spring rolls spin through the air, curve smoothly toward the nearest attacker, and get the **Soy Sauce** damage boost.
- **Refreshed Fighter Art**: Normalized **Idle**, **Punch**, **Kick**, and **Throw** sprites with clean alpha edges so every attack flows without size jumps or white halos.
- **Snappier Movement & Hits**: Diagonal walking speed now matches straight-line speed, and punches/kicks register one clean hit per swing.

### 🍾 Power-Ups
- **Transparent Pixel Art**: Updated icons and scaling for **Soy Sauce** (Frenzy), **Beer** (Bonus Points), and **Hammer** (Repair Restaurant).
- **Bounce-Out Drops**: Defeated enemies toss pickups onto the street with a quick bounce so you can actually see what you're grabbing.

### 📱 Better on iPhone, Mobile & Desktop
- **Quick Mobile Controls**: Dedicated top buttons to **Pause/Resume**, **Mute/Unmute Music**, and **Exit** to the home screen at any time.
- **Return to Stage Select (`ESC` / `EXIT`)**: Pause and return to the home screen mid-match (with a quick **YES / NO** confirmation) to switch stages while keeping your high score saved. Tapping any stage card instantly selects and launches that level.
- **Full Street View in Portrait**: Holding your phone vertically fits the whole stage width on screen, with the D-Pad and buttons tucked neatly underneath instead of covering the action.
- **Landscape Tip**: A compact top banner reminds you to rotate sideways for the biggest fullscreen view.
- **Crisp Retina Graphics & Rich Link Previews**: Sharpened all menus, stage cards, scores, and damage popups for high-DPI phone screens, plus updated social preview artwork when sharing the game link in iMessage.
- **Security & Open-Source Polish**: Hardened Cloud Firestore leaderboard rules, added Subresource Integrity (SRI) verification, and prepared the repository for GitHub.

---

## 🎯 v1.3 — Dual-Mode Throws, Pathfinding & Wrecking Ball Art
**May 2026** · 🤖 **Models:** *Gemini 3.5 / 3.1 & Image Generation*

- **Dual-Mode Throw (`C` / `THROW`)**:
  - **Close-Range Grapple**: Press Throw right next to an enemy to grab and hurl them across the street, knocking down anyone in their path.
  - **Ranged Spring Roll**: Press Throw from a distance to launch a spinning, heat-seeking **Spring Roll** at the nearest attacker.
- **Spinning Projectiles & Off-Screen Despawn**: Fixed spring roll rotation so projectiles spin continuously in flight and cleanly despawn once they leave the street instead of boomeranging back.
- **Wrecking Ball Vehicle Art**: Generated custom pixel-art machinery for the heavy boss unit to match the street perspective.
- **Smarter Doorway Pathfinding**: Calibrated the restaurant doorway target and street boundaries so attackers march straight to the front doors at an angle—and stay near the entrance when hit instead of snapping back down to the road.
- **HUD & Local Server Guardrails**: Fixed top-left health bar anchoring across screen resizes, added the `run_game.sh` local server launcher with a friendly `file://` CORS safeguard screen, and added the **PolyForm Noncommercial License**.

---

## ⚡ v1.2 — Phaser 4 Upgrade, Object Pooling & Responsive Viewport
**February 2026** · 🤖 **Model:** *Gemini 3.1*

- **Zero-Stutter Object Pooling**: Re-engineered enemies, spring roll projectiles, and power-ups to use pre-allocated Phaser object pools—reusing instances instead of creating and destroying objects mid-brawl so frame rates stay locked at 60 FPS without garbage-collection pauses.
- **Phaser 4 Engine Upgrade**: Migrated the renderer and Arcade Physics pipeline to **Phaser 4.0.0**.
- **Responsive Camera & Viewport Engine**: Built the unified `DESIGN_HEIGHT = 600` world coordinate system (`cx = 0`) and dynamic camera zoom/scroll logic so the street scales cleanly across desktop monitors and mobile screens without breaking hitboxes.

---

## 🛡️ v1.1 — Spec-Driven Architecture, Double Dragon Bounce & Security
**Late December 2025 – January 2026** · 🤖 **Model:** *Gemini 3.0*

- **Spec-Driven Development (`game-config.js`)**: Decoupled all gameplay balance, fighter stats, wave rules, UI strings, and hitboxes out of `index.html` into a single source of truth (`window.GameConfig`).
- **Classic "Double Dragon" Bobbing**: Tuned and synchronized the rhythmic sine-wave walking bounce across both the player and oncoming enemies.
- **2.5D Angled Restaurant Hitbox**: Positioned and rotated the restaurant defense zone to align with the isometric storefront windows and doors.
- **Touch Restart Guard**: Updated the Game Over screen on mobile so tapping the high-score name input or leaderboard no longer accidentally restarts the match before you can save your score.
- **Automated Security Scanning**: Integrated **Semgrep** static analysis into the development workflow to catch DOM/XSS and configuration issues early.

---

## 🎮 v1.0 — Arcade Genesis, 8-Bit Audio & Global Leaderboard
**December 2025** · 🤖 **Models:** *Gemini 2.5 & Nano Banana (Image Generation)*

- **The Original Defense Brawler**: Built the initial single-file Phaser prototype from colored placeholder boxes into a playable street brawler defending **Loi Loi** from waves of oncoming construction workers.
- **Original Pixel Art Cast & Storefront**:
  - Created the classic **Loi Loi** street scene (`Street.png`) complete with white road markings and construction barriers.
  - Designed the hero fighter sprites (**Idle**, **Punch**, **Kick**, **Throw**), **Tradie** enemies (`Worker1`, `Worker2`), **Spring Roll** projectile, and **Smoke Puff** hit effects using **Nano Banana** transparency processing.
- **Title Screen & *The Daily Pixel* Game Over**:
  - Added the retro arcade title screen with flashing *"Press Start"* text.
  - Created the satirical *Daily Pixel* newspaper front page (*"LOI LOI IN RUINS!"*) shown when the restaurant's health hits zero.
- **Procedural 8-Bit Chiptune & SFX**: Built a custom zero-dependency **Web Audio API Music Engine** synthesizing a 130 BPM retro arcade Double Dragon-inspired soundtrack and classic punch, kick, hit, and power-up sound effects in real time (with `M` to mute and `P` to pause).
- **Power-Up Drops & Wave Progression**: Added **Soy Sauce** (10-second 1.5x speed & 2x damage Frenzy Mode with gold tint), **Beer** (bonus score), and **Hammer** (restaurant HP repair), plus multi-wave spawning and screen-shake hit feedback.
- **Mobile Touch Controls & Firebase Hall of Fame**: Added the on-screen virtual D-Pad and action buttons (`PUNCH`, `KICK`, `THROW`), fixed iOS Web Audio unlock on first touch, and launched live on **Firebase Hosting** (`doubleloiloi.web.app`) with a global **Cloud Firestore** high-score leaderboard.
