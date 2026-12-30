// Original vector drawings. Coordinates are local to each object.
const ink = "#66394b",
  white = "#fff9ea",
  pink = "#ff86ac",
  gold = "#ffca51",
  mint = "#80dbc4",
  lilac = "#c1a2ff",
  red = "#f95976",
  brown = "#ad6450",
  wood = "#ffbb85",
  blue = "#94dcff",
  none = "none";
const r = (x, y, w, h, c, a = 0, s = ink, b = 4) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  a +
  '" fill="' +
  c +
  '" stroke="' +
  s +
  '" stroke-width="' +
  b +
  '"/>';
const e = (x, y, u, v, c, s = ink, b = 4) =>
  '<ellipse cx="' +
  x +
  '" cy="' +
  y +
  '" rx="' +
  u +
  '" ry="' +
  v +
  '" fill="' +
  c +
  '" stroke="' +
  s +
  '" stroke-width="' +
  b +
  '"/>';
const p = (d, c = none, s = ink, b = 4) =>
  '<path d="' +
  d +
  '" fill="' +
  c +
  '" stroke="' +
  s +
  '" stroke-width="' +
  b +
  '"/>';
const g = (x, y, art, k = 1, angle = 0) =>
  '<g transform="translate(' +
  x +
  " " +
  y +
  ") rotate(" +
  angle +
  ") scale(" +
  k +
  ')">' +
  art +
  "</g>";
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const svg = (art, v = "0 0 100 100") =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
  v +
  '" stroke-linecap="round" stroke-linejoin="round">' +
  art +
  "</svg>";
const dot = (x, y, t, c) => e(x, y, t, t, c, none);
const heart = (c = red) =>
  p("M50 84Q0 53 13 28Q27 6 50 29Q73 6 87 28Q100 53 50 84Z", c);
const star = (c = gold) =>
  p(
    "M46 11Q50 3 55 12L66 33L89 37Q97 39 91 47L74 63L77 86Q77 95 69 90L50 80L29 90Q22 93 23 85L26 63L8 46Q2 39 12 37L34 33Z",
    c,
  ) + p("M42 36L49 23", none, white, 6);
const flower = (x, y, k = 1, c = white) =>
  g(
    x,
    y,
    repeat(6, (i) => g(0, 0, e(0, -15, 10, 14, c, none), 1, 60 * i)) +
      dot(0, 0, 10, gold),
    k,
  );
const peach =
  p("M50 37C-3 3 -7 94 50 92C104 97 108 12 59 32L50 37Z", "#ff977e") +
  p("M50 37Q43 2 13 11Q21 40 50 37Q72 40 85 10Q58 4 50 37", mint) +
  p("M51 36Q69 45 63 67", none, "#e96565", 5) +
  e(26, 46, 6, 9, white, none);
const icons = {
  Home:
    p("M17 43V84Q17 91 24 91H78Q84 91 84 84V43", white) +
    r(39, 60, 22, 31, wood, 9) +
    p("M7 41L43 10Q50 4 57 10L93 41Q97 53 83 53L50 26L17 53Q4 53 7 41Z", pink) +
    dot(54, 78, 2, ink),
  Style:
    p(
      "M34 14L13 24L3 47L22 57L29 46L24 87Q50 95 76 87L71 46L78 57L97 47L87 24L66 14Q50 39 34 14Z",
      pink,
    ) + g(32, 39, heart(white), 0.36),
  Decor:
    r(14, 20, 72, 54, lilac, 18) +
    r(17, 51, 66, 26, white, 13) +
    r(15, 72, 11, 19, wood, 5) +
    r(74, 72, 11, 19, wood, 5) +
    p(
      "M23 60C23 36 3 39 3 54V71Q3 80 15 80H85Q97 80 97 71V54C97 39 77 36 77 60Z",
      lilac,
    ) +
    flower(49, 36, 0.38),
  Cook:
    p("M14 50L23 88H77L86 50Z", gold) +
    p("M37 87L34 58M50 87V58M63 87L66 58") +
    p("M19 58Q-1 50 20 37Q17 25 42 21L48 8Q72 14 73 33Q106 47 81 58Z", pink) +
    p("M21 37Q37 45 58 33") +
    dot(34, 30, 4, white),
  Pals:
    heart(pink) +
    dot(36, 45, 4, ink) +
    dot(64, 45, 4, ink) +
    p("M44 53Q50 60 56 53"),
  Wishes:
    r(16, 16, 68, 77, wood, 10) +
    r(23, 24, 54, 61, white, 6) +
    r(34, 9, 32, 20, pink, 7) +
    p("M33 53L46 67L67 42", none, "#359b87", 9),
  Camera:
    r(7, 26, 86, 60, lilac, 13) +
    r(23, 16, 27, 11, pink, 4) +
    e(51, 56, 22, 22, white) +
    e(51, 56, 14, 14, blue) +
    dot(47, 52, 5, white) +
    dot(79, 39, 5, white),
  Sound:
    p("M12 36H29L54 15V85L29 64H12Z", gold) +
    p("M68 34Q83 50 68 66M79 21Q105 50 79 79", none, ink, 7),
  Quiet:
    p("M12 36H29L54 15V85L29 64H12Z", gold) +
    p("M68 38L91 62M68 62L91 38", none, ink, 7),
  Close: p("M25 25L75 75M25 75L75 25", none, ink, 12),
  Star: star(),
  Peach: peach,
};
const plant = (x, y, k = 1, c = pink) =>
  g(
    x,
    y,
    repeat(5, (i) =>
      g(
        0,
        0,
        p("M0 0Q-43 -56 0 -87Q38 -62 0 0Z", i % 2 ? mint : "#52bc91") +
          p("M0 -5V-54", none, "#378673", 3),
        1 + (i % 2) * 0.21,
        i * 35 - 70,
      ),
    ) +
      p("M-42 -8L-33 43Q0 57 33 43L42 -8Z", c) +
      r(-46, -16, 92, 20, c, 8) +
      flower(0, 25, 0.51),
    k,
  );
const cat = (c = "#ffbf72") =>
  p("M44 57Q110 28 93 2", none, ink, 23) +
  p("M44 57Q110 28 93 2", none, c, 15) +
  e(16, 45, 53, 31, c) +
  p(
    "M-50 -4L-46 -45Q-42 -53 -19 -29Q-6 -33 13 -30L36 -48Q43 -50 44 -8C70 65 -76 61 -50 -4Z",
    c,
  ) +
  p("M-39 -19L-38 -33L-26 -23M24 -23L35 -33L35 -17", pink, none) +
  e(-4, 22, 24, 15, white, none) +
  dot(-23, 5, 5, ink) +
  dot(15, 5, 5, ink) +
  p("M-14 18Q-10 25 -4 17Q1 25 6 18") +
  e(-4, 14, 4, 2, ink) +
  e(-22, 69, 15, 9, white) +
  e(10, 69, 15, 9, white);
const avatar = (
  skin,
  hair,
  shirt,
  skirt,
  style,
  hat,
  motif = heart(white),
  pose = 0,
) => {
  const leg =
    r(-36, 94, 30, 81, skin, 14) +
    r(-37, 144, 32, 32, white, 7) +
    r(-48, 162, 44, 25, shirt, 11) +
    p("M-43 179H-10", none, white);
  const arm =
    p("M-44 40Q-83 91 -60 93Q-48 96 -27 64Z", skin) +
    p("M-26 25Q-55 16 -67 58L-42 73L-22 52Z", shirt);
  const up =
    p("M-53 40Q-82 29 -101 -6C-120 -20 -133 9 -113 27Q-99 56 -56 71Z", skin) +
    p("M-28 23Q-51 21 -67 31L-83 62Q-60 78 -32 68Z", shirt);
  const eye =
    e(-34, -30, 10, 15, ink) + dot(-37, -36, 4, white) + p("M-48 -41L-42 -37");
  const smileEye = p("M-46 -26Q-35 -44 -23 -26", none, ink, 6);
  const mirror = (a) => '<g transform="scale(-1 1)">' + a + "</g>";
  const side = (a) => a + '<g transform="scale(-1 1)">' + a + "</g>";
  return (
    (style === 1
      ? side(e(-83, -85, 41, 42, hair))
      : r(-91, -97, 182, style === 2 ? 152 : 217, hair, 72)) +
    side(leg) +
    (pose === 1 ? up + mirror(arm) : pose === 2 ? side(up) : side(arm)) +
    p("M-27 21Q0 13 27 21L42 85H-42Z", shirt) +
    p(
      "M-40 74L-64 115Q-51 128 -34 121Q-15 132 0 123Q15 132 34 121Q51 128 64 115L40 74Z",
      skirt,
    ) +
    p("M-28 88L-34 115M0 88V117M28 88L34 115", none, ink, 3) +
    g(-20, 32, motif, 0.4) +
    side(e(-79, -22, 16, 19, skin) + e(-83, -4, 6, 7, gold)) +
    e(0, -48, 84, 81, skin) +
    side(e(-53, -9, 14, 8, "#fc8887", none) + p("M-48 -56Q-41 -62 -29 -59")) +
    (pose === 1
      ? smileEye + mirror(eye)
      : pose === 2
        ? side(smileEye)
        : pose === 3
          ? side(g(-50, -46, heart(red), 0.34))
          : side(eye)) +
    (pose === 2
      ? p("M-14 -11H14Q11 1 0 2Q-11 1 -14 -11Z", red)
      : p("M-10 -9Q0 2 10 -9")) +
    (pose === 3
      ? g(-140, -76, heart(), 0.38, -18) + g(99, -103, heart(pink), 0.44, 21)
      : "") +
    p(
      style === 2
        ? "M-85 -23Q-118 -144 0 -142Q108 -141 85 -24L64 -74L38 -72L32 -91L25 -72H-56L-59 -85L-66 -70Z"
        : "M-85 -23C-114 -126 -43 -153 10 -141Q110 -143 86 -23Q46 -44 30 -96Q4 -56 -44 -64L-32 -76Q-62 -69 -85 -23Z",
      hair,
    ) +
    p("M-61 -102Q-51 -115 -34 -117M-21 -120L-15 -121", none, "#ffffff55", 8) +
    (hat === 0
      ? flower(63, -97, 0.86) + flower(80, -71, 0.42, gold)
      : hat === 1
        ? g(-52, -174, star(), 0.97)
        : p("M-94 -93Q-86 -164 0 -153Q86 -164 94 -93Z", shirt) +
          r(-101, -106, 202, 24, shirt, 12) +
          flower(52, -96, 0.6))
  );
};

const shadow = (x, y, w) => e(x, y, w, w * 0.15, "#99375c30", none);
function windowArt(palette) {
  let sky =
    r(481, 64, 478, 435, blue, 142) +
    dot(806, 170, 62, "#fff093") +
    repeat(4, (i) =>
      g(
        500 + i * 104,
        185 + (i % 2) * 63,
        p(
          "M0 0Q-4 -30 24 -26C34 -78 102 -62 98 -29Q143 -32 134 0Z",
          white,
          none,
        ),
        0.87,
      ),
    ) +
    repeat(10, (i) =>
      g(
        468 + i * 55,
        294 + Math.sin(i * 4) * 49,
        r(
          0,
          0,
          55,
          460 - (294 + Math.sin(i * 4) * 49),
          ["#a5bff1", "#b4cff9", "#c4bbef"][i % 3],
          4,
          none,
        ) +
          repeat(6, (j) =>
            r(
              9 + (j % 2) * 23,
              12 + Math.floor(j / 2) * 30,
              12,
              18,
              "#fff5cd",
              3,
              none,
            ),
          ),
      ),
    ) +
    repeat(13, (i) =>
      dot(
        505 + i * 36,
        421 + Math.cos(i * 3) * 11,
        40,
        i % 2 ? "#91dfaa" : "#70ccae",
      ),
    );
  return (
    r(460, 42, 520, 447, white, 160) +
    (palette.landscape || sky) +
    p("M719 62V474M477 273H964", none, white, 15) +
    repeat(
      2,
      (i) =>
        '<g transform="translate(' +
        (i ? 1440 : 0) +
        " 0) scale(" +
        (i ? -1 : 1) +
        ' 1)">' +
        p(
          "M405 65Q375 179 423 318L387 502Q452 528 508 501L464 319Q564 233 584 65Z",
          palette.fabric,
        ) +
        p(
          "M462 88Q446 224 453 275M525 96Q510 207 473 274M447 362L434 480M458 378L470 472",
          none,
          palette.fold,
          6,
        ) +
        r(410, 306, 65, 23, gold, 10) +
        flower(442, 316, 0.59) +
        repeat(6, (j) => flower(428 + (j % 2) * 64, 114 + j * 29, 0.32)) +
        "</g>",
    ) +
    r(374, 49, 692, 20, wood, 10) +
    e(375, 59, 17, 17, gold) +
    e(1065, 59, 17, 17, gold) +
    r(463, 461, 518, 31, white, 10)
  );
}
const prop = (activity, art) =>
  '<g data-prop="' + activity + '">' + art + "</g>";
const pillow = (x, y, c, a) =>
  g(
    x,
    y,
    p(
      "M-54 -42Q-52 -56 -37 -46Q-6 -40 47 -48Q61 -51 53 -34Q44 -11 54 39Q58 55 40 47Q-5 39 -44 48Q-58 58 -52 36Q-44 2 -54 -42Z",
      c,
    ) + flower(0, 0, 1.04),
    1,
    a,
  );
const sofa = (c) =>
  shadow(292, 639, 278) +
  r(85, 587, 32, 65, wood, 9) +
  r(477, 587, 32, 65, wood, 9) +
  r(57, 365, 477, 205, c, 55) +
  r(74, 382, 220, 151, c, 44) +
  r(296, 382, 220, 151, c, 44) +
  repeat(4, (i) => e(135 + i * 106, 436, 6, 6, "#0002", "#0003")) +
  r(65, 533, 464, 93, c, 26) +
  r(77, 494, 437, 82, c, 35) +
  p("M295 507V565") +
  prop("Decor", pillow(161, 471, pink, -14)) +
  prop("Decor", pillow(415, 466, "#ffcc65", 14)) +
  prop("Arcade", g(214, 418, star(), 1.13, -8)) +
  repeat(
    2,
    (i) =>
      r(27 + 444 * i, 459, 93, 167, c, 38) +
      p("M" + (45 + i * 444) + " 521q1 -40 32 -43", none, "#fff8", 9),
  );
const books = (x, y) =>
  g(
    x,
    y,
    repeat(5, (i) =>
      g(
        i * 23,
        0,
        r(
          0,
          -70 + (i % 3) * 8,
          22,
          70 - (i % 3) * 8,
          [pink, white, mint, gold, lilac][i],
          4,
        ) + r(4, -22, 14, 6, white, 1, none),
        1,
        i === 4 ? 15 : 0,
      ),
    ),
  );
const shelf =
  r(1124, 165, 264, 441, wood, 24) +
  r(1140, 185, 232, 399, "#db896a", 13) +
  repeat(3, (i) => r(1139, 305 + i * 129, 233, 15, wood, 4)) +
  prop("Stories", books(1151, 304)) +
  plant(1321, 270, 0.7, white) +
  prop("Stories", books(1233, 433)) +
  prop("Stories", g(1194, 398, cat(white), 0.43)) +
  r(1152, 486, 208, 76, pink, 14) +
  r(1223, 505, 65, 16, white, 8) +
  plant(1317, 124, 0.83, mint) +
  g(1168, 71, star(), 0.95);
const table = (x, y) =>
  g(
    x,
    y,
    shadow(0, 106, 169) +
      r(-109, 23, 26, 88, brown, 10) +
      r(85, 23, 26, 88, brown, 10) +
      e(0, 15, 166, 52, wood) +
      e(0, 0, 166, 52, "#ffe0ac") +
      e(38, 2, 55, 16, white) +
      prop("Cook", g(-2, -65, icons.Cook, 0.77)) +
      plant(-81, -32, 0.59, mint),
  );
const frame = (x, y, c, a) =>
  g(
    x,
    y,
    r(-62, -69, 124, 138, white, 9) +
      r(-49, -56, 98, 112, c, 6) +
      g(-43, -43, peach, 0.86),
    1,
    a,
  );
function roomArt(s) {
  const roof = s.room === 2,
    cook = s.room === 1,
    c = s.couch;
  return (
    '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#9685ef"/><stop offset=".54" stop-color="#ffb7bc"/></linearGradient></defs>' +
    (roof
      ? (s.palette.roof ||
          r(0, 0, 1440, 900, "url(#sky)", 0, none) +
            repeat(64, (i) =>
              dot((i * 137) % 1440, (i * i * 31) % 374, 3, white),
            ) +
            dot(978, 179, 87, "#ffeb91") +
            repeat(20, (i) =>
              r(
                i * 75,
                364 + Math.cos(i * 5) * 71,
                83,
                240,
                "#8876b8",
                6,
                none,
              ),
            )) +
        repeat(32, (i) => r(i * 47, 408, 14, 172, white, 4)) +
        r(0, 402, 1440, 20, white)
      : r(0, 0, 1440, 588, s.wall, 0, none) +
        repeat(36, (i) => r(i * 42, 0, 19, 568, "#fff3", 0, none)) +
        r(0, 0, 1440, 22, white) +
        r(0, 546, 1440, 41, white) +
        windowArt(s.palette) +
        prop("Atelier", frame(234, 251, lilac, -6)) +
        prop("Postcard", frame(1064, 238, gold, 6))) +
    r(-5, 583, 1450, 325, s.palette.floor) +
    repeat(6, (i) =>
      p(
        "M0 " +
          (599 + i * 64) +
          "h1440m-1440 0" +
          repeat(5, (j) => "m" + (j ? 350 : 90 + (i % 2) * 157) + " 0v64v-64"),
        none,
        s.palette.seam,
        3,
      ),
    ) +
    e(722, 749, 489, 127, s.rug) +
    e(722, 749, 465, 111, none, white, 6) +
    repeat(24, (i) =>
      flower(
        722 + 423 * Math.cos((i * Math.PI) / 12),
        749 + 85 * Math.sin((i * Math.PI) / 12),
        0.46,
      ),
    ) +
    (roof
      ? repeat(5, (i) => plant(84 + 314 * i, 546, 1.2, i % 2 ? gold : pink)) +
        sofa(c) +
        table(1229, 605)
      : cook
        ? r(42, 181, 275, 443, s.palette.fridge, 35) +
          p("M43 352H315M274 280V326M274 381V449", none, ink, 9) +
          prop("Cook", g(82, 230, heart(), 0.76)) +
          r(321, 427, 245, 189, wood, 12) +
          r(346, 472, 189, 124, ink, 17) +
          r(360, 485, 161, 97, "#856286", 15) +
          r(308, 414, 275, 28, white, 10) +
          repeat(4, (i) => e(365 + i * 52, 455, 9, 9, gold)) +
          prop("Cook", g(397, 303, icons.Cook, 1.21)) +
          shelf +
          table(1147, 590)
        : shelf +
          sofa(c) +
          table(302, 657) +
          plant(1381, 638, 1.52, white) +
          plant(558, 430, 0.61, lilac)) +
    p("M-20 54Q180 324 402 76M1044 75Q1230 310 1460 47", none, ink, 3) +
    repeat(16, (i) => {
      let t = ((i % 8) + 0.5) / 8;
      return g(
        (i < 8 ? -20 : 1044) + 420 * t,
        61 + 500 * t * (1 - t),
        p("M0 0v14") +
          e(0, 21, 10, 14, i % 2 ? "#fff495" : white, ink, 3) +
          dot(0, 21, 24, "#fff9a638"),
      );
    })
  );
}
