# SmoothDrive (PWA)

Offline driver feedback for hard acceleration and hard braking. It uses only the phone's motion sensors.
It makes no network calls, uses no location and has no accounts. A Content-Security-Policy in index.html
also blocks requests to any other site.

## Put it on your phone (free, about 10 minutes)
1. Create a free GitHub account, then a new **public** repository named `smoothdrive`.
2. Choose **Add file → Upload files** and upload every file in this folder.
3. Go to **Settings → Pages**. Under Source, pick **Deploy from a branch**, then **main** / **root**, and Save.
4. After about a minute, open `https://<your-username>.github.io/smoothdrive/` on your phone.
   - iPhone: open it in Safari, tap Share, then **Add to Home Screen**.
   - Android: open it in Chrome, tap ⋮, then **Install app**.
5. Open it from the Home Screen icon once while you're online. After that it works offline.

## Using it
- Mount the phone firmly. A loose phone gives false readings.
- Tap **Start** while stopped. Hold still for 2 s while it finds "down", then pull away straight while it finds "forward".
- Default thresholds: hard start 0.30 g (≈6.6 mph/s), hard stop 0.35 g (≈7.7 mph/s). You can change them in Settings.
- If the gas and brake readings look backwards, use **Flip** in Settings.
- The screen must stay on (the app asks for this). iPhone can't vibrate from a web app, so it beeps instead.
