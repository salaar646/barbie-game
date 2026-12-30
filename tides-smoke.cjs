const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 320, height: 568 },
      hasTouch: true,
      isMobile: true,
    });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const read = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    const tap = async (...ids) => {
      for (const id of ids) {
        const root = (await page.locator("dialog[open]").count())
          ? page.locator("dialog[open]")
          : page;
        await root
          .locator('button[data-act="' + id + '"]')
          .first()
          .tap();
      }
    };
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000");
    await tap("Tour", "Dive", "dive:practice");
    assert.equal((await read()).room, 5);
    // A wrong move costs one heart. Practice waits for the player to choose a lane.
    await page.getByRole("button", { name: /Lane .*spikes/ }).tap();
    assert.equal((await read()).tides.run.lives, 2);
    for (let i = 0; i < 6; i++)
      await page.getByRole("button", { name: /Lane .*pearl/ }).tap();
    const win = await read();
    assert.equal(win.tides.dives, 1);
    assert.equal(win.club.total.Dive, 1);
    assert.equal(win.tides.run.prize, 5);
    // Active play, keyboard controls, pausing on navigation and reopening a saved round.
    await tap("dive:start");
    await page.keyboard.press("4");
    await tap("dive:pause");
    const paused = (await read()).tides.run;
    assert.equal(paused.lane, 3);
    assert.ok(paused.progress > 0);
    await tap("dive:resume", "Tour", "Dive", "dive:resume", "Close");
    await page.waitForFunction(() => !document.querySelector("dialog").open);
    await page.reload();
    await tap("Tour", "Dive", "dive:quit", "Tour", "Stars");
    // The tutorial contains a dead end. The hint should rewind to the fork.
    await tap("stars:node:1", "stars:node:4", "stars:hint");
    const hint = (await read()).tides.chart;
    assert.deepEqual(hint.path, [0, 1]);
    assert.ok([2, 3].includes(hint.hint));
    await tap(
      "stars:restart",
      "stars:node:1",
      "stars:undo",
      "stars:node:1",
      "stars:node:2",
      "stars:node:3",
      "stars:node:1",
      "stars:node:4",
    );
    const first = await read();
    assert.equal(first.room, 6);
    assert.equal(first.club.total.Stars, 1);
    assert.equal(first.tides.chart.prize, 6);
    await tap("stars:next", "stars:hint");
    const second = (await read()).tides.chart;
    assert.equal(second.level, 2);
    await page.setViewportSize({ width: 568, height: 320 });
    await page.reload();
    await tap("Tour", "Stars");
    assert.deepEqual((await read()).tides.chart, second);
    // Complete a procedurally generated chart through visible hints only.
    for (let i = 0; i < second.edges.length; i++) {
      if (i) await tap("stars:hint");
      await page.getByRole("button", { name: /Star .*hint/ }).tap();
    }
    const final = await read();
    assert.equal(final.club.total.Stars, 2);
    assert.equal(final.club.total.Dive, 1);
    assert.equal(final.tides.charts, 2);
    assert.deepEqual(errors, []);
    console.log(
      "Pearl Dive, Star Lines, saved progress and reward checks passed",
    );
  } finally {
    await browser.close();
  }
})();
