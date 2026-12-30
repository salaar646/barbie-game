// The same twelve-by-twelve image drives the editor, shirt, wall and PNG.
const atelier = (() => {
  const side = 12,
    count = side * side,
    blank = ".".repeat(count);
  const inks = [
    ink,
    "#ffffff",
    "#ed4265",
    "#ff99be",
    "#ff975b",
    "#ffda5d",
    "#88e1c3",
    "#28997b",
    "#93dcff",
    "#4487d9",
    "#c8a2ff",
    "#9350b9",
  ];
  const labels = [
    "Plum",
    "White",
    "Berry",
    "Rose",
    "Peach",
    "Sunshine",
    "Mint",
    "Jade",
    "Sky",
    "Ocean",
    "Lilac",
    "Orchid",
  ];
  const letter = (i) => i.toString(16);
  const color = (c) => inks[parseInt(c, 16)] || "";
  const patterns = [
    [
      "Strawberry",
      [
        "....77......",
        "..77.77.77..",
        "...776677...",
        "..26777762..",
        ".2313222322.",
        ".2132222212.",
        ".2320220322.",
        "..23322332..",
        "..22311322..",
        "...223322...",
        "....2222....",
        "............",
      ],
    ],
    [
      "Kitten",
      [
        "............",
        ".44......44.",
        ".434....434.",
        ".4334444334.",
        ".4444544444.",
        ".4404444044.",
        ".4404114044.",
        ".4331001334.",
        "..44111144..",
        "...444444...",
        "....3223....",
        "............",
      ],
    ],
    [
      "Tulip",
      [
        "............",
        "..33.33.33..",
        "..33333333..",
        "..23333332..",
        "...223322...",
        "....2222....",
        ".....77.....",
        "..66.77.66..",
        "..76677667..",
        "...777777...",
        ".....77.....",
        "............",
      ],
    ],
    [
      "Heart",
      [
        "............",
        "..222..222..",
        ".2333223332.",
        ".2313333332.",
        ".2333333332.",
        ".2333333332.",
        "..23333332..",
        "...233332...",
        "....2332....",
        ".....22.....",
        "............",
        "............",
      ],
    ],
  ].map(([name, rows]) => [name, rows.join("")]);
  const tiles = [
    [
      "Gingham",
      (x, y) =>
        (x % 4 < 2) + (y % 4 < 2) === 2
          ? "b"
          : x % 4 < 2 || y % 4 < 2
            ? "a"
            : "1",
    ],
    [
      "Sprinkles",
      (x, y) => ((x + 2 * y) % 4 === 0 ? "2345"[(x + y) % 4] : "."),
    ],
    [
      "Harlequin",
      (x, y) =>
        Math.abs((x % 6) - 2.5) + Math.abs((y % 6) - 2.5) <= 2 ? "6" : "7",
    ],
    ["Candy stripes", (x, y) => "22311"[(x + y) % 5]],
  ].map(([name, f]) => [
    name,
    repeat(count, (n) => f(n % side, Math.floor(n / side))),
  ]);
  const templates = patterns.concat(tiles);
  const state = () =>
    (s.atelier ??= { draft: patterns[0][1], slots: [], frames: {}, paid: [] });
  const icon =
    p(
      "M50 6C-5 6 -10 86 38 90Q54 92 53 76Q52 62 69 65C109 73 103 6 50 6Z",
      white,
    ) +
    e(32, 62, 8, 10, wood) +
    dot(23, 38, 8, pink) +
    dot(43, 23, 8, gold) +
    dot(65, 26, 8, mint) +
    dot(81, 43, 8, lilac) +
    g(
      72,
      68,
      p("M-5 -7L-3 -34Q0 -44 4 -34L6 -6Z", wood) +
        p("M-6 -7Q-19 7 0 25Q18 8 6 -7Z", pink) +
        r(-7, -9, 14, 9, mint, 2),
      1,
      32,
    );
  const glyph = {
    Pencil: g(
      51,
      49,
      r(-13, -39, 26, 58, gold, 5) +
        r(-13, -43, 26, 17, pink, 5) +
        p("M-13 18L0 44L13 18Z", white) +
        p("M-5 34L0 44L5 34Z", ink),
      1,
      40,
    ),
    Fill:
      p("M15 52L48 19L80 51L48 84Z", blue) +
      p("M35 44L20 29Q12 16 22 12Q30 9 44 24", none, ink, 6) +
      p("M81 65Q61 89 81 91Q101 89 81 65", mint),
    Erase: g(
      50,
      50,
      r(-21, -39, 42, 78, pink, 9) + r(-21, -10, 42, 38, white, 3),
      1,
      42,
    ),
    Mirror:
      p("M35 20V80L8 64V36Z", pink) +
      p("M65 20V80L92 64V36Z", mint) +
      p("M50 10V90", none, ink, 7),
    Undo: p(
      "M14 39H57Q92 39 82 70Q76 83 54 83M34 17L12 39L34 61",
      none,
      ink,
      11,
    ),
    Clear:
      r(25, 27, 50, 62, white, 9) +
      r(15, 19, 70, 15, pink, 6) +
      p("M40 18V10H60V18M42 49V73M58 49V73", none, ink, 6),

    Export: p("M50 12V60M28 40L50 62L72 40M12 60V86H88V60", none, ink, 10),
  };
  glyph.Redo =
    '<g transform="translate(100 0) scale(-1 1)">' + glyph.Undo + "</g>";
  const picture = (pixels) => {
    if (!pixels) return "";
    const paths = inks.map(() => "");
    for (let n = 0; n < count; n++) {
      const code = parseInt(pixels[n], 16);
      if (inks[code])
        paths[code] +=
          "M" + (n % side) + " " + Math.floor(n / side) + "h1v1h-1Z";
    }
    return (
      '<g shape-rendering="crispEdges" transform="scale(' +
      100 / side +
      ')">' +
      paths.map((d, i) => (d ? p(d, inks[i], none) : "")).join("") +
      "</g>"
    );
  };
  const badge = (pixels = s.atelier?.badge) => picture(pixels);
  function restoreBadge(pixels) {
    if (pixels) state().badge = pixels;
    else clearBadge();
  }
  function clearBadge() {
    if (s.atelier) delete s.atelier.badge;
  }
  function frame(room) {
    const pixels = s.atelier?.frames[room];
    if (!pixels) return "";
    return (
      '<g data-act="Atelier">' +
      g(
        234,
        251,
        (room >= 2
          ? p("M-60 -64L0 -115L60 -64", none, ink, 5) + dot(0, -115, 6, ink)
          : "") +
          r(-70, -73, 140, 146, wood, 10) +
          r(-61, -62, 122, 124, white, 7) +
          g(-56, -56, picture(pixels), 1.12) +
          flower(-61, 58, 0.46, pink),
        1,
        room === 0 ? -6 : 0,
      ) +
      "</g>"
    );
  }

  // History is per stroke, never per pixel. Gallery entries, clothing and frames are snapshots.
  const undo = [],
    redo = [];
  let tab = 0,
    tool = 0,
    swatch = 9,
    mirror = false,
    selected = -1,
    cursor = 0,
    stroke = null;
  const tools = ["Pencil", "Fill", "Erase"];
  const act = (command, label, pressed, attr = "") =>
    '<button data-act="atelier:' +
    command +
    '" ' +
    (pressed == null ? "" : 'aria-pressed="' + pressed + '" ') +
    attr +
    ">" +
    label +
    "</button>";
  const control = (command, name, pressed, attr = "") =>
    act(command, svg(glyph[name]) + name, pressed, attr);
  function outputs() {
    const art = state(),
      worn = art.badge === art.draft,
      hung = art.frames[s.room] === art.draft;
    const design = picture(art.draft);
    const shirt =
      p(
        "M34 14L13 24L3 47L22 57L29 46L24 87Q50 95 76 87L71 46L78 57L97 47L87 24L66 14Q50 39 34 14Z",
        tops[s.shirt],
      ) + g(29, 37, design, 0.42);
    const framed =
      p("M19 31L50 5L81 31") +
      r(13, 24, 74, 73, wood, 8) +
      r(22, 32, 56, 56, white, 4) +
      g(23, 33, design, 0.54);
    return (
      act("wear", svg(shirt) + (worn ? "Take off" : "Wear"), worn) +
      act("hang", svg(framed) + (hung ? "Unhang" : "Hang"), hung) +
      control("export", "Export")
    );
  }
  function board() {
    const pixels = state().draft;
    return (
      '<div class="at-grid" tabindex="0" role="grid" aria-label="Draw with arrow keys and Space. Delete erases." aria-activedescendant="at-cell-' +
      cursor +
      '" data-mirror="' +
      mirror +
      '">' +
      repeat(
        side,
        (y) =>
          '<div role="row">' +
          repeat(side, (x) => {
            const n = y * side + x;
            return (
              '<div role="gridcell" id="at-cell-' +
              n +
              '" aria-label="' +
              (labels[parseInt(pixels[n], 16)] || "Empty") +
              '" style="background-color:' +
              color(pixels[n]) +
              '"' +
              (cursor === n ? ' class="at-cursor"' : "") +
              "></div>"
            );
          }) +
          "</div>",
      ) +
      "</div>"
    );
  }
  const row = (content, cls = "") =>
    '<div class="at-row ' + cls + '">' + content + "</div>";
  function paintTray() {
    return (
      row(
        tools.map((name, i) => control("tool:" + i, name, tool === i)).join(""),
        "at-tools",
      ) +
      '<div class="at-inks">' +
      inks
        .map((c, i) =>
          act(
            "color:" + i,
            "",
            swatch === i && tool !== 2,
            'aria-label="' + labels[i] + '" style="--at-ink:' + c + '"',
          ),
        )
        .join("") +
      "</div>" +
      '<div class="at-help">' +
      (tool === 1
        ? "Tap a patch to flood it with color."
        : tool === 2
          ? "Drag to erase. Pick a color to draw again."
          : "Drag to paint. Mirror draws both sides.") +
      "</div>"
    );
  }
  function templateTray() {
    return (
      '<div class="at-samples">' +
      templates
        .map(([name, pixels], i) =>
          act(
            "template:" + i,
            svg(picture(pixels)),
            null,
            'aria-label="' + name + '" title="' + name + '"',
          ),
        )
        .join("") +
      '</div><div class="at-help">Tap to start with a design. Undo brings yours back.</div>'
    );
  }
  function galleryTray() {
    const art = state(),
      pixels = art.slots[selected];
    if (pixels) {
      return (
        '<div class="at-detail">' +
        svg(picture(pixels)) +
        "<strong>Slot " +
        (selected + 1) +
        "</strong></div>" +
        row(
          act("load", "Open") +
            act("replace", "Replace") +
            act("cancel", "Cancel"),
        ) +
        '<div class="at-help">Replace saves the canvas over this slot.</div>'
      );
    }
    return (
      '<div class="at-samples at-slots">' +
      repeat(6, (i) =>
        act(
          "slot:" + i,
          art.slots[i] ? svg(picture(art.slots[i])) : "+ Save",
          null,
          'aria-label="' +
            (art.slots[i] ? "Open" : "Save in") +
            " slot " +
            (i + 1) +
            '"',
        ),
      ) +
      "</div>" +
      '<div class="at-help">Save a new design with 2 colors and 8 pixels to earn 6 ★ up to 3 times a day.</div>'
    );
  }
  function render() {
    return (
      '<div class="at-easel"><div class="at-mat">' +
      board() +
      "</div>" +
      row(
        control("undo", "Undo", null, undo.length ? "" : "disabled") +
          control("redo", "Redo", null, redo.length ? "" : "disabled") +
          control("mirror", "Mirror", mirror) +
          control("clear", "Clear"),
        "at-history",
      ) +
      "</div>" +
      '<div class="at-desk">' +
      row(
        ["Paint", "Patterns", "Gallery"]
          .map((name, i) => act("tab:" + i, name, tab === i))
          .join(""),
        "at-tabs",
      ) +
      '<div class="at-tray">' +
      [paintTray, templateTray, galleryTray][tab]() +
      "</div>" +
      row(outputs(), "at-output") +
      '<button class="at-club" data-act="Club">‹ Back to Club</button></div>'
    );
  }

  function change(next) {
    const art = state();
    if (next === art.draft) return;
    undo.push(art.draft);
    if (undo.length > 48) undo.shift();
    redo.length = 0;
    art.draft = next;
    paint();
  }
  function travel(from, to) {
    if (!from.length) return;
    const art = state();
    to.push(art.draft);
    art.draft = from.pop();
    paint();
  }
  function save(i) {
    const art = state(),
      pixels = art.draft;
    if (pixels === blank) return notify("Paint a few pixels first!");
    art.slots[i] = pixels;
    selected = -1;
    const today = club.days().day;
    if (art.day !== today) {
      art.day = today;
      art.prizes = 0;
    }
    const filled = pixels.replaceAll(".", "");
    const changed = (old) => {
      let diff = 0;
      for (let j = 0; j < count; j++)
        if (old[j] !== pixels[j] && ++diff >= 4) return true;
      return false;
    };
    const enough = filled.length >= 8 && new Set(filled).size >= 2;
    const original =
      templates.every(([, t]) => changed(t)) && art.paid.every(changed);
    const won = art.prizes < 3 && enough && original;
    if (won) {
      art.paid.push(pixels);
      if (art.paid.length > 90) art.paid.shift();
      art.prizes++;
      earn("Design", 6);
    }
    paint();
    const note = won
      ? " · +6 ★"
      : art.prizes >= 3
        ? ""
        : !enough
          ? " · Try 8 pixels and 2 colors"
          : " · Change 4 pixels for a new design";
    notify("Saved in slot " + (i + 1) + note);
  }
  function exportArt(pixels) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = side * 80;
    const ctx = canvas.getContext("2d");
    for (let n = 0; n < count; n++) {
      if (!color(pixels[n])) continue;
      ctx.fillStyle = color(pixels[n]);
      ctx.fillRect((n % side) * 80, Math.floor(n / side) * 80, 80, 80);
    }
    const link = document.createElement("a");
    link.href = canvas.toDataURL();
    link.download = "peachy-pixel-art.png";
    if (window.PeachyAndroid?.savePhoto)
      window.PeachyAndroid.savePhoto(link.href);
    else link.click();
  }
  function action(a, k, i) {
    if (stroke) return;
    const art = state(),
      pixels = art.draft;
    if (a === "Atelier") {
      tab = 0;
      selected = -1;
    }
    if (k === "tab") {
      tab = i;
      selected = -1;
    }
    if (k === "tool") tool = i;
    if (k === "color") {
      swatch = i;
      if (tool === 2) tool = 0;
    }
    if (k === "undo") travel(undo, redo);
    if (k === "redo") travel(redo, undo);
    if (k === "mirror") mirror = !mirror;
    if (k === "clear") {
      change(blank);
      tab = 0;
      selected = -1;
    }
    if (k === "template") {
      change(templates[i][1]);
      tab = 0;
      tool = 0;
    }
    if (k === "slot") {
      if (art.slots[i]) selected = i;
      else save(i);
    }
    if (k === "load") {
      change(art.slots[selected]);
      selected = -1;
      tab = 0;
    }
    if (k === "replace") save(selected);
    if (k === "cancel") selected = -1;
    if (k === "wear" || k === "hang" || k === "export") {
      if (k === "wear" && art.badge === pixels) {
        clearBadge();
        paint();
        notify("Shirt print removed");
      } else if (k === "hang" && art.frames[s.room] === pixels) {
        delete art.frames[s.room];
        paint();
        notify("Frame removed");
      } else if (pixels === blank) return notify("Paint a few pixels first!");
      else if (k === "export") return exportArt(pixels);
      else if (k === "wear") {
        art.badge = pixels;
        complete("Style");
        center();
        notify("Wearing your design!");
      } else {
        art.frames[s.room] = pixels;
        complete("Decor");
        world.scrollLeft =
          (234 * $("#stage").clientWidth) / 1440 - world.clientWidth / 2;
        notify("Framed in " + rooms[s.room] + "!");
      }
    }
    show("Atelier");
  }
  // The scratch buffer is committed on pointer-up. Cancelled gestures leave no partial art.
  function dab(grid, pixels, n, code) {
    if (pixels[n] === code) return;
    pixels[n] = code;
    const cell = grid.children[Math.floor(n / side)].children[n % side];
    cell.style.backgroundColor = color(code);
    cell.setAttribute("aria-label", labels[parseInt(code, 16)] || "Empty");
  }
  function mark(grid, pixels, n, erase = false) {
    const code = erase || tool === 2 ? "." : letter(swatch);
    function draw(start) {
      if (tool !== 1 || erase) return dab(grid, pixels, start, code);
      const match = pixels[start];
      if (match === code) return;
      const queue = [start];
      while (queue.length) {
        const k = queue.pop();
        if (pixels[k] !== match) continue;
        dab(grid, pixels, k, code);
        if (k % side) queue.push(k - 1);
        if (k % side !== side - 1) queue.push(k + 1);
        queue.push(k - side, k + side);
      }
    }
    draw(n);
    if (mirror) draw(n + side - 1 - 2 * (n % side));
  }
  function drawTo(ev) {
    const { grid, pixels } = stroke;
    const rect = grid.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.floor((side * (ev.clientX - rect.x)) / rect.width),
      y = Math.floor((side * (ev.clientY - rect.y)) / rect.height);
    if (x < 0 || y < 0 || x >= side || y >= side) {
      stroke.last = null;
      return;
    }
    const [px, py] = stroke.last || [x, y];
    const distance = Math.max(1, Math.abs(x - px), Math.abs(y - py));
    for (let j = 1; j <= distance; j++) {
      mark(
        grid,
        pixels,
        Math.round(px + ((x - px) * j) / distance) +
          side * Math.round(py + ((y - py) * j) / distance),
      );
    }
    stroke.last = [x, y];
  }
  function updateHistory() {
    panel.querySelector(".at-output").innerHTML = outputs();
    panel.querySelector('[data-act="atelier:undo"]').disabled = !undo.length;
    panel.querySelector('[data-act="atelier:redo"]').disabled = !redo.length;
  }
  document.addEventListener("pointerdown", (ev) => {
    const grid = ev.target.closest?.(".at-grid");
    if (!grid || stroke || ev.button !== 0 || !ev.isPrimary) return;
    ev.preventDefault();
    grid.setPointerCapture(ev.pointerId);
    stroke = { grid, id: ev.pointerId, pixels: state().draft.split("") };
    drawTo(ev);
  });
  document.addEventListener("pointermove", (ev) => {
    if (stroke?.id === ev.pointerId && tool !== 1) drawTo(ev);
  });
  function release(ev) {
    if (stroke?.id !== ev.pointerId) return;
    const { pixels, grid } = stroke;
    if (ev.type === "pointerup" && grid.isConnected && modal.open) {
      if (tool !== 1) drawTo(ev);
      change(pixels.join(""));
      updateHistory();
    } else if (grid.isConnected) {
      grid.outerHTML = board();
    }
    stroke = null;
  }
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
    document.addEventListener(type, release);
  document.addEventListener("keydown", (ev) => {
    if (stroke || !modal.open || view !== "Atelier") return;
    if (
      (ev.metaKey || ev.ctrlKey) &&
      ["z", "y"].includes(ev.key.toLowerCase())
    ) {
      ev.preventDefault();
      const focused = ev.target.matches(".at-grid");
      action("atelier", ev.shiftKey || ev.key === "y" ? "redo" : "undo");
      if (focused)
        panel.querySelector(".at-grid").focus({ preventScroll: true });
      return;
    }
    if (!ev.target.matches(".at-grid")) return;
    const grid = ev.target,
      x = cursor % side;
    if (ev.key === "ArrowRight") cursor += x < side - 1 ? 1 : 0;
    else if (ev.key === "ArrowLeft") cursor -= x ? 1 : 0;
    else if (ev.key === "ArrowUp") cursor = Math.max(x, cursor - side);
    else if (ev.key === "ArrowDown")
      cursor = Math.min(count - side + x, cursor + side);
    else if ([" ", "Enter", "Backspace", "Delete"].includes(ev.key)) {
      const pixels = state().draft.split("");
      mark(grid, pixels, cursor, ev.key === "Backspace" || ev.key === "Delete");
      change(pixels.join(""));
      updateHistory();
    } else return;
    ev.preventDefault();
    grid.querySelector(".at-cursor").classList.remove("at-cursor");
    grid.setAttribute("aria-activedescendant", "at-cell-" + cursor);
    document.getElementById("at-cell-" + cursor).classList.add("at-cursor");
  });
  return { icon, render, action, badge, clearBadge, restoreBadge, frame };
})();
