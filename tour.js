// Wonder Tour. Stamps use the same lifetime counters as Club, so rewards
// survive calendar changes and are never lost when a player spends stars.
const tour = (() => {
  const stops = [
    ["Dive", "Pearl Dive", "dives", "#60e1d2", "Pearl"],
    ["Stars", "Star Lines", "constellations", "#bba4ff", "Nova"],
    ["Sundae", "Sundae Rush", "orders", "#ff93b1", "Bonbon"],
    ["Echo", "Firefly Echo", "sequences", "#a0e28a", "Fern"],
  ];
  const goals = [1, 3, 8];
  const state = () => (s.tour ??= { wear: -1, frame: 0, caption: 0 });
  const wins = (i) => club.fresh().total[stops[i][0]] || 0;
  const rank = (i) => goals.filter((n) => wins(i) >= n).length;
  const count = () => stops.reduce((sum, _, i) => sum + rank(i), 0);
  const compass =
    e(50, 50, 43, 43, gold) +
    e(50, 50, 35, 35, white) +
    p("M25 75L41 41L75 25L59 59Z", mint) +
    p("M41 41L75 25L59 59Z", red) +
    dot(50, 50, 4, ink);
  const map =
    p("M7 24L37 13L64 23L92 11V76L64 88L37 77L7 89Z", "#ffedaa") +
    p("M37 13L64 23V88L37 77Z", mint) +
    '<path d="M14 61Q47 20 53 59T80 44" stroke="' +
    ink +
    '" fill="none" stroke-width="4" stroke-dasharray="5 8"/>' +
    g(49, -2, star(), 0.58) +
    dot(19, 62, 6, red);
  const book =
    r(12, 8, 74, 85, "#9478e2", 12) +
    r(14, 75, 73, 16, white, 7) +
    e(50, 42, 23, 23, blue) +
    e(50, 42, 11, 23, none) +
    p("M28 42H72") +
    g(58, 45, star(), 0.41);
  const mail =
    r(7, 17, 86, 66, white, 8) +
    p("M10 25L50 58L90 25M10 76L37 49M90 76L62 49") +
    g(30, 32, heart(), 0.4);
  const cloud = p("M0 20Q0 1 20 4Q37 -33 62 1Q86 -2 87 20Z", white, none);
  const flare = p(
    "M0 -14Q1 -2 11 0Q2 1 0 14Q-1 1 -11 0Q-1 -1 0 -14Z",
    white,
    none,
  );
  const shell =
    p(
      "M-6 6Q-43 -6 -36 -23Q-31 -33 -21 -30Q-14 -44 0 -37Q13 -44 22 -30Q42 -28 36 -13L9 6Z",
      pink,
    ) +
    p("M-21 -27L-6 1M0 -34V-2M22 -27L8 0", none, "#d85284", 3) +
    e(0, 5, 24, 8, "#ffc5ce") +
    e(0, -5, 13, 13, white) +
    dot(-4, -11, 5, "#fff");
  const planet =
    e(0, 0, 37, 37, lilac) +
    g(
      0,
      0,
      e(0, 0, 54, 12, none, ink, 12) + e(0, 0, 54, 12, none, gold, 6),
      1,
      -22,
    ) +
    dot(-10, -19, 5, white) +
    dot(11, 20, 6, "#9467b7");
  const sweet =
    r(-6, -12, 12, 52, white, 5) +
    e(0, -16, 30, 30, red) +
    p(
      "M-22 -31Q-4 -50 13 -31Q30 -6 7 0Q-11 5 -14 -12Q-17 -26 -2 -23Q6 -20 2 -13",
      none,
      white,
      6,
    );
  const shroom =
    r(-17, -14, 34, 42, white, 15) +
    p("M-37 -9Q-32 -42 1 -44Q30 -43 37 -9Q38 2 0 1Q-42 0 -37 -9Z", "#ff805c") +
    dot(-15, -20, 7, white) +
    dot(11, -29, 6, white) +
    dot(-6, 11, 3, ink) +
    dot(6, 11, 3, ink);
  const charms = [shell, planet, sweet, shroom];
  function landmark(i) {
    const tree = (x, y, color, scale = 1) =>
      g(
        x,
        y,
        r(-6, -35, 12, 42, wood, 6) +
          p(
            "M-26 -28Q-18 -74 0 -81Q17 -70 26 -28Q28 -12 0 -13Q-30 -13 -26 -28Z",
            color,
          ) +
          p("M-5 -59L-11 -43", none, white),
        scale,
      );
    const coral =
      repeat(2, (j) =>
        g(
          j ? 86 : -89,
          2,
          p("M0 0Q0 -33 3 -59M0 -31L-16 -44M0 -22L17 -37", none, ink, 18) +
            p(
              "M0 0Q0 -33 3 -59M0 -31L-16 -44M0 -22L17 -37",
              none,
              j ? pink : "#ff906a",
              11,
            ),
          1,
          j ? 16 : -19,
        ),
      ) +
      g(0, -9, shell, 1.75) +
      repeat(5, (j) =>
        dot(-67 + (j % 2) * 124 + j * 4, -46 - j * 10, 4 + (j % 3) * 3, white),
      );
    const station =
      g(-69, -59, planet, 0.72) +
      r(-49, -48, 98, 58, "#847dd0", 11) +
      e(0, -51, 46, 44, "#ae97ff") +
      r(-53, -51, 106, 16, "#e8d8ff", 7) +
      g(
        8,
        -56,
        r(0, -10, 77, 21, "#fead77", 3) + r(60, -17, 17, 34, white, 4),
        1,
        -27,
      ) +
      r(-15, -21, 30, 32, "#594785", 13) +
      repeat(2, (j) => e(-31 + 62 * j, -14, 7, 7, gold)) +
      g(74, -24, star(), 0.35);
    const fair =
      g(
        -53,
        -44,
        e(0, 0, 42, 42, white) +
          repeat(8, (j) =>
            g(
              0,
              0,
              p("M0 0V-42", none, ink, 2) +
                e(0, -42, 8, 8, j % 2 ? blue : gold),
              1,
              j * 45,
            ),
          ) +
          p("M-18 52L0 -6L17 52", wood),
      ) +
      g(
        26,
        3,
        r(-43, -52, 86, 58, white, 5) +
          p("M0 -80V-108L33 -96L0 -88", red) +
          p("M-57 -46Q-28 -52 0 -86Q34 -53 57 -46Z", pink) +
          p("M-15 -46L0 -86L15 -46M-17 4L0 -36L17 4Z", gold) +
          repeat(5, (j) => e(-44 + j * 22, -43, 12, 9, j % 2 ? white : red)),
      ) +
      g(91, -14, sweet, 0.84, 20);
    const woods =
      tree(-70, -7, mint, 1.13) +
      tree(75, 3, "#8bd495", 1.18) +
      tree(45, 3, "#419981", 0.85) +
      g(-5, -16, shroom, 1.59) +
      g(-49, 3, shroom, 0.62, -20) +
      g(41, 5, shroom, 0.68, 14) +
      repeat(5, (j) =>
        dot(35 * Math.sin(2.1 * j), -86 - j * 4, 3.5, "#fffe93"),
      );
    return [coral, station, fair, woods][i];
  }
  function island(i) {
    const c = stops[i][3];
    return svg(
      e(150, 144, 106, 13, "#636cb62b", none) +
        e(150, 116, 117, 30, "#ffe199") +
        e(150, 108, 117, 27, c) +
        g(150, 110, landmark(i)) +
        repeat(3, (j) =>
          g([27, 246, 110][j], [75, 58, 26][j], flare, 0.74 + j * 0.1),
        ) +
        g(48, 97, star(white), 0.35, -15) +
        flower(224, 117, 0.46) +
        flower(239, 109, 0.34, pink),
      "0 -8 300 168",
    );
  }
  function mapArt() {
    return svg(
      repeat(65, (j) =>
        g(
          (j * 191) % 800,
          23 + ((j * 101) % 570),
          p("M0 0q7 6 14 0t14 0", none, "#fff8", 3),
        ),
      ) +
        '<path d="M166 150C293 -16 476 299 632 107C778 244 41 206 163 398S492 230 628 376" fill="none" stroke="#518bb7" stroke-width="5" stroke-dasharray="9 14"/>' +
        repeat(5, (j) =>
          g(
            [13, 300, 668, 350, 642][j],
            [45, 171, 240, 429, 32][j],
            cloud,
            0.77 + j * 0.07,
          ),
        ) +
        g(366, 203, compass, 0.68),
      "0 0 800 470",
    );
  }
  const routes = stops.concat([
    ["Safari", "Treasure Hunt"],
    ["Design", "New design"],
  ]);
  const pairs = routes.flatMap((a, i) =>
    routes.slice(i + 1).map((b) => [a, b]),
  );
  const todaysPair = (day) => pairs[(day * 7) % pairs.length];
  const completeTicket = (day) =>
    todaysPair(day.id).every(([game]) => day.counts[game]);
  function ticket() {
    const day = club.fresh().day;
    const ready = completeTicket(day);
    const todo = todaysPair(day.id)
      .map(([game, name]) =>
        button(
          game === "Design" ? "Atelier" : game,
          (day.counts[game] ? "✓ " : "") + name,
          !!day.counts[game],
        ),
      )
      .join("");
    return (
      '<div class="daily-ticket"><span>Daily ticket<small>+20 ★ &amp; 1 stamp</small></span>' +
      (day.ticket
        ? "Collected today ✓"
        : ready
          ? button("tour:collect", "Collect prize", true)
          : todo) +
      "</div>"
    );
  }
  function prize(game) {
    const i = stops.findIndex(([key]) => key === game);
    if (i === -1) return;
    const j = goals.indexOf(wins(i));
    if (j >= 0)
      notify(
        stops[i][4] +
          " " +
          ["bow", "crown", "wings"][j] +
          " unlocked in Passport!",
      );
  }
  function renderMap() {
    return (
      '<div class="tour-map"><div class="map-art">' +
      mapArt() +
      "</div>" +
      stops
        .map(
          ([game, title, unit, c], i) =>
            '<div class="place" style="--tint:' +
            c +
            '">' +
            '<button data-act="room:' +
            (5 + i) +
            '" aria-label="Visit ' +
            rooms[5 + i] +
            '">' +
            island(i) +
            "<span>" +
            rooms[i + 5] +
            "</span></button>" +
            '<button data-act="' +
            game +
            '">' +
            icon(game) +
            "<span>" +
            title +
            "</span> ›</button></div>",
        )
        .join("") +
      "</div>" +
      '<div class="trip-tools">' +
      button(
        "Passport",
        icon("Passport") + "Passport<small>" + count() + " / 12 stamps</small>",
      ) +
      button("Safari", icon("Safari") + "Treasure Hunt") +
      button("Postcard", icon("Postcard") + "Postcards") +
      "</div>" +
      ticket() +
      "<p>Tap an island to visit, or its game to play.</p>"
    );
  }

  function bow(i) {
    const c = stops[i][3];
    return (
      repeat(2, (j) =>
        g(
          0,
          0,
          p("M0 0Q-37 -42 -43 -17Q-49 27 -24 21L0 9Z", c) +
            p("M-15 -3L-31 -8", none, white, 4),
          1,
          180 * j,
        ),
      ) + g(0, 1, charms[i], 0.5)
    );
  }
  function crown(i) {
    const c = stops[i][3];
    return (
      p("M-55 -36L-22 -8L0 -51L22 -8L55 -36L41 9H-41Z", gold) +
      r(-47, 0, 94, 17, c, 8) +
      dot(-55, -37, 6, white) +
      dot(55, -37, 6, white) +
      g(0, -46, charms[i], 0.46) +
      g(-16, -19, heart(c), 0.32)
    );
  }
  function wings(i) {
    const c = stops[i][3];
    const wing =
      p("M0 0C-128 -136 -167 -105 -128 -32Q-155 10 -86 21Q-113 73 -45 51Z", c) +
      p(
        "M-10 -8Q-53 -19 -115 -71M-28 -1Q-92 6 -119 -26M-41 10L-78 35",
        none,
        white,
        7,
      ) +
      g(-90, -9, charms[i], 0.56);
    return (
      g(-8, 0, wing) + '<g transform="scale(-1 1)">' + g(-8, 0, wing) + "</g>"
    );
  }
  const gear = [bow, crown, wings];
  function dress(sel = state().wear) {
    if (sel < 0) return "";
    const i = Math.floor(sel / 3);
    return sel % 3 === 0
      ? g(-66, -95, bow(i), 0.91, -27)
      : sel % 3 === 1
        ? g(0, -124, crown(i), 0.78)
        : "";
  }
  function behind(id = state().wear) {
    if (id < 0 || id % 3 !== 2) return "";
    return (
      '<g class="tour-wings">' + g(0, 64, wings(Math.floor(id / 3))) + "</g>"
    );
  }
  function accessories() {
    const n = count();
    return button(
      "Passport",
      n ? "Travel accessories · " + n + "/12" : "Collect accessories on tour",
      false,
      true,
    );
  }
  function passport() {
    const sel = state().wear;
    return (
      '<div class="trip-top">' +
      button("Tour", "‹ Map") +
      "<span>" +
      count() +
      " of 12 stamps</span>" +
      button("tour:wear:-1", "Remove", sel < 0) +
      "</div>" +
      "<p>Earn bows, crowns and wings by playing each destination’s game. Tap a prize to wear it.</p>" +
      stops
        .map(
          ([game, title, unit, c, style], i) =>
            '<div class="pass-row" style="--tint:' +
            c +
            '"><div><b>' +
            style +
            "</b><small>" +
            wins(i) +
            " " +
            unit +
            "</small>" +
            button(game, "Play ›") +
            "</div>" +
            goals
              .map((goal, j) => {
                const id = i * 3 + j,
                  ready = rank(i) > j;
                const art = svg(
                  gear[j](i),
                  j === 2 ? "-165 -105 330 185" : "-67 -72 134 114",
                );
                return (
                  '<button data-act="' +
                  (ready ? "tour:wear:" + id : game) +
                  '" class="' +
                  (ready ? "earned" : "pending") +
                  (sel === id ? " active" : "") +
                  '">' +
                  art +
                  "<small>" +
                  (ready
                    ? sel === id
                      ? "Wearing"
                      : ["Bow", "Crown", "Wings"][j]
                    : wins(i) + " / " + goal) +
                  "</small></button>"
                );
              })
              .join("") +
            "</div>",
        )
        .join("") +
      button("Style", "Open wardrobe", false, true)
    );
  }
  const captions = [
    "Wish you were here!",
    "A little adventure",
    "Hello from",
    "Best day ever",
    "Friends forever",
  ];
  const frames = ["Air mail", "Blossom", "Midnight", "Sunshine"];
  function card() {
    const t = state();
    const color = ["#6897d9", "#ed6996", "#65549e", "#ea8652"][t.frame];
    const paper = ["#fff6df", "#ffe6ef", "#332557", "#fff0ba"][t.frame];
    const text = t.frame === 2 ? white : ink;
    const special = s.room >= 5 ? s.room - 5 : t.frame;
    const markup = scene()
      .replaceAll("data-act=", "data-picture=")
      .replaceAll("data-drag=", "data-picture-player=");
    // Keep the photo's aspect ratio and leave room below it for the greeting.
    const border = repeat(43, (i) => {
      const c = t.frame === 0 && i % 2 ? red : color;
      return (
        g(15 + i * 35, 4, p("M0 11L8 0", none, c, 10)) +
        g(15 + i * 35, 1085, p("M0 11L8 0", none, c, 10))
      );
    });
    return (
      r(0, 0, 1500, 1100, paper, 0, none) +
      border +
      r(27, 27, 1446, 906, color, 5, color) +
      '<defs><clipPath id="postcard-photo">' +
      r(30, 30, 1440, 900, white, 0, none) +
      "</clipPath></defs>" +
      '<g clip-path="url(#postcard-photo)">' +
      g(30, 30, markup) +
      "</g>" +
      (t.frame === 1
        ? repeat(18, (i) => flower(80 + 79 * i, 925, 1.1, i % 2 ? white : pink))
        : "") +
      (t.frame === 2 ? repeat(19, (i) => g(i * 81, 912, star(), 0.4)) : "") +
      (t.frame === 3
        ? repeat(17, (i) => g(i * 87, 915, heart(pink), 0.47))
        : "") +
      '<g fill="' +
      text +
      '" font-family="sans-serif" font-weight="bold"><text x="66" y="993" font-size="35">' +
      captions[t.caption] +
      '</text><text x="66" y="1056" font-size="51">' +
      rooms[s.room] +
      " · Peachy Place</text></g>" +
      g(
        1342,
        1008,
        r(-79, -75, 158, 150, white, 8, color, 6) +
          g(0, 43, landmark(special), 0.6),
        0.82,
        8,
      ) +
      repeat(4, (j) =>
        p(
          "M1090 " + (987 + j * 16) + "q24 -13 48 0t48 0t48 0t48 0",
          none,
          color,
          5,
        ),
      )
    );
  }
  function poses() {
    return (
      '<div class="pose-actions wide" aria-label="Pose">' +
      ["Smile", "Wave", "Cheer", "Love"]
        .map((label, i) => button("tour:pose:" + i, label, (s.pose ?? 0) === i))
        .join("") +
      "</div>"
    );
  }
  function postcard() {
    const t = state();
    return (
      '<div class="card-picture">' +
      svg(card(), "0 0 1500 1100") +
      "</div>" +
      poses() +
      '<div class="trip-tools">' +
      button("tour:frame", "Frame<small>" + frames[t.frame] + "</small>") +
      button("tour:caption", "Greeting<small>Change text</small>") +
      button("tour:save", "Save PNG", true) +
      "</div>" +
      button("Tour", "‹ Map", false, true)
    );
  }
  function action(k, i) {
    if (k === "pose") {
      s.pose = i;
      paint();
      return show(view);
    }
    if (k === "collect") {
      const c = club.fresh();
      if (!c.day.ticket && completeTicket(c.day)) {
        c.day.ticket = true;
        s.stars += 20;
        c.stamps++;
        paint();
        notify("Daily ticket complete! +20 ★ and a stamp");
      }
      return show("Tour");
    }
    if (k === "wear") {
      if (i >= 0 && rank(Math.floor(i / 3)) <= i % 3) return;
      state().wear = state().wear === i ? -1 : i;
      paint();
      show("Passport");
      return;
    }
    if (k === "save") return photo(card(), 1500, 1100, "peachy-postcard.png");
    if (k === "frame" || k === "caption") {
      state()[k] =
        (state()[k] + 1) % (k === "frame" ? frames : captions).length;
      paint();
      show("Postcard");
    }
  }
  return {
    icons: { Tour: map, Passport: book, Postcard: mail },
    render: (n) =>
      n === "Tour" ? renderMap() : n === "Passport" ? passport() : postcard(),
    dress,
    behind,
    accessories,
    action,
    count,
    poses,
    prize,
    equip: (id) => (state().wear = id),
  };
})();
