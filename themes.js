// A look keeps its own decor colors and atmosphere, including the original home.
const themes = (() => {
  const icon =
    p("M18 76L68 12Q79 2 88 13Q94 20 85 30L26 84Z", gold) +
    p("M12 93Q9 65 32 57L46 70Q42 94 12 93Z", pink) +
    g(14, 4, star(lilac), 0.44) +
    g(54, 51, star(mint), 0.43);
  const modes = [
    "Clear",
    "Petals",
    "Stardust",
    "Bubbles",
    "Lanterns",
    "Snow",
    "Hearts",
    "Sparks",
  ];
  const looks = [
    [
      "Peach City",
      "#ffcfba",
      mint,
      "#c8affe",
      "#ff98ae",
      "#e76d93",
      "#ffcd97",
      "#e79d73",
      "#74ccff",
      "#fff2cf",
    ],
    [
      "Cherry Hill",
      "#ffdcec",
      "#ffa5bb",
      "#cbefd8",
      "#bda0ea",
      "#9766c9",
      "#ffd0b2",
      "#e69595",
      "#ffc4d7",
      "#fff5e0",
    ],
    [
      "Moon Palace",
      "#665693",
      "#a08ce1",
      "#5484bf",
      "#574aab",
      "#3c357a",
      "#967bc2",
      "#7f61ae",
      "#2b246c",
      "#dd9ce3",
    ],
    [
      "Mermaid Bay",
      "#84e3ea",
      "#96a5ff",
      "#ffadb1",
      "#47bfc8",
      "#2a96b0",
      "#ffe4b6",
      "#ecb691",
      "#3fb7e7",
      "#81f1d4",
    ],
    [
      "Fairy Grove",
      "#b8e8ba",
      "#62bba2",
      "#ffbf79",
      "#faba64",
      "#d8884a",
      "#db9469",
      "#bd6f5d",
      "#3386a2",
      "#edffad",
    ],
    [
      "Snow Lodge",
      "#dbefff",
      "#73bee4",
      "#ff91a1",
      "#fb8491",
      "#ba4c81",
      "#c99a86",
      "#ae796b",
      "#78a0d9",
      "#fffddd",
    ],
    [
      "Sugar Swirl",
      "#fff0ab",
      "#ff92ba",
      "#b1eaf5",
      "#9adfd9",
      "#55bcb9",
      "#e3bded",
      "#c497cd",
      "#ffa6c4",
      "#ffeca9",
    ],
    [
      "Golden Dunes",
      "#ffd269",
      "#fe9274",
      "#ffe2bd",
      "#d87899",
      "#aa517e",
      "#cf8760",
      "#b96a51",
      "#df598a",
      "#ffdc80",
    ],
    [
      "Rainbow Sky",
      "#b5e3ff",
      "#ffa4cd",
      "#fff1a6",
      "#ba9cff",
      "#876ac1",
      "#fbd5ec",
      "#e1a6cf",
      "#56b3fc",
      "#dbefff",
    ],
  ].map(
    ([name, wall, couch, rug, fabric, fold, floor, seam, sky, horizon]) => ({
      name,
      wall,
      couch,
      rug,
      fabric,
      fold,
      floor,
      seam,
      sky,
      horizon,
      fridge: couch,
    }),
  );
  const current = () => s.mood || 0;
  const effect = () => s.air ?? current();
  const sparkle = p(
    "M0 -11Q1 -1 10 0Q1 1 0 11Q-1 1 -10 0Q-1 -1 0 -11",
    white,
    none,
  );
  const lantern =
    r(-7, -11, 14, 22, "#ffd04e", 5, "#ca6040", 1.4) +
    r(-5, -8, 10, 14, "#fff2ae", 4, none);
  const effects = [
    dot(0, 0, 10, gold) +
      repeat(8, (i) => g(0, 0, p("M0 -13V-16", none, gold, 3), 1, i * 45)),
    p("M0 9C-21 -7 -6 -14 0 -8C10 -15 13 -2 0 9Z", "#ff9ebd", "#fffb", 1.5),
    sparkle,
    e(0, 0, 11, 11, "#d2ffff44", "#dbffff", 2) + dot(-4, -5, 2, white),
    lantern,
    repeat(3, (i) =>
      g(
        0,
        0,
        p("M0 -10V10M-3 -7L0 -4L3 -7M-3 7L0 4L3 7", none, white, 2),
        1,
        i * 60,
      ),
    ),
    g(-11, -11, heart(), 0.22),
    g(-11, -11, star("#ffd768"), 0.23),
  ];
  const mountain = (x, y, k, color) =>
    g(
      x,
      y,
      p("M-111 145L-7 3Q0 -5 8 3L111 145Z", color, none) +
        p("M-45 55L-7 3Q0 -5 8 3L49 60L17 43L6 57L-19 39Z", white, none),
      k,
    );
  const pine = (x, y, k, c) =>
    g(
      x,
      y,
      r(-5, -33, 10, 35, brown, 0, none) +
        p("M0 -99L-28 -48H-16L-40 -13H40L16 -48H28Z", c, none) +
        p("M0 -99L-21 -60Q-8 -63 0 -53Q10 -66 19 -63Z", white, none),
      k,
    );
  const cloud = p(
    "M-52 0Q-58 -14 -26 -16Q-20 -43 -1 -38Q21 -38 26 -15Q53 -17 53 0Z",
    white,
    none,
  );
  const fish = (x, y, k, c) =>
    g(
      x,
      y,
      p("M-14 0L-40 -14V14Z", c, ink, 2) +
        e(1, 0, 25, 15, c, ink, 2) +
        p("M-3 -13Q6 1 -3 13", none, white, 5) +
        dot(13, -3, 2.3, ink),
      k,
    );
  const pop = (x, y, k, c) =>
    g(
      x,
      y,
      r(-5, -8, 10, 155, white, 4, ink, 2) +
        e(0, 0, 36, 36, c, ink, 2) +
        p(
          "M-24 -20Q0 -42 22 -18Q40 12 4 21Q-21 22 -19 0Q-17 -15 -4 -13Q11 -12 5 3",
          none,
          white,
          6,
        ),
      k,
    );
  function vista(n, id) {
    const v = looks[n];
    let out =
      '<defs><linearGradient id="' +
      id +
      '" x2="0" y2="1"><stop stop-color="' +
      v.sky +
      '"/><stop offset=".8" stop-color="' +
      v.horizon +
      '"/></linearGradient></defs>' +
      r(0, 0, 600, 300, "url(#" + id + ")", 0, none);
    if (n === 8) {
      const colors = [red, wood, gold, mint, blue, lilac];
      const balloon =
        e(0, 0, 38, 42, pink) +
        e(0, 0, 23, 42, gold) +
        e(0, 0, 9, 42, white) +
        p("M-17 39L-10 57M17 39L10 57") +
        r(-15, 56, 30, 18, wood, 5);
      return (
        out +
        colors
          .map((c, i) =>
            p(
              "M" +
                (111 + i * 12) +
                " 234a" +
                (189 - i * 12) +
                " " +
                (189 - i * 12) +
                " 0 0 1 " +
                (378 - i * 24) +
                " 0",
              none,
              c,
              13,
            ),
          )
          .join("") +
        repeat(10, (i) =>
          g(36 + i * 62, 202 + Math.cos(i * 2) * 25, cloud, 1.7),
        ) +
        r(0, 224, 600, 76, white, 0, none) +
        g(208, 113, balloon, 0.79, -7) +
        g(385, 45, balloon, 0.51, 13) +
        g(491, 114, balloon, 0.95, 7) +
        repeat(17, (i) =>
          g((i * 151) % 600, (i * 97) % 174, sparkle, 0.4 + (i % 3) * 0.33),
        )
      );
    }
    if (n === 3)
      return (
        out +
        repeat(6, (i) =>
          p("M" + i * 112 + " 0l-160 300h47l131 -300Z", "#fff2", none),
        ) +
        repeat(3, (i) =>
          g(
            122 + 161 * i,
            218 + 18 * Math.sin(i * 3),
            p(
              "M-25 43Q-60 -40 -53 -61Q-9 -47 -15 14Q4 -114 34 -115Q41 -56 12 3Q58 -54 68 -30L38 44Z",
              i % 2 ? "#58bcad" : "#34b3a1",
              none,
            ),
          ),
        ) +
        repeat(26, (i) =>
          g((i * 173) % 600, (i * 53) % 228, effects[3], 0.28 + (i % 5) * 0.16),
        ) +
        fish(201, 123, 0.8, gold) +
        fish(254, 91, 0.52, pink) +
        fish(372, 72, 0.86, "#ff9470") +
        fish(445, 151, 0.5, lilac) +
        fish(100, 70, 0.54, white) +
        p("M0 231Q103 183 329 235T600 213V300H0Z", "#f9d790", none)
      );
    if (n === 2) {
      out +=
        repeat(37, (i) =>
          g((i * 149) % 600, (i * 113) % 174, sparkle, 0.2 + (i % 4) * 0.16),
        ) +
        dot(372, 77, 41, "#fff0a8") +
        p("M372 36A41 41 0 0 0 409 94Q357 100 372 36", "#62539e", none) +
        p("M141 78L210 53L260 90L220 133L141 78", none, "#fff8", 1.5) +
        [
          [141, 78],
          [210, 53],
          [260, 90],
          [220, 133],
        ]
          .map(([x, y]) => g(x, y, sparkle, 0.92))
          .join("");
    } else
      out +=
        dot(367, 84, 42, "#ffefac") +
        g(212, 98, cloud, 0.86) +
        g(508, 66, cloud, 0.58);
    if (n === 2 || n === 5)
      out +=
        mountain(123, 119, 1.32, "#867fc5") +
        mountain(409, 105, 1.5, "#8b99dd") +
        mountain(289, 134, 1.18, "#7984c1");
    if (n === 0 || n === 2)
      out +=
        repeat(17, (i) => {
          const y = 146 + 34 * Math.cos(13 * i);
          return g(
            i * 37,
            y,
            r(
              0,
              0,
              37,
              200,
              [
                n === 2 ? "#59499f" : "#bfa5df",
                n === 2 ? "#514181" : "#8cb6ea",
              ][i % 2],
              3,
              none,
            ) +
              repeat(6, (j) =>
                r(
                  5 + (j % 2) * 16,
                  10 + Math.floor(j / 2) * 20,
                  9,
                  12,
                  "#ffe497",
                  3,
                  none,
                ),
              ),
          );
        }) +
        repeat(19, (i) =>
          dot(
            i * 34,
            249 + 8 * Math.cos(i * 2),
            36,
            n === 2 ? "#443680" : "#6dbb97",
          ),
        );
    if (n === 1 || n === 4) {
      out +=
        p("M0 199Q120 49 263 172T600 84V300H0Z", "#84caa7", none) +
        p("M0 165Q124 211 306 145T600 190V300H0Z", "#69ae96", none) +
        repeat(7, (i) =>
          g(
            i * 83 + 51,
            254,
            r(-6, -106, 12, 111, brown, 0, none) +
              repeat(8, (j) =>
                dot(
                  33 * Math.sin(j * 1.43),
                  -111 + 31 * Math.cos(j * 1.43),
                  30,
                  n === 1
                    ? j % 2
                      ? "#ffa6be"
                      : "#ffbed4"
                    : j % 2
                      ? "#4bab8b"
                      : "#428773",
                ),
              ) +
              repeat(6, (j) =>
                flower(
                  44 * Math.cos(j * 3.8),
                  -110 + 37 * Math.sin(j * 4),
                  0.3,
                  n === 1 ? white : gold,
                ),
              ),
            1 + 0.26 * Math.cos(i * 3),
          ),
        );
      if (n === 4)
        out += repeat(10, (i) =>
          g(i * 71, 45 + ((i * 41) % 145), lantern, 0.64 + (i % 4) * 0.13, -9),
        );
    }
    if (n === 5)
      out += repeat(11, (i) =>
        pine(
          i * 61,
          255,
          0.6 + 0.57 * Math.abs(Math.sin(i * 2)),
          i % 2 ? "#418594" : "#87cbc5",
        ),
      );
    if (n === 6)
      out +=
        pop(76, 146, 1.1, pink) +
        pop(215, 101, 0.93, "#eb5684") +
        pop(320, 151, 1.14, lilac) +
        pop(423, 130, 0.85, mint) +
        pop(515, 116, 1.39, red);
    if (n === 7)
      out +=
        p("M0 241Q78 128 214 171T498 155L600 155V300H0Z", "#fa9672", none) +
        repeat(4, (i) =>
          g(
            65 + 142 * i,
            235,
            p(
              "M0 4V-103M0 -26Q-37 -26 -37 -59M0 -54Q30 -54 30 -83",
              none,
              "#398c80",
              17,
            ) + flower(0, -110, 0.72, pink),
            0.84 + 0.2 * Math.sin(i * 2),
          ),
        ) +
        p("M0 171Q85 146 274 213T600 155V300H0Z", "#d27058", none);
    return (
      out +
      p(
        "M0 222Q113 208 301 233T600 214V300H0Z",
        [
          mint,
          "#e995a7",
          "#5b488f",
          blue,
          "#357860",
          white,
          "#f78fb5",
          "#ffb179",
        ][n],
        none,
      )
    );
  }
  function theme(o) {
    const n = current(),
      palette = { ...looks[n] };
    if (n) {
      const sky = vista(n, "view-" + o.room);
      if (o.room === 2) palette.roof = g(0, 0, sky, 2.4);
      else
        palette.landscape =
          '<svg class="room-window" x="481" y="64" width="478" height="401" viewBox="145 0 310 260" overflow="hidden">' +
          sky +
          "</svg>";
    }
    return { ...o, palette };
  }
  function over() {
    const i = effect();
    if (!i) return "";
    const up = [3, 4].includes(i);
    return (
      '<g pointer-events="none" class="weather ' +
      (up ? "rise" : "") +
      '">' +
      repeat(34, (j) =>
        g(
          (j * 371 + 33) % 1440,
          (j * 179 + 88) % 811,
          '<g style="animation-delay:-' +
            (j % 11) +
            "s;animation-duration:" +
            (5 + (j % 6)) +
            's">' +
            g(0, 0, effects[i], 0.42 + (j % 6) * 0.15, i === 1 ? j * 42 : 0) +
            "</g>",
        ),
      ) +
      "</g>"
    );
  }
  function apply() {
    const { wall, fabric, fold } = looks[current()];
    document.body.style.setProperty("--accent", fabric);
    document.body.style.setProperty("--trim", fold);
    document.body.style.setProperty("--tint-room", wall);
  }
  function render() {
    const buttons = looks
      .slice(0, 8)
      .map((v, i) =>
        button(
          "theme:set:" + i,
          svg(vista(i, "sample-" + i), "64 0 472 266") + v.name,
          current() === i,
        ),
      )
      .join("");
    return (
      '<div class="swatches">' +
      buttons +
      "</div>" +
      (huntGame.count() === rooms.length
        ? button(
            "theme:set:8",
            "Rainbow Sky  ✦  Treasure prize",
            current() === 8,
            true,
          )
        : button(
            "Safari",
            "Find all 9 treasures to unlock Rainbow Sky",
            false,
            true,
          )) +
      "<h3>Atmosphere</h3>" +
      '<div class="airs">' +
      modes
        .map((v, i) =>
          button(
            "theme:air:" + i,
            svg(effects[i], "-18 -18 36 36") + v,
            effect() === i,
          ),
        )
        .join("") +
      "</div>" +
      "<p>Each theme remembers its own colors. Atmosphere follows you everywhere.</p>" +
      '<div class="theme-tools">' +
      button("Close", "Done", true) +
      (s.room > 2
        ? button("room:0", "See lounge")
        : button("Decor", "Edit colors")) +
      "</div>"
    );
  }
  function action(k, i) {
    if (k === "air") s.air = i;
    if (k === "set" && i !== current()) {
      s.palettes ??= {};
      const { wall, couch, rug } = s;
      s.palettes[current()] = { wall, couch, rug, air: effect() };
      const v = looks[i];
      Object.assign(
        s,
        s.palettes[i] || {
          wall: v.wall,
          couch: v.couch,
          rug: v.rug,
          air: i === 8 ? 2 : i,
        },
      );
      s.mood = i;
      complete("Decor");
      return show("Themes");
    }
    paint();
    show("Themes");
  }
  return { icon, theme, apply, render, action, over };
})();
