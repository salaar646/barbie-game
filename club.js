// Local calendar cycles and permanent collections. No sign-in or network clock.
const club = (() => {
  const seasons = [
    ["Snowdrop", "#b7e2ff", "#eee6ff"],
    ["Petal", "#ffbbd2", "#ffeabd"],
    ["Sunbeam", "#ffdc76", "#ffbe95"],
    ["Maple", "#ffa97f", "#ffe491"],
  ];
  const items = [
    ["Catch", "Catch a fish", "Pier", "Tide finder"],
    ["Harvest", "Pick a flower", "Garden", "Green fingers"],
    ["Cook", "Make a treat", "Cook", "Pastry chef"],
    ["Gift", "Give a pal a treat", "Pals", "Best pals"],
    ["Puzzle", "Solve Bloom Links", "arcade:garden:0", "Bloom expert"],
    ["Merge", "Score 100 in Fruit Cascade", "arcade:fruit:0", "Fruit master"],
    ["Pairs", "Match all the pairs", "Pairs", "Memory ace"],
    ["Bouquet", "Make a bouquet", "Garden", "Florist"],
    ["Studio", "Finish a style brief", "Studio", "Trendsetter"],
    ["Decor", "Change a room", "Decor", "Decorator"],
    ["Dive", "Finish a pearl dive", "Dive", "Pearl diver"],
    ["Stars", "Connect a constellation", "Stars", "Astronomer"],
    ["Sundae", "Serve a sundae", "Sundae", "Sweet scooper"],
    ["Echo", "Repeat a firefly pattern", "Echo", "Light keeper"],
    ["Design", "Save a new design", "Atelier", "Pixel artist"],
    ["Safari", "Finish a hunt", "Safari", "Treasure scout"],
  ];
  const itemIcons = [
    "Pier",
    "Garden",
    "Cook",
    "Pals",
    "Garden",
    "Peach",
    "Pairs",
    "Garden",
    "Style",
    "Decor",
    "Dive",
    "Stars",
    "Sundae",
    "Echo",
    "Atelier",
    "Safari",
  ];
  const days = () => {
    const d = new Date();
    const day = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
    return {
      day,
      week: Math.floor((day + 3) / 7),
      season: Math.floor(((d.getMonth() + 1) % 12) / 3),
    };
  };
  function fresh() {
    const { day, week } = days();
    const c = (s.club ??= {
      total: {},
      prizes: {},
      stamps: 0,
      day: {},
      week: {},
    });
    if (c.day.id !== day) c.day = { id: day, counts: {} };
    if (c.week.id !== week) c.week = { id: week, counts: {} };
    return c;
  }
  function targets(c) {
    // Choose from three different pools, changing each local day.
    const d = c.day.id;
    return [
      [0, 1, 2, 8][d % 4],
      [4, 5, 6][d % 3],
      [3, 7, 9][Math.floor(d / 4) % 3],
    ];
  }
  const ready = (c) => targets(c).every((i) => c.day.counts[items[i][0]]);
  const variety = (c) => Object.keys(c.week.counts).length;
  function record(name) {
    if (!items.some((it) => it[0] === name)) return;
    const c = fresh();
    for (const counter of [c.total, c.day.counts, c.week.counts]) {
      counter[name] = (counter[name] || 0) + 1;
    }
  }
  function levels(c, i) {
    const k = items[i][0],
      rank = c.prizes[k] || 0;
    const count = c.total[k] || 0,
      goal = [1, 5, 15, 30, 60][rank] ?? 100 + (rank - 5) * 50;
    return { k, rank, count, goal, won: count >= goal };
  }
  function prize(c) {
    return (
      (!c.day.got && ready(c)) ||
      (!c.week.got && variety(c) >= 6) ||
      items.some((_, i) => levels(c, i).won)
    );
  }
  const ticket =
    r(7, 18, 86, 72, pink, 13) +
    r(7, 36, 86, 54, white, 12) +
    p("M27 11V24M73 11V24", none, ink, 9) +
    g(28, 40, star(), 0.45);
  function trigger() {
    const c = fresh();
    return (
      svg(ticket) +
      "<span>Club<small>" +
      (prize(c)
        ? "Prize ready"
        : targets(c).filter((i) => c.day.counts[items[i][0]]).length +
          "/3 today") +
      "</small></span>"
    );
  }
  function banner() {
    const c = fresh(),
      [name, color, accent] = seasons[days().season];
    const picture =
      e(60, 56, 41, 38, white) +
      g(16, 12, peach, 0.9, -4) +
      flower(19, 78, 0.57, white) +
      flower(95, 30, 0.6, pink);
    return (
      '<div class="club-banner wide" style="background:linear-gradient(120deg,' +
      color +
      "," +
      accent +
      ')">' +
      svg(picture, "0 0 115 106") +
      "<div><small>PEACHY CLUB</small>" +
      name +
      " season<small>" +
      c.stamps +
      " stamps · " +
      s.stars +
      " stars</small></div></div>"
    );
  }
  function render() {
    const c = fresh(),
      won = items.some((_, i) => levels(c, i).won);
    return (
      banner() +
      [
        ["Tour", "Tour"],
        ["Atelier", "Atelier"],
        ["Safari", "Seek"],
        ["Garden", "Garden"],
        ["Pier", "Fishing"],
        ["Arcade", "Arcade"],
        ["Studio", "Studio"],
        ["Shop", "Shop"],
        ["Album", won ? "Claim pins" : "Pins"],
      ]
        .map(([k, label]) => button(k, icon(k) + label, k === "Album" && won))
        .join("") +
      "<h3>Today’s trail</h3>" +
      targets(c)
        .map((i) => {
          const [k, txt, path] = items[i],
            done = c.day.counts[k] > 0;
          return button(path, (done ? "✓ " : "☆ ") + txt, done, true);
        })
        .join("") +
      claimButton("day", ready(c), c.day.got, 30) +
      "<h3>This week · " +
      variety(c) +
      "/6 activities</h3>" +
      "<p>Try six different activities by Sunday. Open Pins to find one you haven’t tried this week.</p>" +
      claimButton("week", variety(c) >= 6, c.week.got, 80) +
      "<p>New trail at local midnight. No streak to lose.</p>"
    );
  }
  function claimButton(k, available, got, amount) {
    const label = amount + " stars + 1 stamp";
    return available && !got
      ? button("claim:" + k, "Collect " + label, true, true)
      : '<small class="wide">' +
          (got ? "Collected ✓" : "Reward · " + label) +
          "</small>";
  }
  function album() {
    const c = fresh();
    return (
      banner() +
      button("Club", "Back to Club", false, true) +
      "<p>Play to earn pins and stamps for the shop. Each pin has a new goal after you claim it.</p>" +
      items
        .map(([k, task, path, name], i) => {
          const { rank, count, goal, won } = levels(c, i);
          return (
            '<div class="pin wide">' +
            icon(itemIcons[i]) +
            "<div>" +
            name +
            " · " +
            rank +
            "<small>" +
            task +
            "</small>" +
            '<progress value="' +
            count +
            '" max="' +
            goal +
            '"></progress><small>' +
            count +
            " / " +
            goal +
            (c.week.counts[k] ? " · ✓ this week" : "") +
            "</small></div>" +
            button(won ? "claim:pin:" + i : path, won ? "Claim" : "Play", won) +
            "</div>"
          );
        })
        .join("")
    );
  }
  function claim(k, i) {
    const c = fresh();
    let stars = 0;
    if (k === "day" && ready(c) && !c.day.got) {
      stars = 30;
      c.day.got = true;
    }
    if (k === "week" && variety(c) >= 6 && !c.week.got) {
      stars = 80;
      c.week.got = true;
    }
    if (k === "pin") {
      const pin = levels(c, i);
      if (pin.won) {
        c.prizes[pin.k] = pin.rank + 1;
        stars = 15;
      }
    }
    if (stars) {
      c.stamps++;
      s.stars += stars;
      paint();
      notify("+" + stars + " stars and a stamp!");
    }
    show(k === "pin" ? "Album" : "Club");
  }
  return { days, fresh, record, render, trigger, album, claim, ticket, banner };
})();

// The garden advances through play, never through waiting or purchases.
function earn(activity, stars = 0) {
  s.stars += stars;
  club.record(activity);
  tour.prize(activity);
  if (!["Harvest", "Bouquet", "Decor"].includes(activity)) garden.advance();
}
