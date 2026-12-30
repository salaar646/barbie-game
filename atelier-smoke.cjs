// Test real strokes, not just synthetic click handlers.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.setDefaultTimeout(5000);
    const saved = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("peachy-place-v1")));
    const editing = async () => (await saved()).atelier;
    const tap = async (...list) => {
      for (const item of list)
        await page
          .locator('dialog[open] button[data-act="' + item + '"]')
          .first()
          .tap();
    };
    const draw = (...list) => tap(...list.map((k) => "atelier:" + k));
    const start = async () => {
      await page.tap("#club");
      await tap("Atelier");
    };
    const board = page.locator(".at-grid");
    const point = async (x, y) => {
      const b = await board.boundingBox();
      return [
        b.x + ((x + 0.5) * b.width) / 12,
        b.y + ((y + 0.5) * b.height) / 12,
      ];
    };
    await page.goto(process.env.GAME_URL || "http://127.0.0.1:3000/");
    await start();
    const empty = ".".repeat(144);
    await draw("clear", "mirror", "color:3");
    await page.mouse.move(...(await point(0, 0)));
    await page.mouse.down();
    await page.mouse.move(...(await point(0, 11)));
    await page.mouse.up();
    assert.equal((await editing()).draft, "3..........3".repeat(12));
    await draw("undo");
    assert.equal((await editing()).draft, empty);
    await draw("redo", "mirror", "color:6", "tool:1");
    await page.touchscreen.tap(...(await point(5, 5)));
    const print = "366666666663".repeat(12);
    assert.equal((await editing()).draft, print);
    const before = await saved();
    await draw("tab:2", "slot:0", "slot:1");
    assert.equal(
      (await saved()).stars,
      before.stars + 6,
      "Save reward must not repeat",
    );
    assert.equal((await saved()).club.total.Design, 1);
    await draw("tab:1", "template:4");
    const pattern = (await editing()).draft;
    assert.notEqual(pattern, print);
    await draw("tab:2", "slot:0", "load", "wear", "hang");
    const applied = await editing();
    assert.equal(applied.draft, print);
    assert.equal(applied.badge, print);
    assert.equal(applied.frames[0], print);
    await draw("tab:1", "template:4", "tab:2", "slot:1", "replace");
    assert.equal((await editing()).slots[1], pattern);
    assert.equal((await editing()).badge, print);
    assert.equal(
      (await editing()).prizes,
      1,
      "Templates cannot earn stars by themselves",
    );
    for (let i = 2; i <= 4; i++) {
      await draw("tab:0", "color:" + i);
      await page.mouse.move(...(await point(0, i)));
      await page.mouse.down();
      await page.mouse.move(...(await point(11, i)));
      await page.mouse.up();
      await draw("tab:2", "slot:" + i);
    }
    assert.equal((await saved()).club.total.Design, 3, "Three rewards per day");
    await page.evaluate(() => {
      s.atelier.day -= 1;
    });
    await draw("slot:5");
    assert.equal(
      (await saved()).club.total.Design,
      4,
      "Another day resets the allowance",
    );
    await page.reload();
    assert.ok(
      (await page
        .locator("#stage [data-drag] [shape-rendering=crispEdges]")
        .count()) > 0,
    );
    assert.ok((await page.locator("#stage [data-act=Atelier]").count()) > 0);
    await page.tap('nav [data-act="Style"]');
    await tap("pick:print:0", "Close");
    assert.equal((await editing()).badge, undefined);
    await page.tap('nav [data-act="Home"]');
    assert.equal(await page.locator('.Home [data-act="Atelier"]').count(), 0);
    await tap("room:1");
    assert.equal(await page.locator("#stage [data-act=Atelier]").count(), 0);
    await page.setViewportSize({ width: 390, height: 844 });
    await start();
    await draw("clear", "tool:0", "color:9");
    const session = await page.context().newCDPSession(page);
    const stroke = async (end) => {
      for (const col of [1, 5, 9]) {
        const [x, y] = await point(col, 3);
        await session.send("Input.dispatchTouchEvent", {
          type: col === 1 ? "touchStart" : "touchMove",
          touchPoints: [{ x, y }],
        });
      }
      await session.send("Input.dispatchTouchEvent", {
        type: end,
        touchPoints: [],
      });
    };
    await stroke("touchCancel");
    assert.equal((await editing()).draft, empty);
    await stroke("touchEnd");
    assert.equal((await editing()).draft.slice(36, 48), ".999999999..");
    await board.focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Space");
    assert.equal((await editing()).draft[1], "9");
    await page.keyboard.press("Control+z");
    assert.equal((await editing()).draft[1], ".");
    await page.keyboard.press("Control+Shift+z");
    assert.equal((await editing()).draft[1], "9");
    await draw("tool:2");
    await page.touchscreen.tap(...(await point(1, 0)));
    assert.equal((await editing()).draft[1], ".");
    await draw("hang");
    const frame = await page.locator("#stage [data-act=Atelier]").boundingBox();
    assert.ok(
      frame.x >= 0 && frame.x + frame.width <= 390,
      "Frame visible on phone",
    );
    await draw("hang");
    assert.equal((await editing()).frames[1], undefined);
    assert.equal((await editing()).frames[0], print);
    const download = page.waitForEvent("download");
    await draw("export");
    const image = require("node:fs").readFileSync(
      await (await download).path(),
    );
    assert.equal(image.readUInt32BE(16), 960);
    assert.equal(image.readUInt32BE(20), 960);
    await page.evaluate(
      () =>
        (window.PeachyAndroid = {
          savePhoto(png) {
            window.testPNG = png;
          },
        }),
    );
    await draw("export");
    assert.match(
      await page.evaluate(() => window.testPNG),
      /^data:image\/png;base64,iVBOR/,
    );
    for (const [width, height] of [
      [320, 568],
      [568, 320],
      [390, 844],
      [844, 390],
      [1280, 800],
    ]) {
      await page.setViewportSize({ width, height });
      for (const tab of [1, 2, 0]) {
        await draw("tab:" + tab);
        const fits = await page
          .locator("dialog")
          .evaluate(
            (el) =>
              el.scrollWidth <= el.clientWidth + 1 &&
              el.scrollHeight <= el.clientHeight + 1,
          );
        assert.ok(fits, width + "×" + height + " tab " + tab + " does not fit");
      }
    }
    await tap("Club");
    assert.equal(
      await page.locator("dialog").getAttribute("data-view"),
      "Club",
    );
    assert.deepEqual(errors, []);
    console.log(
      "Atelier strokes, fills, art rewards, gallery, shirt, frame, PNG and responsive controls passed.",
    );
  } finally {
    await browser.close();
  }
})();
