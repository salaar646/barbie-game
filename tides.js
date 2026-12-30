// Coral Cove and Star Station share vector assets with their games.
const tides = (() => {
  const state = () =>
    (s.tides ??= { dives: 0, best: 0, charts: 0, perfect: 0 });
  const rand = (n) => Math.floor(Math.random() * n);
  const drift = (art, delay = 0) =>
    '<g class="td-drift" style="animation-delay:-' +
    delay +
    's">' +
    art +
    "</g>";
  const glint = (x, y, k = 1, fill = white) =>
    g(
      x,
      y,
      p("M0 -20Q2 -2 14 0Q2 2 0 20Q-2 2 -14 0Q-2 -2 0 -20Z", fill, none),
      k,
    );
  const gradient = (id, a, b) =>
    '<defs><linearGradient id="' +
    id +
    '" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="' +
    a +
    '"/><stop offset="100%" stop-color="' +
    b +
    '"/></linearGradient></defs>';
  const bubble = (x, y, k = 1) =>
    g(
      x,
      y,
      e(0, 0, 15, 15, "#cef9ff26", "#c4ffff", 2) +
        p("M-8 -3Q-6 -8 -1 -8", none, "#fff", 3) +
        dot(6, 8, 2, "#dbfeff"),
      k,
    );
  const pearl =
    e(0, 0, 20, 20, "#ffd8f2", ink, 3) +
    dot(-2, -3, 15, "#ffffed") +
    dot(-6, -7, 7, "white") +
    p("M7 11L13 5", none, "#ff9ebe", 3) +
    glint(14, -15, 0.7);
  const shell =
    p(
      "M-54 21Q-98 1 -89 -29Q-87 -44 -69 -42Q-72 -71 -45 -65Q-31 -95 -4 -80Q18 -97 38 -69Q70 -75 68 -43Q99 -39 89 -8Q84 10 51 23Z",
      pink,
    ) +
    p(
      "M-43 15L-69 -41M-23 11L-45 -65M0 10L-3 -76M22 12L38 -69M41 13L68 -43",
      none,
      "#be537a",
      5,
    ) +
    p("M-5 20Q-62 8 -87 -18M8 21Q55 8 87 -17", none, "#ffdbea", 6) +
    e(0, 23, 95, 26, "#b4567e") +
    g(0, -7, pearl, 1.84) +
    p(
      "M-94 22Q-107 47 -72 54Q-64 75 -37 68Q-12 92 4 77Q30 90 42 69Q77 73 80 55Q103 51 94 22Q1 61 -94 22Z",
      "#ffb2ad",
    ) +
    p("M-68 46L-44 55M-22 55L-13 63M17 56L23 63M50 54L66 47", none, white, 5);
  const coral = (x, y, k, c, angle = 0) =>
    g(
      x,
      y,
      [
        [35, ink],
        [27, c],
      ]
        .map(([width, color]) =>
          p(
            "M0 0Q-12 -46 2 -83L7 -163M1 -60Q-48 -60 -53 -97L-53 -133M-50 -93Q-84 -93 -86 -125M4 -107Q45 -110 42 -142L38 -171M-4 -30Q73 -33 72 -95M71 -73Q42 -72 43 -88",
            none,
            color,
            width,
          ),
        )
        .join("") +
        p(
          "M-6 -20L-5 -41M-59 -123L-59 -106M1 -150L0 -134M34 -161L35 -150",
          none,
          "#ffffff88",
          6,
        ),
      k,
      angle,
    );
  const kelp = (x, y, k, c = "#48d7aa") =>
    g(
      x,
      y,
      repeat(4, (i) =>
        g(
          0,
          0,
          p(
            "M0 0C-50 -51 18 -91 -12 -139C50 -100 4 -48 0 0Z",
            i % 2 ? c : "#40b5a4",
          ) + p("M0 -10Q-6 -43 8 -85", none, "#caf6c3", 4),
          0.7 + (i % 3) * 0.23,
          i * 25 - 36,
        ),
      ),
      k,
    );
  const fish = (x, y, k, c, angle = 0) =>
    g(
      x,
      y,
      drift(
        p("M-28 0Q-71 -43 -59 0Q-72 48 -28 6Z", c) +
          p("M-24 -16Q-7 -54 15 -18", gold) +
          e(0, 0, 42, 26, c) +
          p("M-7 -23Q-28 -6 -13 23", none, white, 9) +
          p("M4 4Q-14 -6 -14 12Q-4 20 4 4Z", gold, ink, 3) +
          dot(23, -5, 5, ink) +
          dot(24, -7, 1.7, white) +
          p("M29 5Q35 11 40 6", none, ink, 3),
        Math.abs(x) % 5,
      ),
      k,
      angle,
    );
  const rays = repeat(8, (i) =>
    g(
      i * 213 - 67,
      0,
      p("M0 0L-173 586L23 586L54 0Z", i % 2 ? "#cbfff51f" : "#ffffff35", none),
    ),
  );
  const label = (x, y, caption) =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" font-size="26" fill="' +
    ink +
    '" font-family="sans-serif" font-weight="900" text-anchor="middle">' +
    caption +
    "</text>";
  function water() {
    return (
      gradient("td-ocean", "#8af2ed", "#1a7dba") +
      r(0, 0, 1440, 900, "url(#td-ocean)", 0, none) +
      p(
        "M0 0H1440V69Q1332 119 1221 62Q1090 129 948 61Q818 112 720 80Q611 126 429 57Q234 135 116 60L0 88Z",
        "#d9fff5a3",
        none,
      ) +
      rays +
      repeat(39, (i) =>
        dot((103 * i) % 1429, (i * i * 13) % 467, 2 + (i % 3), "#deffff7f"),
      ) +
      repeat(6, (i) =>
        p("M" + (23 + i * 240) + " 92q31 22 72 4t72 -8", none, "#faffff9c", 7),
      ) +
      p(
        "M0 242Q177 167 230 362Q312 253 448 397Q596 480 726 410Q903 281 1022 389Q1112 222 1212 289Q1338 143 1440 208V654H0Z",
        "#3da6c0",
        none,
      ) +
      repeat(24, (i) =>
        g(
          i * 65,
          567 + 52 * Math.sin(i * 1.4),
          p(
            "M0 0Q-64 -84 -37 -129Q-41 -52 1 -47L-6 -177Q21 -204 21 -124L23 -74Q42 -101 41 -160Q89 -65 49 -39L52 0Z",
            "#278fb0",
            none,
          ),
          0.42 + (i % 4) * 0.21,
        ),
      ) +
      p(
        "M0 397Q240 358 448 481Q720 563 972 458Q1197 361 1440 422V622H0Z",
        "#18799f",
        none,
      )
    );
  }
  function cove() {
    const reef = (x, y, k) =>
      g(
        x,
        y,
        kelp(-108, -32, 1.38) +
          coral(40, -54, 1.12, "#ff826f", -11) +
          coral(-61, -56, 0.88, "#e298ff", 11) +
          kelp(118, -12, 1.1) +
          e(-41, -8, 134, 60, "#598fbd") +
          e(66, 9, 98, 61, "#9479bc") +
          e(12, 44, 84, 49, "#81c7d2") +
          p("M-51 32Q-18 -2 22 9M44 13L56 17", none, "#cdeaf9", 7) +
          g(91, -18, star("#ff9478"), 0.81, 24) +
          repeat(4, (i) =>
            bubble(-138 + 47 * i, -206 - i * 37, 0.35 + i * 0.13),
          ),
        k,
      );
    return (
      water() +
      fish(690, 172, 1.09, gold, 9) +
      fish(555, 229, 0.94, pink, -6) +
      fish(430, 162, 0.68, "#f4a35b", -4) +
      fish(1242, 273, 0.84, white, 12) +
      fish(1130, 215, 0.67, lilac, 4) +
      repeat(14, (i) =>
        g(
          50 + ((167 * i) % 1400),
          115 + (((i + 3) * 173) % 290),
          drift(bubble(0, 0, 0.42 + (i % 5) * 0.3), i * 0.7),
        ),
      ) +
      p(
        "M-5 539Q225 455 405 536Q596 601 847 525Q1038 466 1444 568V903H-5Z",
        "#ffe2b4",
      ) +
      repeat(59, (i) =>
        e(
          15 + ((i * 83) % 1430),
          591 + ((i * 57) % 309),
          4 + (i % 6),
          2 + (i % 3),
          "#efbc8f",
          none,
        ),
      ) +
      reef(132, 501, 1.06) +
      reef(1285, 526, 1.22) +
      e(714, 725, 518, 155, "#8ae3d3") +
      e(714, 725, 488, 139, "#ffeff0") +
      e(714, 725, 437, 114, s.rug) +
      e(714, 725, 409, 103, none, white, 5) +
      repeat(34, (i) => {
        const a = (i * Math.PI) / 17;
        return g(
          714 + 463 * Math.cos(a),
          725 + 124 * Math.sin(a),
          p(
            "M-18 0Q-18 -18 -3 -12Q8 -20 17 -6Q22 4 0 11Z",
            [gold, pink, mint, lilac][i % 4],
            "#ac7390",
            2,
          ) + p("M-7 -7L0 8L8 -7", none, white, 2),
          1,
          Math.sin(a) * 12,
        );
      }) +
      coral(1423, 762, 1.36, "#ff8879", -21) +
      kelp(46, 751, 1.77) +
      g(1275, 765, star("#fe936f"), 0.86, 3) +
      '<g data-act="Dive" class="td-spot">' +
      g(
        377,
        529,
        shadow(0, 83, 165) +
          e(0, 65, 158, 42, "#9890d1") +
          p("M-127 62Q-101 39 -77 42", none, "#c5befd", 9) +
          drift(g(0, -34, shell, 1.46)) +
          glint(142, -111) +
          glint(-126, -163, 0.85) +
          bubble(72, -180, 0.78) +
          bubble(91, -213, 0.45) +
          r(-102, 50, 204, 48, white, 24) +
          label(0, 82, "Pearl Dive"),
      ) +
      "</g>"
    );
  }

  const night = (width, height) =>
    repeat(113, (i) =>
      dot(
        (i * 151 + 19) % width,
        (i * i * 83 + 21) % height,
        1 + (i % 3),
        i % 3 ? "#f1e4ff9e" : "#fff5c4",
      ),
    ) +
    repeat(13, (i) =>
      g(
        (i * 93 + 71) % width,
        (i * i * 73 + 69) % height,
        drift(glint(0, 0, 0.37 + (i % 3) * 0.23), i * 0.6),
      ),
    );
  const planet = (x, y, k, angle) =>
    g(
      x,
      y,
      dot(0, 0, 96, "#e1adff29") +
        e(0, 0, 64, 64, "#ffb682") +
        p("M-48 -38Q-7 -24 51 -39M-47 35Q0 54 50 30", none, "#f77886", 10) +
        p(
          "M-57 -20Q-140 2 -73 12Q-17 29 80 7Q133 -4 56 -18L61 -4Q64 6 -13 4Q-85 4 -62 -3Z",
          "#ffeb9b",
        ) +
        dot(-20, -43, 8, "#fff3b6"),
      k,
      angle,
    );
  const telescope =
    p("M-23 -31L-120 184H-86L0 26L94 184H127L16 -31Z", wood) +
    r(-16, 0, 34, 210, "#e39068", 11) +
    r(-23, 176, 48, 41, gold, 9) +
    p("M-13 42V153M-65 128L-96 178M64 124L96 170", none, "#ffe9a7", 6) +
    g(
      0,
      -53,
      r(-205, -21, 144, 49, "#8b73cd", 10) +
        r(-217, -32, 27, 72, gold, 10) +
        r(-123, -47, 147, 96, "#85bffc", 20) +
        r(-131, -52, 20, 104, white, 9) +
        r(-45, -66, 220, 133, lilac, 24) +
        r(-56, -73, 23, 147, gold, 10) +
        p("M-9 -45H133M-118 -26H-66", none, white, 9) +
        r(136, -71, 33, 145, gold, 11) +
        e(174, 1, 34, 71, "#ffd077") +
        e(178, 1, 25, 59, "#65d4ec") +
        p("M173 -16L186 -34M170 17L189 -8", none, white, 6) +
        g(26, -28, star(), 0.76),
      1,
      -24,
    ) +
    e(0, 0, 44, 44, gold) +
    e(0, 0, 30, 30, pink) +
    glint(0, 0);
  function station() {
    return (
      gradient("td-dusk", "#352862", "#9474de") +
      r(0, 0, 1440, 900, "url(#td-dusk)", 0, none) +
      p(
        "M24 137Q352 415 742 127T1401 134L1459 414Q1146 30 714 307Q464 539 0 275Z",
        "#ffb0ed25",
        none,
      ) +
      night(1440, 576) +
      planet(930, 195, 1.12, -18) +
      g(
        333,
        224,
        p(
          "M0 0L78 -56L137 -6L79 39L0 0M137 -6L230 -32L272 20L342 -6",
          none,
          "#dceafa",
          4,
        ) +
          [
            [0, 0],
            [78, -56],
            [137, -6],
            [79, 39],
            [230, -32],
            [272, 20],
            [342, -6],
          ]
            .map(([x, y]) => g(x - 19, y - 19, star(), 0.39))
            .join(""),
      ) +
      dot(736, 269, 28, "#fff4b3") +
      dot(743, 261, 25, "#7053a6") +
      repeat(
        2,
        (i) =>
          '<g transform="translate(' +
          (i ? 1440 : 0) +
          " 0) scale(" +
          (i ? -1 : 1) +
          ' 1)">' +
          p("M0 0H487Q155 118 139 566H-8Z", "#b684cc") +
          p(
            "M-9 559Q39 138 269 -8M74 549Q125 186 348 -10",
            none,
            "#e7b9f8",
            34,
          ) +
          p("M139 566Q155 118 487 0", none, ink, 39) +
          p("M139 566Q155 118 487 0", none, gold, 31) +
          repeat(8, (j) => g(39 + 11 * j, 488 - 52 * j, star(), 0.34)) +
          "</g>",
      ) +
      r(-4, 478, 1448, 136, "#a183d7", 14) +
      r(-4, 457, 1448, 41, "#ffd778", 12) +
      repeat(
        16,
        (i) =>
          r(9 + 91 * i, 513, 58, 76, "#7967bf", 27) +
          glint(38 + i * 91, 550, 1.14),
      ) +
      r(-8, 603, 1456, 304, "#d7b2ef") +
      repeat(4, (i) =>
        p("M0 " + (628 + 80 * i) + "h1440", none, "#b48fd4", 4),
      ) +
      repeat(11, (i) =>
        p(
          "M" + (72 + i * 130) + " 605l" + (-198 + i * 39) + " 302",
          none,
          "#b48fd4",
          4,
        ),
      ) +
      e(720, 752, 494, 133, "#7054a7") +
      e(720, 752, 467, 118, gold) +
      e(720, 752, 446, 109, s.rug) +
      repeat(20, (i) =>
        glint(
          720 + 410 * Math.cos((i * Math.PI) / 10),
          752 + 91 * Math.sin((i * Math.PI) / 10),
          0.79,
        ),
      ) +
      shadow(271, 653, 249) +
      r(119, 478, 328, 171, "#8775cf", 22) +
      r(99, 450, 366, 49, "#f7be8a", 12) +
      repeat(
        2,
        (i) =>
          r(137, 507 + i * 65, 290, 57, "#b99efb", 17) +
          e(280, 535 + i * 65, 15, 15, gold),
      ) +
      books(145, 446) +
      g(
        342,
        362,
        r(-46, 60, 104, 26, gold, 7) +
          p("M6 66V21", none, ink, 12) +
          planet(6, -15, 0.68, -17),
      ) +
      g(151, 342, star(), 0.59, -15) +
      '<g data-act="Stars" class="td-spot">' +
      g(
        1202,
        422,
        shadow(0, 231, 217) +
          '<g transform="scale(-1 1)">' +
          telescope +
          "</g>" +
          r(-11, 204, 216, 48, white, 24) +
          label(97, 236, "Star Lines"),
      ) +
      "</g>" +
      g(72, 691, star(), 0.77, 21) +
      g(1324, 722, star(), 0.62, -12)
    );
  }
  const icons = {
    Dive: g(50, 51, shell, 0.48),
    Stars: g(51, 58, telescope, 0.2),
  };
  const scene = (room) => (room === 5 ? cove() : station());
  const tour = '<button data-act="Tour">‹ Tour</button>';
  const cmd = (name, title, active = false, attrs = "") =>
    '<button data-act="' +
    name +
    '" class="' +
    (active ? "active" : "") +
    '" ' +
    attrs +
    ">" +
    title +
    "</button>";
  const title = (name, detail) =>
    '<div class="td-title"><b>' +
    name +
    "</b><small>" +
    detail +
    "</small></div>";
  // Star Lines. Trace each edge exactly once. Building the chart from
  // a legal walk guarantees a solution, even after repeated visits to a node.
  const edge = (a, b) => (a < b ? a + "-" + b : b + "-" + a);
  function makeChart(level) {
    let points = [
      [75, 260],
      [219, 133],
      [371, 65],
      [413, 223],
      [218, 314],
    ];
    let path = [0, 1, 2, 3, 1, 4];
    if (level > 1) {
      const cols = level < 7 ? 4 : 5,
        rows = level < 4 ? 3 : 4;
      const limit = Math.min(22, level + 6);
      let best = -1;
      for (let attempt = 0; attempt < 32; attempt++) {
        const route = [rand(cols * rows)],
          closed = new Set();
        while (route.length <= limit) {
          const v = route[route.length - 1],
            x = v % cols,
            y = Math.floor(v / cols),
            options = [];
          for (let dx = -1; dx <= 1; dx++)
            for (let dy = -1; dy <= 1; dy++) {
              if (
                (!dx && !dy) ||
                x + dx < 0 ||
                x + dx >= cols ||
                y + dy < 0 ||
                y + dy >= rows
              )
                continue;
              const next = v + dx + cols * dy;
              if (closed.has(edge(v, next))) continue;
              if (dx && dy && closed.has(edge(v + dx, v + cols * dy))) continue;
              options.push(next);
            }
          if (!options.length) break;
          const next = options[rand(options.length)];
          closed.add(edge(v, next));
          route.push(next);
        }
        const ids = [...new Set(route)];
        const score =
          route.length * 10 + Math.min(route.length - ids.length, 4);
        if (score <= best) continue;
        best = score;
        const x = ids.map((i) => i % cols),
          y = ids.map((i) => Math.floor(i / cols));
        const spread = (values, i, len) => {
          const lo = Math.min(...values),
            span = Math.max(...values) - lo;
          return (
            (span ? 48 + ((values[i] - lo) * (len - 96)) / span : len / 2) +
            rand(13) -
            6
          );
        };
        points = ids.map((_, i) => [spread(x, i, 480), spread(y, i, 360)]);
        path = route.map((v) => ids.indexOf(v));
      }
    }
    const edges = path.slice(1).map((v, i) => [path[i], v]);
    return { level, points, edges, path: [path[0]], hints: 0, prize: 0 };
  }
  function remaining(chart, trail) {
    const done = new Set(trail.slice(1).map((v, i) => edge(trail[i], v)));
    return chart.edges.filter(([a, b]) => !done.has(edge(a, b)));
  }
  function neighbors(edges, v) {
    return edges
      .filter((ab) => ab.includes(v))
      .map(([a, b]) => (a === v ? b : a));
  }
  // Removing a valid partial trail preserves the degree parity for a finish.
  // All unused edges must still be reachable from the current tip.
  function feasible(edges, current) {
    const reached = new Set([current]);
    for (const i of reached)
      for (const n of neighbors(edges, i)) reached.add(n);
    return edges.every(([a]) => reached.has(a));
  }
  const tip = (chart) => chart.path[chart.path.length - 1];
  let starNote = "";
  function suggest(chart) {
    const original = chart.path.length;
    while (
      chart.path.length > 1 &&
      !feasible(remaining(chart, chart.path), tip(chart))
    )
      chart.path.pop();
    const left = remaining(chart, chart.path);
    const next = neighbors(left, tip(chart)).find((n) =>
      feasible(remaining(chart, [...chart.path, n]), n),
    );
    chart.hint = next;
    chart.hints++;
    starNote =
      (original === chart.path.length ? "" : "Rewound to a fork. ") +
      "Follow the pink star.";
  }
  function starAction(k, i) {
    const t = state(),
      c = t.chart;
    starNote = "";
    if (c.prize) {
      if (k === "next") t.chart = makeChart(t.charts + 1);
      else return;
    } else {
      c.hint = null;
      if (k === "undo" && c.path.length > 1) c.path.pop();
      if (k === "restart") c.path.length = 1;
      if (k === "hint") suggest(c);
      if (k === "node") {
        if (i === tip(c)) return;
        if (neighbors(remaining(c, c.path), tip(c)).includes(i)) {
          c.path.push(i);
          if (c.path.length === c.edges.length + 1) {
            c.prize =
              6 + Math.min(9, Math.floor(c.level / 2)) + (c.hints ? 0 : 3);
            t.charts++;
            if (!c.hints) t.perfect++;
            earn("Stars", c.prize);
          } else if (!neighbors(remaining(c, c.path), i).length)
            starNote = "Dead end! Try Undo or Hint.";
        } else starNote = "Follow a dashed line from the gold star.";
      }
    }
    paint();
    show("Stars");
  }
  function starView() {
    const t = state(),
      c = (t.chart ??= makeChart(t.charts + 1));
    const left = remaining(c, c.path);
    const paths = c.edges
      .map((ab) => {
        const [a, b] = ab;
        const d = "M" + c.points[a].join(" ") + "L" + c.points[b].join(" ");
        if (!left.includes(ab))
          return p(d, none, "#ec994e", 10) + p(d, none, "#fff7a0", 5);
        return (
          '<g stroke-dasharray="8 9">' +
          p(
            d,
            none,
            ab.includes(c.hint) && ab.includes(tip(c)) ? pink : "#d2deff",
            5,
          ) +
          "</g>"
        );
      })
      .join("");
    const nodes = c.points
      .map(([x, y], i) => {
        const current = tip(c) === i,
          hinted = c.hint === i;
        const next = neighbors(left, tip(c)).includes(i);
        const color =
          c.prize || current ? gold : hinted ? pink : next ? white : "#93bcf9";
        const attrs =
          'style="left:' +
          x / 4.8 +
          "%;top:" +
          y / 3.6 +
          '%" aria-label="Star ' +
          (i + 1) +
          (current
            ? ", current"
            : hinted
              ? ", hint"
              : next
                ? ", available"
                : "") +
          '" ' +
          (next ? "" : "disabled");
        return cmd(
          "stars:node:" + i,
          svg(
            (current || hinted
              ? e(50, 50, 46, 46, hinted ? "#f54a85" : "#ffa52f", white, 3)
              : "") + g(10, 10, star(color), 0.8),
          ),
          false,
          attrs,
        );
      })
      .join("");
    const note = c.prize
      ? "Chart complete! +" + c.prize + " ★"
      : starNote ||
        (c.hint != null
          ? "Follow the pink star."
          : !neighbors(left, tip(c)).length
            ? "Dead end! Try Undo or Hint."
            : "Tap or drag from gold. Trace each line once. You can revisit stars.");
    return (
      title("Star Station", "Chart " + c.level) +
      '<div class="td-sky">' +
      svg(
        night(480, 360) +
          paths +
          '<path id="td-trace" fill="none" stroke="#fff591" opacity=".85" stroke-width="5" />',
        "0 0 480 360",
      ) +
      nodes +
      "</div>" +
      '<div class="td-guide"><strong>' +
      (c.edges.length - left.length) +
      " / " +
      c.edges.length +
      ' lines</strong><p aria-live="polite">' +
      note +
      "</p></div>" +
      '<div class="td-buttons">' +
      tour +
      (c.prize
        ? cmd("stars:next", "Next chart ›", true)
        : cmd(
            "stars:undo",
            "Undo",
            false,
            c.path.length === 1 ? "disabled" : "",
          ) +
          cmd("stars:restart", "Reset") +
          cmd("stars:hint", "Hint", true)) +
      "</div>"
    );
  }

  // Pearl Dive uses the same four swimming lanes in live and turn-based play.
  const turtle = g(
    0,
    0,
    p("M-32 -5Q-65 -31 -65 -5L-42 5Q-69 35 -31 18Z", mint) +
      e(-10, -4, 36, 28, "#46bb8c") +
      p("M-43 8Q-12 19 19 7", none, "#ffed95", 9) +
      p(
        "M-24 -19L-12 -26L-2 -17L-9 -6H-23ZM-3 -12L7 -19L17 -8L8 0Z",
        "#77e8af",
        none,
      ) +
      '<g class="td-fin">' +
      p("M7 11Q6 43 -29 30Q-34 12 -9 6", mint) +
      "</g>" +
      e(34, -7, 26, 25, mint) +
      r(17, -24, 44, 25, white, 10) +
      r(23, -19, 33, 16, blue, 7, none) +
      dot(42, -10, 4, ink) +
      p("M47 5Q51 10 55 5", none, ink, 3) +
      bubble(-62, -28, 0.49) +
      bubble(-81, -12, 0.33),
  );
  const urchin =
    repeat(10, (i) =>
      g(0, 0, p("M-8 -18L-4 -33L6 -20Z", "#d283ed", ink, 3), 1, i * 36),
    ) +
    e(0, 0, 23, 23, "#ab5ec2") +
    dot(-8, -4, 4, white) +
    dot(8, -4, 4, white) +
    p("M-6 10Q0 4 6 10", none, white, 3);
  const laneY = (n) => 45 + 90 * n;
  const freshRun = (practice) => ({
    practice,
    pace: practice ? 0 : Math.min(5, state().liveWins || 0),
    step: 0,
    lane: 1,
    progress: 0,
    pearls: 0,
    lives: 3,
    prize: 0,
    over: false,
    target: 0,
    danger: 2,
  });
  let swimming = false,
    frame = 0,
    previous = 0,
    swimmerY = 135;
  function diveView() {
    const t = state(),
      d = t.run;
    const ready = !d || d.over,
      paused = !ready && !swimming;
    const practice = d?.practice;
    const target = ready ? 1 : d.target,
      danger = ready ? 2 : d.danger;
    const x = ready ? 353 : 441 - 339 * d.progress,
      y = laneY(ready ? 1 : d.lane);
    const marine = svg(
      g(0, 0, rays, 0.56) +
        repeat(20, (i) =>
          bubble((i * 113) % 474, (i * i * 173) % 360, 0.23 + (i % 5) * 0.11),
        ) +
        kelp(0, 374, 0.85) +
        kelp(414, 390, 0.57) +
        coral(473, 406, 0.92, "#fa8893") +
        p("M0 90H480M0 180H480M0 270H480", none, "#bff3fc74", 2) +
        repeat(4, (i) =>
          g(
            29,
            laneY(i),
            dot(0, 0, 19, "#173d6fab") +
              '<text x="0" y="9" fill="white" font-family="sans-serif" font-size="25" text-anchor="middle">' +
              (i + 1) +
              "</text>",
          ),
        ) +
        '<g id="td-row" transform="translate(' +
        x +
        ' 0)">' +
        g(0, laneY(target), dot(0, 0, 32, "#fff7b464") + pearl) +
        g(0, laneY(danger), urchin) +
        "</g>" +
        '<g id="td-swimmer" transform="translate(102 ' +
        y +
        ')">' +
        drift(g(0, 0, turtle, 0.9)) +
        "</g>",
      "0 0 480 360",
    );
    const intro =
      "Steer the turtle to 6 pearls in 10 waves. Avoid purple spikes. Practice at your own pace.";
    const status = d?.over
      ? d.prize
        ? "Dive complete! +" + d.prize + " ★"
        : "Try again! Pick a clear lane to dodge the spikes."
      : !d
        ? intro
        : paused
          ? "Your dive is paused."
          : practice
            ? "Tap the pearl lane or use keys 1–4. No timer."
            : "Tap or slide to swim. Use ↑ ↓ or keys 1–4.";
    return (
      title(
        "Coral Cove",
        !ready && !practice
          ? "Speed " + (1 + d.pace) + " / 6"
          : "Won " + t.dives + " · Best " + t.best + " ★",
      ) +
      '<div class="td-sea">' +
      marine +
      (ready || paused
        ? ""
        : repeat(4, (i) =>
            cmd(
              "dive:lane:" + i,
              "",
              false,
              'aria-label="Lane ' +
                (i + 1) +
                (i === target
                  ? ", pearl"
                  : i === danger
                    ? ", spikes"
                    : ", clear") +
                '"',
            ),
          )) +
      '</div><div class="td-guide"><strong id="td-score" aria-live="polite">' +
      (d ? score(d) : "Dive or practice") +
      "</strong><p>" +
      status +
      "</p></div>" +
      '<div class="td-buttons">' +
      tour +
      (ready
        ? cmd("dive:practice", "Practice") + cmd("dive:start", "Dive!", true)
        : paused
          ? cmd("dive:quit", "End dive") + cmd("dive:resume", "Resume", true)
          : cmd("dive:pause", "Pause", true)) +
      "</div>"
    );
  }
  const score = (d) =>
    d.pearls +
    "/6 pearls · " +
    d.lives +
    " ♥ · " +
    Math.max(0, 10 - d.step) +
    " left";
  function endSwimming() {
    swimming = false;
    cancelAnimationFrame(frame);
  }
  function collect(d, lane) {
    d.step++;
    d.feedback =
      lane === d.target ? "pearl" : lane === d.danger ? "spike" : "miss";
    if (lane === d.target) {
      d.pearls++;
      beep(915);
    }
    if (lane === d.danger) {
      d.lives--;
      beep(170);
    }
    if (d.lives === 0 || d.step >= 10 || d.pearls === 6) {
      d.over = true;
      endSwimming();
      if (d.pearls === 6) {
        const t = state();
        t.dives++;
        if (!d.practice) t.liveWins = (t.liveWins || 0) + 1;
        d.prize = d.practice ? 5 : 10 + d.lives + 10 - d.step;
        t.best = Math.max(t.best, d.prize);
        earn("Dive", d.prize);
      }
      paint();
      show("Dive");
      return;
    }
    d.target = (d.target + 1 + rand(3)) % 4;
    d.danger = (d.target + 1 + rand(3)) % 4;
    d.progress = 0;
  }
  function animate(now) {
    if (!swimming) return;
    if (!modal.open || view !== "Dive" || document.hidden) {
      pause();
      return;
    }
    const d = state().run;
    const delta = Math.max(0, Math.min(67, now - previous));
    previous = now;
    const target = laneY(d.lane);
    swimmerY += (target - swimmerY) * (1 - Math.exp(-delta / 62));
    d.progress += delta / (2460 - 105 * d.step - 100 * (d.pace || 0));
    if (d.progress >= 1) {
      collect(d, Math.round((swimmerY - 45) / 90));
      if (d.over) return;
      $("#td-score").textContent = score(d);
      const field = panel.querySelector(".td-sea");

      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const tint =
          d.feedback === "pearl"
            ? "#fffbe59c"
            : d.feedback === "spike"
              ? "#ff376ea1"
              : "#41477688";
        field.animate(
          [
            { boxShadow: "inset 0 0 34px 12px " + tint },
            { boxShadow: "inset 0 0 0 0 transparent" },
          ],
          { duration: 380 },
        );
      }
      $("#td-row").children[0].setAttribute(
        "transform",
        "translate(0 " + laneY(d.target) + ")",
      );
      $("#td-row").children[1].setAttribute(
        "transform",
        "translate(0 " + laneY(d.danger) + ")",
      );
      panel
        .querySelectorAll(".td-sea button")
        .forEach((btn, i) =>
          btn.setAttribute(
            "aria-label",
            "Lane " +
              (i + 1) +
              (d.target === i
                ? ", pearl"
                : d.danger === i
                  ? ", spikes"
                  : ", clear"),
          ),
        );
    }
    $("#td-row").setAttribute(
      "transform",
      "translate(" + (441 - 339 * d.progress) + " 0)",
    );
    $("#td-swimmer").setAttribute(
      "transform",
      "translate(102 " +
        swimmerY +
        ") rotate(" +
        Math.max(-23, Math.min(23, (target - swimmerY) * 0.25)) +
        ")",
    );
    frame = requestAnimationFrame(animate);
  }
  function swim() {
    endSwimming();
    const d = state().run;
    swimming = true;
    previous = performance.now();
    swimmerY = laneY(d.lane);
    paint();
    show("Dive");
    if (!d.practice) frame = requestAnimationFrame(animate);
  }
  function pause() {
    if (!swimming) return;
    endSwimming();
    paint();
    if (modal.open && view === "Dive") show("Dive");
  }
  function selectLane(i) {
    if (!swimming || i < 0 || i > 3) return;
    const d = state().run;
    d.lane = i;
    if (d.practice) {
      collect(d, i);
      if (!d.over) {
        paint();
        show("Dive");
      }
    }
  }
  function action(a, k, i) {
    const t = state();
    if (a === "Stars") {
      starNote = "";
      if (!t.chart) {
        t.chart = makeChart(t.charts + 1);
        paint();
      }
      show("Stars");
      return;
    }
    if (a === "stars") return starAction(k, i);
    if (a === "Dive") {
      endSwimming();
      show("Dive");
      return;
    }
    if (k === "start" || k === "practice") {
      t.run = freshRun(k === "practice");
      swim();
    }
    if (k === "lane") selectLane(i);
    if (k === "pause") pause();
    if (k === "resume" && t.run && !t.run.over) swim();
    if (k === "quit") {
      endSwimming();
      t.run = null;
      paint();
      show("Dive");
    }
  }
  const render = (n) => (n === "Dive" ? diveView() : starView());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  window.addEventListener("pagehide", pause);
  document.addEventListener("close", pause, true);
  document.addEventListener(
    "click",
    (ev) => {
      if (!swimming) return;
      if (ev.target.closest('[data-act="Tour"]')) pause();
      else if (
        ev.detail &&
        !state().run.practice &&
        ev.target.closest(".td-sea button")
      )
        ev.stopPropagation();
    },
    true,
  );
  document.addEventListener("keydown", (ev) => {
    if (
      !swimming ||
      view !== "Dive" ||
      !modal.open ||
      ev.altKey ||
      ev.ctrlKey ||
      ev.metaKey
    )
      return;
    const d = state().run;
    if (/^[1-4]$/.test(ev.key) && !ev.repeat) {
      selectLane(Number(ev.key) - 1);
      ev.preventDefault();
    }
    if (!d.practice && (ev.key === "ArrowUp" || ev.key === "ArrowDown")) {
      selectLane(d.lane + (ev.key === "ArrowUp" ? -1 : 1));
      ev.preventDefault();
    }
  });
  let tracing;
  document.addEventListener("pointerdown", (ev) => {
    if (!ev.isPrimary || ev.button !== 0) return;
    const target = ev.target.closest(".td-sky,.td-sea");
    if (!target) return;
    if (
      target.classList.contains("td-sea") &&
      (!swimming || state().run.practice)
    )
      return;
    tracing = { id: ev.pointerId, mode: view };
    if (view === "Dive") {
      // Select immediately on contact. Touch browsers otherwise dispatch their
      // final click to the lane where the drag started.
      const rect = target.getBoundingClientRect();
      selectLane(Math.floor(((ev.clientY - rect.top) * 4) / rect.height));
    }
  });
  document.addEventListener("pointermove", (ev) => {
    if (ev.pointerId !== tracing?.id || tracing.mode !== view || !modal.open)
      return;
    if (view === "Dive") {
      const rect = panel.querySelector(".td-sea").getBoundingClientRect();
      selectLane(Math.floor(((ev.clientY - rect.top) * 4) / rect.height));
    } else if (view === "Stars") {
      const rect = panel.querySelector(".td-sky").getBoundingClientRect();
      const x = ((ev.clientX - rect.left) * 480) / rect.width,
        y = ((ev.clientY - rect.top) * 360) / rect.height;
      const c = state().chart;
      const next = neighbors(remaining(c, c.path), tip(c)).find(
        (i) => Math.hypot(c.points[i][0] - x, c.points[i][1] - y) < 29,
      );
      if (next !== undefined) starAction("node", next);
      else if (!c.prize)
        $("#td-trace").setAttribute(
          "d",
          "M" + c.points[tip(c)].join(" ") + "L" + x + " " + y,
        );
    }
  });
  for (const event of ["pointerup", "pointercancel"])
    document.addEventListener(event, (ev) => {
      if (ev.pointerId === tracing?.id) {
        tracing = null;
        $("#td-trace")?.removeAttribute("d");
      }
    });
  return { scene, render, action, icons };
})();
