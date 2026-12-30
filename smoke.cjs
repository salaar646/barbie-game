const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(5000);
    const click = async (...actions) => {
      for (const a of actions)
        await page
          .locator('[data-act="' + a + '"]')
          .first()
          .click();
    };
    const state = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000");
    await page.mouse.move(630, 460);
    await page.mouse.down();
    await page.mouse.move(560, 470);
    await page.mouse.up();
    await click(
      "Style",
      "pick:shirt:3",
      "Close",
      "Decor",
      "pick:rug:1",
      "Close",
      "Pals",
      "pal:0",
      "Talk",
      "Pet",
      "Cook",
      "recipe:0",
      "mix:Star",
      "mix:Peach",
      "mix:Style",
      "mix:Star",
      "Home",
      "room:0",
      "Pals",
      "Gift",
    );
    assert.equal((await state()).level, 2);
    assert.equal((await state()).stars, 87);
    await page.reload();
    assert.deepEqual((await state()).badges, [1, 0, 0]);
    assert.equal((await state()).shirt, 3);
    await click("Arcade", "Pairs");
    const cards = await page.evaluate(() => deck);
    for (const card of new Set(cards)) {
      await click(
        "flip:" + cards.indexOf(card),
        "flip:" + cards.lastIndexOf(card),
      );
      await page.waitForFunction(() => !locked);
    }
    assert.equal((await state()).stars, 102);
    await click("Home", "room:2");
    const download = page.waitForEvent("download");
    await click("Camera");
    const file = await download;
    assert.equal(file.suggestedFilename(), "peachy-place.png");
    assert.ok(require("node:fs").statSync(await file.path()).size > 10000);
    await page.setViewportSize({ width: 390, height: 844 });
    await click(
      "Style",
      "pick:hair:2",
      "Close",
      "Pals",
      "pal:2",
      "Cook",
      "recipe:2",
      "mix:Star",
      "mix:Pals",
      "mix:Peach",
      "Home",
      "room:2",
      "Pals",
      "Gift",
    );
    await page.reload();
    assert.deepEqual((await state()).badges, [1, 0, 1]);
    assert.equal((await state()).hair, 2);
    assert.deepEqual(errors, []);
    console.log("Desktop and mobile checks passed");
  } finally {
    await browser.close();
  }
})();
