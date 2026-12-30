// Art lives in 100-unit tiles. A purchase unlocks one copy in every room.
const shop = (() => {
  const icon =
    r(14, 34, 72, 56, white, 6) +
    r(38, 58, 24, 32, wood, 5) +
    dot(55, 74, 2, ink) +
    repeat(5, (i) =>
      g(
        5 + i * 18,
        0,
        p("M9 13H25L18 39Q9 57 0 39Z", i % 2 ? white : pink, ink, 3),
      ),
    ) +
    r(11, 8, 82, 13, pink, 6);
  const face = (x, y) =>
    g(
      x,
      y,
      dot(-12, 0, 3, ink) +
        dot(12, 0, 3, ink) +
        p("M-4 4Q0 9 4 4", none, ink, 2) +
        e(-19, 5, 4, 2, pink, none) +
        e(19, 5, 4, 2, pink, none),
    );
  const cloud =
    p("M23 73C-3 72 -2 35 23 35C26 3 72 1 73 35C103 31 105 73 78 73Z", white) +
    face(49, 48);
  const balloon =
    p("M24 52L39 82M76 52L61 82M50 52V82", none, ink, 3) +
    e(50, 35, 37, 31, pink) +
    e(50, 35, 20, 31, white) +
    e(50, 35, 9, 31, gold, ink, 2) +
    r(33, 74, 34, 21, wood, 5) +
    g(41, 74, heart(red), 0.18);
  const teddy =
    e(50, 68, 28, 24, brown) +
    e(50, 69, 17, 15, wood, none) +
    repeat(2, (i) =>
      g(
        i * 56,
        0,
        e(22, 21, 14, 14, brown) +
          dot(22, 21, 8, wood) +
          e(22, 80, 14, 14, brown) +
          dot(22, 80, 9, wood),
      ),
    ) +
    e(50, 36, 34, 25, brown) +
    e(50, 44, 14, 11, wood, none) +
    face(50, 35) +
    e(50, 39, 5, 3, ink, none) +
    g(35, 55, heart(pink), 0.3);
  const lamp =
    e(50, 87, 34, 9, gold) +
    r(29, 32, 42, 57, white, 18) +
    face(50, 63) +
    p("M7 46C6 -7 94 -7 93 46Q92 53 84 53H16Q7 53 7 46Z", red) +
    dot(50, 24, 10, white) +
    dot(26, 38, 6, white) +
    dot(74, 38, 6, white);
  const radio =
    r(22, 15, 56, 26, ink, 7) +
    r(29, 22, 42, 18, mint, 4) +
    r(4, 33, 92, 55, pink, 10) +
    repeat(2, (i) =>
      g(
        i * 54,
        0,
        e(23, 61, 14, 14, lilac) + dot(23, 61, 7, ink) + dot(19, 55, 3, white),
      ),
    ) +
    r(41, 46, 18, 17, mint, 2, ink, 3) +
    dot(45, 72, 3, ink) +
    dot(54, 72, 3, ink);
  const duck =
    p("M61 51Q84 50 91 34Q104 83 59 86Q8 89 16 59Z", gold) +
    e(35, 38, 25, 24, gold) +
    dot(27, 33, 4, ink) +
    e(14, 45, 12, 6, "#ff9144", ink, 3) +
    p("M44 60Q64 66 75 56Q69 74 54 73Q40 71 44 60Z", "#fff383", ink, 3) +
    g(29, 6, star(pink), 0.26);
  const moon =
    p("M70 9C-11 -8 -13 101 69 90Q88 86 94 73C45 82 31 31 70 9Z", gold) +
    p("M23 49Q27 54 32 49", none, ink, 3) +
    e(27, 57, 6, 3, pink, none) +
    g(58, 17, star(white), 0.34) +
    g(50, 49, star(pink), 0.19);
  const clock =
    p("M14 51L12 12L39 25H60L87 12L86 51Z", lilac) +
    e(50, 56, 40, 36, lilac) +
    e(50, 56, 30, 27, white, ink, 3) +
    p("M37 47L50 56L63 39", none, ink, 4) +
    dot(50, 56, 4, pink) +
    repeat(4, (i) => g(50, 56, dot(0, -21, 2, ink), 1, i * 90));
  const snowglobe =
    e(50, 43, 39, 38, "#afeaff") +
    e(50, 64, 29, 11, white, none) +
    p("M23 61L35 26L47 61M58 58L68 35L78 58", mint, ink, 2) +
    e(50, 57, 13, 13, white, ink, 2) +
    e(50, 39, 10, 10, white, ink, 2) +
    dot(46, 38, 1.5, ink) +
    dot(54, 38, 1.5, ink) +
    r(39, 45, 22, 5, red, 3, ink, 2) +
    r(19, 75, 62, 16, lilac, 7) +
    dot(24, 35, 4, white) +
    dot(63, 20, 4, white) +
    dot(72, 29, 3, white);
  const aquarium =
    r(6, 19, 88, 63, blue, 9) +
    r(6, 14, 88, 10, mint, 4) +
    r(6, 76, 88, 11, mint, 4) +
    p("M66 46L82 36V59L66 53Z", gold, ink, 3) +
    e(47, 49, 21, 14, gold, ink, 3) +
    dot(38, 46, 3, ink) +
    p("M51 37L55 46L50 59", none, "#ff9656", 5) +
    dot(17, 33, 4, white) +
    dot(22, 44, 3, white) +
    p("M14 55L20 73L27 62", none, "#1b976c", 4);
  const canopy =
    repeat(5, (i) =>
      p(
        "M" +
          (7 + i * 8) +
          " 69a" +
          (43 - i * 8) +
          " " +
          (43 - i * 8) +
          " 0 1 1 " +
          (86 - i * 16) +
          " 0",
        none,
        [pink, wood, gold, mint, lilac][i],
        9,
      ),
    ) +
    g(0, 48, cloud, 0.41) +
    g(59, 48, cloud, 0.41);
  const treasure =
    r(9, 17, 82, 46, wood, 16) +
    r(16, 26, 68, 36, brown, 9, ink, 3) +
    repeat(6, (i) => e(22 + i * 11, 50 - (i % 2) * 8, 10, 10, gold, ink, 2)) +
    g(31, 20, star(mint), 0.39) +
    r(7, 54, 86, 33, wood, 6) +
    r(16, 54, 10, 33, gold, 2, ink, 3) +
    r(74, 54, 10, 33, gold, 2, ink, 3) +
    r(40, 53, 20, 17, gold, 5, ink, 3) +
    dot(50, 61, 3, ink);
  const castle =
    r(12, 36, 76, 51, white, 4) +
    r(36, 17, 28, 70, lilac, 4) +
    p("M27 25L50 4L73 25Z", pink) +
    r(42, 33, 16, 16, blue, 8, ink, 3) +
    repeat(2, (i) =>
      g(
        i * 58,
        0,
        r(8, 44, 26, 43, white, 3) +
          p("M3 46L21 22L39 46Z", pink) +
          r(16, 56, 10, 15, blue, 5, ink, 2),
      ),
    ) +
    r(40, 61, 20, 26, pink, 9, ink, 3);
  const lantern =
    p("M50 6V91", none, ink, 4) +
    r(31, 11, 38, 68, gold, 6) +
    e(50, 44, 36, 29, red) +
    e(50, 44, 19, 29, pink, ink, 2) +
    flower(50, 44, 0.55) +
    p("M44 92V82M56 92V82", none, red, 5);
  const crown =
    p("M9 29L31 47L50 14L69 47L91 29L80 77H20Z", gold) +
    r(16, 69, 68, 13, wood, 6) +
    g(33, 35, heart(pink), 0.34) +
    e(10, 27, 6, 6, white, ink, 3) +
    e(90, 27, 6, 6, white, ink, 3) +
    e(50, 14, 7, 7, white, ink, 3);

  // Name, art, stars, club stamps.
  const goods = [
    ["Cloud", cloud, 0, 0],
    ["Ducky", duck, 10, 0],
    ["Toadstool", lamp, 15, 0],
    ["Radio", radio, 25, 0],
    ["Teddy", teddy, 35, 0],
    ["Lantern", lantern, 45, 0],
    ["Balloon", balloon, 55, 0],
    ["Kitty clock", clock, 65, 0],
    ["Rainbow", canopy, 80, 0],
    ["Lullaby", moon, 45, 1],
    ["Snow globe", snowglobe, 55, 1],
    ["Fish tank", aquarium, 65, 2],
    ["Treasure", treasure, 90, 2],
    ["Crown", crown, 135, 3],
    ["Castle", castle, 180, 4],
  ];

  const state = () => (s.decorations ??= { owned: [0], rooms: {} });
  const layout = () => (state().rooms[s.room] ??= {});
  const has = (i) => state().owned.includes(i);
  const sizes = [1.05, 1.8, 2.7];
  let selected = 0,
    offer = -1;
  const settings = () => layout()[selected] ?? { size: 1, tilted: false };
  let draft = null;

  function art() {
    return (
      '<g pointer-events="none">' +
      Object.entries(layout())
        .map(([id, { x, y, size, tilted }]) =>
          g(x, y, g(-50, -50, goods[id][1]), sizes[size], tilted ? -16 : 0),
        )
        .join("") +
      "</g>"
    );
  }

  const label = (i) =>
    goods[i][2] +
    " ★" +
    (goods[i][3]
      ? " + " + goods[i][3] + (goods[i][3] === 1 ? " stamp" : " stamps")
      : "");
  const tile = (i, arranging = false) => {
    const sub = arranging
      ? layout()[i]
        ? "Placed"
        : "Available"
      : has(i)
        ? i === 0
          ? "Free · Place"
          : "Place"
        : label(i);
    return button(
      "shop:select:" + i,
      svg(goods[i][1]) + goods[i][0] + "<small>" + sub + "</small>",
      arranging ? selected === i : offer === i,
    );
  };
  function render() {
    let top = button("Arrange", "Arrange in " + rooms[s.room], false, true);
    if (offer >= 0) {
      const enough =
        s.stars >= goods[offer][2] && club.fresh().stamps >= goods[offer][3];
      top =
        '<div class="wide shop-offer">' +
        svg(goods[offer][1]) +
        "<div>" +
        goods[offer][0] +
        "<small>" +
        label(offer) +
        "</small></div>" +
        (enough
          ? button("shop:buy:" + offer, "Buy", true)
          : button("Club", "Earn")) +
        button("shop:cancel", "Cancel") +
        "</div>";
    }
    return (
      club.banner() +
      top +
      "<p>Unlock each piece once to use it in every room. Collect stamps in Club.</p>" +
      goods.map((_, i) => tile(i)).join("") +
      button("Club", "Back to Club", false, true)
    );
  }
  function arrange() {
    const { size, tilted } = draft ?? settings();
    return (
      '<div class="wide layout" aria-label="Tap to place ' +
      goods[selected][0] +
      " in " +
      rooms[s.room] +
      '">' +
      svg(backdrop(s.room) + art(), "0 0 1440 900") +
      "</div>" +
      "<p>Tap the picture to place your " +
      goods[selected][0].toLowerCase() +
      " in " +
      rooms[s.room] +
      ".</p>" +
      button("shop:size", ["Small", "Medium", "Large"][size]) +
      button("shop:tilt", "Tilt", tilted) +
      (layout()[selected]
        ? button("shop:remove", "Remove")
        : button("Shop", "Shop")) +
      state()
        .owned.map((i) => tile(i, true))
        .join("") +
      button("Shop", "Visit shop", false, true)
    );
  }
  function open(i) {
    selected = i;
    offer = -1;
    draft = null;
    show("Arrange");
    modal.scrollTop = 0;
  }
  function place(x, y) {
    const { size, tilted } = draft ?? settings();
    const pad = sizes[size] * (tilted ? 64 : 51);
    const clamp = (v, max) => Math.round(Math.max(pad, Math.min(v, max - pad)));
    const pos = {
      x: clamp(x * 1440, 1440),
      y: clamp(y * 900, 900),
      size,
      tilted,
    };
    const previous = layout()[selected];
    if (previous && Object.keys(pos).every((k) => previous[k] === pos[k]))
      return;
    layout()[selected] = pos;
    draft = null;
    complete("Decor");
    show("Arrange");
  }
  function action(a, k, i) {
    if (a === "Arrange") return open(selected);
    if (k === "select") {
      if (has(i)) return open(i);
      offer = i;
      show("Shop");
      modal.scrollTop = 0;
    }
    if (k === "cancel") {
      offer = -1;
      show("Shop");
    }
    if (k === "buy" && offer === i && !has(i)) {
      const [, , stars, stamps] = goods[i];
      if (s.stars < stars || club.fresh().stamps < stamps)
        return notify("Earn more rewards in Club");
      s.stars -= stars;
      club.fresh().stamps -= stamps;
      state().owned.push(i);
      paint();
      open(i);
      notify(goods[i][0] + " unlocked!");
    }
    if (k === "size" || k === "tilt") {
      const item = layout()[selected];
      draft = { ...(draft ?? settings()) };
      if (k === "size") draft.size = (draft.size + 1) % sizes.length;
      else draft.tilted = !draft.tilted;
      if (item) return place(item.x / 1440, item.y / 900);
      show("Arrange");
    }
    if (k === "remove" && layout()[selected]) {
      delete layout()[selected];
      draft = null;
      complete("Decor");
      show("Arrange");
    }
  }
  return { render, arrange, art, action, place, icon };
})();
