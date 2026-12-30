// Treasure Hunt uses the furnished room as the search board.
const huntGame = (() => {
  const icon =
    g(
      49,
      48,
      g(
        0,
        0,
        r(-8, 20, 16, 40, wood, 8) +
          e(0, -9, 32, 32, gold) +
          e(0, -9, 24, 24, blue) +
          p("M-15 -14Q-13 -24 -4 -25", none, white, 6),
        1,
        -42,
      ),
    ) + g(52, 6, star(), 0.42);
  const finds = [
    [
      "Crystal",
      p("M8 38L24 14H76L92 38L50 88Z", "#86e3fe") +
        p("M10 38H90M25 15L36 38L50 15L64 38L76 15M36 38L50 86L64 38") +
        p("M28 26L23 32", none, white, 6),
    ],
    [
      "Cherries",
      p("M27 72Q35 27 58 15L72 66", none, ink, 6) +
        p("M57 15Q95 9 90 39Q64 43 57 15Z", mint) +
        e(28, 65, 22, 22, red) +
        e(73, 68, 21, 21, red) +
        dot(21, 59, 6, white) +
        dot(66, 62, 6, white),
    ],
    [
      "Sun",
      repeat(8, (i) =>
        g(50, 50, p("M-10 -18L0 -44L10 -18Z", gold), 1, i * 45),
      ) +
        e(50, 50, 28, 28, "#fff182") +
        dot(42, 49, 3, ink) +
        dot(58, 49, 3, ink) +
        p("M45 57Q50 63 55 57"),
    ],
    [
      "Tulip",
      p("M50 48V91", none, ink, 6) +
        p("M50 90Q23 93 18 66Q48 65 50 90Q55 64 81 66Q75 93 50 90Z", mint) +
        p("M20 16L35 28L50 8L64 28L80 16Q89 58 50 61Q11 60 20 16Z", pink),
    ],
    [
      "Wheel",
      repeat(8, (i) => g(50, 50, p("M0 -43V-18", none, ink, 10), 1, i * 45)) +
        e(50, 50, 31, 31, wood) +
        e(50, 50, 20, 20, white) +
        dot(50, 50, 8, ink),
    ],
    [
      "Pearl",
      p("M17 68Q2 47 14 29Q19 22 31 23Q50 1 68 23Q84 19 90 36L83 70Z", lilac) +
        e(50, 53, 23, 23, white) +
        dot(41, 44, 7, "#b2deff") +
        p("M10 59Q49 76 90 59Q77 105 50 85Q19 99 10 59Z", pink),
    ],
    [
      "Comet",
      p("M20 79Q40 19 90 11Q77 25 83 40L62 41L65 58Z", wood) +
        g(2, 25, star(), 0.74),
    ],
    [
      "Candy",
      p("M35 50L7 24V76L35 50H65L93 24V76L65 50Z", mint) +
        e(50, 50, 30, 30, pink) +
        p("M36 32L54 70M49 28L65 61", none, white, 7),
    ],
    [
      "Acorn",
      p("M24 50Q20 81 50 91Q83 81 76 50Z", wood) +
        p("M48 28L42 7", none, brown, 9) +
        p("M16 51Q18 18 50 21Q83 19 84 51Z", brown) +
        p("M33 65L37 74", none, white, 6),
    ],
    [
      "Key",
      p("M36 55L73 91L91 73L80 62L73 69L46 41Z", gold) +
        e(34, 34, 26, 26, gold) +
        e(34, 34, 11, 11, white),
    ],
    [
      "Envelope",
      r(8, 21, 84, 59, white, 6) +
        p("M10 24L51 56L89 25") +
        g(28, 31, heart(), 0.44),
    ],
    [
      "Ghost",
      p("M18 87V43Q18 10 50 10Q82 10 82 43V87L65 76L50 87L35 76Z", white) +
        dot(38, 47, 5, ink) +
        dot(62, 47, 5, ink) +
        dot(50, 58, 3, pink),
    ],
  ];
  let round = null,
    result = "";
  const cleared = () => s.hunts || {};
  const count = () => rooms.filter((_, i) => cleared()[i]).length;
  const shuffled = (xs, rand) => {
    for (let j = xs.length - 1; j > 0; j--) {
      const k = Math.floor(rand() * (j + 1));
      [xs[j], xs[k]] = [xs[k], xs[j]];
    }
    return xs;
  };
  // Challenge links carry only a six-digit puzzle number, never player data.
  const newCode = () => String(100000 + Math.floor(Math.random() * 900000));
  let code = newCode();
  const valid = (text) => /^[0-9]{6}$/.test(text);
  const roomFor = (text) => Number(text) % rooms.length;
  const link = (text) =>
    "https://salaar646.github.io/barbie-game/#hunt=" + text;
  function openInvite() {
    const hash = location.hash.slice(6);
    if (
      !location.hash.startsWith("#hunt=") ||
      !valid(hash) ||
      round ||
      modal.open
    )
      return;
    code = hash;
    show("Challenge");
  }
  function share() {
    const summary = result;
    result = "";
    return (
      (summary ? '<div class="hunt-result wide">' + summary + "</div>" : "") +
      "<p>Challenge a friend to find the same five treasures. Compare scores after you both finish.</p>" +
      '<div class="challenge wide"><label for="invite-code">Enter or share a code</label>' +
      '<input type="text" inputmode="numeric" id="invite-code" autocomplete="off" maxlength="6" value="' +
      code +
      '"/>' +
      '<div id="invite-room" aria-live="polite">' +
      rooms[roomFor(code)] +
      "</div>" +
      '<input type="text" id="invite-link" readonly aria-label="Challenge link" value="' +
      link(code) +
      '"/></div>' +
      '<div class="invite-controls wide">' +
      button("safari:generate", "New code") +
      button("safari:copy", "Copy link") +
      "</div>" +
      button("safari:play", "Start challenge", true, true) +
      "<p>Start with 100 points. A wrong pick costs 5 points and each hint costs 10. No time limit.</p>" +
      button("Safari", "‹ Treasure Hunt", false, true)
    );
  }
  document.addEventListener("input", (event) => {
    const field = event.target;
    if (field.id !== "invite-code") return;
    field.value = field.value.replace(/[^0-9]/g, "");
    const ready = valid(field.value);
    if (ready) code = field.value;
    $("#invite-link").value = ready ? link(code) : "";
    $("#invite-room").textContent = ready
      ? rooms[roomFor(code)]
      : "Enter six digits";
  });
  async function copyLink() {
    const url = $("#invite-link");
    try {
      await navigator.clipboard.writeText(url.value);
      notify("Challenge link copied");
    } catch {
      url.focus();
      url.select();
      notify("Copy the selected link or share the code");
    }
  }
  // Keep challenge placements identical on all screens and at every skill level.
  function generator(number) {
    let value = Number(number) + 1;
    return () => {
      value = (Math.imul(1664525, value) + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function render() {
    const won = count() === rooms.length;
    const next = rooms.findIndex((_, i) => !cleared()[i]);
    const summary = result;
    result = "";
    return (
      (summary
        ? '<div class="hunt-result wide">' +
          summary +
          (won
            ? button("Themes", "See Rainbow Sky ›")
            : button("safari:begin:" + next, rooms[next] + " ›")) +
          "</div>"
        : "") +
      '<div class="treasure-path wide">' +
      (won
        ? "Rainbow Sky unlocked!"
        : count() + " / " + rooms.length + " treasures · Win Rainbow Sky") +
      "<div>" +
      rooms
        .map(
          (v, i) =>
            '<span class="' +
            (cleared()[i] ? "collected" : "") +
            '">' +
            svg(finds[i][1]) +
            "</span>",
        )
        .join("") +
      "</div></div>" +
      "<p>Pick a room and find the objects on your list. Earn 3 extra stars without hints or mistakes.</p>" +
      button(
        "Challenge",
        "Play a friend’s code  ·  Share a hunt",
        false,
        true,
      ) +
      rooms
        .map((v, i) =>
          button(
            "safari:begin:" + i,
            svg(finds[i][1]) +
              v +
              "<small>" +
              (cleared()[i] ? "✓ " + cleared()[i] + " found" : "Start ›") +
              "</small>",
            !!cleared()[i],
          ),
        )
        .join("") +
      button(
        won ? "Themes" : "Tour",
        won ? "Explore themes" : "‹ Wonder Tour",
        false,
        true,
      )
    );
  }
  function begin(room, invite = false) {
    const rand = invite ? generator(code) : Math.random;
    const shuffle = (xs) => shuffled(xs, rand);
    const level = invite ? 2 : Math.min(2, cleared()[room] || 0);
    const deck = shuffle(finds.map((_, i) => i).filter((i) => i !== room));
    const goals = shuffle([room, ...deck.slice(0, 2 + level)]);
    // Scatter in disjoint cells. Leave the face and the top/bottom HUD unobstructed.
    const cells = shuffle(
      Array.from({ length: 32 }, (_, i) => i).filter(
        (i) => ![11, 12, 19, 20].includes(i),
      ),
    );
    const items = shuffle([room, ...deck.slice(0, 6 + level * 2)]).map(
      (id, i) => {
        const cell = cells[i];
        return {
          id,
          x: 90 + 180 * (cell % 8) + rand() * 64 - 32,
          y: 234 + Math.floor(cell / 8) * 150 + rand() * 34 - 17,
          angle: Math.round(rand() * 62 - 31),
          size: 0.69 - rand() * 0.1 - level * 0.055,
        };
      },
    );
    round = { items, goals, score: 100, invite, found: [], hint: -1 };
    modal.close();
    visit(room);
  }
  function hunt() {
    if (!round) return "";
    return round.items
      .map(({ id, x, y, size, angle }) => {
        if (round.found.includes(id)) return "";
        const [name, art] = finds[id];
        const ring =
          round.hint === id
            ? e(0, 0, 54, 54, "#fff7", ink, 10) + e(0, 0, 54, 54, none, gold, 7)
            : "";
        return (
          '<g data-act="safari:find:' +
          id +
          '" class="trinket" role="button" tabindex="0" aria-label="' +
          name +
          '">' +
          g(
            x,
            y,
            ring +
              r(-49, -49, 98, 98, "transparent", 0, none) +
              g(0, 0, g(-50, -50, art), size, angle),
          ) +
          "</g>"
        );
      })
      .join("");
  }
  function hud() {
    if (!round) return "";
    return (
      '<div id="seek-goals" role="status">Find' +
      round.goals
        .map(
          (id) =>
            '<span aria-label="' +
            finds[id][0] +
            '" class="' +
            (round.found.includes(id) ? "found" : "") +
            '">' +
            svg(finds[id][1]) +
            "</span>",
        )
        .join("") +
      '</div><div id="seek-tools">' +
      button("safari:leave", "End") +
      "<span>Swipe to explore</span>" +
      button("safari:hint", "Hint") +
      "</div>"
    );
  }
  function action(k, i) {
    if (k === "generate") {
      code = newCode();
      return show("Challenge");
    }
    if (k === "play" || k === "copy") {
      if (!valid($("#invite-code").value))
        return notify("Enter six digits first");
      return k === "play" ? begin(roomFor(code), true) : copyLink();
    }
    if (k === "begin") return begin(i);
    if (!round) return;
    if (k === "hint") {
      round.score = Math.max(0, round.score - 10);
      round.hint = round.goals.find((id) => !round.found.includes(id));
      const item = round.items.find((v) => v.id === round.hint);
      paint();
      world.scrollLeft =
        (item.x * $("#stage").clientWidth) / 1440 - world.clientWidth / 2;
      world.scrollTop =
        (item.y * $("#stage").clientHeight) / 900 - world.clientHeight / 2;
      return;
    }
    if (k === "find") {
      if (!round.goals.includes(i)) {
        round.score = Math.max(0, round.score - 5);
        return notify("Look for a match on your list");
      }
      if (round.found.includes(i)) return;
      round.found.push(i);
      beep(860);
      if (round.found.length < round.goals.length) return paint();
      const stars = round.goals.length * 3 + (round.score === 100 ? 3 : 0);
      result =
        (round.score === 100 ? "Perfect! " : "Found! ") + "+" + stars + " ★";
      if (round.invite)
        result = round.score + " / 100 points · +" + stars + " ★";
      s.hunts ??= {};
      s.hunts[s.room] = (s.hunts[s.room] || 0) + 1;
      earn("Safari", stars);
    }
    const invite = round.invite;
    round = null;
    paint();
    center();
    show(invite ? "Challenge" : "Safari");
  }
  document.addEventListener("keydown", (ev) => {
    if (!round) return;
    if (ev.key === "Escape") {
      ev.preventDefault();
      return action("leave");
    }
    if (ev.target.matches(".trinket") && [" ", "Enter"].includes(ev.key)) {
      ev.preventDefault();
      ev.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  });
  return {
    icon,
    render,
    hud,
    hunt,
    action,
    count,
    share,
    openInvite,
    isHunting: () => !!round,
  };
})();
