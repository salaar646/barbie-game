// The garden grows one step per care action or activity, with no real-time timers.
const garden = (() => {
  const varieties = [
    // Name, color, deliveries needed to unlock, steps to bloom
    ["Daisy", white, 0, 2],
    ["Tulip", pink, 0, 2],
    ["Iris", lilac, 0, 3],
    ["Poppy", "#ff645b", 1, 3],
    ["Aster", "#77bcff", 2, 3],
    ["Sunflower", gold, 4, 4],
    ["Lily", "#ffac81", 6, 3],
    ["Rose", "#fb4779", 9, 4],
    ["Hibiscus", "#ff74ce", 12, 4],
  ];
  const named = (id) => varieties[id][0];
  const stepsNeeded = (id) => varieties[id][3];
  const green = "#68c683";
  const leaf =
    p("M0 0Q-24 -5 -20 -28Q2 -28 0 0Z", green, ink, 2) +
    p("M0 0L-12 -18", none, "#328964", 2);
  const flowers = varieties.map(([, color], i) => {
    if (i === 1)
      return (
        p(
          "M-29 -22L-15 -11L0 -30L16 -11L29 -22C33 10 18 25 0 25C-18 25 -32 9 -29 -22Z",
          color,
          ink,
          3,
        ) + p("M-18 -1Q-18 7 -11 10", none, white, 5)
      );
    if (i === 7)
      return (
        e(0, 0, 29, 28, color, ink, 3) +
        p(
          "M-22 -17Q8 -33 18 -7C24 17 -19 16 -11 -6Q-7 -15 4 -8Q10 -2 3 1M-27 -4Q-14 -16 -4 -11M-22 16Q-9 7 2 11M-7 26Q19 15 19 -5L28 -8",
          none,
          ink,
          2.5,
        )
      );
    const petals = [8, 0, 5, 5, 10, 12, 6, 0, 5][i];
    const head = repeat(petals, (j) =>
      g(
        0,
        0,
        i === 6 || i === 2
          ? p("M0 0Q-21 -14 0 -34Q21 -14 0 0Z", color, ink, 2.5)
          : e(
              0,
              -15,
              petals > 8 ? 6 : petals === 5 ? 16 : 10,
              17,
              color,
              ink,
              2.5,
            ),
        1,
        (j * 360) / petals,
      ),
    );
    return (
      head +
      dot(0, 0, 12, color) +
      (i === 8
        ? p("M0 0L12 -19", none, gold, 5) +
          dot(13, -20, 5, gold) +
          dot(18, -16, 4, gold)
        : e(
            0,
            0,
            i === 5 ? 16 : 11,
            i === 5 ? 16 : 11,
            [3, 5].includes(i) ? brown : gold,
            ink,
            2.5,
          ) + dot(-4, -4, 3, white))
    );
  });
  const bloom = (i, x, y, size = 1, a = 0) => g(x, y, flowers[i], size, a);
  const bouquet = ([a, b, c]) =>
    p("M-51 -9L-14 65L16 65L51 -9Z", white) +
    p("M-37 -2L6 50L37 -2", "#ffceaa", ink, 3) +
    g(-38, -4, leaf, 1.1, -26) +
    g(39, -8, leaf, 1.1, 90) +
    bloom(b, 0, -35, 0.95) +
    bloom(a, -28, -10, 0.88, -12) +
    bloom(c, 29, -10, 0.88, 10) +
    p("M0 37Q-33 12 -23 48Q-22 55 0 37Q33 12 23 48Q22 55 0 37Z", pink, ink, 3) +
    e(0, 37, 7, 7, red, ink, 3);
  const icon = g(50, 48, bouquet([0, 1, 2]), 0.69, -7);

  function state() {
    return (s.garden ??= {
      pots: [{ id: 0, step: 2 }, { id: 1, step: 1 }, null],
      picked: varieties.map(() => 0),
      bag: varieties.map(() => 0),
      orders: 0,
      album: [],
      display: null,
    });
  }
  const unlocked = () => varieties.filter((v) => v[2] <= state().orders).length;
  const nextSeed = () => varieties[unlocked()];
  const designs = [];
  for (let a = 0; a < varieties.length; a++)
    for (let b = a; b < varieties.length; b++)
      for (let c = b; c < varieties.length; c++) designs.push([a, b, c]);
  // Orders stay fixed on reload. The first order after an unlock teaches the new seed.
  function request() {
    const n = state().orders,
      count = unlocked();
    if (!n) return [0, 1, 2];
    // Walk all 165 arrangements before repeating. Each cycle starts on
    // a different design and uses a stride coprime to 165.
    const beyond = n - varieties[varieties.length - 1][2] - 1;
    if (beyond >= 0) {
      const cycle = Math.floor(beyond / designs.length);
      const stride = [37, 43, 59, 71, 83, 94][cycle % 6];
      return designs[
        (beyond * stride + cycle * 29 + 46) % designs.length
      ].slice();
    }
    const a =
      varieties[count - 1][2] === n
        ? count - 1
        : (n * 17 + Math.floor(n / 9)) % count;
    const b = (a + 1 + (Math.floor(n / 3) % (count - 1))) % count;
    return [a, b, (n * 7 + Math.floor(n / 5) + 2) % count];
  }
  const code = (arr) => arr.slice().sort().join("");
  const decode = (str) => str.split("").map(Number);
  const prize = () => 9 + request().reduce((v, i) => v + stepsNeeded(i) - 2, 0);
  const ripe = (pot) => pot && pot.step >= stepsNeeded(pot.id);
  const care = (pot) => ((pot.id + pot.step) % 2 ? "Sun" : "Water");
  function advance() {
    state().pots.forEach((pot) => {
      if (pot && !ripe(pot)) pot.step++;
    });
  }

  const potArt = (pot, i) => {
    const color = [mint, pink, lilac][i];
    const stem = !pot
      ? p("M-10 -23H10M0 -33V-13", none, white, 5)
      : g(
          0,
          -12,
          p("M0 0V-43", none, "#2e805e", 6) +
            g(0, -6, leaf, 1.05, -12) +
            g(0, -14, leaf, 0.92, 84) +
            (ripe(pot)
              ? bloom(pot.id, 0, -55, 1.15)
              : e(0, -43, 10, 14, varieties[pot.id][1], ink, 3) +
                p(
                  "M-14 -42L0 -34L14 -42Q15 -20 0 -25Q-15 -20 -14 -42",
                  green,
                  ink,
                  2,
                )),
          ripe(pot) ? 1 : 0.45 + pot.step * 0.14,
        );
    return (
      p("M-38 -8L-27 39Q0 49 27 39L38 -8Z", color) +
      r(-42, -15, 84, 16, color, 8) +
      e(0, -14, 40, 12, "#9f5d46") +
      stem +
      g(-12, 6, heart(white), 0.25)
    );
  };

  function arch() {
    return (
      p("M470 539V369C470 31 970 31 970 369V539", none, ink, 39) +
      p("M470 539V369C470 31 970 31 970 369V539", none, white, 30) +
      p(
        "M467 537Q444 501 473 449Q495 414 464 374Q438 339 478 289Q534 208 614 150Q714 92 824 150Q931 212 961 293Q1000 340 969 387Q948 430 974 460Q993 493 969 529",
        none,
        "#439979",
        8,
      ) +
      repeat(17, (i) => {
        const a = (Math.PI * i) / 16,
          x = 720 - 250 * Math.cos(a),
          y = 367 - 250 * Math.sin(a);
        return g(
          x,
          y,
          g(-15, 3, leaf, 1.2, -34) +
            g(12, 4, leaf, 1.1, 65) +
            bloom([0, 1, 7, 8][i % 4], 0, 0, 0.68, i * 27),
          1,
          11 * i - 90,
        );
      }) +
      p("M552 184Q720 260 888 184", none, ink, 3) +
      repeat(9, (i) => {
        const t = (i + 0.5) / 9;
        return g(
          552 + 336 * t,
          184 + 152 * t * (1 - t),
          p("M-17 0H17L0 32Z", [pink, gold, mint, lilac][i % 4], ink, 2.7),
          1,
          26 - 52 * t,
        );
      })
    );
  }
  const calendar = [
    // Canopy, leaf highlights, lawn, buds
    ["#7ecdc8", "#e9ffff", "#cdf2e7", white],
    ["#ffa3c2", "#ffd2d5", "#bfeba3", pink],
    ["#60c89b", "#90e5ab", "#afea9d", gold],
    ["#ff9c69", "#ffca72", "#fee6a2", red],
  ];
  const tree = ([base, light]) =>
    p(
      "M-33 0Q-2 -112 -67 -203L-24 -203L0 -151L33 -220H62Q-10 -106 33 0Z",
      wood,
    ) +
    p(
      "M-109 -176C-183 -179 -181 -292 -128 -301Q-126 -381 -61 -375C-20 -466 105 -431 102 -354C171 -351 180 -270 159 -248Q189 -181 107 -157Q78 -130 20 -150Q-49 -117 -109 -176Z",
      base,
    ) +
    p("M-99 -301Q-94 -363 -40 -347Q-5 -422 62 -383", none, light, 16) +
    repeat(7, (i) =>
      g(-132 + i * 36, -245 + Math.sin(i * 2.75) * 58, peach, 0.5, 7 * i - 15),
    );
  const meadow = (season) =>
    r(0, 0, 1440, 900, "#abebff", 0, none) +
    dot(833, 156, 87, "#ffffff50") +
    dot(833, 156, 65, "#fff19f") +
    repeat(4, (i) =>
      g(
        111 + i * 350,
        175 + (i % 2) * 89,
        p(
          "M0 0Q-27 -44 25 -52Q48 -141 115 -76Q152 -90 163 -44Q218 -43 199 0Z",
          white,
          none,
        ),
        1.16,
      ),
    ) +
    p("M-5 322Q251 157 503 320T980 317T1450 300V586H-5Z", "#9bdec2", none) +
    p("M-5 429Q294 237 637 400Q960 190 1450 413V573H-5Z", "#83d9a6", none) +
    r(0, 480, 1440, 420, season[2], 0, none) +
    p("M619 481Q640 630 198 906H1268Q818 635 821 481Z", "#ffe6b9", none) +
    repeat(2, (i) =>
      g(
        i * 835,
        0,
        r(-10, 423, 621, 24, white, 5) +
          r(-10, 485, 621, 24, white, 5) +
          repeat(11, (j) =>
            g(j * 55 + 24, 400, p("M-18 115V0L0 -16L18 0V115Z", white, ink, 3)),
          ),
      ),
    ) +
    repeat(2, (i) => g(141 + i * 1167, 493, tree(season), 1.06)) +
    arch() +
    repeat(32, (i) =>
      g(
        17 + i * 45,
        534 - 13 * Math.sin(i * 4),
        p("M-9 0L-23 -15M0 -8V-23M12 -7L23 -23", none, "#78c886", 6),
        0.72,
      ),
    ) +
    repeat(24, (i) => {
      const side = i % 2 ? 1 : -1;
      return flower(
        720 + side * (421 + ((i * 73) % 288)),
        623 + ((i * 51) % 260),
        0.33 + (i % 5) * 0.073,
        [white, season[3], white][i % 3],
      );
    });
  const sign = () =>
    '<g data-act="Garden">' +
    g(
      720,
      306,
      r(-117, -38, 234, 76, white, 31) +
        r(-110, -31, 220, 62, "#dbf5c2", 25, none) +
        g(-103, -26, icon, 0.54) +
        '<text x="18" y="10" text-anchor="middle" fill="' +
        ink +
        '" font-family="sans-serif" font-size="30" font-weight="bold">Garden</text>',
    ) +
    "</g>";
  function scene() {
    const { pots, display } = state();
    const flowersOnStand = display ? decode(display) : [1, 0, 2];
    return (
      meadow(calendar[Math.floor(((new Date().getMonth() + 1) % 12) / 3)]) +
      e(725, 736, 335, 102, s.rug) +
      e(725, 736, 317, 85, none, white, 5) +
      sign() +
      shadow(295, 636, 256) +
      r(105, 575, 31, 66, wood, 9) +
      r(454, 575, 31, 66, wood, 9) +
      r(64, 546, 460, 49, wood, 10) +
      r(56, 540, 476, 25, "#ffdb9b", 10) +
      pots
        .map(
          (pot, i) =>
            '<g data-act="garden:bed:' +
            i +
            '">' +
            g(
              143 + i * 152,
              487,
              r(-50, -103, 100, 149, "transparent", 0, none) + potArt(pot, i),
              1.36,
            ) +
            "</g>",
        )
        .join("") +
      '<g data-act="garden:tab:1">' +
      shadow(1220, 596, 158) +
      r(1094, 317, 16, 271, wood, 7) +
      r(1328, 317, 16, 271, wood, 7) +
      r(1082, 484, 276, 102, mint, 14) +
      r(1069, 468, 302, 26, wood, 8) +
      repeat(7, (i) =>
        g(
          1061 + 45 * i,
          254,
          p("M0 0H45V85Q23 124 0 85Z", i % 2 ? white : pink, ink, 3),
        ),
      ) +
      r(1054, 241, 329, 24, pink, 10) +
      g(1220, 407, bouquet(flowersOnStand), 0.96) +
      repeat(3, (i) => bloom(flowersOnStand[i], 1155 + i * 65, 537, 0.71)) +
      "</g>"
    );
  }

  let tab = 0,
    selected = -1,
    stems = [],
    page = 0;
  const cmd = (name, label, active = false, wide = false) =>
    button("garden:" + name, label, active, wide);
  const stemIcon = (i) => svg(flowers[i], "-40 -40 80 80");
  const copies = (arr, i) => arr.filter((j) => i === j).length;
  const available = (arr) => arr.every((i) => state().bag[i] >= copies(arr, i));
  const cue = () =>
    '<div class="g-order">' +
    svg(bouquet(request()), "-74 -74 148 148") +
    "<div>Order #" +
    (state().orders + 1) +
    " · " +
    prize() +
    " ★<small>" +
    request().map(named).join(" + ") +
    "</small></div></div>";
  function grow() {
    const { pots, bag } = state();
    if (selected >= 0)
      return (
        "<h3>Pick a seed for pot " +
        (selected + 1) +
        "</h3>" +
        repeat(unlocked(), (i) =>
          cmd(
            "seed:" + i,
            stemIcon(i) +
              named(i) +
              "<small>" +
              stepsNeeded(i) +
              " steps · " +
              bag[i] +
              " cut</small>",
            request().includes(i),
          ),
        ) +
        "<p>Seeds are free. Pink cards are in the current order.</p>" +
        cmd("tab:0", "Back to pots", false, true)
      );
    return (
      pots
        .map((pot, i) => {
          const prompt = !pot ? "Plant" : ripe(pot) ? "Pick" : care(pot);
          const caption = pot
            ? named(pot.id) + " " + pot.step + "/" + stepsNeeded(pot.id)
            : "Free seeds";
          return cmd(
            "bed:" + i,
            svg(potArt(pot, i), "-53 -110 106 160") +
              prompt +
              "<small>" +
              caption +
              "</small>",
            ripe(pot),
          );
        })
        .join("") +
      "<p>Tap a pot to care for it. Other activities help it grow too. Pick with three different flowers planted to get two stems!</p>" +
      cmd("tab:1", "Make a bouquet", available(request()), true)
    );
  }
  const tag = (text) => "<small>" + text + "</small>";
  function arrange() {
    const { bag } = state();
    const full = stems.length === 3,
      matches = code(stems) === code(request());
    const tray =
      '<div class="g-tray">' +
      repeat(3, (i) =>
        i < stems.length
          ? cmd("undo:" + i, stemIcon(stems[i]) + tag(named(stems[i]) + " ×"))
          : "<span>+</span>",
      ) +
      "</div>";
    return (
      tray +
      (full
        ? cmd(
            "tie",
            matches
              ? "Deliver for " + prize() + " ★"
              : "Display at my stall · 3 ★",
            true,
            true,
          )
        : available(request())
          ? cmd("fill", "Fill from my basket", true, true)
          : "") +
      (bag.some(Boolean)
        ? "<p>Choose three cut flowers. Match the order or make your own for the stall.</p>" +
          repeat(unlocked(), (i) => {
            const n = bag[i] - copies(stems, i);
            return n > 0
              ? cmd(
                  "add:" + i,
                  stemIcon(i) + named(i) + tag("×" + n),
                  copies(request(), i) > copies(stems, i),
                )
              : "";
          })
        : cmd("tab:0", "Pick flowers to fill your basket", false, true))
    );
  }
  function album() {
    const { picked, orders, album, display } = state();
    const next = nextSeed();
    const skip = page * 6;
    return (
      "<h3>" +
      album.length +
      "/" +
      designs.length +
      " designs · " +
      orders +
      (orders === 1 ? " delivery" : " deliveries") +
      "</h3>" +
      (next
        ? "<p>" +
          next[0] +
          " seeds unlock after " +
          next[2] +
          " deliveries.</p>"
        : "<p>Every seed is yours!</p>") +
      (album.length
        ? "<p>Choose a bouquet to display at the stall.</p>" +
          album
            .slice(skip, skip + 6)
            .map((v, i) =>
              cmd(
                "display:" + (skip + i),
                svg(bouquet(decode(v)), "-74 -74 148 148") +
                  '<span class="g-hidden">' +
                  decode(v).map(named).join(", ") +
                  "</span>",
                display === v,
              ),
            )
            .join("") +
          (album.length > 6
            ? '<div class="g-pages">' +
              cmd("prev", "Previous") +
              (page + 1) +
              " / " +
              Math.ceil(album.length / 6) +
              cmd("next", "Next") +
              "</div>"
            : "")
        : "<p>Every new bouquet joins your album. Flower order doesn’t matter.</p>") +
      "<h3>Flowers picked</h3>" +
      repeat(
        varieties.length,
        (i) =>
          '<div class="g-sample">' +
          stemIcon(i) +
          named(i) +
          tag(
            i < unlocked()
              ? picked[i] + " picked"
              : varieties[i][2] + " deliveries",
          ) +
          "</div>",
      )
    );
  }
  function render() {
    return (
      ["Grow", "Arrange", "Album"]
        .map((n, i) => cmd("tab:" + i, n, tab === i))
        .join("") +
      (tab === 2 ? album() : cue() + (tab === 0 ? grow() : arrange())) +
      button("Club", "Back to Club", false, true)
    );
  }

  function action(a, k, i) {
    const data = state();
    let message = "";
    if (k === "tab") {
      tab = i;
      selected = -1;
    }
    if (k === "bed") {
      tab = 0;
      selected = -1;
      const pot = data.pots[i];
      if (!pot) selected = i;
      else if (!ripe(pot)) pot.step++;
      else {
        const amt =
          data.pots.every(Boolean) &&
          new Set(data.pots.map((p) => p.id)).size === 3
            ? 2
            : 1;
        data.bag[pot.id] += amt;
        data.picked[pot.id] += amt;
        data.pots[i] = null;
        earn("Harvest", amt);
        message = named(pot.id) + " ×" + amt + " · +" + amt + " ★";
      }
    }
    if (
      k === "seed" &&
      selected >= 0 &&
      !data.pots[selected] &&
      i >= 0 &&
      i < unlocked()
    ) {
      data.pots[selected] = { id: i, step: 0 };
      selected = -1;
    }
    if (k === "add" && copies(stems, i) < data.bag[i]) {
      if (stems.length < 3) stems.push(i);
      else message = "Tap a flower above to remove it";
    }
    if (k === "undo") stems.splice(i, 1);
    if (k === "fill" && available(request())) stems = request();
    if (k === "tie" && stems.length === 3 && available(stems)) {
      const design = code(stems);
      const match = design === code(request());
      const reward = match ? prize() : 3;
      const before = unlocked();
      stems.forEach((j) => data.bag[j]--);
      stems = [];
      if (match) data.orders++;
      if (!data.album.includes(design)) data.album.unshift(design);
      data.display = design;
      page = Math.floor(data.album.indexOf(design) / 6);
      tab = 2;
      earn("Bouquet", reward);
      message = (match ? "Delivered" : "On display") + " · +" + reward + " ★";
      if (before < unlocked()) message += " · " + named(before) + " unlocked!";
    }
    if (k === "display") {
      data.display = data.album[i];
      message = "Bouquet on display!";
    }
    if (k === "next" || k === "prev") {
      const len = Math.ceil(data.album.length / 6);
      page = (page + len + (k === "next" ? 1 : -1)) % len;
    }
    paint();
    show("Garden");
    if (!["add", "undo", "fill", "display", "prev", "next"].includes(k))
      modal.scrollTop = 0;
    if (message) notify(message);
  }
  return { scene, render, action, advance, icon };
})();
