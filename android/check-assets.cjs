// Runs the actual APK's web assets in Chromium. Native Android still needs a device test.
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { resolve } = require("node:path");
const { chromium } = require("playwright");

(async () => {
  const apk = resolve(process.argv[2] || __dirname + "/../../Peachy-Place.apk");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      offline: true,
    });
    const origin = "https://appassets.androidplatform.net/";
    const types = { html: "text/html", js: "text/javascript", css: "text/css" };
    const errors = [];
    page.setDefaultTimeout(5000);
    page.on("pageerror", e => errors.push(e.message));
    await page.route("**/*", route => {
      const url = route.request().url();
      const file = url.slice(origin.length);
      if (!url.startsWith(origin) || !/^(index\.html|[A-Za-z0-9_.-]+\.(css|js))$/.test(file)) {
        errors.push(url);
        return route.abort();
      }
      return route.fulfill({
        contentType: types[file.split(".").pop()],
        body: execFileSync("unzip", ["-p", apk, "assets/" + file]),
      });
    });
    await page.addInitScript(() => {
      window.PeachyAndroid = {
        savePhoto(value) { window.savedPhoto = value; },
      };
    });
    await page.goto(origin + "index.html");
    const tap = name => page.locator('[data-act="' + name + '"]').first().tap();
    await tap("Style");
    await tap("pick:hair:2");
    await tap("Close");
    await page.reload();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")).hair), 2);
    await page.setViewportSize({ width: 844, height: 390 });
    await tap("Camera");
    await page.waitForFunction(() => !!window.savedPhoto);
    const photo = await page.evaluate(() => window.savedPhoto);
    assert.match(photo, /^data:image\/png;base64,iVBORw0KGgo/);
    const image = Buffer.from(photo.split(",")[1], "base64");
    assert.equal(image.readUInt32BE(16), 2160);
    assert.equal(image.readUInt32BE(20), 1350);
    assert.deepEqual(errors, []);
    console.log("APK game assets, offline local save and simulated Android PNG handoff passed in Chromium.");
  } finally {
    await browser.close();
  }
})();
