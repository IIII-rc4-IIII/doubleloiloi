# 🥟 Double Loi Loi: Patch Notes & AI Model History

Here's everything new in **Double Loi Loi**, plus the full timeline of how the game evolved from its first prototype to today, built iteratively in **Antigravity** as each new generation of **Gemini** models launched.

---

## ✨ v2.1.3: Breathing Animation Fix, "Our Story" Modal & Instant Cache Revalidation
**December 2026** | 🤖 **Model:** *Gemini 4 Neon*

### 🥊 Animation & Title Screen Polish
- **Restored Idle Breathing & Tuned Stride/Rumble**: Fixed `Entity.applyBobbing()` to scale vertical offsets by sprite `scaleY` so the hero visibly breathes when idle (`2px`) and bounces with the classic *Double Dragon* stride (`5px`). Tuned enemies to a subtler staggered walk stride (`2px` with per-enemy phase offsets), gave **Bulldozers** and **Wrecking Balls** a subtle engine rumble instead of hopping, and grounded sprite origin at the start of punches, kicks, and throws.
- **"Our Story" Modal & Refreshed Title Screen**: Added an in-game **`[ STORY ]`** parchment dialog sharing the Melbourne tribute behind Loi Loi and Lam Lam alongside a paired **`[ LEADERBOARD ]`** pill, smooth menu intro reveal, sharper high-DPR typography, and a framed controls bar.
- **Instant Hosting Refresh (`firebase.json`)**: Added `Cache-Control: no-cache` for `/` and `**/*.html` so browsers always revalidate `index.html` and `PATCH_NOTES.html` on reload rather than serving hour-old cached pages, with `game-config.js?v=27`.

---

## 🚜 v2.1.2: Relentless Siege AI & Heavy Vehicle Resistance
**December 2026** | 🤖 **Model:** *Gemini 4 Neon*

### ⚔️ Smarter, Tougher Storefront Defense
- **Relentless Restaurant Targeting**: Enemies no longer get distracted chasing the player for 3 seconds after taking a hit—once hit-stun ends, they march straight back for the storefront (and hitting an attacker already at the door doesn't reset its 2-second swing timer), making **Kick** knockback and **Throw** positioning matter far more.
- **Heavy Siege Vehicle Resistance**: **Bulldozers** and **Wrecking Ball** bosses now shrug off 50% of hit-stun and knockback and cannot be grapple-thrown—pressing **Throw** next to one cleanly skips the grab and fires a homing **Spring Roll** instead (or grabs a nearby worker).
- **Combat Polish**: Cancelled overlapping stun timers on rapid hits and fixed knockback direction when grapple-throwing enemies to the left, with `game-config.js?v=21` cache-busting.

---

## 🎸 v2.1.1: Main Theme Remix Upgrade
**December 2026** | 🤖 **Models:** *Gemini 4 Neon & Lyria*

### 🎵 Refreshed Main Stage Theme
- **New Main Soundtrack (*Winner Takes The Alley*)**: Replaced the initial main stage track with a harder-hitting 16-bit chiptune metal arcade remix, trimmed cleanly for seamless looping and loudness-matched to the boss theme so combat SFX stay punchy in the mix.
- **Instant Cache-Busting**: Bumped `music_main.mp3?v=2` and `game-config.js?v=20` so players pick up the updated soundtrack automatically on refresh.

---

## 🎵 v2.1: The Lyria Arcade Soundtrack & Security Update
**December 2026** | 🤖 **Models:** *Gemini 4 Neon & Lyria*

### 🎸 Remixed 16-Bit Arcade Soundtrack
- **Main Stage Tribute Theme**: Upgraded the original 8-bit A-minor pentatonic loop into a full Lyria-generated 90s arcade fighting-game remix (*Midnight Market Showdown*), blending retro chiptune leads, FM brass, funk-rock guitar, and plucked pipa accents.
- **Dynamic Boss Wave Music**: Every 5th wave (when the **Wrecking Ball** boss drops) automatically crossfades into a dedicated high-tempo boss battle theme, then smoothly crossfades back to the main track when the next normal wave starts.
- **Hybrid Web Audio Engine**: Preloads and plays looping MP3 tracks through Web Audio for balanced volume and smooth crossfades on both desktop and iOS Safari, keeping real-time combat sound effects crisp with automatic fallback to the procedural 8-bit synth.
- **Pause & Mute Sync**: Pausing (`P` / `PAUSE`) or muting (`M` / `MUSIC`) smoothly fades out the soundtrack and resumes from the exact track position, while keeping combat SFX active when music is muted.

### 🛡️ Security & Leaderboard Protection
- **Firebase App Check (reCAPTCHA Enterprise)**: Added Firebase App Check with automatic token refresh using reCAPTCHA Enterprise to protect the global Hall of Fame leaderboard from automated spam and bot submissions.
- **HTTP Security Headers**: Configured Firebase Hosting with strict HTTP security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`).

---

## 🚀 v2.0: The Multi-Stage & Boss Expansion
**October – November 2026** | 🤖 **Models:** *Gemini 4 Argon, Gemini 3.8 Flash & Gemini 3.1 Flash Image*

### 🏮 4 Playable Stages
- **Pick Your Restaurant**: Choose from 4 stages right on the title screen (tap/click a stage card to jump straight in, or select with `1`–`4` or Left/Right arrows and press `Enter` / `Space`):
  - **Loi Loi (Outside)**: The classic Melbourne storefront.
  - **Loi Loi (Inside)**: Defend the dining room, red *"Enjoy Ice Cold"* drink fridge, and gold wall characters!
  - **Lam Lam (Outside)**: Guard the iconic yellow Northcote shopfront.
  - **Lam Lam (Inside)**: Hold the line inside the dining room before they trash the kitchen counter!
- **Custom Game Over Editions**: Each stage has its own *Daily Pixel* newspaper front page, disaster photo, and story if the restaurant falls.

### 🚜 New Enemies & Wrecking Ball Bosses
- **Expanded Crew & Fresh Enemy Art**:
  - **Refreshed Tradies**, the new **Stop-Sign Traffic Controller**, and heavy-hitting **Jackhammer Tradies** joining the brawl from Wave 2.
  - **Speedy Property Developers** sprint in starting Wave 3.
  - **Bulldozers** rumble down the street from Wave 4 with massive health and custom vehicle hitboxes.
- **Escalating Wrecking Ball Boss Fights**: Every 5th wave brings in a giant **Wrecking Ball** (worth 5,000 points), and each boss wave adds another one to the fight (1 on Wave 5, 2 on Wave 10, and so on).
- **Exponential Wave Scaling**: Waves grow larger and spawn faster, while enemies get tougher, faster, and visibly **bigger** in later waves so you can spot the heavy hitters at a glance.

### 🥊 Combat, Cooldowns & Art Polish
- **Spring Roll Cooldown & HUD Meter**:
  - Firing a heat-seeking **Spring Roll** from a distance now has a **3-second cooldown**, while close-range grapple throws can still be used anytime.
  - A **Spring Roll HUD badge** right under the health bar (plus a clock-style recharge ring on the mobile Throw button) shows your live cooldown progress and lights up **READY** when you're good to fire.
- **Smoother Homing & Boosts**: Spring rolls spin through the air, curve smoothly toward the nearest active attacker, and benefit from the **Soy Sauce** 2x damage boost (along with grapple throws and melee strikes).
- **Refreshed Fighter Art**: Normalized **Idle**, **Punch**, **Kick**, and **Throw** sprites with clean alpha edges so every attack flows without size jumps or white halos.
- **Snappier Movement & Hits**: Diagonal walking speed now matches straight-line speed, and punches and kicks register one clean hit per enemy per swing.

### 🍾 Power-Ups
- **Transparent Pixel Art**: Updated icons and scaling for **Soy Sauce** (Frenzy), **Beer** (Bonus Points), and **Hammer** (Repair Restaurant).
- **Bounce-Out Drops**: Defeated enemies toss pickups onto the street with a quick bounce and brief grace delay so you can clearly see what you're grabbing.

### 📱 Better on iPhone, Mobile & Desktop
- **Quick Mobile Controls**: Dedicated top buttons to **Pause/Resume**, **Mute/Unmute Music**, and **Exit** to the home screen at any time.
- **Return to Stage Select (`ESC` / `EXIT`)**: Pause and return to the title screen mid-match (with a quick **YES / NO** confirmation) to switch stages while saving any new local high score.
- **Full Street View in Portrait**: Holding your phone vertically fits the whole stage width on screen, with the D-Pad and action buttons tucked neatly underneath instead of covering the action.
- **Landscape Tip**: A compact top banner reminds you to rotate sideways for the biggest fullscreen view.
- **Crisp Retina Graphics & Rich Link Previews**: Sharpened all menus, stage cards, scores, and damage popups for high-DPI phone screens, plus updated OpenGraph preview artwork when sharing the game link.
- **Security & Open-Source Polish**: Hardened Cloud Firestore leaderboard rules (strict schema, alphanumeric name checks, score bounds, and create-only writes), moved Firebase Hosting config to zero-secrets auto-initialization, added Subresource Integrity (SRI) verification for Phaser, and prepared the repository for GitHub.

---

## 🎯 v1.3: Dual-Mode Throws, Pathfinding & Wrecking Ball Art
**May 2026** | 🤖 **Models:** *Gemini 3.5 / 3.1 & Image Generation*

- **Dual-Mode Throw (`C` / `THROW`)**:
  - **Close-Range Grapple**: Press Throw right next to an enemy to grab and hurl them in a high arc across the street for heavy slam damage and knockback.
  - **Ranged Spring Roll**: Press Throw from a distance to launch a spinning, heat-seeking **Spring Roll** at the nearest attacker.
- **Spinning Projectiles & Off-Screen Despawn**: Fixed spring roll rotation so projectiles spin continuously in flight and cleanly despawn once they leave the screen instead of boomeranging back.
- **Wrecking Ball Vehicle Art**: Generated custom pixel-art machinery for the heavy boss unit to match the street perspective.
- **Smarter Doorway Pathfinding**: Calibrated the restaurant doorway target and street boundaries so attackers march straight to the front doors at an angle, and stay near the entrance when hit instead of snapping back down to the road.
- **HUD & Local Server Guardrails**: Fixed top-left health bar anchoring across screen resizes, added the `run_game.sh` local server launcher with a friendly `file://` CORS safeguard screen, and added the **PolyForm Noncommercial License**.

---

## ⚡ v1.2: Phaser 4 Upgrade, Object Pooling & Responsive Viewport
**February 2026** | 🤖 **Model:** *Gemini 3.1*

- **Zero-Stutter Object Pooling**: Re-engineered enemies, spring roll projectiles, and power-ups to use pre-allocated Phaser object pools, reusing instances instead of creating and destroying objects mid-brawl so frame rates stay smooth without garbage-collection pauses.
- **Phaser 4 Engine Upgrade**: Migrated the WebGL renderer and Arcade Physics pipeline to **Phaser 4.0.0**.
- **Responsive Camera & Viewport Engine**: Built a unified logical world coordinate system and dynamic camera zoom so the street scales cleanly across desktop monitors and mobile screens without breaking hitboxes.

---

## 🛡️ v1.1: Spec-Driven Architecture, Double Dragon Bounce & Security
**Late December 2025 – January 2026** | 🤖 **Model:** *Gemini 3.0*

- **Spec-Driven Development (`game-config.js`)**: Decoupled all gameplay balance, fighter stats, wave rules, UI strings, and hitboxes out of `index.html` into a single configuration file.
- **Classic "Double Dragon" Bobbing**: Tuned and synchronized the rhythmic sine-wave walking bounce across both the player and oncoming enemies.
- **2.5D Angled Restaurant Hitbox**: Positioned and rotated the restaurant defense zone to align with the isometric storefront windows and doors.
- **Touch Restart Guard**: Updated the Game Over screen on mobile so tapping the high-score name input or save button no longer accidentally restarts the match before you can submit your score.
- **Automated Security Scanning**: Integrated **Semgrep** static analysis into the development workflow to catch DOM/XSS and configuration issues early.

---

## 🎮 v1.0: Arcade Genesis, 8-Bit Audio & Global Leaderboard
**December 2025** | 🤖 **Models:** *Gemini 2.5 & Nano Banana (Image Generation)*

- **The Original Defense Brawler**: Built the initial single-file Phaser prototype from colored placeholder boxes into a playable street brawler defending **Loi Loi** from waves of oncoming construction workers.
- **Original Pixel Art Cast & Storefront**:
  - Created the classic **Loi Loi** street scene complete with dashed road markings, orange traffic cones, and a parked bulldozer.
  - Designed the hero fighter sprites (**Idle**, **Punch**, **Kick**, **Throw**), initial **Tradie** enemies, **Spring Roll** projectile, and **Smoke Puff** hit effects using **Nano Banana** transparency processing.
- **Title Screen & *The Daily Pixel* Game Over**:
  - Added the retro arcade title screen with flashing *"PRESS START"* text.
  - Created the satirical *Daily Pixel* newspaper front page (*"LOI LOI RESTAURANT IN RUINS"*) shown when the restaurant's health hits zero.
- **Procedural 8-Bit Chiptune & SFX**: Built a custom zero-dependency **Web Audio API Music Engine** synthesizing a 130 BPM retro arcade soundtrack alongside real-time punch, kick, throw, hit, knockout, and crumbling-building sound effects (with `M` to mute and `P` to pause).
- **Power-Up Drops & Wave Progression**: Added **Soy Sauce** (10-second 1.5x speed & 2x damage Frenzy Mode with red tint), **Beer** (500-point bonus), and **Hammer** (restaurant HP repair), plus multi-wave spawning and screen-shake hit feedback.
- **Mobile Touch Controls & Firebase Hall of Fame**: Added the on-screen virtual D-Pad and action buttons (`PUNCH`, `KICK`, `THROW`), fixed iOS Web Audio unlock on first touch, and launched live on **Firebase Hosting** (`doubleloiloi.web.app`) with a global **Cloud Firestore** high-score leaderboard.
