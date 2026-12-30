// Legacy progress, fishing accuracy, upgrades and story rewards in a clean profile.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const state = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    const tap = async (...actions) => {
      for (const a of actions) {
        const root = (await page.locator("dialog[open]").count())
          ? page.locator("dialog[open]")
          : page;
        await root
          .locator('button[data-act="' + a + '"]')
          .first()
          .tap();
      }
    };
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000");
    await page.evaluate(() =>
      localStorage.setItem(
        "peachy-place-v1",
        JSON.stringify({
          level: 21,
          stars: 185,
          room: 1,
          hat: 2,
          skirt: 4,
          owned: ["skirt4"],
          done: ["Style"],
        }),
      ),
    );
    await page.reload();
    assert.equal((await state()).level, 21);
    await tap("Club", "Pier", "fish:spot:2", "fish:lure:1", "fish:gear");
    const original = await state();
    assert.equal(original.fish.gear, 1);
    assert.equal(original.stars, 160);
    // Reel in on the same animation frame as the center of the catch zone.
    for (let i = 0; i < 4; i++) {
      await tap("fish:cast");
      await page.waitForFunction(() => {
        const float = document.querySelector("#float"),
          zone = document.querySelector(".reel div");
        if (!float || !zone) return false;
        if (
          Math.abs(
            parseFloat(float.style.left) -
              parseFloat(zone.style.left) -
              parseFloat(zone.style.width) / 2,
          ) > 3
        )
          return false;
        document.querySelector('[data-act="fish:reel"]').click();
        return true;
      });
      assert.equal((await state()).fish.count, i + 1);
    }
    const caught = await state();
    assert.equal(caught.club.total.Catch, 4);
    assert.ok(
      Object.keys(caught.fish.book).every((id) => ["14", "15"].includes(id)),
    );
    await tap("fish:book");
    assert.equal(await page.locator(".specimen").count(), 24);
    await tap("Close", "Pals", "Stories", "story:open:2", "story:next");
    assert.equal((await state()).stories.page[2], 1);
    // Continue from a save where the other two goals have already been met.
    await page.evaluate(() => {
      const key = "peachy-place-v1",
        save = JSON.parse(localStorage.getItem(key));
      Object.assign(save.club.total, { Puzzle: 3, Studio: 5 });
      localStorage.setItem(key, JSON.stringify(save));
    });
    await page.reload();
    await tap(
      "Pals",
      "Stories",
      "story:open:2",
      "story:next",
      "story:next",
      "story:pet:3",
    );
    await page.reload();
    const final = await state();
    assert.equal(final.stories.pet, 3);
    assert.equal(final.stars, caught.stars + 45);
    assert.deepEqual(final.fish, caught.fish);
    assert.equal(final.skirt, 4);
    assert.deepEqual(errors, []);
    console.log(
      "Legacy save, fishing, rod upgrade, story and companion checks passed",
    );
  } finally {
    await browser.close();
  }
})();
