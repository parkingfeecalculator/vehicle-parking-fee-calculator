# Vehicle Parking Fee Calculator

A small responsive parking fee calculator with installable PWA and offline support.

## Fee rule used

- Any started hour counts as a full billed hour.
- The first billed hour uses the first-hour rate.
- Each billed hour after the first uses the extra-hour rate.
- If exit time is earlier than entry time, the exit is treated as the next day.
- The sample rates default to ₱40 for the first started hour and ₱20 per additional hour; users may edit them.

This uses the sample rule above because the assignment description does not specify exact prices.

## Files

- `index.html`, `style.css`, `app.js` — calculator and responsive interface
- `manifest.json`, `service-worker.js` — install and offline support
- `icon-192.png`, `icon-512.png` — app icons

## GitHub Pages

Upload all files in this folder to the root of a public GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. The app uses relative paths and works at a project URL.

Open the published HTTPS page once while online to cache the app for later offline use. Android users can install from Chrome; on iPhone, open in Safari and use **Share → Add to Home Screen**.
