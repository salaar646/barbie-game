# Peachy Place

A single-player browser dollhouse. The four runtime files are index.html, style.css, art.js and game.js. No build, accounts, remote assets, analytics, ad SDKs or server-side storage are required.

## Play or deploy

Run `python3 -m http.server 3000 --bind 127.0.0.1` in this folder and open the root page on port 3000. For production, extract the deployment ZIP and upload its four files together to the public directory of an HTTPS static host. Keep index.html at the root of that directory. A subdirectory works too. Keep source notes, tests and Git metadata outside the public directory.

Use Home to visit all three rooms. Drag the character or tap to change outfits. Swipe the background on narrow screens. Tap the kitten or an invited friend. Use the cards at the top to play Pairs. The camera downloads a PNG. Sound controls button tones.

The clipboard lists eight repeatable wishes. Each gives five stars, with another 25 for a full set. Extra colors cost ten stars each and stay unlocked. Completing Pairs gives ten stars, plus five for finishing within ten turns. Make a dish by tapping the shapes from left to right. A wrong tap resets the sequence. Invite a friend, visit their favorite room and give them their favorite dish to earn twelve stars and a pin.

| Friend | Dish | Destination |
| --- | --- | --- |
| Lumi | Peach tart | Lounge |
| Rio | Berry pop | Kitchen |
| Nori | Star cake | Rooftop |

Progress lives in browser localStorage under peachy-place-v1. Clearing site data erases the save. Browsers, domains and devices have separate saves. A private window is useful for testing a fresh start.

## Maintenance

art.js contains the SVG drawing primitives, avatar and room compositions. game.js holds state, interactions and rewards. Change the save key or migrate old data when changing the state schema.

With the local server running and Playwright available, run `node smoke.cjs`. Set CHROMIUM to your browser executable if it differs from /usr/bin/chromium. The test uses a fresh browser profile and checks level progression, spending, persistence, matching, gifts, photo output and a phone viewport.

## Release considerations

The deployment contains custom code and vector artwork with system font fallbacks and synthesized interface tones. No third-party game assets or licensed character art are bundled. Peachy Place is a working title. Check trademarks and rights in the markets where you plan to release. Review hosting logs and applicable child privacy requirements before public launch. Test real touch devices, Safari and assistive technologies before marketing broad compatibility. The game has no native mobile packaging, cloud sync or multiplayer.
