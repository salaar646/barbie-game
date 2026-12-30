const $ = (q) => document.querySelector(q),
  world = $("#world"),
  modal = $("dialog"),
  panel = $("section");
const rooms = ["Lounge", "Kitchen", "Rooftop", "Garden", "Pier"],
  names = ["Lumi", "Rio", "Nori"];
const skins = ["#ffcca8", "#bb7150", "#804337"],
  hairs = ["#653747", "#ed9757", "#7951a2"],
  tops = [pink, mint, gold, blue, lilac, red],
  skirts = [lilac, "#5988c8", mint, pink, wood, red];
const friends = [
  [skins[1], hairs[0], gold, mint, 1, 2],
  [skins[0], hairs[1], mint, "#557fba", 2, 1],
  [skins[2], hairs[2], blue, pink, 0, 0],
];
const tasks = {
  Pet: "Pet your companion",
  Style: "Change your look",
  Decor: "Redecorate",
  Cook: "Make a treat",
  Pals: "Invite a pal",
  Visit: "Visit another room",
  Talk: "Chat with a pal",
  Move: "Move your character",
};
const recipes = ["Peach tart", "Berry pop", "Star cake"],
  steps = [
    ["Peach", "Style", "Star"],
    ["Pals", "Peach", "Style"],
    ["Star", "Pals", "Peach"],
  ];
icons.Pairs =
  g(13, 9, r(0, 0, 54, 74, pink, 9), 1, -7) +
  g(38, 8, r(0, 0, 54, 74, lilac, 9) + g(3, 13, star(), 0.48), 1, 9);
Object.assign(icons, {
  Arcade: arcade.icon,
  Garden: garden.icon,
  Pier: pier.icon,
  Studio: studio.icon,
  Shop: shop.icon,
  Arrange: shop.icon,
  Album: star(),
  Club: club.ticket,
  Stories: stories.icon,
});
const key = "peachy-place-v1";
let s = {
  room: 0,
  stars: 15,
  skin: 0,
  hair: 0,
  shirt: 0,
  skirt: 0,
  style: 0,
  hat: 0,
  print: 0,
  specs: 0,
  wall: "#ffcfba",
  couch: mint,
  rug: "#c8affe",
  pal: -1,
  done: [],
  owned: [],
  level: 1,
  x: 715,
  y: 710,
  sound: true,
  treats: [0, 0, 0],
  badges: [0, 0, 0],
};
try {
  Object.assign(s, JSON.parse(localStorage.getItem(key)));
} catch {}
let timer,
  audio,
  recipe = -1,
  progress = 0,
  view = "",
  drag;
const icon = (n) => svg(icons[n]),
  button = (a, label, on = false, wide = false) =>
    '<button data-act="' +
    a +
    '" class="' +
    (on ? "active " : "") +
    (wide ? "wide" : "") +
    '">' +
    label +
    "</button>";
const round = (n) =>
  '<button aria-label="' +
  n +
  '" data-act="' +
  n +
  '">' +
  icon(n) +
  "</button>";
$("#brand").innerHTML = icon("Peach") + "Peachy Place";
$("nav").innerHTML = ["Home", "Style", "Decor", "Cook", "Pals"]
  .map((n) => button(n, icon(n) + n))
  .join("");
function notify(msg) {
  const t = $("#toast");
  (modal.open ? modal : document.body).append(t);
  t.textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(() => (t.textContent = ""), 2100);
}
function beep(freq = 620) {
  if (!s.sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  const osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.07, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.15);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 0.16);
}
const look = () => studio.draw();
function backdrop(room) {
  if (room === 3) return garden.scene();
  if (room === 4) return pier.scene();
  return roomArt({ ...s, room });
}
function scene() {
  let pal =
    s.pal < 0
      ? ""
      : '<g data-act="Talk">' +
        shadow(1000, 683, 93) +
        g(1000, 526, avatar(...friends[s.pal]), 0.84) +
        g(1042, 338, heart(), 0.55) +
        "</g>";
  return (
    backdrop(s.room) +
    shop.art() +
    pal +
    '<g data-act="Pet">' +
    shadow(1113, 744, 81) +
    g(1100, 672, stories.petArt(), 0.97) +
    '</g><g data-drag="player" transform="translate(' +
    s.x +
    " " +
    s.y +
    ')">' +
    shadow(0, 0, 105) +
    '<g class="bob">' +
    g(0, -187, look()) +
    "</g></g>"
  );
}
function paint() {
  $("#club").innerHTML = club.trigger();
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    notify("Saving unavailable in this browser");
  }
  $("#wallet").innerHTML =
    icon("Star") +
    (s.stars >= 100000 ? Math.floor(s.stars / 1000) + "k" : s.stars);
  $("#tools").innerHTML =
    round("Arcade") + round(s.sound ? "Sound" : "Quiet") + round("Camera");
  $("#location").innerHTML =
    s.room >= 3
      ? button(
          rooms[s.room],
          icon(rooms[s.room]) + (s.room === 3 ? "Grow" : "Fish"),
        )
      : "";
  $("#wish").innerHTML =
    icon("Wishes") +
    "<span>Wishes " +
    s.done.length +
    "/8<small>" +
    rooms[s.room] +
    " · Lv " +
    s.level +
    "</small></span>";
  $("#stage").innerHTML = svg(scene(), "0 0 1440 900").replace(
    "<svg ",
    '<svg preserveAspectRatio="none" ',
  );
}
function center() {
  const stage = $("#stage");
  world.scrollLeft = (s.x * stage.clientWidth) / 1440 - world.clientWidth / 2;
  // Keep the character above the controls on wide, short screens.
  const feet = ((s.y + 16) * stage.clientHeight) / 900;
  world.scrollTop = Math.max(
    (world.scrollHeight - world.clientHeight) * 0.61,
    feet - $("nav").getBoundingClientRect().top + 6,
  );
}
world.innerHTML = '<div id="stage"></div>';
paint();
center();
function syncPreview() {
  if (!modal.open || view !== "Style") return;
  const actor = $("[data-drag]").getBoundingClientRect();
  $("#model").classList.toggle(
    "preview",
    actor.right > modal.getBoundingClientRect().left || actor.left < 0,
  );
}
window.addEventListener("resize", () => {
  center();
  syncPreview();
});
// Refresh the trail when the app returns from the background.
document.addEventListener("visibilitychange", () => {
  if (document.hidden || s.club.day.id === club.days().day) return;
  paint();
  if (modal.open && ["Club", "Album", "Shop"].includes(view)) show(view);
});
function complete(a) {
  if (a === "Cook" || a === "Decor") earn(a);
  if (tasks[a] && !s.done.includes(a)) {
    s.done.push(a);
    s.stars += 5;
    notify(tasks[a] + "  +5 ★");
    if (s.done.length === 8) {
      s.level++;
      s.done = [];
      s.stars += 25;
      notify("Level " + s.level + "! All wishes complete +25 ★");
    }
  }
  paint();
}
function choices(k, title, values, labels, draw) {
  return (
    "<h3>" +
    title +
    "</h3>" +
    values
      .map((v, i) => {
        const locked = i >= 3 && !s.owned.includes(k + i);
        return button(
          "pick:" + k + ":" + i,
          (draw
            ? draw(i)
            : '<span class="swatch" style="background:' + v + '"></span>') +
            (labels
              ? labels[i]
              : '<span class="visually-hidden">' +
                title +
                " " +
                (i + 1) +
                "</span>") +
            (locked ? "<small>10 ★</small>" : ""),
          s[k] === i || s[k] === v,
        );
      })
      .join("")
  );
}
function show(n) {
  const changed = n !== view;
  const previous =
    !changed && modal.open && document.activeElement.matches(":focus-visible")
      ? document.activeElement.dataset.act
      : null;
  view = n;
  $("#heading").innerHTML = icon(n) + n + round("Close");
  let html = "";
  if (n === "Club") html = club.render();
  if (n === "Stories") html = stories.render();
  if (n === "Album") html = club.album();
  if (n === "Garden") html = garden.render();
  if (n === "Pier") html = pier.render();
  if (n === "Arcade") html = arcade.render();
  if (n === "Studio") html = studio.render();
  if (n === "Shop") html = shop.render();
  if (n === "Arrange") html = shop.arrange();
  if (n === "Pairs") html = pairs();
  if (n === "Home")
    html =
      rooms
        .map((v, i) =>
          button(
            "room:" + i,
            svg(backdrop(i), "0 0 1440 900").replaceAll(
              "data-act=",
              "data-sample=",
            ) + v,
            i === s.room,
          ),
        )
        .join("") +
      button("Club", icon("Club") + "Club") +
      "<p>Drag your character to move. Tap your pet to say hello. On small screens, swipe the room to explore.</p>";

  if (n === "Wishes")
    html =
      "<p>Earn 5 stars per wish and 25 extra for completing all eight. Spend stars in Style and Decor.</p>" +
      Object.entries(tasks)
        .map(([a, v]) =>
          button(
            "wish:" + a,
            (s.done.includes(a) ? "✓ " : "☆ ") + v,
            s.done.includes(a),
            true,
          ),
        )
        .join("");
  if (n === "Style")
    html =
      '<div id="model">' +
      svg(look(), "-120 -174 240 367") +
      "</div>" +
      choices("skin", "Skin", skins) +
      choices("hair", "Hair color", hairs) +
      choices("style", "Hair", [0, 1, 2], ["Waves", "Buns", "Bob"], (i) =>
        svg(
          avatar(skins[s.skin], hairs[s.hair], pink, mint, i, 0),
          "-140 -169 280 220",
        ),
      ) +
      choices("hat", "Accessory", [0, 1, 2], ["Daisy", "Star", "Beanie"]) +
      choices("shirt", "Top", tops, [
        "Rose",
        "Mint",
        "Sun",
        "Sky",
        "Lilac",
        "Berry",
      ]) +
      choices("skirt", "Skirt", skirts, [
        "Lilac",
        "Ocean",
        "Mint",
        "Rose",
        "Peach",
        "Berry",
      ]) +
      studio.extras() +
      studio.wardrobe() +
      button("Studio", "Try a style brief", false, true);
  if (n === "Decor")
    html =
      button("Shop", "Browse the item shop", false, true) +
      button("Arrange", "Arrange this room", false, true) +
      choices("rug", "Rug", ["#c8affe", pink, blue, mint, gold, "#ff9071"]) +
      (s.room < 2
        ? choices("wall", "Wallpaper", [
            "#ffcfba",
            "#f6badb",
            "#c2eee3",
            "#c7d9ff",
            "#fff6ae",
            "#dabafa",
          ])
        : "") +
      (s.room === 0 || s.room === 2
        ? choices("couch", "Sofa", [mint, pink, lilac, blue, gold, "#ff9967"])
        : "");
  if (n === "Pals")
    html =
      names
        .map((v, i) =>
          button(
            "pal:" + i,
            svg(avatar(...friends[i]), "-127 -177 254 373") +
              v +
              (s.badges[i] ? " ★" : ""),
            s.pal === i,
          ),
        )
        .join("") +
      stories.list() +
      (s.pal >= 0
        ? button("Talk", "Chat with " + names[s.pal], false, true) +
          outing() +
          button("pal:-1", "Say goodbye", false, true)
        : "<p>Invite a friend to join you.</p>");
  if (n === "Cook")
    html =
      recipe < 0
        ? "<p>Choose a recipe to make in the kitchen.</p>" +
          recipes
            .map((v, i) => button("recipe:" + i, icon(steps[i][0]) + v))
            .join("")
        : "<h3>" +
          recipes[recipe] +
          "</h3><p>Tap the shapes in order</p>" +
          steps[recipe]
            .map(
              (v, i) =>
                '<div style="opacity:' +
                (progress > i ? 0.25 : 1) +
                '">' +
                icon(v) +
                "</div>",
            )
            .join("") +
          ["Star", "Peach", "Pals", "Style"]
            .map((n) => button("mix:" + n, icon(n)))
            .join("") +
          button("Cook", "Other recipes", false, true);
  panel.innerHTML = html;
  panel.className = n;
  modal.dataset.view = n;
  if (changed) modal.scrollTop = 0;
  if (!modal.open) {
    modal.showModal();
    modal.scrollTop = 0;
  }
  syncPreview();
  if (previous)
    modal
      .querySelector('button[data-act="' + previous + '"]')
      ?.focus({ preventScroll: true });
}
function photo() {
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 2160;
    canvas.height = 1350;
    canvas.getContext("2d").drawImage(img, 0, 0, 2160, 1350);
    const a = document.createElement("a");
    a.download = "peachy-place.png";
    a.href = canvas.toDataURL();
    if (window.PeachyAndroid?.savePhoto) {
      window.PeachyAndroid.savePhoto(a.href);
      return;
    }
    a.click();
    notify("Photo ready!");
  };
  img.onerror = () => notify("Couldn’t create this photo.");
  img.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      svg(scene(), "0 0 1440 900").replace(
        "<svg ",
        '<svg width="1440" height="900" ',
      ),
    );
}
function visit(room) {
  const change = room !== s.room;
  s.room = room;
  s.x = 715;
  s.y = 710;
  complete(change ? "Visit" : "");
  center();
}
function action(str) {
  let [a, k, i] = str.split(":");
  i = Number(i);
  beep();
  if (a === "Stories" || a === "story") return stories.action(a, k, i);
  if (a === "claim") return club.claim(k, i);
  if (a === "Studio" || a === "studio") return studio.action(a, k, i);
  if (a === "Garden" && s.room !== 3) visit(3);
  if (a === "garden") return garden.action(a, k, i);
  if (a === "Pier") return pier.open();
  if (a === "fish") return pier.action(a, k, i);
  if (a === "Arcade" || a === "arcade") return arcade.action(a, k, i);
  if (a === "Arrange" || a === "shop") return shop.action(a, k, i);
  if (a === "Pairs") return startPairs();
  if (a === "flip") return flip(+k);
  if (a === "Gift") return gift();
  if (a === "Close") return modal.close();
  if (a === "Camera") return photo();
  if (a === "Sound" || a === "Quiet") {
    s.sound = !s.sound;
    paint();
    return;
  }
  if (a === "wish") {
    modal.close();
    if (k === "Visit") return show("Home");
    if (k === "Move" || k === "Pet") {
      center();
      world.scrollLeft =
        ((k === "Pet" ? 1100 : s.x) * $("#stage").clientWidth) / 1440 -
        world.clientWidth / 2;
      return notify(
        k === "Move" ? "Drag your character" : "Tap " + stories.current(),
      );
    }
    if (k === "Talk" && s.pal === -1) return show("Pals");
    return action(k);
  }
  if (a === "room" || a === "recipe") {
    modal.close();
    visit(a === "recipe" ? 1 : +k);
    if (a === "recipe") {
      recipe = +k;
      progress = 0;
      show("Cook");
    }
    return;
  }
  if (a === "pick") {
    let value =
      {
        rug: ["#c8affe", pink, blue, mint, gold, "#ff9071"],
        wall: [
          "#ffcfba",
          "#f6badb",
          "#c2eee3",
          "#c7d9ff",
          "#fff6ae",
          "#dabafa",
        ],
        couch: [mint, pink, lilac, blue, gold, "#ff9967"],
      }[k]?.[i] ?? i;
    if (s[k] === value) return;
    if (i >= 3 && !s.owned.includes(k + i)) {
      if (s.stars < 10) return notify("Complete wishes for more stars");
      s.stars -= 10;
      s.owned.push(k + i);
    }
    s[k] = value;
    complete(view);
    return show(view);
  }
  if (a === "pal") {
    s.pal = +k;
    modal.close();
    complete(s.pal >= 0 ? "Pals" : "");
    if (s.pal >= 0)
      world.scrollLeft =
        (866 * $("#stage").clientWidth) / 1440 - world.clientWidth / 2;
    else center();
    return;
  }
  if (a === "Pet" || a === "Talk") {
    modal.close();
    complete(a);
    notify(
      a === "Pet"
        ? stories.current() + " loves you!"
        : names[s.pal] +
            [
              " says “Let’s have a picnic!”",
              " says “I love berry pops!”",
              " says “Meet me under the stars!”",
            ][s.pal],
    );
    return;
  }
  if (a === "mix") {
    if (k !== steps[recipe][progress]) {
      progress = 0;
      notify("Oops! Start from the first shape.");
    } else progress++;
    if (progress === 3) {
      s.treats[recipe]++;
      modal.close();
      notify(recipes[recipe] + " ready! Share it in Pals.");
      complete("Cook");
      return;
    }
    return show("Cook");
  }
  if (a === "Cook") recipe = -1;
  show(a);
}
document.addEventListener("click", (ev) => {
  const layout = ev.target.closest(".layout");
  if (layout) {
    const rect = layout.getBoundingClientRect();
    return shop.place(
      (ev.clientX - rect.left) / rect.width,
      (ev.clientY - rect.top) / rect.height,
    );
  }
  const target =
    ev.target.closest("button[data-act]") || ev.target.closest("[data-act]");
  if (target) action(target.dataset.act);
  else if (ev.target === modal) {
    const b = modal.getBoundingClientRect();
    if (
      ev.clientX < b.left ||
      ev.clientX > b.right ||
      ev.clientY < b.top ||
      ev.clientY > b.bottom
    )
      modal.close();
  }
});
world.onpointerdown = (ev) => {
  if (
    drag ||
    ev.button !== 0 ||
    !ev.isPrimary ||
    !ev.target.closest("[data-drag]")
  )
    return;
  world.setPointerCapture(ev.pointerId);
  drag = {
    id: ev.pointerId,
    x: ev.clientX,
    y: ev.clientY,
    startX: s.x,
    startY: s.y,
  };
};
world.onpointermove = (ev) => {
  if (drag?.id !== ev.pointerId) return;
  const stage = $("#stage");
  s.x = Math.max(
    115,
    Math.min(
      1325,
      drag.startX + ((ev.clientX - drag.x) * 1440) / stage.clientWidth,
    ),
  );
  s.y = Math.max(
    590,
    Math.min(
      810,
      drag.startY + ((ev.clientY - drag.y) * 900) / stage.clientHeight,
    ),
  );
  $("[data-drag]").setAttribute(
    "transform",
    "translate(" + s.x + " " + s.y + ")",
  );
};
world.onpointercancel = world.onlostpointercapture = (ev) => {
  if (drag?.id !== ev.pointerId) return;
  s.x = drag.startX;
  s.y = drag.startY;
  drag = null;
  paint();
};
world.onpointerup = (ev) => {
  if (drag?.id !== ev.pointerId) return;
  const moved = Math.hypot(s.x - drag.startX, s.y - drag.startY) > 10;
  if (!moved) {
    s.x = drag.startX;
    s.y = drag.startY;
  }
  drag = null;
  complete(moved ? "Move" : "");
  if (!moved) show("Style");
};

// Each pal has a favorite outing and recipe.
function outing() {
  const i = s.pal;
  if (i < 0) return "";
  return (
    "<p>" +
    names[i] +
    " wants " +
    [
      "a peach tart picnic in the lounge",
      "a berry pop in the kitchen",
      "a star cake on the rooftop",
    ][i] +
    ".</p>" +
    button("Gift", "Give " + recipes[i] + " (" + s.treats[i] + ")", false, true)
  );
}
function gift() {
  const i = s.pal;
  if (s.room !== i) return notify("Meet in the " + rooms[i] + " first");
  if (!s.treats[i]) return notify("Make " + recipes[i] + " in Cook");
  s.treats[i]--;
  earn("Gift", 12);
  s.badges[i] = 1;
  modal.close();
  paint();
  notify(names[i] + " gave you a friendship pin! +12 ★");
}
let deck = [],
  flips = [],
  matched = [],
  locked = false,
  turns = 0;
function startPairs() {
  deck = ["Peach", "Star", "Home", "Pals", "Cook", "Style"];
  deck = deck.concat(deck);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  flips = [];
  matched = [];
  locked = false;
  turns = 0;
  show("Pairs");
}
function pairs() {
  return (
    "<p>Match all six pairs for 10 stars. Finish in ten turns or less for five bonus stars.</p>" +
    deck
      .map((n, i) =>
        button(
          "flip:" + i,
          matched.includes(i) || flips.includes(i)
            ? icon(n)
            : '<span class="back">?</span>',
          matched.includes(i),
        ),
      )
      .join("") +
    "<h3>Turns " +
    turns +
    " · Pairs " +
    matched.length / 2 +
    "/6</h3>"
  );
}
function flip(i) {
  if (locked || matched.includes(i) || flips.includes(i)) return;
  flips.push(i);
  show("Pairs");
  if (flips.length < 2) return;
  turns++;
  locked = true;
  const current = deck;
  setTimeout(() => {
    if (current !== deck) return;
    if (deck[flips[0]] === deck[i]) {
      matched.push(...flips);
      beep(880);
    }
    flips = [];
    locked = false;
    if (matched.length === 12) {
      const win = turns <= 10 ? 15 : 10;
      earn("Pairs", win);
      paint();
      if (view === "Pairs") modal.close();
      notify("All pairs found! +" + win + " ★");
    } else if (modal.open && view === "Pairs") show("Pairs");
  }, 550);
}
