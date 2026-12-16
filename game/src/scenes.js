// The twelve sunny fair scenes: palettes, hero structures and the eight
// hand-placed differences in each. A difference names what the ORIGINAL
// panel draws (a) and what the CHANGED panel draws instead (b); b may be
// null (the object vanished) and a may be null (one appeared).

export const PANEL_W = 640;
export const PANEL_H = 520;
export const DIFFS_PER_SCENE = 8;

const D = (x, y, r, a, b, label) => ({ x, y, r, a, b, label });

export const SCENES = [
  {
    name: "Fruit Row", sign: "FRUIT ROW", hero: "stalls", seed: 11,
    sky: ["#7dd3fc", "#e0f2fe"], ground: "#fbbf24", awning: ["#ef4444", "#ffffff"],
    accent: "#16a34a", goods: ["apple", "orange", "pear", "melon", "grapes", "lemon"],
    diffs: [
      D(96, 128, 34, "balloon-red", "balloon-blue", "balloon changed colour"),
      D(252, 134, 30, "flag-star", null, "star flag vanished"),
      D(430, 150, 36, "crate-apples", "crate-oranges", "apple crate became oranges"),
      D(546, 160, 32, null, "kite-diamond", "a kite appeared"),
      D(150, 300, 34, "jar-honey", "jar-berry", "honey jar turned berry"),
      D(338, 286, 32, "cat-orange", null, "the cat slipped away"),
      D(505, 322, 34, "umbrella-pink", "umbrella-teal", "umbrella changed colour"),
      D(240, 438, 36, "melon-big", "melon-small", "melon shrank"),
    ],
  },
  {
    name: "Cake Carnival", sign: "CAKE CARNIVAL", hero: "carousel", seed: 23,
    sky: ["#93c5fd", "#fdf2f8"], ground: "#f9a8d4", awning: ["#ec4899", "#ffffff"],
    accent: "#9333ea", goods: ["cake", "cupcake", "donut", "candy", "cookie", "pie"],
    diffs: [
      D(120, 140, 34, "cake-pink", "cake-mint", "cake icing changed"),
      D(320, 116, 32, "candle-3", "candle-5", "extra candles appeared"),
      D(520, 138, 34, "balloon-yellow", null, "yellow balloon floated off"),
      D(205, 258, 32, "donut-choc", "donut-berry", "donut frosting changed"),
      D(448, 262, 34, null, "teapot", "a teapot appeared"),
      D(96, 392, 34, "candy-jar", "cookie-jar", "candy jar became cookies"),
      D(330, 420, 36, "pie-whole", "pie-slice", "a slice went missing"),
      D(548, 404, 32, "flag-heart", "flag-star", "heart flag became a star"),
    ],
  },
  {
    name: "Flower Alley", sign: "FLOWER ALLEY", hero: "arch", seed: 37,
    sky: ["#6ee7b7", "#ecfdf5"], ground: "#86efac", awning: ["#22c55e", "#fef9c3"],
    accent: "#db2777", goods: ["tulip", "sunflower", "rose", "daisy", "lavender", "pot"],
    diffs: [
      D(110, 150, 34, "sunflower", "tulip-red", "sunflower became a tulip"),
      D(300, 100, 30, "butterfly", null, "butterfly fluttered away"),
      D(500, 146, 34, "pot-blue", "pot-terracotta", "pot changed colour"),
      D(180, 292, 32, null, "watering-can", "a watering can appeared"),
      D(390, 278, 34, "rose-bunch", "daisy-bunch", "roses became daisies"),
      D(562, 300, 32, "bee", "bee-big", "the bee grew"),
      D(140, 440, 36, "wheelbarrow", null, "wheelbarrow rolled off"),
      D(452, 436, 34, "sign-arrow", "sign-arrow-left", "sign flipped direction"),
    ],
  },
  {
    name: "Kite Corner", sign: "KITE CORNER", hero: "kites", seed: 41,
    sky: ["#38bdf8", "#e0f2fe"], ground: "#fde68a", awning: ["#0ea5e9", "#ffffff"],
    accent: "#f97316", goods: ["kite", "spool", "ribbon", "pinwheel", "flag", "balloon"],
    diffs: [
      D(130, 110, 36, "kite-diamond", "kite-delta", "kite changed shape"),
      D(330, 76, 30, "cloud-small", null, "a cloud drifted away"),
      D(520, 120, 34, "pinwheel", "pinwheel-big", "pinwheel grew"),
      D(215, 250, 32, "spool-red", "spool-green", "string spool changed colour"),
      D(440, 244, 34, null, "bird", "a bird landed"),
      D(105, 398, 34, "ribbon-bow", null, "ribbon bow untied itself"),
      D(330, 424, 36, "flag-striped", "flag-dotted", "flag pattern changed"),
      D(545, 408, 32, "balloon-green", "balloon-purple", "balloon changed colour"),
    ],
  },
  {
    name: "Spice Bazaar", sign: "SPICE BAZAAR", hero: "stalls", seed: 53,
    sky: ["#fcd34d", "#fff7ed"], ground: "#fdba74", awning: ["#ea580c", "#fef3c7"],
    accent: "#b91c1c", goods: ["sack", "jar", "bowl", "pepper", "herb", "scale"],
    diffs: [
      D(115, 146, 34, "sack-red", "sack-gold", "spice sack changed colour"),
      D(310, 104, 32, "lantern-paper", null, "paper lantern vanished"),
      D(505, 150, 34, "bowl-chili", "bowl-herb", "chili bowl became herbs"),
      D(190, 288, 32, null, "mortar", "a mortar appeared"),
      D(405, 276, 34, "scale", "scale-tipped", "the scale tipped"),
      D(560, 306, 32, "pepper-string", "pepper-string-short", "pepper string shortened"),
      D(150, 442, 36, "jar-honey", "jar-empty", "jar emptied"),
      D(460, 440, 34, "cat-black", "cat-orange", "cat changed colour"),
    ],
  },
  {
    name: "Toy Parade", sign: "TOY PARADE", hero: "parade", seed: 67,
    sky: ["#a5b4fc", "#eef2ff"], ground: "#c7d2fe", awning: ["#6366f1", "#ffffff"],
    accent: "#e11d48", goods: ["drum", "top", "blocks", "train", "bear", "rocket"],
    diffs: [
      D(120, 138, 34, "drum", "drum-big", "drum grew"),
      D(320, 92, 32, "rocket", null, "rocket blasted off"),
      D(515, 142, 34, "bear", "bear-hat", "bear gained a hat"),
      D(200, 276, 32, "blocks-tower", "blocks-fallen", "block tower toppled"),
      D(435, 266, 34, null, "yo-yo", "a yo-yo appeared"),
      D(100, 410, 34, "train-red", "train-blue", "train changed colour"),
      D(335, 432, 36, "top-spinning", null, "spinning top vanished"),
      D(545, 414, 32, "flag-star", "flag-moon", "star flag became a moon"),
    ],
  },
  {
    name: "Balloon Boulevard", sign: "BALLOON BLVD", hero: "balloons", seed: 71,
    sky: ["#7dd3fc", "#fef9c3"], ground: "#fde68a", awning: ["#f43f5e", "#ffffff"],
    accent: "#0284c7", goods: ["balloon", "ribbon", "basket", "pinwheel", "flag", "kite"],
    diffs: [
      D(110, 120, 36, "balloon-red", "balloon-heart", "round balloon became a heart"),
      D(300, 84, 32, "balloon-blue", null, "blue balloon escaped"),
      D(500, 118, 34, "balloon-yellow", "balloon-green", "balloon changed colour"),
      D(185, 268, 32, null, "balloon-purple", "a purple balloon appeared"),
      D(410, 258, 34, "basket", "basket-full", "basket filled up"),
      D(558, 292, 32, "pinwheel", null, "pinwheel vanished"),
      D(145, 438, 36, "ribbon-bow", "ribbon-bow-big", "bow grew"),
      D(462, 434, 34, "sign-arrow", "sign-arrow-left", "sign flipped direction"),
    ],
  },
  {
    name: "Cheese & Bread Lane", sign: "CHEESE + BREAD", hero: "stalls", seed: 83,
    sky: ["#fde68a", "#fffbeb"], ground: "#fcd34d", awning: ["#d97706", "#ffffff"],
    accent: "#65a30d", goods: ["cheese", "bread", "croissant", "pretzel", "butter", "jam"],
    diffs: [
      D(118, 144, 34, "cheese-wheel", "cheese-wedge", "cheese wheel became a wedge"),
      D(315, 100, 30, "mouse", null, "mouse scampered off"),
      D(508, 148, 34, "bread-loaf", "bread-sliced", "loaf got sliced"),
      D(195, 286, 32, "pretzel", "croissant", "pretzel became a croissant"),
      D(420, 274, 34, null, "jam-jar", "a jam jar appeared"),
      D(560, 308, 32, "butter", "butter-melted", "butter melted"),
      D(148, 442, 36, "crate-bread", "crate-empty", "bread crate emptied"),
      D(458, 438, 34, "flag-heart", null, "heart flag vanished"),
    ],
  },
  {
    name: "Plant Nursery", sign: "PLANT NURSERY", hero: "arch", seed: 97,
    sky: ["#86efac", "#f0fdf4"], ground: "#bbf7d0", awning: ["#059669", "#ecfdf5"],
    accent: "#ea580c", goods: ["pot", "sprout", "cactus", "fern", "herb", "seedling"],
    diffs: [
      D(112, 148, 34, "cactus", "cactus-flower", "cactus bloomed"),
      D(305, 102, 32, "sprout", "sprout-tall", "sprout shot up"),
      D(505, 146, 34, "pot-blue", null, "blue pot vanished"),
      D(188, 290, 32, null, "snail", "a snail appeared"),
      D(408, 278, 34, "fern", "herb-pot", "fern became a herb pot"),
      D(558, 304, 32, "watering-can", "watering-can-red", "watering can changed colour"),
      D(146, 440, 36, "seedling-tray", "seedling-tray-full", "seedling tray filled"),
      D(456, 436, 34, "butterfly", "bee", "butterfly became a bee"),
    ],
  },
  {
    name: "Candy Carousel", sign: "CANDY CAROUSEL", hero: "carousel", seed: 103,
    sky: ["#f9a8d4", "#fdf2f8"], ground: "#fbcfe8", awning: ["#db2777", "#ffffff"],
    accent: "#7c3aed", goods: ["lollipop", "candy", "gumball", "taffy", "mint", "fudge"],
    diffs: [
      D(118, 140, 34, "lollipop-swirl", "lollipop-striped", "lollipop pattern changed"),
      D(318, 118, 32, "gumball-machine", "gumball-empty", "gumballs ran out"),
      D(512, 140, 34, null, "candy-cane", "a candy cane appeared"),
      D(198, 280, 32, "horse-pink", "horse-mint", "carousel horse changed colour"),
      D(428, 268, 34, "taffy", null, "taffy vanished"),
      D(102, 408, 34, "mint-jar", "fudge-jar", "mint jar became fudge"),
      D(332, 432, 36, "flag-striped", "flag-dotted", "flag pattern changed"),
      D(548, 412, 32, "balloon-purple", "balloon-yellow", "balloon changed colour"),
    ],
  },
  {
    name: "Pottery Lane", sign: "POTTERY LANE", hero: "stalls", seed: 113,
    sky: ["#fdba74", "#fff7ed"], ground: "#fed7aa", awning: ["#c2410c", "#ffedd5"],
    accent: "#0f766e", goods: ["vase", "bowl", "mug", "plate", "jug", "teapot"],
    diffs: [
      D(116, 146, 34, "vase-tall", "vase-round", "vase changed shape"),
      D(312, 102, 30, "mug", null, "mug vanished"),
      D(506, 148, 34, "plate-stack", "plate-stack-tall", "plate stack grew"),
      D(192, 288, 32, "jug", "teapot", "jug became a teapot"),
      D(416, 276, 34, null, "cat-black", "a cat appeared"),
      D(560, 306, 32, "bowl-chili", "bowl-empty", "bowl emptied"),
      D(148, 442, 36, "wheel-pottery", "wheel-pottery-clay", "clay appeared on the wheel"),
      D(460, 438, 34, "sign-arrow", "sign-arrow-left", "sign flipped direction"),
    ],
  },
  {
    name: "Grand Finale Ferris", sign: "GRAND FINALE", hero: "ferris", seed: 127,
    sky: ["#fda4af", "#fff1f2"], ground: "#fecdd3", awning: ["#be123c", "#fff1f2"],
    accent: "#1d4ed8", goods: ["ticket", "popcorn", "prize", "balloon", "flag", "candy"],
    diffs: [
      D(168, 148, 34, "gondola-red", "gondola-blue", "gondola changed colour"),
      D(320, 118, 32, "star-top", null, "top star vanished"),
      D(522, 130, 34, "popcorn", "popcorn-big", "popcorn overflowed"),
      D(196, 272, 32, null, "prize-bear", "a prize bear appeared"),
      D(430, 262, 34, "ticket-roll", "ticket-roll-short", "ticket roll shrank"),
      D(98, 406, 34, "balloon-green", "balloon-red", "balloon changed colour"),
      D(334, 430, 36, "flag-heart", "flag-star", "heart flag became a star"),
      D(546, 410, 32, "drum", null, "drum vanished"),
    ],
  },
];

export const TOTAL_DIFFS = SCENES.length * DIFFS_PER_SCENE;
