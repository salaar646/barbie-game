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
    const errors = [];
    const page = await browser.newPage({
      isMobile: true,
      hasTouch: true,
      viewport: { width: 375, height: 680 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(7500);
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000/");
    const save = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    const tap = async (...ids) => {
      for (const id of ids) {
        const scope = (await page.locator("dialog[open]").count())
          ? "dialog "
          : "";
        await page
          .locator(scope + 'button[data-act="' + id + '"]')
          .first()
          .tap();
      }
    };
    const first = () =>
      page
        .locator("#seek-goals span:not(.found)")
        .first()
        .getAttribute("aria-label");
    const find = async () => {
      const label = await first();
      await page.locator('#stage .trinket[aria-label="' + label + '"]').tap();
    };
    await tap("Tour", "Safari", "safari:begin:0");
    assert.equal(await page.locator(".trinket").count(), 7);
    await tap("safari:leave");
    assert.equal((await save()).club.total.Safari, undefined);
    for (let i = 0; i < 9; i++) {
      if (i === 3) await page.setViewportSize({ width: 640, height: 360 });
      if (i === 6) await page.setViewportSize({ width: 1280, height: 800 });
      await tap("safari:begin:" + i);
      assert.equal(await page.locator("#seek-goals span").count(), 3);
      const start = await save();
      for (let n = 0; n < 3; n++) {
        if (i < 6) await tap("safari:hint");
        await find();
      }
      const s = await save();
      assert.equal(s.room, i);
      assert.equal(s.hunts[i], 1);
      assert.equal(s.club.total.Safari, i + 1);
      assert.equal(s.stars - start.stars, i < 6 ? 9 : 12);
    }
    await tap("Themes", "theme:set:8", "Close");
    await page.reload();
    assert.equal((await save()).mood, 8);
    await tap("Tour", "Safari", "safari:begin:1");
    assert.equal(await page.locator("#seek-goals span").count(), 4);
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#seek-tools").count(), 0);
    assert.equal((await save()).club.total.Safari, 9);
    // A code should produce exactly the same board on an experienced and a fresh profile.
    await tap("Challenge");
    await page.fill("#invite-code", "123");
    await tap("safari:play");
    assert.ok(await page.locator("#invite-code").isVisible());
    await page.fill("#invite-code", "646646");
    const invite = await page.inputValue("#invite-link");
    assert.equal(
      invite,
      "https://salaar646.github.io/barbie-game/#hunt=646646",
    );
    await tap("safari:play");
    const board = async (p) =>
      p
        .locator(".trinket")
        .evaluateAll((els) =>
          els.map((el) => [
            el.getAttribute("aria-label"),
            el.firstChild.getAttribute("transform"),
          ]),
        );
    const goals = async (p) =>
      p
        .locator("#seek-goals span")
        .evaluateAll((els) => els.map((el) => el.getAttribute("aria-label")));
    const other = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    other.on("pageerror", (err) => errors.push(err.message));
    const base = process.env.GAME_URL || "http://127.0.0.1:3000/";
    await other.goto(base + new URL(invite).hash);
    assert.equal(await other.inputValue("#invite-code"), "646646");
    await other.tap('button[data-act="safari:play"]');
    assert.equal((await save()).room, 5);
    assert.equal((await board(page)).length, 11);
    assert.deepEqual(await board(other), await board(page));
    assert.deepEqual(await goals(other), await goals(page));
    const targets = await goals(page);
    const wrong = (await board(page)).find(
      ([name]) => !targets.includes(name),
    )[0];
    await page.locator('#stage .trinket[aria-label="' + wrong + '"]').tap();
    await tap("safari:hint");
    for (let j = 0; j < 5; j++) await find();
    assert.match(await page.innerText(".hunt-result"), /85 \/ 100/);
    await other.close();
    assert.deepEqual(errors, []);
    console.log(
      "Treasure Hunt passed across all nine rooms, including hints, reward, rotation, persistence and repeat play.",
    );
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
