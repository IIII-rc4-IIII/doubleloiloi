# Double Loi Loi

**[Play Double Loi Loi Live](https://doubleloiloi.web.app)**

An arcade defence brawler built with Phaser 4, created as a lighthearted tribute to Melbourne's multicultural food culture and two favourite local restaurants: **Loi Loi** and **Lam Lam**.

These spots hold a lot of fond memories with my friends (one of whom is the main character in the game). When we have limited free time to catch up and socialise, we keep coming back to places like these because the food is just that good. Loi Loi has since closed its doors (as did the original Lam Lam), but [Lam Lam 2](https://maps.app.goo.gl/YBdYwUHjxwtsURCC6) is still open and well worth a visit if you're in Melbourne.

In the game, waves of over-eager developers, construction crews, bulldozers, and wrecking balls are closing in on the strip. Your job is to hold the line outside on the street and inside the dining rooms using punches, kicks, close-range throws, and heat-seeking spring rolls.

This repo is also my longest-running AI build project. I've evolved it over a full year (December 2025 to December 2026) across multiple generations of Gemini models. If you're a hobbyist curious about what it looks like to build and steadily level up a real app with AI, this README walks through how it came together.

<p align="center">
  <img src="docs/screenshots/title-stage-select.png" alt="Double Loi Loi title screen and 4-stage selector" width="540">
</p>

## 🍜 Inside the Game

- **4 Playable Stages:** Defend both the street and the dining room at **Loi Loi** and **Lam Lam**.
- **Simple, Punchy Combat:** Quick punches, knockback kicks, and a dual-purpose Throw button (grab and hurl enemies up close, or fire a homing spring roll from a distance).
- **Escalating Waves & Bosses:** Tradies, traffic controllers, jackhammer crews, speedy developers, and bulldozers ramp up every wave, with giant **Wrecking Ball** bosses dropping every 5th wave.
- **Power-Ups:** Grab dropped **Soy Sauce** (speed and double damage frenzy), **Beer** (bonus points), or **Hammers** (repair the restaurant).
- **Custom 16-Bit Soundtrack:** A looping main arcade theme that automatically crossfades into a high-tempo boss track on every 5th wave, backed by crisp retro sound effects.
- **Satirical Game Over Editions:** Lose a stage and you get a custom front page of *The Daily Pixel* covering the disaster for that exact restaurant.
- **Works on Desktop & Phone:** Full keyboard support on desktop, plus a portrait-friendly mobile layout that keeps the whole street visible above the touch controls.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/gameplay-loiloi-outside.png" alt="Street brawl outside Loi Loi with homing spring roll and soy sauce drop" width="100%">
      <br><sub><b>Loi Loi (Outside):</b> Homing spring roll mid-flight, soy sauce pickup, and live cooldown gauge.</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/gameplay-lamlam-inside.png" alt="Dining room battle inside Lam Lam with kick combo and pickups" width="100%">
      <br><sub><b>Lam Lam (Inside):</b> Holding the dining room line with knockback kicks, beer, and repair hammers.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/boss-wave-wrecking-ball.png" alt="Wave 5 Wrecking Ball boss fight outside Lam Lam 2" width="100%">
      <br><sub><b>Wave 5 Boss Fight:</b> The Wrecking Ball rolls into Northcote as the boss soundtrack kicks in.</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/game-over-daily-pixel.png" alt="The Daily Pixel newspaper Game Over screen" width="100%">
      <br><sub><b>The Daily Pixel:</b> Every stage has its own front-page disaster story if the restaurant falls.</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/mobile-portrait.png" alt="Double Loi Loi mobile portrait layout inside Loi Loi with virtual D-Pad and action buttons" width="320">
  <br><sub><b>Mobile Portrait Mode (Loi Loi Inside):</b> The full stage stays in view while the D-Pad, action buttons, and quick controls sit cleanly below and above.</sub>
</p>

## 🤖 Built Across a Year of Gemini Models

Double Loi Loi didn't start as a polished 4-stage arcade game. It started in December 2025 as coloured placeholder boxes moving around a single web page.

Over 12 months, I kept coming back to the project in **Antigravity** whenever a new Gemini model landed. Each jump in model capability made a different kind of upgrade practical, moving from "just get a prototype working" to clean structure, smooth performance, multi-stage artwork, mobile polish, custom music, and real security.

### Why Phaser Was a Big Help

This was my first time using **Phaser** (a lightweight browser game engine), and it turned out to be really friendly to work with.

- **Zero setup friction:** The entire game runs directly from one HTML file and one settings file in the browser. No compilers, no bundlers, and no wrestling with build tools.
- **Fast feedback loop:** Change a rule, refresh the browser tab, and immediately feel how it plays.
- **Easy to pair with AI:** Phaser's structure (scenes, sprites, physics, animations) is clean and readable, which made it straightforward to learn as I went and easy for Gemini to reason about across hundreds of edits.

### How the Game Evolved (Dec 2025 to Dec 2026)

| Release | Date | Models Used | What Changed & What Became Possible |
| :--- | :--- | :--- | :--- |
| **v1.0** | Dec 2025 | Gemini 2.5 + Nano Banana (Image Gen) | Turned coloured boxes into a real playable game. Added the first Loi Loi street scene, custom pixel-art characters, synthesised 8-bit music and sound effects, *The Daily Pixel* game-over screen, mobile buttons, and an online high-score board. |
| **v1.1** | Dec 2025 - Jan 2026 | Gemini 3.0 | Separated all the tuning numbers (health, speed, damage, waves, text) into one clean settings file (`game-config.js`) so I could adjust gameplay without breaking the code. Added the classic *Double Dragon* walk bounce and automated safety checks. |
| **v1.2** | Feb 2026 | Gemini 3.1 | Upgraded to Phaser 4 and made the game feel smooth on both big monitors and small phone screens. Reworked enemies and projectiles to be reused behind the scenes instead of constantly created and deleted, eliminating mid-fight stutter. |
| **v1.3** | May 2026 | Gemini 3.5 / 3.1 + Image Gen | Levelled up combat feel. Made the Throw button smart (grapple enemies up close, launch a spinning heat-seeking spring roll at range), created Wrecking Ball boss artwork, and fixed how enemies walk toward the front doorway. |
| **v2.0** | Oct - Nov 2026 | Gemini 4 Argon, Gemini 3.8 Flash & Gemini 3.1 Flash Image | Expanded from 1 street to 4 full stages (outside and inside both Loi Loi and Lam Lam) with custom disaster newspapers, new enemies, escalating boss waves, a spring roll cooldown gauge, a redesigned portrait phone layout, and locked-down leaderboard rules. |
| **v2.1 - v2.1.3** | Dec 2026 | Gemini 4 Neon & Lyria | Replaced the synthesised 8-bit beeps with a full 16-bit Lyria arcade soundtrack (*Winner Takes The Alley*) plus a dedicated boss theme that crossfades in on Wave 5, 10, and beyond. Added bot protection, strict browser security and instant-refresh cache headers, tougher storefront-focused enemy AI with resistant heavy vehicles, restored idle breathing and walking bounce animations, and an in-game *Our Story* modal on the title screen. |

For the full version-by-version log, check out [PATCH_NOTES.md](PATCH_NOTES.md).

## 💡 What I Learned Making This

A few things I picked up keeping a side project going for a full year:

1. **Start ugly and get it playable.** Getting coloured boxes moving on day one gave me something real to play with straight away. Once the core loop was fun, coming back to add art, music, and new stages was the easy part.
2. **Keep settings separate from code.** Moving every number (health, speed, drop rates, waves, stage layouts) into `game-config.js` let me tune how the game felt in seconds without breaking the engine.
3. **Leave the hard polish for later.** Earlier Gemini models got the first playable build off the ground. Coming back as newer models landed let me tackle what I couldn't pull off at the start: consistent pixel art across 4 stages, clean mobile layouts, music crossfades, and proper security.
4. **Generated art still needs cleanup.** Getting good pixel art out of image models was only half the job. Normalising sprite sizes, trimming white halos around edges, and lining up hitboxes with doorways and vehicles is what stopped it from feeling clunky.
5. **Audio does a lot of heavy lifting.** Starting with simple browser-generated 8-bit beeps gave the game instant energy with zero audio files to manage. Upgrading later to Lyria 16-bit tracks with boss crossfades (while keeping the old synth as a fallback) took the feel to another level.
6. **Test on an actual phone early.** The game felt great on a keyboard, then felt clunky the second I tried it with thumbs. Sorting out portrait mode, tap targets, accidental restarts, and iOS Safari audio quirks took real playtesting on my own phone.
7. **Put guardrails on anything public.** Once I put a shared high-score board online and prepped the repo for GitHub, I kept credentials out of Git, added strict score rules and bot checks, and wired up automated security scans with [Semgrep](https://semgrep.dev/) (free for up to 10 repos / contributors).

## 🕹️ Controls

| Action | Desktop (Keyboard) | Mobile (Touch) |
| :--- | :--- | :--- |
| **Move** | Arrow Keys | Virtual D-Pad (bottom left) |
| **Punch** | `Z` | `PUNCH` button |
| **Kick** | `X` | `KICK` button |
| **Throw / Spring Roll** | `C` | `THROW` button (shows recharge ring) |
| **Mute Music** | `M` | Top `MUSIC` button |
| **Pause** | `P` | Top `PAUSE` button |
| **Back to Stage Select** | `ESC` | Top `EXIT` button |
| **Start / Restart** | `Enter` | Tap screen / Restart button |

## 🚀 Run & Tinker Locally

You don't need Node, npm, or any build tools to run the game on your own computer.

1. Download or clone this repository.
2. Open a terminal in the project folder and start the tiny local web server:
   ```bash
   ./run_game.sh
   ```
   *(On Windows, or if you prefer doing it manually, run `python3 -m http.server 8000` and open `http://localhost:8000` in your browser.)*

> **Why can't I just double-click `index.html`?** Modern browsers block local web pages from loading extra scripts and assets directly from your hard drive as a security precaution. Running a 1-line local server solves that in a second.

### Want to Experiment? Try Changing `game-config.js`

Open `game-config.js` in any text editor, tweak a number, save, and refresh your browser:

- Make your hero super fast by raising `player.baseStats.speed` (default `200`).
- Remove the spring roll cooldown by lowering `player.projectiles.spring_roll.cooldownMs` (default `3000` ms).
- Start a massive brawl on Wave 1 by changing `level.waves.initial.count` (default `5`).

<details>
<summary><b>Optional: Connect Your Own Online Leaderboard (Firebase)</b></summary>

The game works completely offline out of the box. The Hall of Fame leaderboard simply stays offline until you connect your own free Firebase project.

- **Deploying to Firebase Hosting:** Copy `.firebaserc.example` to `.firebaserc` locally with your project ID and deploy. No API keys need to be saved in the repo because Firebase Hosting supplies them automatically at runtime.
- **Testing the leaderboard locally:** Create a Firebase project, enable **Firestore Database** with a `highscores` collection, deploy the validation rules in `firestore.rules`, and either run `firebase serve` or copy `firebase-config.example.js` to a local `firebase-config.js` file.

</details>

## 🗂️ What's in This Repo

- **`index.html`** | The entire game engine, menus, combat loop, audio player, and responsive mobile layout in one readable file.
- **`game-config.js`** | Editable tuning sheet for player stats, enemy types, wave difficulty, stage layouts, and *Daily Pixel* newspaper copy.
- **`assets/`** | Pixel-art fighters, enemies, power-ups, 4 stage backdrops, ruined aftermath photos, and the two Lyria arcade music tracks (`music_main.mp3`, `music_boss.mp3`).
- **`PATCH_NOTES.md` & `PATCH_NOTES.html`** | Full player-facing changelog and complete AI model timeline.
- **`docs/screenshots/`** | Live gameplay screenshots used in this README.
- **`run_game.sh`** | One-command helper script to launch the game locally.
- **`firestore.rules` & `firebase.json`** | Leaderboard validation rules and web hosting security settings.

## 📜 License

Licensed under the **PolyForm Noncommercial License 1.0.0**.

It's free for personal, educational, and non-commercial use. Commercial use is prohibited. See [LICENSE](LICENSE) for the full text.

## ⚠️ Disclaimer

**Double Loi Loi** is an unofficial, non-commercial fan tribute and lighthearted parody celebrating Melbourne's multicultural food culture and beloved local restaurants. It isn't affiliated with, endorsed by, or sponsored by Loi Loi, Lam Lam, or any other real-world business. All depictions of storefronts, interiors, and events are fictionalised and made in good fun. All restaurant names and likenesses remain the property of their respective owners.
