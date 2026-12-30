// Two stops on the Wonder Tour.
const carnival = (() => {
  const candy = [pink, gold, blue, mint, lilac];
  const night = "#392851",
    lemon = "#ffed9b";
  const layer = (name, children, delay = 0) =>
    '<g class="cf-' +
    name +
    '" style="animation-delay:' +
    delay +
    's">' +
    children +
    "</g>";
  const landmark = (action, children) =>
    '<g data-act="' + action + '" class="cf-spot">' + children + "</g>";
  const label = (x, y, text, size, color = ink) =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    color +
    '" font-family="Trebuchet MS,sans-serif" font-weight="900" font-size="' +
    size +
    '" text-anchor="middle">' +
    text +
    "</text>";
  const sparkle = (x, y, size, color = white) =>
    g(x, y, p("M0 -16Q1 -2 12 0Q1 2 0 16Q-1 -2 0 -16Z", color, none), size);
  const glow = (x, y, radius, color) =>
    dot(x, y, radius, color + "1a") +
    dot(x, y, radius * 0.7, color + "35") +
    dot(x, y, radius * 0.48, color + "5f");

  // Four friends visit the stand and guide the player through the woods.
  const pals = ["Bunny", "Kitten", "Cub", "Frog"];
  const fur = ["#fff0ef", "#ffbb7d", "#d4b4ff", "#83e3be"];
  const halos = [pink, "#ffcd60", "#bea1ff", "#53cdae"];
  function face(i, happy = false) {
    const body = fur[i];
    const ears = repeat(2, (j) =>
      g(
        j ? 1 : -1,
        0,
        [
          g(
            j ? 13 : -13,
            -23,
            e(0, -9, 10, 18, body, night, 3) + e(0, -8, 4, 12, pink, none),
            1,
            j ? 14 : -14,
          ),
          g(
            j ? 20 : -20,
            -19,
            p("M-13 0L-3 -15Q0 -20 4 -15L14 9Z", body, night, 3) +
              p("M-5 -3L0 -10L6 0Z", pink, none),
            1,
            j ? 18 : -18,
          ),
          e(j ? 22 : -22, -23, 13, 12, body, night, 3) +
            dot(j ? 22 : -22, -23, 7, pink),
          e(j ? 17 : -17, -18, 13, 13, body, night, 3),
        ][i],
      ),
    );
    const eyes = repeat(2, (j) =>
      g(
        j ? 13 : -13,
        i === 3 ? -17 : -2,
        happy
          ? p("M-5 0Q0 -8 5 0", none, night, 3)
          : e(0, 0, 4, 5, night, none) + dot(1, -2, 1.5, white),
      ),
    );
    return (
      ears +
      e(0, 0, 32, 25, body, night, 3) +
      (i === 3 ? repeat(2, (j) => dot(j ? 18 : -18, -18, 11, body)) : "") +
      (i === 2 ? e(0, 8, 14, 10, white, none) : "") +
      eyes +
      e(-22, 6, 6, 3, pink, none) +
      e(22, 6, 6, 3, pink, none) +
      (i === 3
        ? p("M-11 1Q0 13 11 1", none, night, 2.7)
        : p("M-7 7Q-3 12 0 6Q3 12 7 7", none, night, 2.5) +
          e(0, 4, 3, 2, night, none)) +
      (i === 1
        ? p("M-25 3L-37 0M-25 8L-37 10M25 3L37 0M25 8L37 10", none, night, 2)
        : "")
    );
  }
  const flavors = [
    "Berry",
    "Vanilla",
    "Mint",
    "Cocoa",
    "Grape",
    "Cherry",
    "Star",
    "Wafer",
  ];
  const cream = ["#ff85a7", "#fff2c9", "#96e3be", "#b97455", "#c8a8ff"];
  function scoop(i) {
    if (i === 5)
      return (
        p("M-3 -6Q9 -21 2 -32Q17 -23 25 -32", none, "#428a65", 4) +
        e(0, 5, 20, 19, red, ink, 3) +
        dot(-8, -3, 5, white)
      );
    if (i === 6) return g(-29, -29, star(), 0.58, -2);
    if (i === 7)
      return g(
        0,
        0,
        r(-10, -26, 20, 54, wood, 4, ink, 3) +
          p(
            "M-8 -15L8 -3M-8 2L8 14M-8 19L2 26M-8 -2L8 -15M-8 14L8 2",
            none,
            "#b45d3e",
            2.7,
          ),
        1,
        24,
      );
    return (
      p(
        "M-25 5C-25 -32 24 -32 25 5Q36 14 22 19Q16 21 10 17Q0 24 -10 17Q-18 22 -26 17Q-34 12 -25 5Z",
        cream[i],
        ink,
        3,
      ) +
      p("M-15 -4Q-13 -10 -7 -11", none, "#ffffffbb", 5) +
      [
        p("M12 -1l4 2M2 6l3 4", none, "#cf416c", 3),
        dot(10, 2, 4, wood),
        dot(13, 2, 3, ink) + dot(-5, 8, 4, ink),
        p("M-22 -4Q-14 8 0 -4Q9 -10 19 -6", none, "#854039", 4),
        dot(9, -1, 4, "#965ecd") + dot(13, 6, 3, "#965ecd"),
      ][i]
    );
  }
  const cup =
    r(-26, 27, 52, 9, blue, 4, ink, 3) +
    r(-8, 9, 16, 20, white, 4, ink, 3) +
    p("M-40 -8Q-34 21 0 21Q34 21 40 -8Z", blue, ink, 3) +
    r(-44, -14, 88, 10, white, 5, ink, 3) +
    g(-10, -5, heart(pink), 0.2);
  function dessert(stack) {
    const layers = stack.filter((i) => i < 5),
      extras = stack.filter((i) => i >= 5);
    const topY = -22 - (layers.length - 1) * 23;
    const topping = extras
      .map((i, j) =>
        g(
          (j - (extras.length - 1) / 2) * 22,
          topY - 30,
          scoop(i),
          0.69,
          j === 0 ? -8 : 9,
        ),
      )
      .join("");
    return (
      layers
        .map((i, j) =>
          g(j % 2 ? 2 : -2, -22 - j * 23, scoop(i), 1.23, j % 2 ? 4 : -3),
        )
        .join("") +
      topping +
      cup
    );
  }
  function sprite(i, happy = false) {
    const c = halos[i];
    return (
      glow(0, 18, 53, c) +
      repeat(2, (j) =>
        g(
          j ? 27 : -27,
          14,
          e(0, 0, 13, 23, "#e4ffffdd", night, 2.6) +
            e(0, -1, 5, 15, white, none),
          1,
          j ? 48 : -48,
        ),
      ) +
      e(0, 16, 21, 23, c, night, 3) +
      dot(0, 25, 11, lemon) +
      dot(-3, 21, 4, white) +
      g(0, -8, face(i, happy), 0.87)
    );
  }
  const icons = {
    Sundae: g(50, 68, dessert([2, 0, 5]), 0.78),
    Echo: g(50, 54, sprite(0), 0.9),
  };
  const tent = (x, y, size, c) =>
    g(
      x,
      y,
      p("M0 -122V-210", none, ink, 5) +
        p("M0 -211L59 -195L0 -182Z", c) +
        r(-109, -71, 218, 125, white, 7) +
        repeat(5, (i) => r(-98 + 44 * i, -69, 20, 123, c, 0, none)) +
        p("M0 -72L-43 53H43Z", ink) +
        p("M-122 -66Q-48 -89 0 -161Q48 -89 122 -66Z", c) +
        p(
          "M-77 -66Q-37 -94 0 -161Q-10 -99 -24 -66M77 -66Q37 -94 0 -161Q10 -99 24 -66",
          white,
          none,
        ) +
        repeat(7, (i) =>
          g(
            i * 35 - 105,
            -66,
            p("M-17 0H17Q16 36 0 27Q-16 36 -17 0Z", i % 2 ? c : white, ink, 3),
          ),
        ),
      size,
    );

  function wheel() {
    const structure =
      p("M-119 282L0 0L119 282", none, ink, 32) +
      p("M-119 282L0 0L119 282", none, "#f16c86", 24) +
      r(-151, 274, 302, 28, wood, 10);
    const rim =
      e(0, 0, 202, 202, none, ink, 17) +
      e(0, 0, 202, 202, none, pink, 10) +
      e(0, 0, 175, 175, none, ink, 9) +
      e(0, 0, 175, 175, none, white, 4) +
      repeat(12, (i) =>
        g(
          0,
          0,
          p("M0 -201L91 -158L0 0L0 -201L-91 -158", none, ink, 4) +
            dot(0, -202, 7, lemon),
          1,
          30 * i,
        ),
      );
    const cabins = repeat(10, (i) => {
      const angle = (i * Math.PI) / 5;
      const c = candy[i % 5];
      return g(
        202 * Math.sin(angle),
        -202 * Math.cos(angle),
        layer(
          "cab",
          r(-25, 5, 50, 44, white, 12, ink, 3) +
            p("M-32 18Q-30 -20 0 -20Q30 -20 32 18Z", c, ink, 3) +
            p("M-10 -15Q-22 -6 -20 7", none, white, 5) +
            g(0, 34, face(i % 4, true), 0.47) +
            p("M-32 35H32Q34 64 0 64Q-34 64 -32 35Z", c, ink, 3) +
            dot(0, 48, 6, white),
        ),
      );
    });
    return g(
      310,
      286,
      structure +
        layer("ride", rim + cabins) +
        e(0, 0, 55, 55, gold) +
        e(0, 0, 43, 43, white) +
        g(-35, -36, peach, 0.7),
    );
  }
  const bunch = (x, y, size) =>
    g(
      x,
      y,
      layer(
        "float",
        repeat(5, (i) =>
          g(
            (i % 2 ? -1 : 1) * (32 - i * 4),
            -90 - i * 33,
            p(
              "M0 30L" +
                (i % 2 ? 32 - i * 4 : -(32 - i * 4)) +
                " " +
                (90 + i * 33),
              none,
              ink,
              2,
            ) +
              p("M0 36L-7 48H7Z", candy[i], ink, 3) +
              e(0, 0, 32, 42, candy[i], ink, 3) +
              e(-12, -15, 6, 11, white, none) +
              g(-13, -6, heart(white), 0.26),
          ),
        ) + p("M0 0Q-10 38 3 54T-8 103", none, ink, 2.7),
      ),
      size,
    );
  function stall() {
    const cone =
      p("M-38 0L0 95L38 0Z", wood) +
      p("M-26 18L14 51M-16 42L7 65M26 18L-14 51M16 42L-7 65", none, brown, 3) +
      g(0, -7, scoop(2), 1.63) +
      g(0, -38, scoop(1), 1.47) +
      g(0, -70, scoop(0), 1.25) +
      g(0, -106, scoop(5), 0.76);
    return landmark(
      "Sundae",
      g(
        1215,
        583,
        shadow(0, 35, 200) +
          r(-154, -282, 308, 295, mint, 20) +
          r(-129, -245, 258, 121, "#995272", 8) +
          repeat(2, (i) =>
            g(
              i ? 106 : -106,
              10,
              e(0, 0, 39, 39, ink) + dot(0, 0, 29, white) + dot(0, 0, 17, pink),
            ),
          ) +
          repeat(5, (i) => g(-113 + 56 * i, -115, scoop(i), 0.88)) +
          e(0, -130, 44, 39, white) +
          r(-28, -146, 56, 40, blue, 11) +
          g(0, -182, face(0), 1.49) +
          r(-175, -121, 350, 24, white, 9) +
          repeat(2, (j) => e(j ? 36 : -36, -125, 15, 10, white)) +
          r(-123, -88, 246, 66, "#fa739c", 22) +
          repeat(
            9,
            (i) =>
              dot(-96 + i * 24, -78, 3, lemon) +
              dot(-96 + i * 24, -31, 3, lemon),
          ) +
          label(0, -45, "Sundae Rush", 27, white) +
          repeat(9, (i) =>
            g(
              -180 + 40 * i,
              -304,
              p("M3 0H37L40 65Q20 94 0 65Z", i % 2 ? white : pink),
            ),
          ) +
          r(-176, -316, 352, 21, wood, 8) +
          g(0, -360, cone, 1.15, 15) +
          repeat(2, (i) =>
            g(
              i ? 108 : -119,
              -366,
              g(-40, -48, star(), 0.84),
              0.9,
              i ? 15 : -15,
            ),
          ),
      ),
    );
  }
  function candyFair() {
    return (
      r(0, 0, 1440, 900, "#99e5ff", 0, none) +
      dot(968, 157, 97, "#ffffff55") +
      dot(968, 157, 75, "#fff4a5") +
      repeat(4, (i) =>
        g(
          52 + i * 397,
          184 + 62 * (i % 2),
          p(
            "M-45 0Q-66 -44 -13 -51C4 -109 48 -111 74 -67Q126 -85 143 -35Q202 -42 191 0Z",
            white,
            none,
          ),
          1.15,
        ),
      ) +
      p("M0 379Q210 184 447 358T949 351T1440 360V593H0Z", "#a59ee1", none) +
      repeat(18, (i) =>
        e(
          86 * i,
          507,
          100,
          77 + ((i * 47) % 87),
          i % 2 ? "#5cc6b3" : "#7ed3aa",
          none,
        ),
      ) +
      tent(483, 503, 0.7, lilac) +
      tent(690, 498, 0.6, pink) +
      tent(932, 506, 0.78, blue) +
      r(0, 505, 1440, 405, "#ffe1ad", 0, none) +
      repeat(5, (row) =>
        repeat(7, (i) => {
          const start = i * 2 - 7 + (row % 2),
            top = 505 + row * 80;
          const x = 720 + start * (118 + row * 20),
            bottom = 720 + start * (138 + row * 20);
          return p(
            "M" +
              x +
              " " +
              top +
              "h" +
              (118 + row * 20) +
              "L" +
              (bottom + 138 + row * 20) +
              " " +
              (top + 80) +
              "H" +
              bottom +
              "Z",
            "#ffc49e",
            none,
          );
        }),
      ) +
      repeat(2, (i) =>
        g(
          525 + i * 277,
          0,
          p("M0 0Q124 211 277 0", none, ink, 3) +
            repeat(7, (j) => {
              const t = (j + 0.5) / 7;
              return g(
                248 * t + 29 * t * t,
                422 * t * (1 - t),
                p("M-17 0H17L0 36Z", candy[(j + i) % 5], ink, 3),
                1,
                48 - 96 * t,
              );
            }),
        ),
      ) +
      wheel() +
      stall() +
      r(0, 554, 567, 18, white, 8) +
      repeat(9, (i) => r(6 + 65 * i, 532, 15, 75, pink, 6)) +
      bunch(90, 567, 1.24) +
      bunch(535, 452, 0.81) +
      bunch(1375, 448, 0.8) +
      landmark(
        "Sundae",
        g(
          714,
          225,
          layer(
            "float",
            e(0, 0, 84, 82, "#ff739f") +
              e(0, 0, 71, 69, white) +
              repeat(14, (i) =>
                g(0, 0, dot(0, -76, 4, lemon), 1, (360 * i) / 14),
              ) +
              g(-59, -59, icons.Sundae, 1.18) +
              sparkle(-46, 27, 1.3, gold) +
              sparkle(44, -33, 1.3, gold),
          ),
        ),
      ) +
      e(722, 728, 408, 107, s.rug) +
      e(722, 728, 384, 94, none, white, 5) +
      repeat(12, (i) =>
        g(
          721 + 338 * Math.sin((i * Math.PI) / 6),
          728 + 79 * Math.cos((i * Math.PI) / 6),
          g(-14, -14, star(white), 0.28),
        ),
      ) +
      repeat(16, (i) =>
        g(
          (i * 239) % 1420,
          635 + ((i * 71) % 258),
          r(-5, -10, 10, 20, candy[i % 5], 4, none),
          1,
          i * 17,
        ),
      )
    );
  }
  function tree(x, flip) {
    const trunk =
      p(
        "M0 -10H261Q207 113 260 190L475 45L499 88Q383 170 337 267Q243 413 397 554L-37 633Z",
        "#714876",
        night,
        7,
      ) +
      p(
        "M14 24Q50 205 22 420M152 119Q187 221 142 295M284 264Q244 387 292 448M32 505L91 416M116 20Q102 95 136 140",
        none,
        "#975685",
        13,
      ) +
      p(
        "M229 280Q182 324 217 380M65 160L70 255M278 177L330 148",
        none,
        night,
        7,
      );
    const leaves = repeat(7, (i) =>
      g(
        74 * i,
        75 + 56 * Math.cos(1.45 * i),
        e(0, 0, 114, 78, "#2b5c75", night, 4) +
          e(0, -42, 110, 83, "#31476e", none) +
          p(
            "M-17 56q-9 -20 -39 -14q17 23 39 14M-8 57q-3 -26 26 -29q-1 22 -26 29",
            "#648e99",
            none,
          ),
      ),
    );
    return (
      '<g transform="translate(' +
      x +
      " 0) scale(" +
      (flip ? -1 : 1) +
      ' 1)">' +
      trunk +
      leaves +
      "</g>"
    );
  }
  function door(x, y, c, angle) {
    return landmark(
      "Echo",
      g(
        x,
        y,
        glow(0, -98, 190, "#ffac77") +
          p("M-99 0V-118A99 99 0 0 1 99 -118V0Z", "#a96770", night, 5) +
          p("M-78 0V-110A78 78 0 0 1 78 -110V0Z", c, night, 5) +
          p(
            "M-48 -10V-165M-22 -10V-179M22 -10V-179M48 -10V-165",
            none,
            "#42285d66",
            5,
          ) +
          glow(0, -125, 74, lemon) +
          e(0, -125, 44, 43, gold, night, 4) +
          dot(0, -125, 36, "#fff5b5") +
          p("M-38 -125H38M0 -161V-87", none, "#a46455", 6) +
          r(-71, -58, 27, 12, night, 4) +
          r(-71, -26, 27, 12, night, 4) +
          e(52, -52, 13, 13, gold) +
          dot(47, -57, 4, white) +
          r(-117, -6, 234, 25, "#b78396", 9, night) +
          repeat(5, (i) =>
            g(
              -75 + i * 35,
              -187 - 18 * Math.sin(i * 0.79),
              flower(0, 0, 0.63, i % 2 ? white : pink),
            ),
          ),
        1,
        angle,
      ),
    );
  }
  function lantern(x, len, i) {
    const c = [gold, pink, "#95ecdc"][i % 3];
    return g(
      x,
      len,
      p("M0 0V-" + len, none, night, 4) +
        layer(
          "sway",
          glow(0, 33, 96, c) +
            e(0, 33, 32, 43, c, night, 4) +
            e(0, 33, 16, 43, "#fff2af88", "#ab575c", 3) +
            r(-20, -11, 40, 14, wood, 5, night, 3) +
            r(-19, 67, 38, 14, wood, 5, night, 3) +
            p("M0 82V104M-6 83V100M6 83V100", none, c, 5) +
            g(-13, 17, star(white), 0.27),
          -i * 1.7,
        ),
    );
  }
  const toadstool = (x, y, c, size = 1, angle = 0) =>
    g(
      x,
      y,
      shadow(0, 0, 67) +
        r(-16, -59, 32, 57, "#fff5bc", 13, night) +
        p(
          "M-53 -46Q-45 -102 0 -106Q45 -102 53 -46Q59 -31 0 -33Q-59 -31 -53 -46Z",
          c,
          night,
        ) +
        dot(-24, -62, 9, white) +
        dot(11, -84, 11, white) +
        dot(25, -55, 7, white) +
        dot(-6, -24, 2.6, night) +
        dot(6, -24, 2.6, night),
      size,
      angle,
    );
  const fern = (x, y, size) =>
    g(
      x,
      y,
      repeat(7, (i) =>
        g(
          0,
          0,
          p(
            "M0 0Q-25 -37 0 -86Q23 -44 0 0Z",
            i % 2 ? "#459282" : "#307683",
            night,
            3,
          ) + p("M0 -8V-59", none, "#81ccaa", 3),
          i % 2 ? 1 : 0.78,
          (i - 3) * 24,
        ),
      ),
      size,
    );
  function forest() {
    return (
      r(0, 0, 1440, 900, "#45407d", 0, none) +
      e(725, 446, 619, 391, "#9066ca66", none) +
      e(719, 502, 463, 356, "#d583ee44", none) +
      repeat(64, (i) =>
        dot((i * 117) % 1440, (i * 227) % 406, 1 + (i % 3), white),
      ) +
      glow(735, 208, 180, lemon) +
      dot(735, 208, 105, "#fff4c4") +
      dot(694, 168, 15, "#ffdeb0") +
      dot(719, 149, 10, "#ffdeb0") +
      dot(793, 229, 17, "#ffdeb0") +
      repeat(2, (row) =>
        repeat(18, (j) =>
          g(
            j * 90 - 17,
            302 + row * 69 + 49 * Math.cos(j * 9),
            p(
              "M0 -116L-78 32H-37L-104 127H-35L-121 217H124L49 128H94L45 33H79Z",
              row ? "#375778" : "#685895",
              none,
            ),
            0.82,
          ),
        ),
      ) +
      r(0, 447, 1440, 155, "#5086a3", 0, none) +
      repeat(19, (i) =>
        r(
          395 + i * 37,
          462 + ((i * 49) % 88),
          26 + ((i * 53) % 84),
          5,
          "#8ee7e3a6",
          3,
          none,
        ),
      ) +
      repeat(8, (i) =>
        r(
          696 + (i % 3) * 19,
          457 + i * 13,
          50 + ((i * 58) % 56),
          6,
          lemon,
          3,
          none,
        ),
      ) +
      p(
        "M-25 486Q290 477 545 559Q719 620 931 557Q1151 468 1468 493V910H-25Z",
        "#537c86",
        night,
      ) +
      repeat(36, (i) =>
        e(
          i * 43,
          612 + ((i * 83) % 270),
          18 + (i % 4) * 9,
          8,
          "#36587966",
          none,
        ),
      ) +
      tree(0, false) +
      tree(1440, true) +
      door(203, 551, "#ed8a96", -4) +
      door(1242, 552, "#84c9b0", 4) +
      repeat(5, (i) => fern(65 + 329 * i, 582 + (i % 2) * 31, 1.38)) +
      repeat(6, (i) =>
        lantern(
          [102, 359, 537, 892, 1074, 1337][i],
          [193, 149, 224, 96, 218, 163][i],
          i,
        ),
      ) +
      repeat(5, (i) =>
        toadstool(
          44 + i * 98,
          662 + ((i * 41) % 45),
          i % 2 ? lilac : red,
          1.23 - i * 0.08,
          8 * Math.sin(i * 13),
        ),
      ) +
      toadstool(1308, 640, pink, 1.22, 13) +
      toadstool(1383, 676, lilac, 1, -3) +
      e(710, 746, 379, 113, s.rug, night) +
      e(710, 746, 350, 97, none, lemon, 6) +
      repeat(18, (i) =>
        sparkle(
          710 + 328 * Math.cos((i * Math.PI) / 9),
          746 + 79 * Math.sin((i * Math.PI) / 9),
          0.6,
          white,
        ),
      ) +
      repeat(36, (i) =>
        g(
          (i * 83) % 1440,
          187 + ((i * 157) % 648),
          layer(
            "pulse",
            glow(0, 0, 25, lemon) + sparkle(0, 0, 0.75, lemon),
            -i * 0.74,
          ),
        ),
      ) +
      repeat(4, (i) =>
        landmark(
          "Echo",
          g(
            [731, 393, 1181, 88][i],
            [221, 393, 285, 399][i],
            layer("float", sprite(i), -i * 0.8),
            i ? 1.28 : 1.65,
            i % 2 ? 8 : -7,
          ),
        ),
      ) +
      repeat(2, (i) =>
        g(
          i * 1440,
          0,
          repeat(3, (j) =>
            fern((36 + j * 105) * (i ? -1 : 1), 890 - (j % 2) * 38, 2.21),
          ) +
            toadstool(i ? -75 : 75, 897, lilac, 1.4, 5) +
            toadstool(i ? -190 : 190, 915, red, 1.8, -5),
        ),
      )
    );
  }
  const scene = (n) => (n === 7 ? candyFair() : forest());
  // Games share only the local save and reward channel.
  const state = () =>
    (s.carnival ??= {
      served: 0,
      chain: 0,
      best: 0,
      rush: false,
      levels: [0, 0, 0],
      difficulty: 0,
    });
  function random(seed) {
    return (n) => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor((seed * n) / 4294967296);
    };
  }
  const back = () => button("Tour", "Tour map");
  const control = (id, content, on = false, disabled = false) =>
    '<button data-act="' +
    id +
    '"' +
    (on ? ' class="active"' : "") +
    (disabled ? " disabled" : "") +
    ">" +
    content +
    "</button>";
  const ribbon = (title, text) =>
    '<div role="status" class="cf-win"><b>✦ ' +
    title +
    " ✦</b><small>" +
    text +
    "</small></div>";
  let ticket, orderTimer;
  function newOrder() {
    const data = state(),
      n = data.served;
    const roll = random((n + 1) * 8903);
    const size = Math.min(4, 2 + Math.floor(n / 3));
    const recipe = Array.from({ length: size }, () => roll(5));
    for (let i = 2; i < size; i++)
      if (recipe[i] === recipe[i - 1] && recipe[i] === recipe[i - 2])
        recipe[i] = (recipe[i] + 1 + roll(4)) % 5;
    recipe.push(5 + roll(3));
    if (n >= 5) recipe.push(5 + ((recipe[size] - 5 + 1 + roll(2)) % 3));
    const name =
      [
        "Cloud",
        "Rainbow",
        "Confetti",
        "Twilight",
        "Peachy",
        "Sugar",
        "Dewdrop",
        "Picnic",
      ][roll(8)] +
      " " +
      ["dream", "twist", "tower", "swirl", "parade", "mountain", "surprise"][
        roll(7)
      ];
    ticket = {
      customer: roll(4),
      name,
      recipe,
      picks: [],
      tipTime: Math.max(7, 19 - Math.floor(n / 2)),
      deadline: 0,
      mistakes: 0,
      reward: 0,
    };
    clearTimeout(orderTimer);
  }
  function seconds() {
    return ticket.deadline
      ? Math.max(0, Math.ceil((ticket.deadline - Date.now()) / 1000))
      : ticket.tipTime;
  }
  function watchTip() {
    clearTimeout(orderTimer);
    const el = panel.querySelector(".cf-time");
    if (!ticket || !modal.open || view !== "Sundae" || !el || !ticket.deadline)
      return;
    el.textContent = seconds()
      ? seconds() + "s for a tip"
      : "Keep going for base stars";
    if (seconds()) orderTimer = setTimeout(watchTip, 200);
  }
  const scoopIcon = (i) => svg(scoop(i), "-34 -34 68 68");
  function sundae() {
    const d = state(),
      { customer, name, recipe, picks, reward, mistakes } = ticket;
    const count = picks.length,
      full = count === recipe.length;
    const controls =
      '<div class="cf-dials">' +
      control("sundae:mode:0", "Relaxed", !d.rush) +
      control("sundae:mode:1", "Rush", d.rush) +
      back() +
      "</div>";
    const counter =
      '<div class="cf-counter">' +
      svg(g(60, 66, face(customer, !!reward), 1.4), "0 0 120 120") +
      "<div><small>" +
      pals[customer] +
      " · Order " +
      (d.served + (!reward ? 1 : 0)) +
      "</small><b>" +
      name +
      "</b><small>" +
      d.chain +
      " perfect · Best " +
      d.best +
      "</small></div>" +
      svg(
        dessert(picks),
        "-70 -" +
          (recipe.length < 5 ? 115 : 148) +
          " 140 " +
          (recipe.length < 5 ? 158 : 190),
      ) +
      "</div>";
    if (reward) {
      const compliment = [
        "That’s my new favorite!",
        "Purrfect!",
        "Yum!",
        "Hop back soon!",
      ][customer];
      return (
        counter +
        ribbon(
          "Served! +" + reward + " ★",
          compliment +
            " " +
            (!mistakes ? "Perfect stack! " : "") +
            (ticket.tip ? "Speed tip included. " : "") +
            d.served +
            " served",
        ) +
        '<div class="cf-foot">' +
        back() +
        control("sundae:next", "Next guest", true) +
        "</div>"
      );
    }
    const choices = flavors
      .map((name, i) =>
        control("sundae:add:" + i, scoopIcon(i) + name, false, full),
      )
      .join("");
    return (
      controls +
      counter +
      '<div class="cf-recipe" aria-label="Order, from bottom to top">' +
      recipe
        .map(
          (i, j) =>
            '<span data-flavor="' +
            i +
            '" class="' +
            (j < count ? "cf-checked" : j === count ? "cf-next" : "") +
            '">' +
            scoopIcon(i) +
            "<small>" +
            flavors[i] +
            "</small></span>",
        )
        .join("") +
      "</div>" +
      '<div class="cf-help" role="status">' +
      (ticket.note ||
        (full ? "Ready to serve!" : "Stack the order from left to right.")) +
      (d.rush ? ' <b class="cf-time">' + seconds() + "s for a tip</b>" : "") +
      "</div>" +
      '<div class="cf-flavors">' +
      choices +
      "</div>" +
      '<div class="cf-foot">' +
      control("sundae:undo", "Undo", false, !count) +
      control("sundae:serve", "Serve", full, !full) +
      "</div>"
    );
  }
  function scoopAction(k, i) {
    const d = state();
    if (k === "next" && ticket.reward) newOrder();
    if (ticket.reward) return;
    if (k === "mode") {
      if (d.rush === !!i) return;
      d.rush = !!i;
      newOrder();
      paint();
    } else if (k === "add") {
      if (ticket.picks.length >= ticket.recipe.length) return;
      if (d.rush && !ticket.deadline)
        ticket.deadline = Date.now() + ticket.tipTime * 1000;
      const j = ticket.picks.length;
      if (ticket.recipe[j] === i) {
        ticket.picks.push(i);
        ticket.note = "";
      } else {
        ticket.mistakes++;
        ticket.note = "Try " + flavors[ticket.recipe[j]] + " next.";
      }
    } else if (k === "undo") {
      ticket.picks.pop();
      ticket.note = "";
    } else if (k === "serve" && ticket.picks.length === ticket.recipe.length) {
      d.served++;
      d.chain = ticket.mistakes ? 0 : d.chain + 1;
      d.best = Math.max(d.best, d.chain);
      ticket.tip = d.rush && seconds() > 0;
      ticket.reward =
        2 * ticket.recipe.length +
        (ticket.tip ? 5 : 0) +
        (ticket.mistakes ? 0 : 2);
      earn("Sundae", ticket.reward);
      clearTimeout(orderTimer);
      paint();
    }
    show("Sundae");
    watchTip();
  }

  // Lights play independently from the render loop so the focused pad stays put.
  let echo, lightTimer;
  function newEcho() {
    const d = state(),
      mode = d.difficulty,
      n = d.levels[mode];
    const roll = random(9471 * (n + 1) + 1923 * mode);
    const size = Math.min([5, 8, 12][mode], 2 + 2 * mode + Math.floor(n / 3));
    const sequence = Array.from({ length: size }, () => roll(4));
    if (!mode)
      for (let i = 1; i < sequence.length; i++)
        if (sequence[i] === sequence[i - 1])
          sequence[i] = (sequence[i] + 1) % 4;
    echo = {
      sequence,
      mode,
      round: n + 1,
      step: 0,
      phase: "ready",
      bonus: true,
      notice: "",
      pace: [850, 690, 540][mode],
    };
    clearTimeout(lightTimer);
  }
  function echoGame() {
    const { mode, sequence, round, step, phase, notice, bonus, reward } = echo;
    const watch = phase === "watch",
      won = phase === "won",
      ready = phase === "ready";
    const heading =
      '<div class="cf-dials">' +
      ["Gentle", "Bright", "Wild"]
        .map((v, i) => control("echo:level:" + i, v, i === mode))
        .join("") +
      "</div>";
    const trail = sequence
      .map((v, i) => "<span>" + (i < step ? v + 1 : "·") + "</span>")
      .join("");
    const pads = pals
      .map(
        (name, i) =>
          '<button data-act="echo:pad:' +
          i +
          '" data-pad="' +
          i +
          '" style="--halo:' +
          halos[i] +
          '"' +
          (ready || watch || won ? " disabled" : "") +
          ">" +
          svg(sprite(i, won), "-57 -56 114 112") +
          "<strong>" +
          (i + 1) +
          "</strong>" +
          name +
          "</button>",
      )
      .join("");
    const msg = ready
      ? "Watch the lights, then repeat the pattern."
      : watch
        ? "Watch the lights…"
        : notice || "Your turn! Tap the friends or press 1–4.";
    return (
      heading +
      '<div class="cf-echo"><div class="cf-round">Firefly Echo · Round ' +
      round +
      " · " +
      sequence.length +
      " lights</div>" +
      '<div class="cf-trail">' +
      trail +
      "</div>" +
      '<div class="cf-pads">' +
      pads +
      "</div></div>" +
      (won
        ? ribbon(
            "Lights matched! +" + reward + " ★",
            bonus ? "First try bonus!" : "Pattern complete!",
          )
        : '<div class="cf-help" role="status" aria-live="polite">' +
          msg +
          "</div>") +
      '<div class="cf-foot">' +
      back() +
      (won
        ? control("echo:next", "Next round", true)
        : ready
          ? control("echo:play", "Watch", true)
          : control("echo:replay", "Slow replay", false, watch)) +
      "</div>"
    );
  }
  function playLights(replay) {
    const run = echo;
    run.phase = "watch";
    run.step = 0;
    run.notice = "";
    if (replay) run.bonus = false;
    show("Echo");
    const status = panel.querySelector(".cf-help");
    const pads = panel.querySelectorAll("[data-pad]");
    let cursor = 0;
    function illuminate() {
      if (!modal.open || !status.isConnected || run !== echo || view !== "Echo")
        return;
      if (cursor === run.sequence.length) {
        run.phase = "play";
        show("Echo");
        return;
      }
      const id = run.sequence[cursor++];
      const wait = replay ? 1120 : run.pace;
      pads[id].classList.add("cf-lit");
      status.textContent =
        "Light " +
        cursor +
        "/" +
        run.sequence.length +
        " · " +
        (id + 1) +
        " " +
        pals[id];
      lightTimer = setTimeout(() => {
        pads[id].classList.remove("cf-lit");
        lightTimer = setTimeout(illuminate, wait * 0.26);
      }, wait * 0.74);
    }
    lightTimer = setTimeout(illuminate, 340);
  }
  function echoAction(k, i) {
    const d = state();
    if (k === "level") {
      if (i === d.difficulty) return;
      d.difficulty = i;
      newEcho();
      paint();
    }
    if (k === "next" && echo.phase === "won") newEcho();
    if (k === "play" && echo.phase === "ready") return playLights(false);
    if (k === "replay" && echo.phase === "play") return playLights(true);
    if (k === "pad" && echo.phase === "play") {
      if (echo.sequence[echo.step] === i) {
        echo.step++;
        echo.notice = "";
        if (echo.step === echo.sequence.length) {
          echo.phase = "won";
          echo.reward = 3 + echo.step + echo.mode * 3 + (echo.bonus ? 3 : 0);
          d.levels[echo.mode]++;
          earn("Echo", echo.reward);
          paint();
        }
      } else {
        echo.bonus = false;
        echo.notice = "Try that light again or use slow replay.";
      }
    }
    show("Echo");
  }
  function action(a, k, i) {
    if (a === "Sundae") {
      newOrder();
      return show(a);
    }
    if (a === "Echo") {
      newEcho();
      return show(a);
    }
    if (a === "sundae") return scoopAction(k, i);
    if (a === "echo") return echoAction(k, i);
  }
  document.addEventListener("keydown", (event) => {
    if (
      echo?.phase !== "play" ||
      view !== "Echo" ||
      !modal.open ||
      event.repeat ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      !/^[1-4]$/.test(event.key)
    )
      return;
    event.preventDefault();
    panel
      .querySelector('[data-pad="' + (Number(event.key) - 1) + '"]')
      ?.click();
  });
  const render = (n) => (n === "Sundae" ? sundae() : echoGame());
  return { scene, icons, action, render };
})();
