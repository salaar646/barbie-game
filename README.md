# Peachy Place · Wonder Tour

**[Play on GitHub Pages](https://salaar646.github.io/barbie-game/)** · [Try a Coral Cove challenge](https://salaar646.github.io/barbie-game/#hunt=646646)

A single-player browser and Android game about making a home, growing flowers and meeting friends. Play offline with no accounts, advertising or purchases.

**[Get the signed Android test APK](downloads/Peachy-Place.apk?raw=true)** for Android 10 or later with a current Android System WebView. See the [Android guide](android/README.md) for installation, signing and device testing. This is a test build for direct sharing.

## Wonder Tour

Tap the golden **Tour** map to visit four islands. The small button under each island starts its game. The Arcade button also gives you direct access to all eight games.

| Destination | Game | How to play |
| --- | --- | --- |
| Coral Cove | Pearl Dive | Switch between four lanes to catch six pearls and dodge spikes. Practice mode waits for your next move. |
| Star Station | Star Lines | Trace every connection once by tapping or dragging between stars. Use Undo or Hint if a path gets stuck. |
| Candy Fair | Sundae Rush | Build a sundae in the order shown on the ticket, then serve it. |
| Lantern Wood | Firefly Echo | Watch the fireflies light up, then tap them in the same order. |
| All nine rooms | Treasure Hunt | Find the objects on your list. Swipe to search the whole room. Hints show where to look. Clear every room to unlock Rainbow Sky. |

- **Passport** awards a bow, crown and wings for completing each island game 1, 3 and 8 times. Tap your prizes to wear them. A rotating daily ticket pairs two activities for 20 stars and a Club stamp. Collect it from Tour before local midnight.
- **Play with friends** in Tour → Treasure Hunt. Copy a challenge link or share its six digits. Each person searches their own room for the same five objects in the same spots. Each wrong pick costs 5 points and each hint costs 10. Compare scores out of 100. The link contains only a puzzle number. The game never sends saves, scores or pictures to other players.
- **Themes** changes the lounge, kitchen and rooftop. Try each look with different atmosphere effects, including snow, stardust or lanterns. Each remembers your colors. Tap a framed picture, cupcake, cushion or book at home to discover shortcuts.
- **Draw** opens the Pixel Atelier. Sketch, mirror or fill a design, save it to one of six gallery slots, print it on your shirt, hang it in a room or export a transparent PNG. Earn 6 stars for each of your first three qualifying designs every day.
- **Postcards** on the map lets you pick a pose, frame and greeting, then export your scene as a PNG. The camera still saves plain room photos. Saved outfits remember your shirt art, pose and travel accessory.
- **Pals → Pet stories** includes three new adventures. Help a runaway star, follow the bubbles and track down the missing spoons to unlock Comet, Dewdrop and Maple.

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
node tour-smoke.cjs
node hunt-smoke.cjs
node tides-smoke.cjs
node carnival-smoke.cjs
node atelier-smoke.cjs
node stories-smoke.cjs
node android/check-assets.cjs downloads/Peachy-Place.apk
```

Set `GAME_URL` to use a different development server and `CHROMIUM` to override the Chromium executable. Each test starts a fresh profile. With Playwright WebKit installed, run `ENGINE=webkit node club-smoke.cjs`. The same option works with `tour-smoke.cjs` and `hunt-smoke.cjs`. The controls test uses Chromium touch gestures, screen rotation, mouse input and keyboard focus. The APK test opens the bundled assets in offline Chromium with a simulated native photo handoff. Installation and native behavior require separate device checks.

## Before wider distribution

The test APK uses a private signing key kept outside Git. Keep a secure backup and use the same key for in-place updates. Review naming and branding, test accessibility and touch interaction on real devices, and evaluate hosting logs and applicable privacy requirements before a public launch.
