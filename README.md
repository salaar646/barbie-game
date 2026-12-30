# Peachy Place

A single-player browser and Android game about making a home, growing flowers and meeting friends. Play offline with no accounts, advertising or purchases.

**[Get the signed Android test APK](downloads/Peachy-Place.apk?raw=true)** for Android 10 or later with a current Android System WebView. See the [Android guide](android/README.md) for installation, signing and device testing. This is a test build for direct sharing.

## Start playing

Use the Club calendar in the upper right. Tap any daily task to open its activity. Your trail changes at local midnight and weekly goals reset on Monday. Claim completed rewards in Club before the reset. Lifetime pins, purchases, pets, locations, outfits and high scores carry over. The calendar uses the device clock.

| Place | What to try |
| --- | --- |
| Garden | Grow nine varieties. Different flowers in all three pots give a double harvest on the first pick. Build a collection of 165 bouquets. Deliver orders to unlock more seeds. |
| Pier | Choose a spot and lure, cast and reel in when the float enters the mint zone. Upgrade the rod and collect 24 species. |
| Arcade | Rotate tiles to connect the garden in Bloom Links, merge fruit in Fruit Cascade or match cards in Pairs. |
| Studio | Cycle pieces to match the style brief. Use Style to save and recall three outfit combinations. |
| Shop | Spend stars and club stamps on 15 decorative pieces. Tap a room preview to place an item, adjust its size and tilt, or remove it. |
| Pals | Invite Lumi, Rio or Nori. Read their pet stories to unlock Clover, Toffee and Pip. |
| Cook | Tap symbols in order to make a treat. Give Lumi a peach tart in the lounge, Rio a berry pop in the kitchen or Nori a star cake on the rooftop. |

Use Home to change locations. Swipe the background on narrow screens. Drag your character to move, tap your pet to say hello and use the camera to keep a photo. Complete all eight wishes for a level bonus. Pins have repeatable milestones, so stars and stamps are available even after a trail is finished.

## Run and distribute

From the project folder run the following for local development.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Open the root page on port 3000. Game files have no external dependencies. To create a web distribution run `python3 bundle.py`. It writes `Peachy-Place-deploy.zip` and `Play-Peachy-Place.html` beside the project folder. Publish the extracted ZIP at the root of a static HTTPS site. The single HTML file is for offline browser play. The Android app contains its own copy of the web game.

Saves use localStorage under `peachy-place-v1`. The new features keep earlier browser progress at the same origin. Browser profiles, devices and Android installations have separate saves. Removing the app or clearing site data deletes that local progress.

## Test

With Playwright and Chromium available, leave the local server running and run the following in a second terminal.

```sh
node smoke.cjs
node club-smoke.cjs
node controls-smoke.cjs
node pier-smoke.cjs
node android/check-assets.cjs downloads/Peachy-Place.apk
```

Set `GAME_URL` to use a different development server and `CHROMIUM` to override the Chromium executable. Each test starts a fresh profile. To test Club with the Playwright WebKit browser installed, run `ENGINE=webkit node club-smoke.cjs`. The controls test uses Chromium touch gestures, screen rotation, mouse input and keyboard focus. The APK test opens the bundled assets in offline Chromium with a simulated native photo handoff. Installation and native behavior require separate device checks.

## Before wider distribution

The test APK uses a private signing key kept outside Git. Keep a secure backup and use the same key for in-place updates. Review naming and branding, test accessibility and touch interaction on real devices, and evaluate hosting logs and applicable privacy requirements before a public launch.
