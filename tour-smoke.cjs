// Touch the map and travel controls in an isolated profile. The minigames have their own suites.
const { chromium, webkit } = require("playwright");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

(async () => {
  const browser =
    process.env.ENGINE === "webkit"
      ? await webkit.launch()
      : await chromium.launch({
          executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
        });
  try {
    const page = await browser.newPage({
      viewport: { width: 320, height: 568 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(8000);
    const state = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    const tap = async (...actions) => {
      for (const name of actions) {
        const modal = page.locator("dialog[open]");
        const root = (await modal.count()) ? modal : page;
        await root
          .locator('button[data-act="' + name + '"]')
          .first()
          .tap();
      }
    };
    const colors = ({ wall, couch, rug }) => ({ wall, couch, rug });
    const title = () => page.locator("dialog[open]").getAttribute("data-view");
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000/");
    // Existing saves can contain custom decor before themes or passports existed.
    const original = { wall: "#c2eee3", couch: "#94dcff", rug: "#ffca51" };
    await page.evaluate((original) => {
      const profile = JSON.parse(localStorage.getItem("peachy-place-v1"));
      Object.assign(profile, original, {
        level: 19,
        owned: ["couch3", "rug4"],
        stars: 413,
      });
      Object.assign(profile.club.total, {
        Dive: 0,
        Stars: 1,
        Sundae: 3,
        Echo: 8,
      });
      for (const key of ["tour", "palettes", "mood", "air"])
        delete profile[key];
      localStorage.setItem("peachy-place-v1", JSON.stringify(profile));
    }, original);
    await page.reload();
    assert.deepEqual(colors(await state()), original);

    await tap("Themes");
    assert.equal(await page.locator(".swatches button").count(), 8);
    assert.equal(await page.locator(".airs button").count(), 8);
    await tap("theme:air:5", "theme:set:2");
    assert.equal((await state()).air, 2);
    assert.equal(await page.locator("#stage .room-window").count(), 1);
    await tap(
      "theme:air:3",
      "Decor",
      "pick:wall:1",
      "pick:couch:2",
      "pick:rug:2",
      "Close",
    );
    const custom = { wall: "#f6badb", couch: "#c1a2ff", rug: "#94dcff" };
    assert.deepEqual(colors(await state()), custom);
    await page.reload();
    assert.equal((await state()).mood, 2);
    assert.equal(await page.locator("#stage .weather.rise").count(), 1);
    await tap("Themes", "theme:set:0");
    assert.deepEqual(colors(await state()), original);
    assert.equal((await state()).air, 5);
    assert.equal(await page.locator("#stage .room-window").count(), 0);
    await tap("theme:set:2", "Close");
    assert.deepEqual(colors(await state()), custom);
    assert.equal((await state()).air, 3);

    await tap("Tour", "Passport");
    assert.match(await page.locator(".trip-top").innerText(), /6 of 12 stamps/);
    for (const [i, unlocked] of [0, 1, 2, 3].entries()) {
      const row = page.locator(".pass-row").nth(i);
      assert.equal(await row.locator(".earned").count(), unlocked);
      assert.equal(await row.locator(".pending").count(), 3 - unlocked);
    }
    // A bow, crown, then wings should visibly change the character, one at a time.
    const avatar = () => page.locator("#stage [data-drag]").innerHTML();
    let previous = await avatar();
    for (const id of [3, 7, 11]) {
      await tap("tour:wear:" + id);
      assert.equal((await state()).tour.wear, id);
      assert.notEqual(await avatar(), previous);
      previous = await avatar();
    }
    assert.equal(
      (await state()).stars,
      418,
      "Only the original decor wish paid out",
    );
    await tap("Style");
    assert.equal(await page.locator("#model .tour-wings").count(), 1);
    await tap("Passport", "tour:wear:-1");
    assert.equal(await page.locator("#stage .tour-wings").count(), 0);
    await tap("tour:wear:11", "Close");
    await page.reload();
    assert.equal(await page.locator("#stage .tour-wings").count(), 1);

    // Tap both halves of the map entries, including in landscape.
    const games = ["Dive", "Stars", "Sundae", "Echo"];
    for (const [i, game] of games.entries()) {
      if (i === 2) await page.setViewportSize({ width: 568, height: 320 });
      await tap("Tour", "room:" + (5 + i));
      assert.equal((await state()).room, 5 + i);
      assert.equal(
        await page.locator("#location button").getAttribute("data-act"),
        game,
      );
    }
    await tap("Tour", "Dive");
    assert.equal(await title(), "Dive");
    assert.equal((await state()).room, 5);
    await tap("Close", "Home", "Tour", "Postcard");
    assert.equal(await title(), "Postcard");
    assert.equal(
      await page
        .locator(".card-picture [data-drag], .card-picture [data-act]")
        .count(),
      0,
    );
    const caption = () =>
      page.locator(".card-picture > svg > g > text").allTextContents();
    assert.deepEqual(await caption(), [
      "Wish you were here!",
      "Coral Cove · Peachy Place",
    ]);
    await tap("tour:frame", "tour:frame", "tour:caption", "tour:pose:1");
    assert.equal((await state()).pose, 1);
    assert.match(
      await page.locator('.Postcard [data-act="tour:frame"]').innerText(),
      /Midnight/,
    );
    assert.equal((await caption())[0], "A little adventure");
    const download = page.waitForEvent("download");
    await tap("tour:save");
    const file = await download;
    assert.equal(file.suggestedFilename(), "peachy-postcard.png");
    const data = readFileSync(await file.path());
    assert.equal(data.toString("hex", 0, 8), "89504e470d0a1a0a");
    assert.equal(data.readUInt32BE(16), 2250);
    assert.equal(data.readUInt32BE(20), 1650);
    assert.ok(data.length > 30000);
    await page.reload();
    const final = await state();
    assert.deepEqual(final.tour, { wear: 11, frame: 2, caption: 1 });
    assert.equal(final.level, 19);
    assert.deepEqual(final.owned, ["couch3", "rug4"]);
    // Save a design and wings together, change both, then put that exact outfit back on.
    await tap(
      "Style",
      "Atelier",
      "atelier:wear",
      "Close",
      "Style",
      "studio:save:0",
      "pick:print:0",
      "Passport",
      "tour:wear:-1",
      "Style",
    );
    assert.equal((await state()).atelier.badge, undefined);
    await tap("studio:wear:0", "Close");
    const worn = await state();
    assert.equal(worn.tour.wear, 11);
    assert.equal(worn.atelier.badge, worn.studio.slots[0].pixels);
    assert.ok(worn.atelier.badge);
    // Credit today's two tasks and check that a ticket can be redeemed only once.
    await page.evaluate(() => {
      const profile = JSON.parse(localStorage.getItem("peachy-place-v1"));
      Object.assign(profile.club.day.counts, {
        Stars: 1,
        Echo: 1,
        Dive: 1,
        Sundae: 1,
        Design: 1,
        Safari: 1,
      });
      localStorage.setItem("peachy-place-v1", JSON.stringify(profile));
    });
    await page.reload();
    await tap("Tour", "tour:collect");
    assert.equal((await state()).stars, worn.stars + 20);
    assert.equal((await state()).club.stamps, worn.club.stamps + 1);
    await page.reload();
    await tap("Tour");
    assert.match(await page.innerText(".daily-ticket"), /Collected/);
    assert.deepEqual(errors, []);
    console.log(
      "Wonder Tour map, wardrobe, legacy decor, theme profiles and postcard export passed.",
    );
  } finally {
    await browser.close();
  }
})();
