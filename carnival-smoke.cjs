// Requires a running game. Tests the visible controls and saved rewards in an isolated browser.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 375, height: 760 },
      isMobile: true,
      hasTouch: true,
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.setDefaultTimeout(7500);
    const state = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    const tap = async (...actions) => {
      for (const name of actions) {
        const scope = (await page.locator("dialog[open]").count())
          ? page.locator("dialog")
          : page;
        await scope
          .locator('button[data-act="' + name + '"]')
          .first()
          .tap();
      }
    };
    const ingredients = () =>
      page
        .locator(".cf-recipe [data-flavor]")
        .evaluateAll((cells) =>
          cells.map((cell) => Number(cell.dataset.flavor)),
        );
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000");
    await tap("Tour", "Sundae");
    const first = await ingredients();
    assert.equal(first.length, 3);
    const initial = await state();
    assert.equal(initial.room, 7);
    // A mistake, undo and subsequent correction must yield exactly one reward.
    await tap(
      "sundae:add:" + ((first[0] + 1) % 5),
      "sundae:add:" + first[0],
      "sundae:undo",
    );
    assert.equal(await page.locator(".cf-checked").count(), 0);
    assert.equal((await state()).stars, initial.stars);
    await tap(...first.map((i) => "sundae:add:" + i), "sundae:serve");
    const relaxed = await state();
    assert.equal(relaxed.carnival.served, 1);
    assert.equal(relaxed.stars, initial.stars + 6);
    assert.equal(relaxed.club.total.Sundae, 1);

    await page.setViewportSize({ width: 740, height: 360 });
    await tap("sundae:next", "sundae:mode:1");
    const second = await ingredients();
    assert.notDeepEqual(second, first);
    await tap(...second.map((i) => "sundae:add:" + i), "sundae:serve");
    const rush = await state();
    assert.equal(rush.carnival.served, 2);
    assert.equal(rush.carnival.best, 1);
    assert.equal(rush.stars, relaxed.stars + 13);
    await tap("Tour", "Echo", "echo:level:1", "echo:play", "Close");
    await page.setViewportSize({ width: 375, height: 760 });
    await tap("Echo", "echo:level:0");

    // Observe the lights the player sees, including successive appearances of a pad.
    await page.evaluate(() => {
      window.flashes = [];
      const observer = new MutationObserver((records) => {
        for (const r of records) {
          if (r.target.classList.contains("cf-lit"))
            window.flashes.push(+r.target.dataset.pad);
        }
      });
      observer.observe(document.querySelector("section"), {
        subtree: true,
        attributes: true,
        attributeFilter: ["class"],
      });
    });
    const watch = async (start) => {
      await page.evaluate(() => (window.flashes = []));
      await tap(start);
      await page.locator("[data-pad]:enabled").first().waitFor();
      return page.evaluate(() => window.flashes);
    };
    const lights = await watch("echo:play");
    assert.equal(lights.length, 2);
    assert.equal((await state()).room, 8);
    await tap("echo:pad:" + ((lights[0] + 1) % 4));
    assert.match(await page.locator(".cf-help").innerText(), /again/);
    assert.deepEqual(await watch("echo:replay"), lights);
    const before = await state();
    await tap(...lights.map((i) => "echo:pad:" + i));
    assert.equal((await state()).stars, before.stars + 5);
    assert.equal((await state()).club.total.Echo, 1);
    await tap("echo:next");
    const next = await watch("echo:play");
    for (const id of next) await page.keyboard.press(String(id + 1));
    await page.reload();
    const saved = await state();
    assert.equal(saved.stars, before.stars + 13);
    assert.equal(saved.carnival.served, 2);
    assert.deepEqual(saved.carnival.levels, [2, 0, 0]);
    assert.equal(saved.club.total.Echo, 2);
    assert.deepEqual(errors, []);
    console.log("Candy Fair and Lantern Wood checks passed");
  } finally {
    await browser.close();
  }
})();
