/**
 * Rug patterns, drawn knot by knot on a small grid. Everything here is plain
 * data, so the same pattern can become an SVG on the server (borders, share
 * images) or be knotted on a canvas in the browser (see loom.ts).
 */
export const YARN = {
  madder: "#951426",
  madderDeep: "#5f0c1b",
  indigo: "#1a2558",
  indigoDeep: "#0e1536",
  wool: "#f4e6c8",
  saffron: "#eba52f",
  rose: "#e0705f",
  teal: "#3aa394",
  lapis: "#11566b",
  lapisDeep: "#0a3a49",
  green: "#0f4a43",
  greenDeep: "#08312d",
  plum: "#4b1244",
  plumDeep: "#300a2c",
  walnut: "#4d2c1b",
  walnutDeep: "#321a0f",
  camel: "#c08a52",
  night: "#16090f",
  sky: "#7fb2dc",
} as const;

export type Yarn = keyof typeof YARN;
export const YARNS = Object.keys(YARN) as Yarn[];

/** Background colours; each has a matching `ground-*` class in globals.css. */
export type Ground = "madder" | "indigo" | "green" | "plum" | "walnut" | "lapis" | "saffron";

const DEEP: Record<Ground, Yarn> = {
  madder: "madderDeep",
  indigo: "indigoDeep",
  green: "greenDeep",
  plum: "plumDeep",
  walnut: "walnutDeep",
  lapis: "lapisDeep",
  saffron: "camel",
};

export class Grid {
  readonly cells: Yarn[];

  constructor(
    readonly width: number,
    readonly height: number,
    fill: Yarn
  ) {
    this.cells = new Array<Yarn>(width * height).fill(fill);
  }

  set(x: number, y: number, yarn: Yarn) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    if (cx < 0 || cy < 0 || cx >= this.width || cy >= this.height) return;
    this.cells[cy * this.width + cx] = yarn;
  }

  get(x: number, y: number): Yarn {
    return this.cells[y * this.width + x];
  }

  rect(x: number, y: number, width: number, height: number, yarn: Yarn) {
    for (let j = 0; j < height; j++) {
      for (let i = 0; i < width; i++) this.set(x + i, y + j, yarn);
    }
  }

  /** Fills every knot around a centre for which `test(dx, dy)` is true. */
  shape(cx: number, cy: number, r: number, yarn: Yarn, test: (dx: number, dy: number) => boolean) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) if (test(dx, dy)) this.set(cx + dx, cy + dy, yarn);
    }
  }

  disc(cx: number, cy: number, r: number, yarn: Yarn) {
    this.shape(cx, cy, r, yarn, (dx, dy) => dx * dx + dy * dy <= r * r + r * 0.6);
  }

  diamond(cx: number, cy: number, r: number, yarn: Yarn) {
    this.shape(cx, cy, r, yarn, (dx, dy) => Math.abs(dx) + Math.abs(dy) <= r);
  }

  /** The eight-pointed star of Afghan and Turkmen rugs. */
  star(cx: number, cy: number, r: number, yarn: Yarn) {
    const side = Math.round(r * 0.7);
    this.shape(cx, cy, r, yarn, (dx, dy) => {
      const ax = Math.abs(dx);
      const ay = Math.abs(dy);
      return ax + ay <= r || (ax <= side && ay <= side);
    });
  }

  line(x0: number, y0: number, x1: number, y1: number, yarn: Yarn) {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i++) {
      this.set(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, yarn);
    }
  }

  /** Fills the outline through `points`, given as knots from a centre. */
  polygon(cx: number, cy: number, points: [number, number][], yarn: Yarn) {
    const r = Math.ceil(Math.max(...points.flat().map(Math.abs)));
    this.shape(cx, cy, r, yarn, (dx, dy) => {
      let inside = false;
      points.forEach(([x1, y1], i) => {
        const [x0, y0] = points[(i || points.length) - 1];
        if (y0 > dy !== y1 > dy && dx < ((x1 - x0) * (dy - y0)) / (y1 - y0) + x0) inside = !inside;
      });
      return inside;
    });
  }

  flower(cx: number, cy: number, petal: Yarn, heart: Yarn) {
    for (const [dx, dy] of [
      [0, -2],
      [0, 2],
      [-2, 0],
      [2, 0],
    ]) {
      this.diamond(cx + dx, cy + dy, 1, petal);
    }
    this.set(cx, cy, heart);
  }
}

/** Half the width and height of `gul`, in knots. */
export const GUL = { x: 14, y: 11 };

/**
 * The medallion that fills the field of a red Afghan carpet: a stepped ivory
 * edge, a dark blue cross and an octagon at its heart.
 */
export function gul(g: Grid, cx: number, cy: number) {
  const step = (value: number) => Math.floor(Math.abs(value) / 2) * 2;
  const layer = (scale: number, yarn: Yarn) =>
    g.shape(cx, cy, GUL.x, yarn, (dx, dy) => step(dx) / GUL.x + step(dy) / GUL.y <= scale);
  layer(0.94, "wool");
  layer(0.78, "madderDeep");
  layer(0.5, "indigoDeep");
  g.rect(cx - 9, cy - 1, 19, 3, "indigoDeep");
  g.rect(cx - 1, cy - 7, 3, 15, "indigoDeep");
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) g.set(cx + sx * 6, cy + sy * 4, "saffron");
    g.set(cx + sx * 9, cy, "rose");
    g.set(cx, cy + sx * 7, "rose");
  }
  const octagon = (r: number, yarn: Yarn) =>
    g.shape(cx, cy, r, yarn, (dx, dy) => Math.abs(dx) + Math.abs(dy) <= r * 1.5);
  octagon(4, "rose");
  octagon(3, "madder");
  g.diamond(cx, cy, 1, "indigoDeep");
  g.set(cx, cy, "saffron");
}

type Motif = (grid: Grid, cx: number, cy: number) => void;

/** FundEvolve: its spending ring, set in a star medallion. */
const chart: Motif = (g, cx, cy) => {
  g.star(cx, cy, 25, "saffron");
  g.star(cx, cy, 23, "madder");
  g.star(cx, cy, 21, "wool");
  g.star(cx, cy, 19, "plumDeep");
  const slices: [number, Yarn][] = [
    [0.6, "rose"],
    [0.78, "saffron"],
    [0.96, "teal"],
    [1, "wool"],
  ];
  g.shape(cx, cy, 14, "wool", (dx, dy) => {
    const d = Math.hypot(dx, dy);
    if (d > 13.6 || d < 6) return false;
    const turn = (Math.atan2(dy, dx) / (Math.PI * 2) + 1) % 1;
    g.set(cx + dx, cy + dy, slices.find(([end]) => turn <= end)![1]);
    return false;
  });
  g.flower(cx, cy, "saffron", "madder");
  if (cx < 62) return;
  for (const side of [-1, 1]) {
    [6, 11, 17, 24].forEach((height, i) => {
      const x = cx + side * (34 + i * 5) - 1;
      g.rect(x, cy + 14 - height, 3, height, (["rose", "saffron", "teal", "wool"] as Yarn[])[i]);
    });
    g.rect(side < 0 ? cx - 52 : cx + 32, cy + 15, 21, 1, "saffron");
  }
};

/** YAR: an open book under a star, with an answer sheet below. */
const book: Motif = (g, cx, cy) => {
  for (let y = 0; y < 5; y++) g.rect(cx - y * 2 - 1, cy - 24 + y, y * 4 + 3, 1, "indigo");
  g.star(cx, cy - 18, 7, "saffron");
  g.star(cx, cy - 18, 5, "madder");
  g.star(cx, cy - 18, 3, "wool");
  for (const side of [-1, 1]) {
    for (let i = 0; i <= 25; i++) {
      const top = cy - 5 + Math.round(3 * Math.cos((i / 25) * Math.PI * 1.1));
      const x = cx + side * (i + 1);
      g.rect(x, top - 1, 1, 24, "saffron");
      g.rect(x, top, 1, 20, "wool");
      if (i > 3 && i < 22) {
        for (const row of [4, 8, 12, 16]) {
          if (!(row === 16 && i > 13)) g.set(x, top + row, row === 4 ? "madder" : "indigo");
        }
      }
    }
  }
  g.rect(cx, cy - 2, 1, 22, "madder");
  for (let i = -3; i <= 3; i++) {
    g.disc(cx + i * 7, cy + 25, 2, "saffron");
    if (i !== 1) g.disc(cx + i * 7, cy + 25, 1, "indigoDeep");
  }
};

/** SyncSlabs: veined stone slabs standing in a rack. */
const slabs: Motif = (g, cx, cy) => {
  const stones: [Yarn, Yarn, Yarn][] = [
    ["night", "camel", "wool"],
    ["wool", "camel", "rose"],
    ["teal", "wool", "saffron"],
  ];
  stones.forEach(([stone, vein, fleck], i) => {
    const x = cx - 31 + i * 22;
    const top = cy - 21 + (i === 1 ? -4 : 0);
    const height = cy + 18 - top;
    g.rect(x - 1, top - 1, 20, height + 1, "saffron");
    g.rect(x, top, 18, height, stone);
    for (let k = 0; k < height; k++) {
      const drift = Math.sin(k * 0.55 + i * 2) * 3;
      const a = x + 4 + k * 0.28 + drift;
      if (a > x && a < x + 17) g.rect(Math.round(a), top + k, 2, 1, vein);
      const b = x + 15 - k * 0.2 + drift * 0.6;
      if (k % 5 !== 0 && b > x && b < x + 18) g.set(b, top + k, fleck);
    }
  });
  g.rect(cx - 37, cy + 18, 74, 3, "saffron");
  g.rect(cx - 33, cy + 21, 4, 4, "camel");
  g.rect(cx + 29, cy + 21, 4, 4, "camel");
};

/** Hesab Ketab: one building on one electricity line, its homes lit. */
const building: Motif = (g, cx, cy) => {
  g.line(cx - 60, cy - 18, cx - 17, cy - 12, "wool");
  g.line(cx + 17, cy - 12, cx + 60, cy - 18, "wool");
  for (let step = 0; step < 4; step++)
    g.rect(cx - 17 + step * 4, cy - 17 - step * 2, 35 - step * 8, 2, "saffron");
  g.rect(cx - 17, cy - 15, 35, 39, "madder");
  g.rect(cx - 15, cy - 13, 31, 37, "madderDeep");
  const lit: Yarn[] = [
    "saffron",
    "wool",
    "saffron",
    "rose",
    "saffron",
    "night",
    "wool",
    "saffron",
    "teal",
  ];
  lit.forEach((yarn, i) => {
    const x = cx - 13 + (i % 3) * 10;
    const y = cy - 11 + Math.floor(i / 3) * 9;
    g.rect(x, y, 7, 6, yarn);
    g.rect(x + 3, y, 1, 6, "madderDeep");
  });
  g.rect(cx - 3, cy + 16, 7, 8, "saffron");
  g.rect(cx - 1, cy + 18, 3, 6, "night");
  g.rect(cx - 24, cy + 24, 49, 2, "wool");
  for (let i = 0; i < 5; i++) {
    g.rect(cx - 26 - i, cy - 25 + i, 3, 1, "saffron");
    g.rect(cx - 25 - i, cy - 20 + i, 3, 1, "saffron");
  }
};

/** Saraya: a beaded necklace with a pendant. */
const necklace: Motif = (g, cx, cy) => {
  const strand = (spread: number, depth: number, r: number, count: number, yarns: Yarn[]) => {
    for (let i = 0; i <= count; i++) {
      const t = (i / count) * 2 - 1;
      const x = cx + Math.round(Math.sin((t * Math.PI) / 2) * spread);
      const y = cy - 23 + Math.round(Math.cos((t * Math.PI) / 2) * depth);
      g.disc(x, y, r, yarns[Math.abs(i - count / 2) % yarns.length]);
    }
  };
  strand(29, 33, 2, 22, ["saffron", "wool", "teal"]);
  strand(19, 21, 1, 18, ["wool", "saffron"]);
  g.diamond(cx, cy + 17, 9, "saffron");
  g.diamond(cx, cy + 17, 7, "night");
  g.diamond(cx, cy + 17, 5, "teal");
  g.diamond(cx, cy + 17, 2, "wool");
  for (const dx of [-5, 0, 5]) g.disc(cx + dx, cy + (dx ? 24 : 28), 1, "saffron");
};

/** Setaragan Zirak, "bright stars": a star with smaller ones around it, and two pencils. */
const stars: Motif = (g, cx, cy) => {
  (["wool", "madder", "saffron", "madder", "wool"] as Yarn[]).forEach((yarn, i) =>
    g.star(cx, cy - 1, 15 - i * 3, yarn)
  );
  const small: [number, number, Yarn][] = [
    [20, -17, "saffron"],
    [20, 16, "rose"],
    [0, -22, "rose"],
    [0, 21, "saffron"],
  ];
  for (const [dx, dy, yarn] of small) {
    for (const x of [cx - dx, cx + dx]) {
      g.star(x, cy + dy, 4, yarn);
      g.star(x, cy + dy, 2, "lapisDeep");
      g.set(x, cy + dy, "wool");
    }
  }
  for (const x of [cx - 31, cx + 31]) {
    for (let i = 0; i < 5; i++)
      g.rect(
        x - Math.floor(i / 1.7),
        cy - 22 + i,
        Math.floor(i / 1.7) * 2 + 1,
        1,
        i < 2 ? "night" : "wool"
      );
    g.rect(x - 2, cy - 17, 5, 31, "saffron");
    g.rect(x, cy - 17, 1, 31, "camel");
    g.rect(x - 2, cy + 14, 5, 2, "wool");
    g.rect(x - 2, cy + 16, 5, 4, "rose");
  }
};

/** The hooked knife (changak): red handle, steel blade and a hook at its tip. */
const knife: Motif = (g, cx, cy) => {
  // Handle.
  g.polygon(cx, cy, [[3, -5], [27, -21], [32, -21], [33, -18], [30, -14], [6, 0]], "rose");
  g.polygon(cx, cy, [[4, -3], [30, -20], [32, -18], [30, -14], [6, 0]], "madder");
  g.line(cx + 8, cy - 7, cx + 27, cy - 19, "wool");
  g.polygon(cx, cy, [[1, -4], [4, -6], [8, 0], [6, 2]], "saffron");
  // Blade, light along its back and dark towards the edge.
  g.polygon(cx, cy, [[1, -4], [6, 2], [5, 8], [1, 11], [-17, 18], [-25, 17], [-24, 14]], "sky");
  g.polygon(cx, cy, [[1, -4], [4, -1], [-20, 15], [-25, 16], [-24, 14]], "wool");
  // Hook.
  g.line(cx - 24, cy + 15, cx - 31, cy + 18, "wool");
  g.line(cx - 24, cy + 16, cx - 31, cy + 19, "sky");
  g.line(cx - 32, cy + 19, cx - 33, cy + 22, "wool");
  g.line(cx - 32, cy + 23, cx - 30, cy + 23, "wool");
};

/** The knife with yarn on its hook, and the ball it comes from. */
const hook: Motif = (g, cx, cy) => {
  g.disc(cx + 20, cy + 15, 10, "saffron");
  for (const i of [-6, -2, 2, 6])
    g.line(cx + 12 + Math.abs(i) / 3, cy + 15 + i, cx + 25 - Math.abs(i) / 3, cy + 11 + i, "camel");
  for (const i of [-4, 0, 4]) g.line(cx + 18 + i, cy + 22, cx + 22 + i, cy + 17, "wool");
  for (let x = -30; x <= 14; x++) {
    g.rect(cx + x, cy + 24 + Math.round(Math.sin((x + 30) / 6) * 1.6), 1, 2, "saffron");
  }
  knife(g, cx, cy - 2);
  // The yarn, caught on the hook.
  g.line(cx - 31, cy + 19, cx - 31, cy + 24, "saffron");
  g.line(cx - 30, cy + 19, cx - 30, cy + 25, "saffron");
};

/** The comb (shana), beating down the last row of knots. */
const comb: Motif = (g, cx, cy) => {
  // Finished rows, and the warp the next ones will be tied on.
  for (let x = -32; x <= 32; x += 4) g.rect(cx + x, cy - 24, 1, 44, "camel");
  const rows: Yarn[][] = [
    ["saffron", "madder", "madder", "wool"],
    ["madder", "wool", "teal", "wool"],
    ["madder", "saffron", "madder", "madder"],
  ];
  rows.forEach((row, j) => {
    for (let i = 0; i < 34; i++) g.rect(cx - 34 + i * 2, cy + 19 + j * 3, 2, 3, row[i % 4]);
  });
  // Handle, flared at the end and narrow where the hand holds it.
  g.polygon(cx, cy, [[-5, -24], [5, -24], [6, -21], [3, -13], [4, -7], [-4, -7], [-3, -13], [-6, -21]], "sky");
  g.rect(cx - 2, cy - 22, 2, 15, "wool");
  // Head and teeth.
  g.polygon(cx, cy, [[-4, -8], [4, -8], [19, -1], [19, 5], [-19, 5], [-19, -1]], "sky");
  g.polygon(cx, cy, [[-4, -7], [0, -7], [-9, 0], [-17, 0]], "wool");
  g.rect(cx - 18, cy + 4, 37, 1, "night");
  for (let x = -18; x <= 18; x += 4) {
    g.rect(cx + x - 1, cy + 5, 3, 10, "sky");
    g.rect(cx + x - 1, cy + 5, 1, 10, "wool");
    g.rect(cx + x, cy + 15, 1, 4, "sky");
  }
};

/** A thread cut in two, for a page that isn't there. */
const cutThread: Motif = (g, cx, cy) => {
  const strand = (from: number, to: number, y: (x: number) => number) => {
    for (let x = from; x <= to; x++) {
      const at = cy + Math.round(y(x));
      g.rect(cx + x, at, 1, 3, "saffron");
      if (x % 3 === 0) g.set(cx + x, at + 1, "camel");
    }
  };
  strand(-36, -14, (x) => -14 + Math.sin(x / 5) * 1.5);
  strand(12, 36, (x) => 15 + Math.sin(x / 5) * 1.5);
  // Frayed ends.
  for (const dy of [-3, 0, 3]) {
    g.line(cx - 14, cy - 13, cx - 9, cy - 13 + dy, "saffron");
    g.line(cx + 12, cy + 15, cx + 7, cy + 15 + dy, "saffron");
  }
  knife(g, cx, cy);
};

const medallion: Motif = (g, cx, cy) => {
  (["saffron", "madder", "wool", "indigo", "rose", "saffron"] as Yarn[]).forEach((yarn, i) =>
    g.star(cx, cy, 25 - i * 4, yarn)
  );
};

/**
 * Patterns by case study slug, then the weaving tools and the missing page. A
 * project without one gets a plain medallion.
 */
const PATTERNS: Record<string, { ground: Ground; motif: Motif }> = {
  fundevolve: { ground: "plum", motif: chart },
  yar: { ground: "indigo", motif: book },
  syncslabs: { ground: "walnut", motif: slabs },
  "hesab-ketab": { ground: "green", motif: building },
  "setaragan-zirak": { ground: "lapis", motif: stars },
  saraya: { ground: "madder", motif: necklace },
  changak: { ground: "green", motif: hook },
  shana: { ground: "plum", motif: comb },
  "not-found": { ground: "indigo", motif: cutThread },
};

export const groundOf = (slug: string): Ground => PATTERNS[slug]?.ground ?? "madder";

/** A project's rug: a framed field with its motif in the middle. */
export function projectRug(slug: string, width: number, height: number): Grid {
  const ground = groundOf(slug);
  const deep = DEEP[ground];
  const g = new Grid(width, height, ground);
  const cx = Math.floor(width / 2);
  const cy = Math.floor(height / 2);

  // A lattice of flowers, mirrored around the middle and clear of the motif.
  for (let j = -8; j <= 8; j++) {
    for (let i = -20; i <= 20; i++) {
      if ((i + j) % 2) continue;
      const x = cx + i * 8;
      const y = cy + j * 9;
      if (x < 10 || y < 10 || x > width - 11 || y > height - 11) continue;
      if (Math.abs(x - cx) < 60 && Math.abs(y - cy) < 36) continue;
      g.flower(x, y, (["rose", "teal", "saffron"] as Yarn[])[Math.abs(i) % 3], "wool");
    }
  }
  (PATTERNS[slug]?.motif ?? medallion)(g, cx, cy);

  const frame = (inset: number, yarn: Yarn) => {
    g.rect(inset, inset, width - inset * 2, 1, yarn);
    g.rect(inset, height - 1 - inset, width - inset * 2, 1, yarn);
    g.rect(inset, inset, 1, height - inset * 2, yarn);
    g.rect(width - 1 - inset, inset, 1, height - inset * 2, yarn);
  };
  for (const inset of [0, 1, 2, 3, 4]) frame(inset, deep);
  frame(5, "saffron");
  // Crosses run out from the middle of each side and stop short of the corners,
  // which get a small diamond of their own.
  for (let i = 0; cx + i * 4 < width - 7; i++) {
    for (const x of [cx - i * 4, cx + i * 4]) {
      for (const y of [2, height - 3]) if (x > 6) g.diamond(x, y, 1, "wool");
    }
  }
  for (let i = 0; cy + i * 4 < height - 7; i++) {
    for (const y of [cy - i * 4, cy + i * 4]) {
      for (const x of [2, width - 3]) if (y > 6) g.diamond(x, y, 1, "wool");
    }
  }
  for (const x of [2, width - 3]) {
    for (const y of [2, height - 3]) {
      g.diamond(x, y, 2, "saffron");
      g.diamond(x, y, 1, "madder");
    }
  }
  return g;
}

/** The grid as an SVG image, with neighbouring knots of one colour merged. */
export function toSvg(grid: Grid): string {
  const paths = new Map<Yarn, string>();
  for (let y = 0; y < grid.height; y++) {
    for (let x = 0; x < grid.width;) {
      const yarn = grid.get(x, y);
      let end = x + 1;
      while (end < grid.width && grid.get(end, y) === yarn) end++;
      paths.set(yarn, `${paths.get(yarn) ?? ""}M${x} ${y}h${end - x}v1h${x - end}z`);
      x = end;
    }
  }
  const body = [...paths].map(([yarn, d]) => `<path fill="${YARN[yarn]}" d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${grid.width}" height="${grid.height}" viewBox="0 0 ${grid.width} ${grid.height}" shape-rendering="crispEdges">${body}</svg>`;
}

/** Pixels per knot in the images below, enough to show the strands clearly. */
const KNOT = 8;

/** The shading of one knot, as a pattern to lay over any yarn. */
const STRANDS = `<pattern id="k" width="1" height="1" patternUnits="userSpaceOnUse"><path fill-opacity=".32" d="M0 0L.5 .28L1 0zM0 .66L.5 1L1 .66V1H0z"/><path fill="#fff" fill-opacity=".08" d="M0 0L.5 .28V1L0 .66z"/><path fill-opacity=".06" d="M1 0L.5 .28V1L1 .66z"/></pattern>`;

/**
 * Like `toSvg`, with every knot showing its two slanted strands, as loom.ts draws
 * them: light on the left, darker on the right, and shadow in between.
 */
function toKnots(grid: Grid): string {
  const { width, height } = grid;
  const flat = toSvg(grid).replace(/^<svg[^>]*>|<\/svg>$/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width * KNOT}" height="${height * KNOT}" viewBox="0 0 ${width} ${height}">${STRANDS}<g shape-rendering="crispEdges">${flat}</g><path fill="url(#k)" d="M0 0h${width}v${height}H0z"/></svg>`;
}

export const svgUrl = (svg: string): string =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/**
 * A border as one image: four corners with one repeat of each side between them,
 * for CSS `border-image`. `knot` gives the yarn at `along` knots from the start
 * of a repeat and `deep` knots in from the edge, and `corner` the yarn in the
 * corner. Both are mirrored, so every line runs on around the turn.
 */
function borderFrame(
  depth: number,
  repeat: number,
  knot: (along: number, deep: number) => Yarn,
  corner: (x: number, y: number) => Yarn
): Grid {
  const size = depth * 2 + repeat;
  const g = new Grid(size, size, "night");
  for (let i = 0; i < repeat; i++) {
    for (let deep = 0; deep < depth; deep++) {
      const yarn = knot(Math.min(i, repeat - 1 - i), deep);
      const far = size - 1 - deep;
      g.set(depth + i, deep, yarn);
      g.set(depth + i, far, yarn);
      g.set(deep, depth + i, yarn);
      g.set(far, depth + i, yarn);
    }
  }
  for (let y = 0; y < depth; y++) {
    for (let x = 0; x < depth; x++) {
      const yarn = corner(x, y);
      for (const cx of [x, size - 1 - x]) {
        for (const cy of [y, size - 1 - y]) g.set(cx, cy, yarn);
      }
    }
  }
  return g;
}

/** Guard stripes on both edges of the main border, by depth in knots. */
const mainStripe = (along: number, deep: number): Yarn | undefined => {
  const k = Math.min(deep, 13 - deep);
  if (k === 0) return "night";
  if (k === 1) return (along + 1) % 4 < 2 ? "wool" : "madder";
  if (k === 2) return "indigoDeep";
};

/** Half of the cross that joins two panels, `k` knots from the middle line. */
const halfCross = (along: number, k: number): Yarn | undefined => {
  if (k > 3) return;
  if (along === 0 && k === 0) return "saffron";
  if (along === k) return "indigoDeep";
  if (along === k + 1) return "rose";
};

/**
 * The main border, 14 knots deep: ivory-edged panels with a rosette, joined by
 * crosses. Each corner holds a rosette and half of the cross on either side.
 */
const mainBorder = (): Grid =>
  borderFrame(
    14,
    40,
    (along, deep) => {
      const stripe = mainStripe(along, deep);
      if (stripe) return stripe;
      const k = deep < 7 ? 6 - deep : deep - 7;
      const cross = halfCross(along, k);
      if (cross) return cross;
      const v = 19 - along;
      const reach = Math.min(3, 11 - v);
      if (v > 11 || k > reach) return "madderDeep";
      if (k === reach) return "wool";
      if (v === 0 && k === 0) return "saffron";
      if (v === 1 && k === 0) return "rose";
      if (v + k <= 2 || (v === 6 && k < 2) || (v === 7 && k > 0)) return "indigoDeep";
      return v === 5 && k === 2 ? "saffron" : "madder";
    },
    (x, y) => {
      const [outer, inner] = [Math.min(x, y), Math.max(x, y)];
      const stripe = mainStripe(13 - inner, outer);
      if (stripe) return stripe;
      const from = (middle: number) => (middle < 7 ? 6 - middle : middle - 7);
      const cross = halfCross(13 - x, from(y)) ?? halfCross(13 - y, from(x));
      if (cross) return cross;
      const reach = from(x) + from(y);
      if (reach === 0) return "saffron";
      return reach === 1 ? "rose" : reach === 2 ? "wool" : "madderDeep";
    }
  );

/** The slim border for phones and pictures, four knots deep. */
const guardBorder = (): Grid =>
  borderFrame(
    4,
    12,
    (along, deep) => {
      if (deep === 0 || deep === 3) return "saffron";
      if (along === 1 || along === 2) return "wool";
      return along > 3 ? "teal" : "madderDeep";
    },
    (x, y) => {
      if (x === 0 || y === 0 || (x === 3 && y === 3)) return "saffron";
      return x < 3 && y < 3 ? "rose" : "madderDeep";
    }
  );

/** The running hooks between rows, in ivory on red. */
function hookTile(): Grid {
  const g = new Grid(10, 8, "madderDeep");
  const hook = [".######...", ".#....#...", ".#.#..#...", ".#.####...", ".#........", "##########"];
  hook.forEach((row, y) => [...row].forEach((knot, x) => knot === "#" && g.set(x, y + 1, "wool")));
  return g;
}

/**
 * The interlocking edge between two grounds: teeth of the one above reach into
 * the one below, and each side carries a small diamond. The repeat starts on a
 * slope, so both diamonds stay whole wherever the edge begins and ends.
 */
export function teeth(above: Ground, below: Ground): string {
  const g = new Grid(20, 12, below);
  const row = (cx: number, half: number, y: number, yarn: Yarn) => {
    for (let x = cx - half; x < cx + half; x++) g.set((x + 20) % 20, y, yarn);
  };
  const diamond = (cx: number, top: number, yarn: Yarn, heart: Yarn) => {
    [1, 2, 3, 2, 1].forEach((half, i) => row(cx, half, top + i, yarn));
    row(cx, 1, top + 2, heart);
  };
  for (let y = 0; y < 10; y++) row(5, 10 - Math.floor(y / 2) * 2, y, above);
  diamond(5, 1, above === "saffron" ? "madder" : "saffron", DEEP[above]);
  diamond(15, 6, below === "saffron" ? "madder" : "wool", DEEP[below]);
  // Behind the joins, so rounding between repeats never shows as a hairline.
  const behind = `linear-gradient(${YARN[above]} 50%, ${YARN[below]} 50%)`;
  return `${svgUrl(toSvg(g))}, ${behind}`;
}

/** The striped cord between two bands of a carpet. It runs in any direction. */
function cordTile(): Grid {
  const g = new Grid(4, 4, "saffron");
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) if ((x + y) % 4 > 1) g.set(x, y, "madder");
  }
  return g;
}

/**
 * A thin cord whose second yarn is left clear, so it takes the `line` colour of
 * whatever ground it lies on.
 */
function threadTile(): string {
  const size = 4;
  let wool = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) if ((x + y) % 4 > 1) wool += `M${x} ${y}h1v1h-1z`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size * KNOT}" height="${size * KNOT}" viewBox="0 0 ${size} ${size}">${STRANDS}<path fill="${YARN.wool}" fill-opacity=".8" shape-rendering="crispEdges" d="${wool}"/><path fill="url(#k)" d="M0 0h${size}v${size}H0z"/></svg>`;
}

export const BORDER = svgUrl(toKnots(mainBorder()));
export const GUARD = svgUrl(toKnots(guardBorder()));
/** Plain gold knots, for framing pictures. */
export const GOLD = svgUrl(toKnots(new Grid(6, 6, "saffron")));
export const CORD = svgUrl(toKnots(cordTile()));
export const THREAD = svgUrl(threadTile());
/** Only the shading of the knots, to lay over any colour. */
export const KNOTS = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${KNOT * 4}" height="${KNOT * 4}" viewBox="0 0 4 4">${STRANDS}<path fill="url(#k)" d="M0 0h4v4H0z"/></svg>`
);
export const HOOKS = svgUrl(toKnots(hookTile()));
