// Each friend's little mystery unlocks a companion. Goals count earlier play too.
const stories = (() => {
  const pets = [
    "Biscuit",
    "Clover",
    "Toffee",
    "Pip",
    "Comet",
    "Dewdrop",
    "Maple",
  ];
  const books = [
    [
      "The nibbled note",
      [
        "Harvest",
        3,
        "Pick flowers",
        "Garden",
        "Someone left a tiny note in my flower bed. Both corners have been chewed! Can you clear the flowers so we can read it?",
      ],
      [
        "Bouquet",
        2,
        "Make bouquets",
        "Garden",
        "“Two doorways of flowers, please.” A second note under the tulips says the author is too shy to come out.",
      ],
      [
        "Decor",
        5,
        "Decorate a room",
        "Decor",
        "A pair of long ears just poked through the flowers. Let’s make our place feel like home for a new friend.",
      ],
      "Clover hops out with one last note. “Thank you for leaving the door open.”",
    ],
    [
      "A trail of crumbs",
      [
        "Cook",
        3,
        "Make treats",
        "Cook",
        "I heard a sneeze last night. In the morning there was a line of floury paw prints all the way to the kitchen.",
      ],
      [
        "Pairs",
        2,
        "Finish Pairs",
        "Pairs",
        "These prints come in twos. Can you help me match them? I think there’s a visitor hiding in our house.",
      ],
      [
        "Gift",
        4,
        "Give favorite treats",
        "Pals",
        "The trail ends in a pile of picnic blankets. Let’s get everyone together and see who comes out to say hello.",
      ],
      "Toffee tumbles out wagging a tail, the tip still dusted with flour.",
    ],
    [
      "The sky messenger",
      [
        "Catch",
        4,
        "Catch fish",
        "Pier",
        "A little flash of blue dropped a paper boat into the water. Keep an eye out for clues at the pier.",
      ],
      [
        "Puzzle",
        3,
        "Solve Bloom Links",
        "arcade:garden:0",
        "There’s a map inside the boat! The lines remind me of the paths through a flower garden.",
      ],
      [
        "Studio",
        5,
        "Finish style briefs",
        "Studio",
        "The map leads to a nest made of lost buttons. Let’s design a welcome outfit for the messenger.",
      ],
      "Pip lands on your shoulder, drops a shiny button in your hand and sings.",
    ],
    [
      "The runaway star",
      [
        "Stars",
        1,
        "Trace a constellation",
        "Stars",
        "Every night at Star Station, one star slips out of the same constellation. Trace the lines before it gets away again.",
      ],
      [
        "Echo",
        2,
        "Repeat firefly patterns",
        "Echo",
        "The runaway star blinks twice. Down in Lantern Wood, two fireflies blink back. Can you repeat their secret signal?",
      ],
      [
        "Stars",
        4,
        "Trace constellations",
        "Stars",
        "A tiny dragon is holding the star on the tip of its tail! It wants to visit the fireflies. Draw a trail of stars so it can find its way back.",
      ],
      "Comet swoops down to meet the fireflies. That night the constellation twinkles in your window, curled up fast asleep.",
    ],
    [
      "The bubble post",
      [
        "Dive",
        1,
        "Collect six pearls",
        "Dive",
        "A bubble drifts out of Coral Cove. Inside is a drawing of six circles and an arrow. Let’s follow the pearls!",
      ],
      [
        "Design",
        1,
        "Save a new design",
        "Atelier",
        "A pink face peeks out of a shell, then vanishes. An axolotl! Let’s make a picture to send back. A smile would fit perfectly in a bubble.",
      ],
      [
        "Dive",
        3,
        "Finish pearl dives",
        "Dive",
        "Our pen pal sent a portrait of us holding hands. The shell is empty now, but two trails of pearls lead into the reef. Let’s follow them.",
      ],
      "Dewdrop paddles over with a bubble for you. Inside is a drawing of two best friends swimming all the way home.",
    ],
    [
      "The midnight scoop",
      [
        "Sundae",
        2,
        "Serve sundaes",
        "Sundae",
        "Every morning at Candy Fair, one spoon is missing. Let’s open the sundae stand early and keep an eye on the spoons.",
      ],
      [
        "Safari",
        1,
        "Finish a treasure hunt",
        "Safari",
        "A striped tail just whisked past the counter! There’s a little treasure map under the last spoon. Time for a hunt.",
      ],
      [
        "Echo",
        4,
        "Repeat firefly patterns",
        "Echo",
        "In Lantern Wood a red panda is tapping two spoons together. The fireflies flash along. Can you learn the pattern for their first concert?",
      ],
      "Maple bows to the crowd, then hands you a spoon. The next concert is a duet!",
    ],
  ];
  const base = (c, ears) =>
    ears +
    e(12, 46, 51, 33, c) +
    e(-4, 1, 53, 43, c) +
    dot(-24, 0, 5, ink) +
    dot(16, 0, 5, ink) +
    e(-4, 17, 21, 13, white, none) +
    p("M-13 16Q-10 22 -4 15Q2 22 5 16") +
    e(-4, 13, 4, 3, ink) +
    e(-20, 69, 16, 10, white) +
    e(11, 69, 16, 10, white);
  const bunny =
    dot(64, 49, 16, white) +
    base(
      white,
      repeat(2, (i) =>
        g(
          i ? 20 : -26,
          -52,
          e(0, 0, 17, 49, white) + e(0, 0, 8, 39, pink, none),
          1,
          i ? 12 : -12,
        ),
      ),
    ) +
    flower(36, -27, 0.69, pink);
  const pup =
    p("M53 51Q86 45 77 18", none, ink, 21) +
    p("M53 51Q86 45 77 18", none, wood, 13) +
    base(wood, "") +
    repeat(2, (i) =>
      g(i ? 46 : -55, -10, e(0, 0, 15, 33, brown), 1, i ? -24 : 24),
    ) +
    p("M-10 20Q-4 37 2 20", pink, ink, 3) +
    g(-17, 36, heart(), 0.29);
  const bird =
    p("M-18 67L-19 77H-28M12 67L14 77H5", none, brown, 6) +
    p("M36 35L72 30L64 64L25 58Z", blue) +
    e(0, 28, 53, 44, blue) +
    e(-4, 41, 33, 25, white, none) +
    e(-6, -3, 41, 38, blue) +
    p("M-12 -39Q-4 -70 3 -40Q22 -56 14 -35", blue) +
    dot(-24, -4, 5, ink) +
    dot(12, -4, 5, ink) +
    p("M-19 9L-6 21L4 9Z", gold) +
    e(38, 33, 21, 14, lilac);
  const mirrored = (shape) =>
    shape + '<g transform="scale(-1 1)">' + shape + "</g>";
  const eyes = mirrored(
    e(-23, 0, 5, 7, ink) +
      dot(-24, -2, 2, white) +
      e(-34, 11, 7, 4, "#ff8298", none),
  );
  const glow = p(
    "M0 -12Q2 -2 10 0Q2 2 0 12Q-2 2 -10 0Q-2 -2 0 -12",
    white,
    none,
  );
  const dragon =
    p("M24 60Q78 79 78 25", none, ink, 22) +
    p("M24 60Q78 79 78 25", none, lilac, 14) +
    g(61, 2, star(), 0.35) +
    mirrored(
      p("M28 53Q72 67 79 47Q56 43 76 30Q64 25 69 9Q40 14 28 53Z", "#a0cbff"),
    ) +
    e(0, 44, 40, 35, lilac) +
    e(0, 54, 26, 22, "#ffe19f", none) +
    mirrored(
      e(-24, 69, 15, 9, lilac) +
        p("M-39 -18Q-59 -60 -30 -70L-18 -29Z", gold) +
        p("M-42 -10Q-73 -12 -69 -44Q-32 -40 -31 -24Z", lilac),
    ) +
    e(0, -1, 51, 43, lilac) +
    eyes +
    e(0, 17, 20, 12, "#ead3ff", none) +
    dot(-6, 14, 2, ink) +
    dot(6, 14, 2, ink) +
    p("M-6 21Q0 26 6 21", none, ink, 2) +
    g(-15, -38, star(), 0.3) +
    g(0, 55, glow, 0.8);
  const axolotl =
    p("M25 37C80 48 55 -7 91 -11C106 27 88 80 29 69Z", "#ffa6ba") +
    p("M51 55Q82 45 84 18", none, white, 4) +
    e(7, 50, 41, 27, "#ffcfd7") +
    e(0, 58, 20, 12, white, none) +
    mirrored(
      repeat(3, (i) =>
        g(
          -33,
          7,
          p("M0 0Q-16 -3 -43 1", none, ink, 15) +
            p("M0 0Q-16 -3 -43 1", none, red, 9) +
            p("M-23 -6L-28 -13M-32 6L-39 11", none, red, 5),
          1,
          i * 39 - 36,
        ),
      ),
    ) +
    e(0, 5, 57, 40, "#ffcfd7") +
    eyes +
    p("M-10 13Q0 25 10 13", none, ink, 3) +
    mirrored(g(-29, 60, e(0, 0, 12, 18, "#ffb5c8"), 1, 23)) +
    g(26, -41, e(0, 0, 10, 10, "#d5f5ff", ink, 3) + dot(-3, -3, 4, white)) +
    dot(39, -56, 5, "#7bebf7");
  const russet = "#ec754a",
    cocoa = "#86494b";
  const panda =
    p("M33 50Q98 38 65 -20", none, ink, 42) +
    p("M33 50Q98 38 65 -20", none, russet, 34) +
    p("M57 0L83 -11M60 23L90 22M45 35L61 57", none, cocoa, 10) +
    e(8, 45, 44, 32, cocoa) +
    mirrored(
      e(-21, 68, 15, 10, cocoa) +
        p("M-48 -18Q-64 -76 -17 -37Z", white) +
        p("M-44 -25L-47 -43L-31 -35Z", cocoa, none),
    ) +
    e(0, -1, 54, 45, russet) +
    mirrored(
      p("M-51 -4Q-38 10 -30 0Q-21 22 0 12V41Q-44 40 -51 -4", white, none) +
        p("M-30 0L-32 27L-18 4Z", cocoa, none) +
        e(-23, -15, 9, 4, white, none),
    ) +
    eyes +
    e(0, 13, 17, 11, white, none) +
    e(0, 9, 5, 3, ink) +
    p("M-9 15Q-3 21 0 15Q4 21 9 15", none, ink, 2.4) +
    g(-14, 43, heart(mint), 0.28) +
    flower(40, -36, 0.42);
  const art = [cat(), bunny, pup, bird, dragon, axolotl, panda];
  function state() {
    const data = (s.stories ??= { page: [], pet: 0 });
    // Keep chapter numbers and companion IDs stable for existing saves.
    while (data.page.length < books.length) data.page.push(0);
    return data;
  }
  const current = () => pets[state().pet];
  const portrait = (i) => svg(art[i], "-95 -108 200 200");
  const petArt = () => art[state().pet];
  const icon = g(49, 57, bunny, 0.52);
  let active = 0;
  function list() {
    return button(
      "Stories",
      "Pet stories · " +
        (1 + state().page.filter((v) => v === 3).length) +
        "/" +
        pets.length,
      false,
      true,
    );
  }
  function render() {
    const { pet, page } = state(),
      n = page[active];
    const book = books[active],
      done = n === 3;
    let stage;
    if (done)
      stage =
        "<p>" +
        book[4] +
        "</p>" +
        button(
          "story:pet:" + (active + 1),
          "Bring " + pets[active + 1] + " home",
          true,
          true,
        );
    else {
      const [activity, goal, task, path, text] = book[n + 1];
      const count = club.fresh().total[activity] || 0;
      stage =
        "<p>" +
        text +
        "</p>" +
        button(
          count >= goal ? "story:next" : path,
          count >= goal
            ? n === 2
              ? "Meet " + pets[active + 1]
              : "Read next chapter"
            : task + " · " + count + "/" + goal,
          true,
          true,
        );
    }
    return (
      friends
        .map((f, i) =>
          button(
            "story:open:" + i,
            svg(avatar(...f), "-127 -177 254 373") +
              names[i] +
              (page[i] === 3 ? " ✓" : ""),
            i === active,
          ),
        )
        .join("") +
      '<h3 class="story-tour">Wonder Tour</h3>' +
      ["Star Station", "Coral Cove", "Lantern Wood"]
        .map((place, j) => {
          const index = j + 3;
          return button(
            "story:open:" + index,
            portrait(index + 1) +
              pets[index + 1] +
              (page[index] === 3 ? " ✓" : "") +
              "<small>" +
              place +
              "</small>",
            active === index,
          );
        })
        .join("") +
      '<div class="chapter wide"><small>' +
      (done ? "THE END" : "CHAPTER " + (n + 1) + " OF 3") +
      "</small><h3>" +
      book[0] +
      "</h3>" +
      stage +
      "</div>" +
      '<h3>Companions</h3><div class="wide companions">' +
      pets
        .map((v, i) =>
          i === 0 || page[i - 1] === 3
            ? button("story:pet:" + i, portrait(i) + v, pet === i)
            : "<div><strong>?</strong><small>" +
              (i <= friends.length ? names[i - 1] : pets[i]) +
              "</small></div>",
        )
        .join("") +
      "</div>" +
      "<p>Finish a story to bring a companion home. Earlier activities count too.</p>" +
      button("Pals", "Back to Pals", false, true)
    );
  }
  function action(a, k, i) {
    const data = state();
    if (a === "Stories" && s.pal >= 0) active = s.pal;
    if (k === "open") active = i;
    if (k === "next" && data.page[active] < 3) {
      const [key, goal] = books[active][data.page[active] + 1];
      if ((club.fresh().total[key] || 0) >= goal) {
        data.page[active]++;
        s.stars += 15;
        paint();
        notify("Chapter complete! +15 ★");
      }
    }
    if (k === "pet" && (i === 0 || data.page[i - 1] === 3)) {
      data.pet = i;
      modal.close();
      paint();
      world.scrollLeft =
        (1100 * $("#stage").clientWidth) / 1440 - world.clientWidth / 2;
      notify("Hello, " + pets[i] + "!");
      return;
    }
    show("Stories");
    modal.scrollTop = 0;
  }
  return { render, action, list, icon, current, petArt };
})();
