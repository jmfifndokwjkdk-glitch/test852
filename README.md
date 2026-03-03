# Elite Gym - Push Pull Leg (PPL) Website

Local preview and quick guide

## Run locally
Open `index.html` in your browser or run a simple static server.

Using Python 3:
```bash
python -m http.server 8000
# open http://localhost:8000
```

Using node http-server (if available):
```bash
npx http-server -p 8000
```

## New features added
- UI workout logger (form) that saves to `localStorage`
- Export workouts to CSV
- Rest timer (60s default)
- Profile save (localStorage)
- Progress chart (last 7 days) using Chart.js
- Improved hamburger behavior (adds/removes `.open` class)
- Nutrition, schedule, tips and logger UI
- Basic accessibility attributes and meta description

## Notes
- Full multi-device sync requires a backend (not implemented). Use `localStorage` for now.
- Contact form exists visually; connect to a service (Formspree, Netlify Forms) to enable submissions.

## Enabling Firebase sync (optional)
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication (Anonymous or Email/Password) and Firestore Database.
3. From Project settings, copy the Web SDK config and paste it into `joo.js` by replacing the `firebaseConfig = {}` object.
4. Reload the page — the app will sign in anonymously and sync local workouts to Firestore under `workouts/{uid}`.

Example `firebaseConfig`:
```js
const firebaseConfig = {
	apiKey: "...",
	authDomain: "...",
	projectId: "...",
	storageBucket: "...",
	messagingSenderId: "...",
	appId: "..."
};
```

## Email/password auth
If you enable Email/Password in Firebase Auth, you can register and login from the profile card (inputs for email and password). After login the sidebar shows synced workouts from Firestore.

Notes:
- Make sure Firestore rules allow reads/writes for authenticated users, e.g.:
```
service cloud.firestore {
	match /databases/{database}/documents {
		match /workouts/{userId} {
			allow read, write: if request.auth != null && request.auth.uid == userId;
		}
	}
}
```

## Console helpers
Open browser console and use `window.gymTools` utilities.

---
