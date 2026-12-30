// The open game is temporary. Boards, prizes and records live with the player's save.
const arcade = (() => {
  let screen = "menu";
  const save = () => (s.arcade ??= { gardens: 0, perfect: 0, best: 0 });
  const random = (count) => Math.floor(Math.random() * count);
  const control = (cmd, label, cls = "", index = 0, attrs = "") =>
    `<button data-act="arcade:${cmd}:${index}" class="${cls}" ${attrs}>${label}</button>`;
  const icon =
    p(
      "M22 32Q11 30 6 71Q6 95 31 74L38 67H62L69 74Q94 95 94 71Q89 30 78 32Z",
      lilac,
    ) +
    r(15, 21, 70, 45, pink, 21) +
    p("M27 44H43M35 36V52", none, ink, 7) +
    e(62, 49, 5, 5, gold, ink, 3) +
    e(72, 38, 5, 5, mint, ink, 3) +
    p("M46 20Q38 6 21 12", none, ink, 5);

  // A spanning tree leaves exactly one path from the spring to each tile.
  // The bits in a piece represent its open edges clockwise, starting at north.
  const directions = ["up", "right", "down", "left"];
  function adjacent(index, side, size) {
    if (side === 0) return index < size ? -1 : index - size;
    if (side === 1) return index % size === size - 1 ? -1 : index + 1;
    if (side === 2) return index >= size * (size - 1) ? -1 : index + size;
    return index % size === 0 ? -1 : index - 1;
  }
  function spin(mask) {
    return ((mask << 1) & 15) | (mask >> 3);
  }
  function garden(level) {
    const size = Math.min(6, 3 + Math.floor((level - 1) / 3));
    const source = Math.floor(size / 2) * (size + 1);
    const solution = Array(size * size).fill(0);
    const edges = [];
    function branch(index) {
      for (let side = 0; side < 4; side++) {
        const neighbor = adjacent(index, side, size);
        if (neighbor !== -1 && !solution[neighbor])
          edges.push([index, side, neighbor]);
      }
    }
    branch(source);
    while (edges.length) {
      const [a, side, b] = edges.splice(random(edges.length), 1)[0];
      if (solution[b]) continue;
      solution[a] |= 1 << side;
      solution[b] |= 1 << (side + 2) % 4;
      branch(b);
    }

    const tiles = solution.slice();
    const candidates = tiles
      .map((_, i) => i)
      .filter((i) => i !== source && tiles[i] !== 15);
    const count = Math.min(
      candidates.length,
      level === 1 ? 3 : Math.ceil(tiles.length * 0.7),
    );
    let par = 0;
    for (let n = 0; n < count; n++) {
      const i = candidates.splice(random(candidates.length), 1)[0];
      const turns =
        level === 1 || tiles[i] === 5 || tiles[i] === 10 ? 1 : random(3) + 1;
      for (let j = turns; j < 4; j++) tiles[i] = spin(tiles[i]);
      par += turns;
    }
    return { size, source, solution, tiles, par, turns: 0, hints: 0, prize: 0 };
  }
  function flowing(board) {
    const { size, source, tiles } = board;
    const water = new Set([source]);
    for (const i of water) {
      for (let d = 0; d < 4; d++) {
        const j = adjacent(i, d, size);
        if (j >= 0 && tiles[i] & (1 << d) && tiles[j] & (1 << (d + 2) % 4))
          water.add(j);
      }
    }
    return water;
  }
  function rotate(board, index, hint) {
    if (board.prize) return;
    if (hint) {
      index = board.tiles.findIndex((mask, i) => mask !== board.solution[i]);
      if (index < 0) return;
      board.tiles[index] = board.solution[index];
      board.hints++;
    } else {
      if (
        index === board.source ||
        board.tiles[index] === 15 ||
        !board.tiles[index]
      )
        return;
      board.tiles[index] = spin(board.tiles[index]);
    }
    board.last = index;
    board.turns++;
    if (flowing(board).size === board.tiles.length) {
      const a = save();
      a.gardens++;
      const perfect = !board.hints && board.turns <= board.par;
      if (perfect) a.perfect++;
      board.prize =
        7 + 3 * (board.size - 3) + (board.hints ? 0 : perfect ? 3 : 1);
      earn("Puzzle", board.prize);
    }
  }

  const spring =
    e(50, 50, 31, 31, "#99ecff", "#225e86", 4) +
    p(
      "M50 23C43 37 28 46 35 60C44 77 69 70 67 52Q66 43 50 23Z",
      "#3a9bf0",
      "#225e86",
      3,
    ) +
    p("M43 47Q39 53 44 57", none, white, 5);
  const flowerHead = (color) =>
    g(
      50,
      50,
      repeat(6, (d) =>
        g(0, 0, e(0, -15, 9, 14, color, "#925166", 2), 1, d * 60),
      ) +
        e(0, 0, 11, 11, gold, "#925166", 2) +
        dot(-3, -3, 3, white),
    );
  const bud =
    p(
      "M50 61Q26 63 26 43Q45 41 50 61Q52 41 74 43Q71 62 50 61Z",
      "#86b848",
      "#457443",
      3,
    ) +
    p(
      "M50 54Q30 49 36 28L47 32L51 22L56 32L65 27Q68 47 50 54Z",
      "#ffc0b9",
      "#a56662",
      3,
    );

  function pipe(mask, active, start, color) {
    const edges = repeat(4, (d) =>
      mask & (1 << d)
        ? "M50 50L" + ["50 0", "100 50", "50 100", "0 50"][d]
        : "",
    );
    const end = (mask & (mask - 1)) === 0;
    const center = start
      ? spring
      : end
        ? active
          ? flowerHead(color)
          : bud
        : "";
    const rim = active ? "#217a91" : "#997251";
    return svg(
      g(10, 16, p("M0 5Q5 -2 9 0M5 7L11 5", none, "#75b977", 3)) +
        dot(83, 80, 3, "#ffffff90") +
        dot(75, 86, 2, "#ffffff90") +
        p(edges, none, rim, 29) +
        p(edges, none, active ? "#5edcfa" : "#e6b881", 21) +
        (active
          ? repeat(4, (d) =>
              mask & (1 << d)
                ? g(50, 50, p("M-4 -40V-30", none, white, 4), 1, d * 90)
                : "",
            )
          : "") +
        center,
    );
  }
  function gardenView() {
    const a = save(),
      b = a.garden;
    const water = flowing(b);
    const petals = [pink, "#fffaf3", "#deabff", "#ffae71"][
      Math.floor(a.gardens / 3) % 4
    ];
    const tiles = b.tiles
      .map((mask, i) => {
        const fixed = i === b.source || mask === 15 || !!b.prize;
        const wet = water.has(i);
        const sides = directions.filter((_, d) => mask & (1 << d)).join(", ");
        const label = `${i === b.source ? "Spring" : wet ? "Watered" : "Dry"} · ${sides}`;
        const cls =
          "ac-pipe" + (wet ? " wet" : "") + (b.last === i ? " touched" : "");
        return control(
          "turn",
          pipe(mask, wet, i === b.source, petals),
          cls,
          i,
          `aria-label="${label}" ${fixed ? "disabled" : ""}`,
        );
      })
      .join("");
    return (
      header("Bloom Links", "Garden " + (a.gardens + (b.prize ? 0 : 1))) +
      `<p>${b.prize ? "Every tile is watered! +" + b.prize + " ★" : "Tap tiles to turn the paths. Connect every tile to the blue spring."}</p>
      <div class="ac-meter" aria-live="polite"><span>${water.size}/${b.tiles.length} watered</span><span>${b.turns} turns · Par ${b.par}</span></div>
      <div class="ac-grid ac-garden" style="--size:${b.size}">${tiles}</div>
      <div class="ac-actions">${control("menu", "‹ Games")}${b.prize ? control("next", "Next garden ›", "ac-primary") : control("hint", "Fix a tile", "ac-primary")}</div>
      <small>${b.prize ? a.gardens + " gardens · " + a.perfect + " at par without hints" : "Finish at par without hints for 3 extra stars."}</small>`
    );
  }

  // Fruit Cascade. A move adds one fruit to a column. Adjacent groups grow
  // into one larger fruit at the landing point, then gravity can start a chain.
  const fruitNames = [
    "",
    "Cherry",
    "Lemon",
    "Blueberry",
    "Peach",
    "Pear",
    "Melon",
    "Pineapple",
  ];
  const face =
    dot(35, 58, 4, ink) +
    dot(65, 58, 4, ink) +
    p("M43 63Q50 72 57 63", none, ink, 3) +
    e(26, 65, 6, 3, "#ff7185", none) +
    e(74, 65, 6, 3, "#ff7185", none);
  const fruitArt = [
    "",
    p("M50 36Q49 12 65 8", none, ink, 5) +
      p("M53 24Q47 2 24 8Q27 27 53 24Z", mint) +
      e(50, 57, 35, 33, "#ff5572") +
      p("M26 47Q27 41 36 38", none, white, 6),
    p(
      "M9 51C1 34 18 35 26 28C40 17 73 20 81 38Q102 51 90 62C84 94 28 97 15 70Q10 61 9 51Z",
      "#ffcf42",
    ) +
      p("M23 44Q27 34 42 33", none, white, 6) +
      dot(76, 46, 2, brown),
    e(50, 56, 38, 37, "#a098ff") +
      g(29, 8, star("#7063ce"), 0.42) +
      p("M23 47L28 41", none, white, 6),
    peach,
    p("M50 29Q48 20 54 9", none, ink, 5) +
      p("M50 19Q68 -1 82 12Q74 28 50 19Z", mint) +
      p(
        "M29 38C32 17 68 17 71 38Q74 47 84 59C105 103 -5 103 16 59Q25 47 29 38Z",
        "#c2eb64",
      ) +
      p("M39 39Q40 34 46 34", none, white, 6),
    e(50, 53, 41, 39, "#68e09b") +
      p("M32 24Q10 53 35 82M68 24Q90 53 65 82M50 18V36", none, "#389a70", 6) +
      e(32, 36, 5, 6, white, none),
    p("M33 38L16 12Q37 14 41 20L50 3L60 20Q75 9 84 13L66 39Z", mint) +
      r(18, 27, 64, 68, "#ffb334", 24) +
      p(
        "M26 45L36 37L47 45L58 37L70 45M28 76L39 84L50 76L61 84L72 76",
        none,
        "#df8023",
        4,
      ),
  ].map((art, i) => (i ? art + face : ""));
  const width = 5,
    cells = width * width;
  function nextFruit(score) {
    return 1 + random(score < 150 ? 3 : score < 600 ? 4 : 5);
  }
  function newRun() {
    return {
      grid: [...Array(15).fill(0), 0, 2, 3, 1, 2, 1, 3, 4, 3, 5],
      current: 1,
      next: 2,
      score: 0,
      swapped: false,
      turns: 0,
    };
  }
  function cluster(grid, start) {
    const group = new Set([start]);
    for (const i of group) {
      for (let d = 0; d < 4; d++) {
        const j = adjacent(i, d, width);
        if (j >= 0 && grid[j] === grid[start]) group.add(j);
      }
    }
    return [...group];
  }
  function settle(grid) {
    for (let x = 0; x < width; x++) {
      let target = cells - width + x;
      for (let i = target; i >= 0; i -= width) {
        if (!grid[i]) continue;
        const value = grid[i];
        grid[i] = 0;
        grid[target] = value;
        target -= width;
      }
    }
  }
  function drop(run, column) {
    if (
      !Number.isInteger(column) ||
      column < 0 ||
      column >= width ||
      run.grid[column]
    )
      return;
    const { grid } = run;
    let at = column;
    while (at + width < cells && !grid[at + width]) at += width;
    grid[at] = run.current;
    run.turns++;
    const before = run.score;
    run.chain = 0;
    // Resolve collisions at the landing point first, then anywhere gravity joined a pair.
    while (true) {
      let group = grid[at] ? cluster(grid, at) : [];
      if (group.length < 2) {
        for (at = cells - 1; at >= 0; at--)
          if (grid[at] && cluster(grid, at).length > 1) break;
        if (at === -1) break;
        group = cluster(grid, at);
      }
      const tier = grid[at];
      run.chain++;
      run.score += 5 * tier * (group.length - 1) * run.chain;
      for (const i of group) grid[i] = 0;
      if (tier < fruitNames.length - 1) grid[at] = tier + 1;
      settle(grid);
      while (at + width < cells && !grid[at]) at += width;
    }
    run.gain = run.score - before;
    run.current = run.next;
    run.next = run.turns === 1 ? 3 : nextFruit(run.score);
    run.swapped = false;
    run.last = column;
    run.over = grid.every(Boolean);
    const a = save();
    a.best = Math.max(a.best, run.score);
    const marks = Math.floor(run.score / 100) - Math.floor(before / 100);
    for (let n = 0; n < marks; n++) earn("Merge", 8);
    if (marks) notify("Fruit Cascade! +" + marks * 8 + " ★");
  }
  function fruitView() {
    const { run, best } = save();
    const { score, current, next, chain, over } = run;
    const columns = repeat(width, (x) => {
      const full = !!run.grid[x];
      const fruit = repeat(width, (y) => {
        const tier = run.grid[x + y * width];
        return `<span>${tier ? svg(fruitArt[tier]) : ""}</span>`;
      });
      return control(
        "drop",
        `<b>${full ? "×" : "↓"}</b>${fruit}`,
        "ac-lane" + (run.last === x ? " touched" : ""),
        x,
        `aria-label="Column ${x + 1}, ${full ? "full" : "drop " + fruitNames[current]}" ${full ? "disabled" : ""}`,
      );
    });
    return (
      header("Fruit Cascade", "Best " + best) +
      `<p>${over ? "Your basket is full! Try another round." : "Tap a column to drop the left fruit. Touching twins merge. Pineapple pairs pop!"}</p>
      <div class="ac-meter" aria-live="polite"><span>${score} pts${run.gain ? " · +" + run.gain : ""}</span>
      ${chain > 1 ? `<strong>×${chain} chain!</strong>` : ""}
      <span>${100 - (score % 100)} to +8 ★</span></div>
      <div class="ac-grid ac-fruit">${columns}</div>
      <div class="ac-actions">${control("menu", "‹ Games")}${
        over
          ? control("replay", "New basket", "ac-primary")
          : control(
              "swap",
              svg(fruitArt[current]) +
                (run.swapped
                  ? "Next"
                  : current === next
                    ? "Twins"
                    : "Swap ↔") +
                svg(fruitArt[next]),
              "ac-swap",
              0,
              run.swapped || current === next ? "disabled" : "",
            )
      }</div>
      <small class="ac-order">Grow ${fruitArt
        .slice(1)
        .map((v) => svg(v))
        .join(" › ")}</small>`
    );
  }

  function header(title, subtitle) {
    return `<div class="ac-title">${title}<span>${subtitle}</span></div>`;
  }
  // Compact game posters. Each scene frames the same artwork used in the game.
  const twinkle = (x, y, k, color = white) =>
    g(
      x,
      y,
      p("M0 -14Q1 -2 11 0Q1 2 0 14Q-1 2 -11 0Q-1 -2 0 -14Z", color, none),
      k,
    );
  const stageArt = {
    cove:
      p("M-242 83H-70Q12 50 78 88T246 81H425V149H-242Z", "#45b4ca", none) +
      repeat(6, (i) => {
        const x = [19, 41, 32, 159, 175, 142][i],
          y = [48, 23, 76, 60, 28, 31][i];
        return (
          e(x, y, 8 - (i % 3), 8 - (i % 3), "#fff3", white, 2.6) +
          dot(x - 2, y - 3, 2, white)
        );
      }),
    sky:
      dot(38, 34, 17, "#ffdc89") +
      p("M13 47L62 22", none, white, 4) +
      p("M120 15L151 32L136 70L180 56", none, "#fff9", 2) +
      [
        [120, 15],
        [151, 32],
        [136, 70],
        [180, 56],
        [45, 83],
        [14, 66],
      ]
        .map(([x, y], i) => twinkle(x, y, 0.5 + (i % 3) * 0.14))
        .join(""),
    stand:
      repeat(32, (i) =>
        g(
          (i - 11) * 20,
          1,
          p("M0 -12H20V13Q10 30 0 13Z", i % 2 ? white : pink, "#f47697", 2),
        ),
      ) +
      twinkle(37, 43, 1.1) +
      twinkle(156, 70, 0.85) +
      twinkle(49, 81, 0.55) +
      twinkle(136, 35, 0.48),
    forest:
      repeat(13, (i) =>
        g(
          i * 51 - 211,
          35 + (i % 3) * 17,
          p("M0 -14L-33 30H-18L-45 66H48L17 32H33Z", "#3c5574", none),
        ),
      ) +
      repeat(8, (i) => {
        const x = [17, 44, 131, 164, 150, 28, 61, 179][i],
          y = [53, 31, 17, 33, 69, 81, 15, 54][i];
        return dot(x, y, 11, "#fff38d44") + dot(x, y, 4, "#fff8aa");
      }),
    hunt:
      '<path d="M-8 26Q70 56 22 67T52 89L124 45Q155 23 163 47T231 77" stroke="#be734c" fill="none" stroke-dasharray="6 8" stroke-width="4"/>' +
      p("M146 21L163 38M163 21L146 38", none, red, 7) +
      twinkle(48, 25, 0.75),
    bloom:
      p("M-242 61H-40Q19 28 77 71T240 41H425V133H-242Z", "#92db8c", none) +
      flower(31, 63, 0.49) +
      flower(153, 77, 0.47) +
      flower(166, 30, 0.29) +
      twinkle(52, 25, 0.68),
    basket: repeat(14, (i) =>
      g(
        (i * 47) % 180,
        8 + ((i * 23) % 86),
        r(-3, -8, 6, 15, [red, white, mint][i % 3], 3, none),
        1,
        i * 72,
      ),
    ),
    pairs: repeat(6, (i) =>
      g(
        [8, 35, 43, 128, 154, 160][i],
        [13, 52, 14, 26, 58, 10][i],
        i % 2 ? star(white) : heart(pink),
        0.28,
        i * 8 - 19,
      ),
    ),
  };
  function menu() {
    const a = save();
    const card = (
      cmd,
      title,
      description,
      color,
      scene,
      illustration = icons[cmd],
    ) => {
      const poster = svg(
        stageArt[scene] + g(53, 4, illustration, 0.86),
        "0 0 190 100",
      );
      return `<button data-act="${cmd}" class="ac-card" style="--tint:${color}">
        <span class="ac-poster" aria-hidden="true">${poster}</span>
        <span>${title}</span><small>${description}</small>
      </button>`;
    };
    const group = (title, link, label) =>
      `<div class="ac-group"><h3>${title}</h3><button data-act="${link}">${label} ›</button></div>`;
    const bloom =
      g(
        50,
        56,
        p("M0 16Q-46 21 -41 -9Q-10 -17 0 16Q4 -13 43 -9Q43 18 0 16Z", mint),
      ) +
      g(3, -8, flowerHead(pink), 0.96) +
      g(44, 53, spring, 0.5);
    const basket =
      g(19, 1, fruitArt[7], 0.62) +
      g(43, 38, fruitArt[1], 0.57) +
      g(0, 25, fruitArt[3], 0.69);
    return (
      '<div class="ac-picker">' +
      group("Wonder Tour", "Tour", "Map") +
      card("Dive", "Pearl Dive", "Swim for pearls", "#7ae3dc", "cove") +
      card("Stars", "Star Lines", "Trace the stars", "#8874cd", "sky") +
      card("Sundae", "Sundae Rush", "Stack scoops", "#ffd9ae", "stand") +
      card("Echo", "Firefly Echo", "Copy the lights", "#6d63b3", "forest") +
      group("Puzzle corner", "Club", "Club") +
      card("Safari", "Treasure Hunt", "Spot hidden items", "#ffe5a3", "hunt") +
      card(
        "arcade:garden:0",
        "Bloom Links",
        a.gardens ? a.gardens + " solved" : "Water flowers",
        "#c7f1bc",
        "bloom",
        bloom,
      ) +
      card(
        "arcade:fruit:0",
        "Fruit Cascade",
        a.best ? "Best " + a.best : "Merge fruit",
        "#ffcb88",
        "basket",
        basket,
      ) +
      card("Pairs", "Pairs", "Match the cards", "#e7d5ff", "pairs") +
      "</div>"
    );
  }
  function render() {
    if (screen === "garden") return gardenView();
    if (screen === "fruit") return fruitView();
    return menu();
  }
  function action(a, cmd, i) {
    const data = save();
    if (a === "Arcade" || cmd === "menu") screen = "menu";
    else if (cmd === "garden" || (cmd === "next" && data.garden?.prize)) {
      screen = "garden";
      if (!data.garden || cmd === "next")
        data.garden = garden(data.gardens + 1);
    } else if (cmd === "fruit" || (cmd === "replay" && data.run?.over)) {
      screen = "fruit";
      if (!data.run || cmd === "replay") data.run = newRun();
    } else if (screen === "garden" && (cmd === "turn" || cmd === "hint")) {
      rotate(data.garden, i, cmd === "hint");
    } else if (screen === "fruit" && !data.run.over) {
      if (cmd === "drop") drop(data.run, i);
      if (
        cmd === "swap" &&
        !data.run.swapped &&
        data.run.current !== data.run.next
      ) {
        const run = data.run;
        [run.next, run.current] = [run.current, run.next];
        run.swapped = true;
      }
    }
    const focused = document.activeElement?.dataset.act;
    paint();
    show("Arcade");
    if (focused && focused.startsWith("arcade:"))
      panel
        .querySelector('[data-act="' + focused + '"]')
        ?.focus({ preventScroll: true });
  }
  return { render, action, icon };
})();
