// Optional local Firebase configuration template.
//
// When deployed to Firebase Hosting (or served via `firebase serve`),
// Double Loi Loi automatically loads `/__/firebase/init.json`—no local config file is needed.
//
// If you are self-hosting outside Firebase Hosting or want to connect a local
// `./run_game.sh` server to your own Firebase project:
//   1. Copy this file to `firebase-config.js` (gitignored).
//   2. Fill in your own Firebase web app credentials below.
//   3. Load `<script src="firebase-config.js"></script>` in `index.html` after `game-config.js`,
//      or paste the object directly into your local `window.GameConfig.firebase`.
window.GameConfig = window.GameConfig || {};
window.GameConfig.firebase = {
    projectId: "your-firebase-project-id",
    apiKey: "YOUR_FIREBASE_WEB_API_KEY",
    authDomain: "your-firebase-project-id.firebaseapp.com",
    storageBucket: "your-firebase-project-id.firebasestorage.app",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_FIREBASE_APP_ID",
    measurementId: "YOUR_MEASUREMENT_ID"
};
