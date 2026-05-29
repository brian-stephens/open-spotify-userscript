# Open Spotify links in app

A userscript that turns Spotify web URLs into `spotify://` links so the Spotify app opens instead of the web player.

## iPhone / iPad (Userscripts + Safari)

This only runs **inside Safari** after you turn on the Userscripts extension. Other browsers on iOS do not use it.

1. Install **[Userscripts](https://apps.apple.com/us/app/userscripts/id1463298887)** from the App Store.
2. Open the **Userscripts** app once so it creates its scripts folder (or tap **Set Userscripts Directory** and pick a folder in Files).
3. Copy the script into that folder:
   - On a Mac: copy `spotify-open-in-app.user.js` into the Userscripts folder (iCloud Drive works if you use the same folder on the phone).
   - On the phone: AirDrop the file to yourself → **Save to Files** → move it into the Userscripts folder, **or** paste the file contents into a new `.user.js` file in Files and move it there.
4. Enable the Safari extension:
   - **Settings → Safari → Extensions → Userscripts → On**
   - Tap **Userscripts** and set **Allow** to **All Websites** (needed because the script also runs on non-Spotify pages to rewrite links).
5. Open **Safari**, go to any page, tap **AA** (address bar menu) → confirm **Userscripts** is enabled for that site.
6. Test: in Safari, open `https://open.spotify.com/track/6rqhFgbbKwnZu9MLDCuG4B`. You should get an **Open in “Spotify”?** prompt, then the Spotify app.

**If nothing happens:** pull down the Userscripts folder in Files so the script is downloaded locally (not cloud-only). Force-quit Safari and reopen. Check **Settings → Safari → Extensions** again.

**iOS note:** Automatic redirect when a Spotify tab loads may be blocked until you tap **Open** once. Clicking Spotify links on other sites (Messages preview → Safari, Reddit, etc.) usually works better because that counts as a user tap.

## Desktop install

1. Install a userscript manager:
   - Firefox: [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/) or [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/)
   - Chrome: Tampermonkey or Violentmonkey
2. Open `spotify-open-in-app.user.js` and use your manager’s “Install” flow, or create a new script and paste the file contents.

## What it does

- Visiting `https://open.spotify.com/...` or `https://play.spotify.com/...` redirects to `spotify://...` and tries to close the tab.
- Clicking Spotify links on other sites (Discord, Reddit, etc.) opens `spotify://` instead of the web player.
- Skips embed and analytics paths (`/embed`, `/log/`).

## Example

| Web URL | Desktop URL |
|--------|-------------|
| `https://open.spotify.com/track/6rqhFgbbKwnZu9MLDCuG4B` | `spotify://track/6rqhFgbbKwnZu9MLDCuG4B` |
| `https://open.spotify.com/album/0sNOF9WDwhWunNAHPD3Baj?si=abc` | `spotify://album/0sNOF9WDwhWunNAHPD3Baj?si=abc` |

## iOS: links still open Safari first?

iOS often opens shared links in Safari before any script runs (e.g. from Messages). After the page loads, this script should still redirect to `spotify://`. You can also swipe down on the Spotify page and tap **Open** on Apple’s banner once; iOS may remember that for `open.spotify.com` universal links.

This script does **not** keep you in the Safari web player — it sends links to the Spotify app. To use the web player in Safari, disable or remove the script.

## Firefox (desktop) notes

The first time a site opens `spotify://`, Firefox may show its “Open Spotify?” permission page (`moz-extension://.../ask.html`). Choose **Open link** and optionally **Remember this decision** so you are not prompted every time.

In `about:preferences` → **Applications**, ensure **Spotify** (or the `spotify` content type) is set to use the Spotify app, not “Always ask” if you want a single prompt.

If the desktop app opens but does not navigate to the track/album, check that Windows has registered the `spotify` protocol handler correctly (reinstall Spotify if needed).
