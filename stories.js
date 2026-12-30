// Each friend's little mystery unlocks a companion. Goals count earlier play too.
const stories = (() => {
  const pets = ["Biscuit", "Clover", "Toffee", "Pip"];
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
  const art = [cat(), bunny, pup, bird];
  const state = () => (s.stories ??= { page: [0, 0, 0], pet: 0 });
  const current = () => pets[state().pet];
  const portrait = (i) => svg(art[i], "-90 -108 187 200");
  const petArt = () => art[state().pet];
  const icon = g(49, 57, bunny, 0.52);
  let active = 0;
  function list() {
    return button(
      "Stories",
      "Pet stories · " +
        (1 + state().page.filter((v) => v === 3).length) +
        "/4",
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
              names[i - 1] +
              "</small></div>",
        )
        .join("") +
      "</div>" +
      "<p>Finish a friend’s story to meet a new pet. Activities you’ve already done count.</p>" +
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
