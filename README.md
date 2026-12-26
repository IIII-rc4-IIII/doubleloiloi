# Double Loi Loi

👉 **[Play Double Loi Loi Live](https://doubleloiloi.web.app)**

A high-energy arcade defense brawler built with Phaser 4. A celebration of Melbourne's vibrant multicultural food culture—and the iconic neighborhood Chinese and Vietnamese institutions that anchor its dining strips. Defend these beloved local staples from waves of over-eager developers and construction crews using your martial arts skills, close-range grapple throws, and heat-seeking spring rolls!

![Double Loi Loi](assets/menu_background_loiloi.png)

## 🎮 Game Overview

- **Genre**: Defense Brawler / Single-Screen Beat 'em Up
- **Engine**: Phaser 4 (v4.0.0)
- **Tech Stack**: HTML5, Vanilla JavaScript, CSS3, Web Audio API
- **Platforms**: Desktop & Mobile (Optimized for both landscape & portrait)

## 🍜 Narrative
Relentless gentrification and a runaway construction boom are threatening Melbourne's beloved neighborhood dining strips! Waves of developers, construction workers, bulldozers, and wrecking balls are besieging local food institutions like **Loi Loi** and **Lam Lam**. As the protector of Melbourne's food culture, you must repel the oncoming crews—both outside on the street and inside the dining rooms—to keep these iconic neighborhood spots standing!

## ✨ Features

- **4 Playable Stages**: Battle outside and inside both **Loi Loi** and **Lam Lam**.
- **Arcade Combat System**: Quick punches, heavy knockback kicks, close-range grapple throws, and homing spring roll projectiles.
- **Dynamic AI**: Enemies switch between besieging the restaurant and chasing the player, scaling across waves with boss battles every 5 waves.
- **Power-Ups**: Collect Soy Sauce (Frenzy), Beer (Bonus Points), or Hammers (Repair) dropped during the brawl.
- **Arcade Soundtrack & 8-Bit SFX**: Lyria-generated 16-bit main and boss battle themes with automatic Web Audio crossfades on every 5th boss wave, real-time Web Audio combat SFX, and automatic fallback to a procedural 8-bit pentatonic synth.
- **Global Leaderboard**: High-score Hall of Fame powered by Cloud Firestore, protected by strict Firestore security rules, Firebase App Check (reCAPTCHA Enterprise), and Firebase Hosting HTTP security headers.

## 🕹️ Controls

### Desktop
- **Arrow Keys**: Move
- **Z**: Punch
- **X**: Kick
- **C**: Throw (Grapple throw up close / Spring Roll at range)
- **M**: Toggle Music
- **P**: Pause
- **ESC**: Exit to Menu
- **Enter**: Start / Restart

### Mobile
- **Virtual D-Pad**: Move (Left side)
- **Action Buttons**: PUNCH, KICK, THROW (Right side)
- **Top HUD Buttons**: Pause, Music Mute, Exit

## 🚀 Getting Started

### Prerequisites
To run the game locally, you need a local web server (browser security policies block loading ES modules via `file://`).

### Running Locally
1. Clone the repository.
2. Start the local server using the included helper script:
   ```bash
   ./run_game.sh
   ```
   *(Or manually run `python3 -m http.server 8000` and open `http://localhost:8000`.)*

### Firebase Setup (Optional)
The game runs completely standalone locally without Firebase—the leaderboard simply stays offline until configured.

- **On Firebase Hosting (Recommended)**: No credentials are needed in the repository. Deploy to your own Firebase project (copy `.firebaserc.example` to `.firebaserc` locally) and the game automatically initializes via Firebase Hosting's reserved `/__/firebase/init.json` endpoint.
- **Self-Hosting / Local Leaderboard Testing**:
  1. Create a project at [Firebase Console](https://console.firebase.google.com/) and enable **Firestore Database** with a `highscores` collection.
  2. Deploy the security rules in `firestore.rules` to validate score submissions.
  3. Either serve locally via `firebase serve` (which exposes `/__/firebase/init.json` automatically), or copy `firebase-config.example.js` to a gitignored `firebase-config.js` with your own web app config.

## 🛠️ Project Structure
- `index.html`: Main game logic, scenes, audio engine, and responsive UI.
- `game-config.js`: Centralized balance, stage definitions, enemy stats, and configuration settings.
- `assets/`: Game sprites, stage backgrounds, textures, and arcade soundtrack MP3s (`music_main.mp3`, `music_boss.mp3`).
- `PATCH_NOTES.md` / `PATCH_NOTES.html`: Full player-facing changelog and AI model evolution history.
- `firestore.rules`: Cloud Firestore security rules for the leaderboard.
- `firebase.json`: Firebase Hosting config and HTTP security headers.
- `firebase-config.example.js` / `.firebaserc.example`: Optional templates for connecting your own Firebase project.

## 📜 License
This project is licensed under the **PolyForm Noncommercial License 1.0.0**. 

It is **free for personal and non-commercial use**. Commercial use (intended for or directed towards commercial advantage or monetary compensation) is strictly prohibited. See the [LICENSE](LICENSE) file for the full legal text.

## ⚠️ Disclaimer
**Double Loi Loi** is an unofficial, non-commercial fan tribute and lighthearted parody created in celebration of Melbourne's multicultural food culture and beloved neighborhood restaurants. This project is not affiliated with, endorsed by, or sponsored by Loi Loi, Lam Lam, or any other real-world restaurant or business. All depictions of storefronts, interiors, and events are fictionalized and made in good fun; any restaurant names and likenesses remain the property of their respective owners.

