// Tidal fishing. The moving bobber and the hit test share one animation clock.
const pier = (() => {
  const waters = [
    ["Lagoon", "#68decb", "#248e9b", "Jade"],
    ["Coral cove", "#ff9987", "#d04e63", "Coral"],
    ["Moon bay", "#c6a0ff", "#9054ca", "Dusk"],
    ["Sun shoal", "#ffda70", "#df8338", "Solar"],
  ];
  const species = ["minnow", "puffer", "ray", "angel", "ribbon", "whale"];
  const sizes = [12, 27, 55, 32, 63, 195];
  const lures = ["Crumbs", "Bubbles", "Glitter"];
  function fish(i) {
    const [, c, d] = waters[Math.floor(i / 6)];
    const tail = p("M31 48Q14 22 6 28Q15 49 6 71Q14 78 31 54Z", d);
    const eye =
      dot(72, 44, 5, ink) +
      dot(73, 42, 1.8, white) +
      e(75, 53, 5, 2.7, pink, none);
    const designs = [
      tail +
        p("M25 50Q56 2 94 49Q71 91 25 50Z", c) +
        p("M53 49L38 38Q34 57 53 56Z", d),
      tail +
        repeat(10, (j) =>
          g(57, 51, p("M-8 -29L0 -44L7 -29", gold, ink, 3), 1, j * 36),
        ) +
        e(57, 51, 34, 33, c) +
        e(58, 66, 25, 13, white, none) +
        dot(45, 37, 5, d) +
        dot(37, 49, 4, d),
      p("M4 50Q19 43 35 50", none, ink, 6) +
        p("M25 51Q40 32 53 8Q63 29 84 32Q110 55 74 67L45 94Q48 66 25 51Z", c) +
        p("M41 50L54 30L52 49L58 69Z", d, none),
      tail +
        p("M21 50L50 7Q57 23 78 31Q110 52 74 65Q54 71 49 93Z", c) +
        p("M38 32L47 17L52 80L39 62ZM54 21L61 26L64 68L58 72Z", d, none),
      p(
        "M6 46Q18 16 31 43Q45 70 55 39Q78 6 93 49Q78 89 46 73Q30 66 22 46Z",
        c,
      ) +
        p("M44 62Q68 78 59 50Q51 60 44 62Z", d) +
        dot(30, 50, 4, white),
      p(
        "M20 54Q18 34 6 35Q2 52 16 57C26 98 96 94 94 50C93 18 53 17 45 39Q32 61 20 54Z",
        c,
      ) +
        p("M49 64Q43 87 64 72L64 64", d) +
        p("M60 22Q48 3 44 16M61 21Q74 1 78 13", none, blue, 5),
    ];
    return designs[i % 6] + eye;
  }
  const data = () =>
    (s.fish ??= { spot: 0, lure: 0, gear: 0, book: {}, count: 0, casts: 0 });
  function tide() {
    return club.days().day % 4;
  }
  function scene() {
    const f = data(),
      eco = waters[f.spot],
      sky = f.spot === 2 ? "#9081d8" : "#98e2ff";
    const waves = repeat(6, (i) =>
      g(
        0,
        350 + i * 47,
        repeat(19, (j) =>
          p(
            "M" + (j * 84 - 54 + (i % 2) * 41) + " 0q21 22 42 0t42 0",
            none,
            "#ffffff88",
            5,
          ),
        ),
      ),
    );
    const boat =
      p("M0 0H149L127 34H26Z", pink) +
      p("M70 -6V-122L-1 -6Z", white) +
      p("M78 -96V-5H140Z", gold);
    const pillar =
      r(-22, -150, 44, 216, wood, 10) +
      e(0, -146, 22, 9, "#ffdcaf") +
      r(-28, -118, 56, 31, white, 8) +
      p("M-25 -103H25");
    return (
      r(0, 0, 1440, 900, sky, 0, none) +
      dot(968, 153, 77, "#ffeead") +
      repeat(5, (i) =>
        g(
          22 + 295 * i,
          160 + (i % 3) * 51,
          p(
            "M0 0Q-13 -32 33 -37C57 -98 144 -76 146 -39Q189 -38 192 0Z",
            white,
            none,
          ),
        ),
      ) +
      repeat(9, (i) =>
        e(
          178 * i,
          357,
          139,
          49 + 85 * (i % 3 === 1),
          i % 2 ? "#75b2ab" : "#59bfaa",
          none,
        ),
      ) +
      r(0, 336, 1440, 292, "#4dc2dc", 0, none) +
      r(0, 468, 1440, 134, "#49afd2", 0, none) +
      waves +
      g(337, 332, boat) +
      repeat(5, (i) =>
        g(i * 307, 435 + (i % 2) * 84, fish(f.spot * 6 + i), 0.68, -13),
      ) +
      p(
        "M0 448Q170 564 340 448Q510 562 680 448Q850 562 1020 448Q1190 562 1360 448L1440 501",
        none,
        brown,
        13,
      ) +
      r(0, 580, 1440, 325, "#ffcd92") +
      repeat(22, (i) =>
        p("M" + 72 * i + " 580l" + (20 * i - 190) + " 320", none, "#df9661", 4),
      ) +
      repeat(5, (i) => g(340 * i, 552, pillar)) +
      e(722, 749, 480, 126, s.rug) +
      e(722, 749, 449, 107, none, white, 6) +
      g(
        132,
        610,
        r(-66, -65, 132, 116, "#feb16c", 6) +
          p("M-60 -58L61 45M60 -58L-60 45", none, brown, 9) +
          plant(0, -110, 1, eco[1]),
      ) +
      '<g data-act="Pier" style="cursor:pointer">' +
      g(
        827,
        593,
        r(-10, -239, 20, 243, brown, 4) +
          r(-92, -246, 184, 104, wood, 13) +
          g(-42, -238, fish(f.spot * 6 + 1), 0.92) +
          flower(-67, -180, 0.5) +
          flower(66, -209, 0.6),
        1.04,
        7,
      ) +
      "</g>" +
      repeat(3, (i) =>
        g(
          1121 + i * 94,
          657 + Math.sin(i) * 57,
          star(i % 2 ? pink : gold),
          0.74,
          i * 21,
        ),
      )
    );
  }
  let cast = null,
    result = "",
    book = false,
    frame;
  const label = (i) => waters[Math.floor(i / 6)][3] + " " + species[i % 6];
  const px = (x) => x.toFixed(2) + "%";
  function render() {
    const f = data(),
      bookCount = Object.keys(f.book).length;
    if (book)
      return (
        button("Pier", "Back to the pier", false, true) +
        "<h3>" +
        bookCount +
        " of 24 found · " +
        f.count +
        " catches</h3>" +
        waters
          .map(
            ([place], w) =>
              "<h3>" +
              place +
              "</h3>" +
              repeat(6, (t) => {
                const id = w * 6 + t,
                  row = f.book[id];
                return (
                  '<div class="specimen">' +
                  (row ? svg(fish(id)) : "<b>?</b>") +
                  (row ? label(id) : lures[Math.floor(t / 2)]) +
                  "<small>" +
                  (row ? row.best + " cm · ×" + row.n : "Unknown") +
                  "</small></div>"
                );
              }),
          )
          .join("")
      );
    const cost = 30 * (f.gear + 1);
    return (
      '<div class="wide lagoon">' +
      (result ||
        svg(fish(f.spot * 6 + 2 * f.lure)) +
          "<b>" +
          waters[f.spot][0] +
          "</b><small>Cast, then tap Reel in when the float is in the mint zone.</small>") +
      "</div>" +
      (cast
        ? '<div class="wide reel"><div style="left:' +
          px(cast.left) +
          ";width:" +
          px(cast.width) +
          '"></div><b id="float"></b></div>' +
          button("fish:reel", "Reel in!", true, true)
        : button("fish:cast", "Cast line", true, true) +
          "<h3>Pick a lure</h3>" +
          lures
            .map((l, i) =>
              button(
                "fish:lure:" + i,
                l +
                  "<small>" +
                  species[i * 2] +
                  "<br>" +
                  species[i * 2 + 1] +
                  "</small>",
                f.lure === i,
              ),
            )
            .join("") +
          '<h3>Fishing spots</h3><div class="wide spots">' +
          waters
            .map(([name], i) =>
              button(
                "fish:spot:" + i,
                name + (i === tide() ? "<small>High tide · +3 ★</small>" : ""),
                f.spot === i,
              ),
            )
            .join("") +
          "</div>" +
          button("fish:book", "Fish book · " + bookCount + "/24", false, true) +
          (f.gear < 4
            ? button(
                "fish:gear",
                "Widen catch zone · " +
                  cost +
                  " ★<small>Rod " +
                  (1 + f.gear) +
                  " of 5 · You have " +
                  s.stars +
                  " ★</small>",
                false,
                true,
              )
            : "<p>Rod fully upgraded</p>") +
          button("Club", "Back to Club", false, true))
    );
  }
  const position = (time) =>
    50 - 47 * Math.cos((time - cast.start) / cast.speed);
  function animate() {
    if (!cast || view !== "Pier" || !modal.open) return;
    const float = $("#float");
    if (float) float.style.left = px(position(performance.now()));
    frame = requestAnimationFrame(animate);
  }
  function open() {
    cast = null;
    book = false;
    result = "";
    if (s.room !== 4) visit(4);
    show("Pier");
    modal.scrollTop = 0;
  }
  function action(a, k, i) {
    const f = data();
    if (k === "book") book = true;
    if (k === "lure" || k === "spot") {
      f[k] = i;
      result = "";
    }
    if (k === "gear" && f.gear < 4) {
      const cost = 30 * (f.gear + 1);
      if (s.stars < cost) return notify("Catch more fish to upgrade");
      s.stars -= cost;
      f.gear++;
      notify("Rod upgraded!");
    }
    if (k === "cast" && !cast) {
      result = "";
      const width = 28 + f.gear * 6;
      cast = {
        start: performance.now(),
        left: 6 + Math.random() * (88 - width),
        width,
        speed: 440 - f.lure * 55,
      };
      f.casts++;
    } else if (k === "reel" && cast) {
      const diff = Math.abs(
        position(performance.now()) - cast.left - cast.width / 2,
      );
      if (diff <= cast.width / 2) {
        const perfect = diff < 5;
        const id =
          f.spot * 6 +
          2 * f.lure +
          Number(Math.random() < (perfect ? 0.72 : 0.32));
        const size = Math.round(sizes[id % 6] * (0.6 + Math.random() * 0.85));
        const row = (f.book[id] ??= { n: 0, best: 0 });
        const bonus =
          (!row.n ? 6 : 0) + (perfect ? 4 : 0) + (f.spot === tide() ? 3 : 0);
        result =
          svg(fish(id)) +
          "<b>" +
          label(id) +
          " · " +
          size +
          " cm</b><small>" +
          (!row.n ? "New species! " : size > row.best ? "New record! " : "") +
          (perfect ? "Perfect! " : "") +
          "+" +
          (5 + bonus) +
          " ★</small>";
        row.n++;
        row.best = Math.max(row.best, size);
        f.count++;
        earn("Catch", 5 + bonus);
        beep(890);
      } else
        result =
          svg(fish(f.spot * 6 + 2 * f.lure)) +
          "<b>It slipped away!</b><small>Tap when the float crosses the mint zone.</small>";
      cast = null;
    }
    paint();
    show("Pier");
    if (!["spot", "gear"].includes(k)) modal.scrollTop = 0;
    cancelAnimationFrame(frame);
    if (cast) animate();
  }
  return { scene, open, render, action, icon: fish(0) };
})();
