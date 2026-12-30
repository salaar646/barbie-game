const studio = (() => {
  const fields = ["shirt", "skirt", "hat", "style", "print", "specs"];
  const labels = ["Top", "Skirt", "Accessory", "Hair", "Print", "Glasses"];
  const options = [
    ["Rose", "Mint", "Sun", "Sky", "Lilac", "Berry"],
    ["Lilac", "Ocean", "Mint", "Rose", "Peach", "Berry"],
    ["Daisy", "Star", "Beanie"],
    ["Waves", "Buns", "Bob"],
    ["Heart", "Star", "Flower", "Peach", "Cat", "Rainbow"],
    ["None", "Round", "Sun", "Blush", "Cloud", "Gold"],
  ];
  const theme = [
    "Boardwalk brunch",
    "Moonlight picnic",
    "Petal parade",
    "Cat café",
    "Pool party",
    "Retro disco",
    "Sunset festival",
    "Library date",
  ];
  const state = () => (s.studio ??= { round: 0, slots: [] });
  const copy = () => Object.fromEntries(fields.map((k) => [k, s[k]]));
  const glasses = (i) =>
    !i
      ? ""
      : repeat(2, (j) =>
          e(
            j ? 34 : -34,
            -31,
            25,
            22,
            i === 2 ? "#3e284cee" : "#fff2",
            [none, ink, ink, pink, white, gold][i],
            6,
          ),
        ) +
        p("M-9 -34Q0 -41 9 -34M-60 -36L-74 -41M60 -36L74 -41", none, ink, 4);
  const motif = (i) =>
    [
      heart(white),
      star(),
      flower(50, 50, 1.5),
      peach,
      g(39, 40, cat(), 0.56),
      repeat(4, (j) =>
        p(
          "M" +
            (8 + 10 * j) +
            " 69a" +
            (42 - j * 10) +
            " " +
            (42 - j * 10) +
            " 0 0 1 " +
            (84 - 20 * j) +
            " 0",
          none,
          [white, gold, mint, lilac][j],
          10,
        ),
      ),
    ][i];
  function draw(o = s) {
    const gear = o === s ? (s.tour?.wear ?? -1) : (o.gear ?? -1);
    const pixels = o === s ? s.atelier?.badge : o.pixels;
    return (
      tour.behind(gear) +
      avatar(
        skins[s.skin],
        hairs[s.hair],
        tops[o.shirt],
        skirts[o.skirt],
        o.style,
        o.hat,
        (pixels && atelier.badge(pixels)) || motif(o.print),
        o.pose ?? 0,
      ) +
      glasses(o.specs) +
      tour.dress(gear)
    );
  }
  function extras() {
    return (
      choices("print", "Print", [0, 1, 2, 3, 4, 5], options[4], (i) =>
        svg(motif(i)),
      ) +
      choices("specs", "Glasses", [0, 1, 2, 3, 4, 5], options[5], (i) =>
        svg(glasses(i), "-85 -64 170 68"),
      )
    );
  }
  function wardrobe() {
    return (
      "<h3>Saved outfits</h3>" +
      repeat(3, (i) => {
        const look = state().slots[i];
        return (
          '<div class="outfit">' +
          (look
            ? button(
                "studio:wear:" + i,
                svg(
                  draw(look),
                  tour.behind(look.gear ?? -1)
                    ? "-165 -190 330 390"
                    : "-125 -180 250 380",
                ) + "Wear",
              )
            : "<span>Slot " + (i + 1) + "</span>") +
          button("studio:save:" + i, look ? "Replace" : "Save") +
          "</div>"
        );
      })
    );
  }
  let draft,
    note = "";
  function requirements() {
    const n = state().round;
    let seed = (n + 1) * 9377;
    function roll(m) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor((seed / 4294967296) * m);
    }
    // Three targets at first, eventually five. Only free pieces are required.
    const order = [0, 1, 2, 3, 4, 5],
      required = {};
    for (let t = 0; t < Math.min(5, 3 + Math.floor(n / 4)); t++)
      required[order.splice(roll(order.length), 1)[0]] = roll(3);
    return required;
  }
  function render() {
    const n = state().round;
    draft ??= copy();
    const brief = requirements();
    return (
      '<div class="runway wide">' +
      svg(draw(draft), "-140 -190 280 398") +
      "<div><small>LOOK " +
      (n + 1) +
      "</small><b>" +
      theme[n % theme.length] +
      "</b>" +
      Object.keys(brief)
        .map(
          (t) =>
            '<small class="' +
            (draft[fields[t]] === brief[t] ? "met" : "") +
            '">' +
            (draft[fields[t]] === brief[t] ? "✓ " : "○ ") +
            labels[t] +
            " · " +
            options[t][brief[t]] +
            "</small>",
        )
        .join("") +
      "</div></div>" +
      (note ? '<p class="feedback">' + note + "</p>" : "") +
      fields
        .map((field, t) =>
          button(
            "studio:cycle:" + t,
            labels[t] + "<small>" + options[t][draft[field]] + " ›</small>",
            draft[field] === brief[t],
          ),
        )
        .join("") +
      button("studio:enter", "Wear & submit", true, true) +
      "<p>Tap a category to cycle pieces. Match the brief and earn stars. The rest is up to you!</p>" +
      button("Club", "Back to Club", false, true)
    );
  }
  function action(a, k, i) {
    if (k === "save") {
      state().slots[i] = {
        ...copy(),
        pose: s.pose ?? 0,
        gear: s.tour?.wear ?? -1,
        pixels: s.atelier?.badge,
      };
      paint();
      show("Style");
      notify("Outfit saved");
      return;
    }
    if (k === "wear") {
      const { gear, pixels, ...outfit } = state().slots[i];
      atelier.restoreBadge(pixels);
      tour.equip(gear ?? -1);
      Object.assign(s, { pose: 0 }, outfit);
      complete("Style");
      show("Style");
      return;
    }
    if (a === "Studio") {
      draft = copy();
      note = "";
    }
    if (k === "cycle") {
      // Keep the tapped control under the finger, even if feedback disappears.
      const controlY = () =>
        panel
          .querySelector('[data-act="studio:cycle:' + i + '"]')
          .getBoundingClientRect().top;
      const previousY = controlY();
      const key = fields[i];
      let next = draft[key];
      do {
        next = (next + 1) % options[i].length;
      } while (next > 2 && !s.owned.includes(key + next));
      draft[key] = next;
      note = "";
      show("Studio");
      modal.scrollTop += controlY() - previousY;
      return;
    }
    if (k === "enter") {
      const brief = requirements();
      const remaining = Object.keys(brief).filter(
        (t) => draft[fields[t]] !== brief[t],
      );
      if (remaining.length) {
        note = "Still to match · " + remaining.map((t) => labels[t]).join(", ");
      } else {
        atelier.clearBadge();
        Object.assign(s, draft);
        state().round++;
        const reward = 4 * Object.keys(brief).length;
        earn("Studio", reward);
        complete("Style");
        note = "Look complete! +" + reward + " ★ · Next brief";
      }
    }
    show("Studio");
    modal.scrollTop = 0;
  }
  return {
    draw,
    render,
    action,
    wardrobe,
    extras,
    icon: g(5, 14, icons.Style, 0.85) + g(47, 4, star(), 0.47),
  };
})();
