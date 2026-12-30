// Interaction regressions that single taps and resizing a desktop page don't catch.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.GAME_URL || "http://127.0.0.1:3000/";

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const errors = [];
    const open = async (width, height, touch) => {
      const page = await browser.newPage({
        viewport: { width, height },
        isMobile: touch,
        hasTouch: touch,
        reducedMotion: "reduce",
      });
      page.on("pageerror", (error) => errors.push(error.message));
      page.setDefaultTimeout(6000);
      assert.equal((await page.goto(url)).status(), 200);
      return page;
    };
    const phone = await open(390, 844, true);
    const dev = await phone.context().newCDPSession(phone);
    const gesture = async (y, end = "touchEnd") => {
      for (const x of [195, 185, 155, 125, 95]) {
        await dev.send("Input.dispatchTouchEvent", {
          type: x === 195 ? "touchStart" : "touchMove",
          touchPoints: [{ x, y }],
        });
        await phone.waitForTimeout(40);
      }
      await dev.send("Input.dispatchTouchEvent", {
        type: end,
        touchPoints: [],
      });
    };
    const status = () =>
      phone.evaluate(() => ({
        x: s.x,
        scroll: world.scrollLeft,
        wishes: s.done,
        dialog: modal.open,
      }));
    const initial = await status();
    await gesture(415, "touchCancel");
    assert.deepEqual(
      await status(),
      initial,
      "Cancelled drag should not move the player or open a dialog",
    );
    await gesture(415);
    const dragged = await status();
    assert.equal(
      dragged.scroll,
      initial.scroll,
      "The room moved during a drag",
    );
    assert.ok(initial.x - dragged.x > 100);
    assert.ok(dragged.wishes.includes("Move"));
    await gesture(210);
    await phone.waitForFunction(
      (left) => world.scrollLeft > left + 35,
      initial.scroll,
    );
    assert.equal((await status()).x, dragged.x);
    await phone.reload();
    assert.equal((await status()).x, dragged.x);
    await phone.setViewportSize({ width: 568, height: 320 });
    await phone.waitForFunction(() => {
      const player = document
        .querySelector("[data-drag]")
        .getBoundingClientRect();
      return (
        player.bottom <
        document.querySelector("nav").getBoundingClientRect().top
      );
    });
    await phone.tap('nav [data-act="Style"]');
    const model = await phone.locator("#model svg").boundingBox();
    const style = await phone.locator("dialog").boundingBox();
    assert.ok(
      model &&
        model.x + model.width < style.x &&
        model.y >= 0 &&
        model.y + model.height <= 320,
    );
    const close = () => phone.tap('dialog [data-act="Close"]');
    await close();
    await phone.tap('#tools [data-act="Arcade"]');
    await phone.tap('dialog [data-act="Pairs"]');
    const cards = await phone.locator(".Pairs button").evaluateAll((nodes) =>
      nodes.map((b) => {
        const box = b.getBoundingClientRect();
        return b.contains(
          document.elementFromPoint(
            box.x + box.width / 2,
            box.y + box.height / 2,
          ),
        );
      }),
    );
    assert.equal(
      cards.filter(Boolean).length,
      12,
      "All twelve card centers must be tappable at once",
    );
    await close();
    await phone.setViewportSize({ width: 800, height: 375 });
    await phone.tap("#club");
    await phone.tap('dialog [data-act="Studio"]');
    const glasses = phone.locator('[data-act="studio:cycle:5"]');
    await glasses.evaluate((el) => el.scrollIntoView({ block: "center" }));
    const box = await glasses.boundingBox();
    for (let i = 0; i < 2; i++)
      await phone.touchscreen.tap(
        box.x + box.width / 2,
        box.y + box.height / 2,
      );
    assert.match(await glasses.innerText(), /Sun/);
    const desktop = await open(1440, 900, false);
    await desktop.mouse.move(715, 470);
    await desktop.mouse.down();
    await desktop.mouse.move(1180, 470);
    await desktop.mouse.up();
    await desktop.locator('nav [data-act="Style"]').click();
    assert.ok(
      await desktop.locator("#model").isVisible(),
      "Style preview missing when the character is behind the panel",
    );
    await desktop.keyboard.press("Tab");
    const choice = desktop.locator('button[data-act="pick:skin:1"]');
    await choice.focus();
    await desktop.keyboard.press("Enter");
    assert.ok(await choice.evaluate((el) => document.activeElement === el));
    assert.deepEqual(errors, []);
    console.log(
      "Touch drag, cancellation, swiping, landscape controls, and desktop wardrobe passed",
    );
  } finally {
    await browser.close();
  }
})();
