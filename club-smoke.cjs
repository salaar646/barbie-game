// Run against a running Peachy Place server. This context never uses a player's save.
const { chromium, webkit } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser =
    process.env.ENGINE === "webkit"
      ? await webkit.launch()
      : await chromium.launch({
          executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
        });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      timezoneId: "UTC",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(5000);
    const state = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    const tap = async (...actions) => {
      for (const name of actions) {
        // Nested dialogs can repeat the same actions as the home screen.
        const root = (await page.locator("dialog[open]").count())
          ? page.locator("dialog[open]")
          : page;
        await root.locator(`button[data-act="${name}"]`).first().tap();
      }
    };

    // A Sunday whose daily trail includes Harvest, Puzzle and Decor.
    await page.clock.setFixedTime(new Date("2027-08-15T12:00:00Z"));
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000");

    // Three different pots grant a double harvest. Fill and deliver the first order.
    await tap(
      "Club",
      "Garden",
      "garden:bed:2",
      "garden:seed:2",
      "garden:bed:0",
      "garden:bed:1",
      "garden:bed:1",
      "garden:bed:2",
      "garden:bed:2",
      "garden:bed:2",
      "garden:bed:2",
    );
    assert.deepEqual((await state()).garden.bag.slice(0, 3), [2, 1, 1]);
    await tap("garden:tab:1", "garden:fill", "garden:tie");
    const delivered = (await state()).garden;
    assert.equal(delivered.orders, 1);
    assert.deepEqual(delivered.album, ["012"]);
    assert.deepEqual(delivered.bag.slice(0, 3), [1, 0, 0]);
    await tap("garden:tab:0", "garden:bed:0", "garden:seed:3", "Close");
    assert.equal((await state()).garden.pots[0].id, 3);

    // The tutorial has three rotated tiles regardless of layout.
    await tap(
      "Arcade",
      "arcade:garden:0",
      "arcade:hint:0",
      "arcade:hint:0",
      "arcade:hint:0",
    );
    assert.equal((await state()).arcade.gardens, 1);
    await tap("arcade:next:0", "arcade:menu:0", "arcade:fruit:0");
    // Land the three fixed starting fruits in columns 1, 1 and 3.
    await tap("arcade:drop:0", "arcade:drop:0", "arcade:drop:2", "Close");
    const merged = await state();
    assert.equal(merged.arcade.best, 110);
    assert.equal(merged.club.total.Merge, 1);

    // An incomplete outfit must not pay out. The first brief needs mint,
    // a flower print and sunglasses.
    await tap("Club", "Studio", "studio:enter");
    assert.match(await page.locator(".feedback").innerText(), /Still to match/);
    assert.equal((await state()).stars, merged.stars);
    for (const category of [1, 4, 5])
      await tap("studio:cycle:" + category, "studio:cycle:" + category);
    assert.equal(await page.locator(".runway .met").count(), 3);
    await tap("studio:enter", "Club", "Album", "claim:pin:4");
    const earned = await state();
    assert.equal(earned.studio.round, 1);
    assert.equal(earned.club.prizes.Puzzle, 1);
    assert.equal(earned.club.stamps, 1);
    assert.equal(await page.locator('[data-act="claim:pin:4"]').count(), 0);

    // Buy a stamp item, then use touch to place, resize and tilt it.
    await tap("Club", "Shop", "shop:select:9", "shop:buy:9");
    const purchased = await state();
    assert.equal(purchased.stars, earned.stars - 45);
    assert.equal(purchased.club.stamps, 0);
    assert.ok(purchased.decorations.owned.includes(9));
    await page.locator(".layout").tap();
    await tap("shop:size", "shop:tilt");
    const placed = (await state()).decorations.rooms[3][9];
    assert.ok(Math.abs(placed.x - 720) < 10 && Math.abs(placed.y - 450) < 10);
    assert.equal(placed.size, 2);
    assert.equal(placed.tilted, true);
    await tap("Close", "Club", "claim:day", "claim:week");
    const sunday = await state();
    assert.equal(sunday.club.stamps, 2);
    assert.ok(sunday.club.day.got && sunday.club.week.got);

    // Monday refreshes both calendars while preserving permanent progress.
    await page.clock.setFixedTime(new Date("2027-08-16T12:00:00Z"));
    await page.reload();
    const monday = await state();
    assert.equal(monday.club.day.id, sunday.club.day.id + 1);
    assert.equal(monday.club.week.id, sunday.club.week.id + 1);
    assert.deepEqual(monday.club.day.counts, {});
    assert.deepEqual(monday.club.week.counts, {});
    assert.deepEqual(monday.club.total, sunday.club.total);
    assert.equal(monday.club.stamps, 2);
    assert.deepEqual(monday.decorations.rooms[3][9], placed);
    assert.deepEqual(monday.arcade, sunday.arcade);
    assert.deepEqual(errors, []);
    console.log("Mobile Club checks passed");
  } finally {
    await browser.close();
  }
})();
