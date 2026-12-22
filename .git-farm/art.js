// Original low-resolution sprites. Collapse same-colour scanlines into SVG paths.
export const escapeXML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[c],
  );
export const seasons = ["spring", "summer", "autumn", "winter"];
export const pets = ["chick", "bunny", "cat"];
export const crops = ["carrot", "berry", "corn"];
const W = 384,
  H = 152,
  ink = "533244",
  cream = "fff4cd",
  white = "fffdf0";
export function painter(w, h) {
  const pixels = Array(w * h);
  function box(x, y, a, b, c) {
    x = Math.round(x);
    y = Math.round(y);
    for (let j = Math.max(y, 0); j < Math.min(y + b, h); j++)
      if (x < w && x + a > 0)
        pixels.fill(c, j * w + Math.max(x, 0), j * w + Math.min(x + a, w));
  }
  function oval(x, y, a, b, c) {
    for (let j = -b; j <= b; j++) {
      let v = Math.round(a * Math.sqrt(1 - (j * j) / (b + 0.35) ** 2));
      box(x - v, y + j, 2 * v + 1, 1, c);
    }
  }
  function paths() {
    let dict = new Map();
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w;) {
        let k = i,
          c = pixels[j * w + i++];
        while (i < w && pixels[j * w + i] === c) i++;
        if (c)
          dict.set(
            c,
            (dict.get(c) || "") +
              "M" +
              k +
              " " +
              j +
              "h" +
              (i - k) +
              "v1h-" +
              (i - k) +
              "z",
          );
      }
    pixels.fill(undefined);
    return [...dict]
      .map(([c, d]) => '<path fill="#' + c + '" d="' + d + '"/>')
      .join("");
  }
  return { box, oval, paths };
}
const sprites = {
  coin: [
    "...####...",
    "..#oyyo#..",
    ".#oywwyo#.",
    "#oyywyyyo#",
    "#oyywyyyo#",
    "#oyywyyyo#",
    ".#oywwyo#.",
    "..#oyyo#..",
    "...####...",
  ],
  fish: [
    "....###......",
    "..##bbb#...##",
    ".#bwwbbb###b#",
    "#wb#wbbbbbbb#",
    "#wwwwwwwwbb#",
    ".#wwwwww##wb#",
    "..######..###",
    ".....##......",
  ],
  flowers: [
    "...ooo...",
    ".oyyyyyo.",
    "oyy###yyo",
    "oyy#o#yyo",
    "oyy###yyo",
    ".oyyyyyo.",
    "...ooo...",
    "gg..g....",
    ".glgg..gg",
    "...ggglg.",
    "....gg...",
    "....g....",
  ],
  duck: [
    "...####.....",
    "..#yyyy#....",
    "..#y#yy#....",
    "oooyyyy#..##",
    ".ooyyyy###y#",
    "..#yyyyyyyy#",
    "..#yyooooyy#",
    "...#yyyyyy#.",
    "....######..",
  ],
  flags: [
    "#############",
    "#rr..yy..bb.#",
    "#rr..yy..bb.#",
    "#r...y...b..#",
    "#...........#",
    "#...........#",
    "#...........#",
    "#...........#",
  ],
  picnic: [
    ".##########.",
    "#rrwwrrwwrr#",
    "#rrwwrrwwrr#",
    "#wwrrwwrrww#",
    "#wwrrwwrrww#",
    "#rrwwrrwwrr#",
    "#rrwwrrwwrr#",
    ".##########.",
  ],
  rainbow: [
    "....rrrrr....",
    "...rooooor...",
    "..royyyyyor..",
    ".roylllllyor.",
    "roylbbbbblyor",
    "roylb...blyor",
  ],
  chick: [
    ".....rr.r....",
    "....rrrrr....",
    "...#####.....",
    "..#wwwww#....",
    "..#w#www#..##",
    "ooow#wpww##w#",
    ".ooowwwwwww#",
    "..#wwwccwww#",
    "..#ccwwccc#..",
    "...#######...",
    "....o..o.....",
    "...oo.oo.....",
  ],
  bunny: [
    "..##.##.....",
    "..#w##w#....",
    "..#p##p#....",
    "..#p##p#....",
    "..#wwww##...",
    ".#wwwwwww#..",
    ".#w#www#w#..",
    ".#pwwrwwp###",
    ".#wwwwwww#w#",
    "..#ccwwcc##.",
    "..#ww##ww#..",
    "...##..##...",
  ],
  cat: [
    ".##.....##..",
    ".#o#...#o#..",
    ".#po###op#..",
    ".#oyyoyyo#..",
    "#oyyoooyyo#.",
    "#o#owwwo#o#.",
    "#opwwrwwpo#.",
    ".#wwwwwww#.#",
    "..#owwwoy#y#",
    "..#owwwoy##.",
    "..#ww##ww#..",
    "...##..##...",
  ],
  carrot: [
    "....g.gg.",
    "..glgglg.",
    "...glgg..",
    "....g....",
    "..#####..",
    ".#oyyoo#.",
    ".#oorr#..",
    "..#oo#...",
    "..#o#....",
    "...#.....",
  ],
  berry: [
    "...gl..g.",
    ".g.glggl.",
    "..glglg..",
    "..#####..",
    ".#rprrr#.",
    ".#ryrry#.",
    ".#rryrr#.",
    "..#rrr#..",
    "...#r#...",
    "....#....",
  ],
  corn: [
    "....o....",
    "...#y#...",
    "..#ycy#..",
    "..#yyy#..",
    "..#ycy#g.",
    ".g#yy#lg.",
    ".lg#gllg.",
    "..glglg..",
    "...ggg...",
    "....g....",
  ],
  sprout: ["ggg...ggg", "gllg.gllg", ".ggggllg.", "....ggg..", "....g...."],
  heart: [".rr.rr.", "rprrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."],
  star: [
    "....#....",
    "...#y#...",
    "...#y#...",
    "###yyy###",
    "#ycyyyyy#",
    ".#yyyyy#.",
    "..#yyy#..",
    "..yy#yy..",
    ".#y#.#y#.",
  ],
  barn: [
    "......##......",
    ".....#rr#.....",
    "...##roor##...",
    "..#rooyyoor#..",
    ".#ro######or#.",
    ".#r#wwwwww#r#.",
    "#r#wrroorrw#r#",
    "##wrrowworrw##",
    ".#wrrrrrrrrw#.",
    ".#wrwwwwwwrw#.",
    ".#wrw#cc#wrw#.",
    ".#wrwc##cwrw#.",
    ".#wrw#cc#wrw#.",
    ".############.",
  ],
};
export function stamp(box, id, x, y) {
  const colors = {
    "#": ink,
    b: "4095de",
    r: "e4473d",
    p: "ff9ca0",
    w: white,
    o: "ff922f",
    y: "ffda46",
    c: "f2d5a8",
    g: "32733f",
    l: "a5db3b",
  };
  sprites[id].forEach((row, j) =>
    [...row].forEach((v, i) => {
      if (colors[v]) box(x + i, y + j, 1, 1, colors[v]);
    }),
  );
}
export function icon(id) {
  const p = painter(16, 16),
    s = sprites[id];
  stamp(
    p.box,
    id,
    Math.floor((16 - s[0].length) / 2),
    Math.floor((16 - s.length) / 2),
  );
  return (
    '<svg aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges">' +
    p.paths() +
    "</svg>"
  );
}
export function scene(f, data) {
  const { box: b, oval: o, paths: flush } = painter(W, H);
  let seed = 37;
  const rand = (n) => {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed * n) / 2147483647);
  };
  const season =
    f.season === "auto"
      ? seasons[Math.floor(((Number(data.date.slice(5, 7)) + 9) % 12) / 3)]
      : f.season;
  const winter = season === "winter",
    spring = season === "spring";
  const [sky, grass, light, shade, dark, leaf, mid, lit, peak] = {
    spring: [
      "82dbfa",
      "a6da55",
      "d8ee70",
      "7ebc45",
      "34764c",
      "378444",
      "62b535",
      "9ad63a",
      "d1ed55",
    ],
    summer: [
      "60c9fb",
      "89ca48",
      "c4eb54",
      "63ae48",
      "226451",
      "207748",
      "369d40",
      "76c732",
      "b6e13a",
    ],
    autumn: [
      "ffc585",
      "e7b758",
      "ffe18a",
      "c68d43",
      "8d4c36",
      "b34d33",
      "dd672b",
      "fa9933",
      "ffcf48",
    ],
    winter: [
      "a5cbed",
      "ebf7ff",
      "ffffff",
      "bfdff0",
      "436382",
      "5082a0",
      "88b9df",
      "c6e7f4",
      "ffffff",
    ],
  }[season];
  const timber = "874439",
    wood = "c77a42",
    gold = "ffbc63",
    soil = "a65636";
  b(0, 0, W, H, sky);
  for (let j = 0; j < 5; j++)
    b(
      0,
      12 + j * 9,
      W,
      10,
      ["99e2fb", "afeafa", "c4eff7", "e2f6ec", "fff8d9"][j],
    );
  o(304, 23, 14, 14, "fff6be");
  o(304, 23, 12, 12, "ffdf61");
  const placed = f.game?.placed ?? [];
  if (placed.includes("rainbow")) {
    for (let [i, c] of [
      "ff8385",
      "ffbb68",
      "ffed86",
      "8fe49a",
      "79cbfb",
      "c09beb",
    ].entries()) {
      const r = 44 - 2 * i;
      for (let x = -r; x <= r; x++)
        b(180 + x, 58 - Math.round(Math.sqrt(r * r - x * x)), 2, 4, c);
    }
  }
  let svg = flush();
  const layer = (c, delay = 0) =>
    '<g class="' +
    c +
    '" style="animation-delay:-' +
    delay +
    's">' +
    flush() +
    "</g>";
  for (let [x, y, s] of [
    [-4, 16, 8],
    [43, 26, 5],
    [118, 11, 7],
    [200, 24, 6],
    [317, 15, 7],
    [262, 30, 4],
  ]) {
    for (let i = 0; i < 5; i++)
      o(x + s * i, y, s + 2, i === 2 ? s + 2 : rand(s) + 2, white);
    b(x - s - 4, y + 1, s * 6 + 8, 5, "d6f0ff");
    b(x - s - 5, y, s * 6 + 10, 2, white);
  }
  svg += layer("float");
  for (let i = 0; i < W; i++) {
    let y = Math.round(
      45 +
        7 * Math.sin(i * 0.047) +
        6 * Math.cos(i * 0.11) +
        2 * Math.cos(i * 0.22),
    );
    b(i, y, 1, 38, "82c6cd");
    b(i, y + 3, 1, 32, "77b6c3");
    let z = Math.round(54 + 6 * Math.cos(i * 0.059) + 3 * Math.sin(i * 0.13));
    b(i, z, 1, 30, "8acca0");
    b(i, z + 3, 1, 27, "60b799");
  }
  for (let i = 0; i < W; i += 3) {
    let h = rand(10) + 4;
    for (let j = 0; j < h; j++)
      b(i - (j >> 2), 65 - h + j, 1 + 2 * (j >> 2), 2, "429584");
  }
  b(0, 65, W, 87, grass);
  for (let i = 0; i < 500; i++)
    b(rand(W), 66 + rand(86), rand(5) + 1, 1, rand(2) ? light : shade);
  // The lane curves from the barn to the bottom edge.
  for (let y = 73; y < H; y++) {
    let x = 97 + Math.round(14 * Math.sin((y - 80) * 0.066)),
      width = 12 + Math.floor((y - 73) / 7);
    for (let [d, c] of [
      [3, shade],
      [1, "e5a053"],
      [0, "ffcf78"],
    ])
      b(x - width - d, y, 2 * (width + d) + rand(3), 1, c);
    b(x - width + rand(width * 2), y, 2, 1, rand(2) ? "ffe194" : "efad5d");
  }
  function tree(x, y, r, pink = false) {
    const [v, a, m, l, h] = pink
      ? ["944559", "c55478", "f57d99", "ffb2ba", "ffdfcf"]
      : [dark, leaf, mid, lit, peak];
    o(x, y, r, 3, shade);
    b(x - 4, y - r - 2, 9, r + 3, ink);
    b(x - 3, y - r, 7, r, timber);
    b(x - 2, y - r, 3, r, wood);
    b(x - 6, y, 13, 1, timber);
    b(x - 1, y - 6, 1, 5, timber);
    let blobs = [
      [-0.6, -0.82, 0.53],
      [0.59, -0.9, 0.55],
      [0, -0.85, 0.75],
      [-0.38, -1.49, 0.57],
      [0.4, -1.53, 0.55],
      [0, -1.93, 0.56],
    ];
    for (let [dx, dy, s] of blobs) {
      let cx = x + Math.round(dx * r),
        cy = y + Math.round(dy * r),
        size = Math.ceil(s * r);
      o(cx, cy, size, size, v);
      o(cx, cy - 1, size - 1, size - 2, a);
      o(cx, cy - 3, size - 2, size - 3, m);
      o(cx - 1, cy - 4, size - 3, size - 4, l);
      for (let i = 0; i < 9; i++)
        b(
          cx + rand(size) - size / 2,
          cy - rand(size) + 1,
          rand(3) + 1,
          2,
          i % 3 ? l : h,
        );
    }
    for (let i = 0; i < r; i++) {
      let tx = x + rand(r * 1.6) - r * 0.8,
        ty = y - r * 0.65 - rand(r * 1.36);
      b(tx, ty, 3, 1, m);
      b(tx + 1, ty - 1, 2, 1, l);
      if (!pink && !winter && i % 5 === 1) {
        b(tx, ty, 3, 3, "b83537");
        b(tx, ty, 2, 2, "ff6240");
        b(tx, ty, 1, 1, cream);
      }
    }
  }
  for (let i = 0; i < W; i += 19)
    if (i < 115 || i > 276 || (i > 154 && i < 210))
      tree(i, 71 + rand(4), 9 + rand(5), spring && i % 3 === 0);
  function fence(x, end, y) {
    for (let j of [y - 9, y - 4]) {
      b(x, j, end - x, 4, timber);
      b(x, j, end - x, 2, wood);
      b(x, j, end - x, 1, gold);
    }
    for (let i = x; i <= end; i += 13) {
      b(i - 2, y - 12, 5, 14, timber);
      b(i - 1, y - 13, 3, 1, timber);
      b(i - 1, y - 11, 3, 12, wood);
      b(i - 1, y - 11, 1, 12, gold);
      b(i - 1, y - 8, 2, 1, timber);
      b(i - 1, y - 12, 3, 2, cream);
    }
  }
  fence(0, 78, 85);
  fence(123, 353, 80);
  // Mill on the hill
  for (let j = 0; j < 32; j++) {
    let a = 7 + (j >> 3);
    b(252 - a, 40 + j, 2 * a, 1, timber);
    b(253 - a, 40 + j, 2 * a - 2, 1, cream);
    b(252 + a - 5, 40 + j, 4, 1, "e2ac72");
  }
  for (let j = 0; j < 13; j++) {
    b(252 - j, 30 + j, 2 * j + 1, 1, ink);
    if (j > 1) b(253 - j, 30 + j, j * 2 - 2, 1, "cc4730");
  }
  b(249, 62, 6, 10, timber);
  b(250, 51, 4, 5, ink);
  // Red timber barn, loft and cross-braced double doors
  o(83, 85, 49, 5, shade);
  b(40, 50, 79, 36, ink);
  b(41, 51, 77, 34, "b83232");
  for (let i = 43; i < 118; i += 4) b(i, 54, 2, 30, "e55733");
  b(40, 81, 79, 4, timber);
  b(41, 81, 77, 2, gold);
  b(51, 27, 9, 16, ink);
  b(52, 28, 7, 15, timber);
  b(50, 26, 11, 3, wood);
  for (let j = 0; j < 30; j++) {
    let d = Math.floor(j * 0.79),
      v = 94 - d;
    b(v - 33, 24 + j, 2 * d + 38, 1, ink);
    b(
      v - 31,
      24 + j,
      2 * d + 34,
      1,
      j % 6 === 0 ? "8d3031" : j % 6 === 1 ? "ff9950" : "d64c31",
    );
    for (let k = 0; k < 3; k++)
      b(
        v - 30 + ((k * 11 + Math.floor(j / 6) * 4) % 30),
        24 + j,
        1,
        1,
        "af3a2c",
      );
    b(v, 24 + j, d * 2 + 4, 1, ink);
    b(v + 1, 24 + j, d * 2 + 2, 1, cream);
    if (d > 2) b(v + 4, 24 + j, d * 2 - 4, 1, "dd4432");
  }
  b(40, 54, 33, 3, ink);
  b(41, 54, 31, 1, "ffbf6e");
  for (let x of [42, 72, 116]) b(x, 57, 2, 27, cream);
  for (let x of [51, 90]) {
    let y = x === 51 ? 62 : 42;
    b(x - 1, y - 1, 13, 13, timber);
    b(x, y, 11, 11, cream);
    b(x + 1, y + 1, 9, 9, "476080");
    b(x + 1, y + 1, 9, 2, "273852");
    b(x + 5, y, 1, 11, cream);
    b(x, y + 5, 11, 1, cream);
  }
  b(80, 58, 31, 28, ink);
  b(81, 59, 29, 26, cream);
  b(83, 61, 25, 24, "ad3028");
  for (let j = 0; j < 23; j++) {
    b(83 + j, 61 + j, 2, 1, cream);
    b(105 - j, 61 + j, 2, 1, cream);
  }
  b(95, 61, 1, 24, ink);
  b(79, 57, 33, 2, gold);
  tree(13, 100, 24, spring);
  tree(352, 88, 21, spring);
  tree(381, 95, 16);
  // Pond and reeds
  for (let [a, z, c] of [
    [0, 0, shade],
    [1, 0, "d48b47"],
    [2, 1, "ffdc8e"],
    [3, 2, "52acc7"],
    [4, 4, "70dfed"],
  ]) {
    o(339, 134 + z, 47 - a, 25 - a, c);
    o(363, 122 + z, 30 - a, 20 - a, c);
  }
  for (let i = 0; i < 35; i++)
    b(
      315 + rand(70),
      119 + rand(32),
      rand(7) + 2,
      1,
      rand(2) ? "bdffff" : "41bfd9",
    );
  for (let [x, y] of [
    [314, 132],
    [348, 144],
    [365, 117],
  ]) {
    o(x, y, 5, 2, "438f55");
    b(x - 3, y - 1, 7, 1, "a1d958");
    b(x, y - 3, 3, 2, "ff8cad");
    b(x + 1, y - 4, 1, 2, white);
  }
  for (let x of [300, 304, 309, 373, 378]) {
    const y = x > 360 ? 108 : 126;
    b(x, y - 8, 1, 10, dark);
    b(x - 1, y - 10, 2, 5, timber);
  }
  // Four weeks, Monday-independent, oldest day at the back left.
  for (let row = 0; row < 4; row++) {
    let y = 88 + row * 14,
      x = 135 - row * 4;
    b(x - 3, y + 1, 129, 14, shade);
    b(x - 2, y, 127, 14, timber);
    b(x, y, 123, 12, soil);
    b(x, y, 123, 2, "e58849");
    for (let j = 0; j < 31; j++)
      b(x + rand(120), y + 2 + rand(9), 2, 1, "c67039");
    for (let i = 0; i < 7; i++) {
      let n = data.days[row * 7 + i],
        tx = x + 7 + i * 18;
      o(tx, y + 7, 6, 2, timber);
      if (n === 0) {
        b(tx, y + 5, 2, 1, gold);
        continue;
      }
      stamp(b, n < 3 ? "sprout" : f.crop, tx - 4, y + (n < 3 ? 2 : -3));
      if (n >= 6)
        (b(tx + 5, y - 4, 1, 3, white), b(tx + 4, y - 3, 3, 1, white));
    }
  }
  fence(0, 52, 126);
  for (let i = 0; i < 140; i++) {
    let x = rand(W),
      y = 83 + rand(69);
    if (
      (y < 91 && x < 127) ||
      (x > 60 && x < 120) ||
      (x > 117 && x < 263) ||
      (x > 290 && y > 103)
    )
      continue;
    b(x, y, 3, 1, shade);
    b(x + 1, y - 2, 1, 3, dark);
    if (i % 2) {
      b(x, y - 3, 3, 2, [white, "ff8196", "ffcf24"][rand(3)]);
      b(x + 1, y - 4, 1, 1, white);
    }
  }
  tree(5, 161, 23);
  tree(379, 167, 17, spring);
  if (placed.includes("flowers"))
    for (let i = 0; i < 6; i++)
      stamp(b, "flowers", 17 + i * 9, 113 + (i % 2) * 3);
  if (placed.includes("flags")) {
    for (const x of [132, 212]) b(x, 49, 2, 31, timber);
    for (let i = 0; i <= 80; i++) {
      let y = 51 + Math.floor(9 * Math.sin((Math.PI * i) / 80));
      b(133 + i, y, 1, 2, timber);
      const h = 7 - 2 * Math.abs((i % 10) - 5);
      if (h > 0)
        b(
          133 + i,
          y + 1,
          1,
          h,
          ["f35342", "ffdf44", "5289f4", "fff6dd"][Math.floor(i / 10) % 4],
        );
    }
  }
  if (placed.includes("picnic")) {
    for (let y = 0; y < 14; y++)
      for (let x = 0; x < 29; x++)
        b(
          23 + x,
          133 + y,
          1,
          1,
          ((x >> 2) + (y >> 2)) % 2 ? "fff5dc" : "ff6c66",
        );
    stamp(b, "berry", 32, 131);
  }
  const built = f.game?.farm?.built || [];
  if (built.includes("mill")) {
    // Grain store beside the windmill, with a corn sign.
    o(225, 76, 14, 3, shade);
    b(213, 53, 23, 24, timber);
    for (let i = 0; i < 5; i++) {
      b(214 + i * 4, 54, 4, 22, i % 2 ? gold : cream);
      b(214 + i * 4, 54, 1, 22, wood);
    }
    for (let j = 0; j < 11; j++) {
      b(224 - j, 43 + j, j * 2 + 1, 2, ink);
      if (j > 0) b(225 - j, 43 + j, j * 2 - 1, 1, "de5841");
    }
    b(212, 55, 25, 2, timber);
    b(219, 65, 11, 12, timber);
    b(221, 66, 7, 10, wood);
    b(222, 69, 2, 2, cream);
    stamp(b, "corn", 220, 54);
  }
  if (built.includes("pier")) {
    for (let x of [304, 324, 343]) {
      b(x, 130, 4, 11, timber);
      b(x + 1, 130, 2, 9, wood);
    }
    for (let y = 0; y < 3; y++) {
      b(297, 122 + y * 4, 51, 4, timber);
      b(298, 122 + y * 4, 49, 3, wood);
      b(298, 122 + y * 4, 48, 1, gold);
    }
    for (let x of [303, 323, 343]) {
      b(x, 117, 4, 9, timber);
      b(x + 1, 118, 2, 6, wood);
      b(x, 117, 4, 2, cream);
    }
  }
  if (built.includes("hive")) {
    for (let x of [141, 159]) {
      b(x - 3, 69, 9, 8, timber);
      b(x - 5, 66, 13, 9, ink);
      for (let k = 0; k < 4; k++)
        b(x - 4, 65 + k * 2, 11, 2, k % 2 ? gold : "ffe26a");
      b(x - 6, 62, 15, 3, timber);
      b(x - 4, 61, 11, 2, cream);
      b(x, 70, 3, 3, ink);
    }
  }
  const walls = {
    berry: ["964966", "cc6373", "dc757c", "a54359", "eb8781", "ad5269"],
    corn: ["336874", "56999d", "6cb0aa", "365f74", "71b5ac", "35677a"],
  };
  let farmLayer = flush();
  if (walls[f.crop])
    ["b83232", "e55733", "dd4432", "8d3031", "d64c31", "ad3028"].forEach(
      (c, i) =>
        (farmLayer = farmLayer.replaceAll("#" + c, "#" + walls[f.crop][i])),
    );
  svg += farmLayer;
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 21; i++) {
      let x = 252 + (j === 0 ? i : j === 2 ? -i : 0),
        y = 42 + (j === 1 ? i : j === 3 ? -i : 0);
      b(x, y, 1, 1, timber);
      if (i > 5) {
        let u = x - (j === 1 ? 5 : 0),
          v = y - (j === 2 ? 5 : 0);
        b(u, v, j % 2 ? 6 : 1, j % 2 ? 1 : 6, timber);
        if (i < 20 && i % 5 !== 1)
          b(
            u + (j % 2 ? 1 : 0),
            v + (j % 2 ? 0 : 1),
            j % 2 ? 4 : 1,
            j % 2 ? 1 : 4,
            cream,
          );
      }
    }
  }
  o(252, 42, 3, 3, ink);
  o(252, 42, 2, 2, gold);
  svg += layer("spin");
  for (let [i, [x, y]] of [
    [274, 94],
    [43, 102],
    [291, 86],
    [62, 130],
    [270, 124],
  ].entries()) {
    if (i > 0 && data.days.filter(Boolean).length < i * 5) continue;
    o(x + 6, y + 11, 7, 2, shade);
    svg += flush();
    stamp(b, f.pet, x, y);
    svg += layer("hop", i * 1.3);
  }
  if (built.includes("hive")) {
    for (let [x, y] of [
      [132, 59],
      [159, 43],
      [147, 51],
    ]) {
      b(x, y, 6, 3, ink);
      b(x + 1, y, 2, 2, "ffdf31");
      b(x + 4, y, 1, 2, "ffdf31");
      b(x, y - 2, 2, 2, white);
      b(x + 3, y - 2, 2, 2, white);
    }
    svg += layer("float");
  }
  if (placed.includes("duck")) {
    stamp(
      b,
      "duck",
      built.includes("pier") ? 352 : 338,
      built.includes("pier") ? 129 : 116,
    );
    svg += layer("bob", 1);
  }
  stamp(b, "heart", 277, 83);
  svg += layer("bob");
  for (let i = 0; i < 3; i++) {
    o(55 + i * 3, 21 - 7 * i, 2 + i, 2 + i, "fff9e9");
  }
  svg += layer("smoke");
  if (winter) {
    for (let i = 0; i < 96; i++) b(rand(W), rand(H), 1, 1, white);
    svg += layer("snow");
  }
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 152" width="1152" height="456" role="img" aria-label="' +
    escapeXML(f.name + " · " + f.repo) +
    '" shape-rendering="crispEdges"><style>@media(prefers-reduced-motion:no-preference){.spin{transform-origin:252px 42px;animation:s 18s linear infinite}.float{animation:f 20s ease-in-out infinite alternate}.hop{animation:h 5s infinite}.bob{animation:b 2s infinite alternate}.smoke{animation:m 4s infinite}.snow{animation:n 4s linear infinite}}@keyframes s{to{transform:rotate(360deg)}}@keyframes f{to{transform:translateX(18px)}}@keyframes h{0%,74%,82%,90%,100%{transform:translateY(0)}78%,86%{transform:translateY(-3px)}}@keyframes b{to{transform:translateY(-3px)}}@keyframes m{from{opacity:.85}to{opacity:0;transform:translate(6px,-10px)}}@keyframes n{to{transform:translate(-5px,12px);opacity:0}}</style>' +
    svg +
    "</svg>"
  );
}
