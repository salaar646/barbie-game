const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 320, height: 568 },
      isMobile: true,
      hasTouch: true,
    });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const read = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    async function tap(...buttons) {
      for (const id of buttons) {
        const root = (await page.locator("dialog[open]").count())
          ? page.locator("dialog[open]")
          : page;
        await root
          .locator('button[data-act="' + id + '"]')
          .first()
          .tap();
      }
    }
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000");
    // Load a legacy profile with one unlocked pet and an unfinished second chapter.
    await page.evaluate(() => {
      const key = "peachy-place-v1",
        data = JSON.parse(localStorage.getItem(key));
      data.stories = { page: [3, 1, 0], pet: 1 };
      localStorage.setItem(key, JSON.stringify(data));
    });
    await page.reload();
    await tap("Pals", "Stories", "story:open:3");
    assert.equal(await page.locator('[data-act="story:next"]').count(), 0);
    await tap("Stars", "Close");
    const legacy = await read();
    assert.equal(legacy.room, 6);
    assert.deepEqual(legacy.stories.page, [3, 1, 0, 0, 0, 0]);
    assert.equal(legacy.stories.pet, 1);
    // Tour wins already earned in earlier sessions count toward each story.
    await page.evaluate(() => {
      const key = "peachy-place-v1",
        data = JSON.parse(localStorage.getItem(key));
      Object.assign(data.club.total, {
        Stars: 4,
        Echo: 4,
        Dive: 3,
        Design: 1,
        Sundae: 2,
        Safari: 1,
      });
      localStorage.setItem(key, JSON.stringify(data));
    });
    for (let i = 3; i < 6; i++) {
      if (i === 4) await page.setViewportSize({ width: 568, height: 320 });
      if (i === 5) await page.setViewportSize({ width: 1280, height: 800 });
      await page.reload();
      await tap(
        "Pals",
        "Stories",
        "story:open:" + i,
        "story:next",
        "story:next",
        "story:next",
        "story:pet:" + (i + 1),
      );
      const save = await read();
      assert.equal(save.stories.pet, i + 1);
      assert.equal(save.stories.page[i], 3);
      assert.equal(save.stars, legacy.stars + (i - 2) * 45);
      assert.ok(
        (await page.locator('#stage [data-act="Pet"] path').count()) > 1,
      );
    }
    await page.reload();
    await tap("Pals");
    assert.match(
      await page.locator("dialog [data-act=Stories]").innerText(),
      /5\/7/,
    );
    await tap("Stories", "story:open:3");
    assert.equal(await page.locator('[data-act="story:next"]').count(), 0);
    await tap("story:pet:1");
    const final = await read();
    assert.deepEqual(final.stories, { pet: 1, page: [3, 1, 0, 3, 3, 3] });
    assert.equal(final.stars, legacy.stars + 135);
    assert.deepEqual(errors, []);
    console.log(
      "Legacy story progress, Wonder Tour quests, rewards and companion switching passed",
    );
  } finally {
    await browser.close();
  }
})();
