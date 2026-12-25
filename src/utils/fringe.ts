import { YARN, svgUrl } from "./weave";

/**
 * The risha (ریشه), the fringe where a carpet ends. The cotton warp threads come
 * out of a flat-woven strip, gather into a knot and hang below it as rolled cords.
 * Unlike the pile it isn't knotted on a grid, so it is drawn with smooth lines.
 */
const TASSELS = 4;
const SPACING = 30;
const HEIGHT = 96;
const STRIP = 9;

const COTTON = "#efe2c4";
const LIT = "#fff8e6";
const FOLD = "#a48a5c";
const SHADOW = "#4d3a26";

const round = (value: number) => Math.round(value * 10) / 10;

/** A repeatable number from -1 to 1, so no two tassels hang quite alike. */
const vary = (seed: number): number => {
  const value = Math.sin(seed * 91.7 + 3.1) * 9371.3;
  return (value - Math.floor(value)) * 2 - 1;
};

const line = (d: string, colour: string, width: number) =>
  `<path d="${d}" stroke="${colour}" stroke-width="${width}"/>`;

/** A cord rolled from several threads, frayed at its end. */
function cord(x0: number, y0: number, x1: number, y1: number, bend: number, seed: number): string {
  const at = (t: number): [number, number] => [
    x0 + (x1 - x0) * Math.sqrt(t) + bend * Math.sin(t * Math.PI),
    y0 + (y1 - y0) * t,
  ];
  const steps = 5;
  const points = Array.from({ length: steps + 1 }, (_, i) => at(i / steps).map(round).join(" "));
  const body = `M${points.join("L")}`;
  let folds = "";
  const turns = Math.round((y1 - y0) / 3.6);
  for (let i = 1; i < turns; i++) {
    const [x, y] = at(i / turns);
    folds += `M${round(x - 1.7)} ${round(y + 1.3)}l3.4 -2.6`;
  }
  const loose = [-2.2, 0, 2.2]
    .map((dx, i) => `M${round(x1)} ${round(y1 - 1)}l${dx} ${round(5 + vary(seed + i) * 1.8)}`)
    .join("");
  return (
    line(loose, COTTON, 0.9) + line(body, SHADOW, 5) + line(body, COTTON, 3.8) + line(folds, FOLD, 1)
  );
}

function tassel(cx: number, seed: number): string {
  const knotY = 31 + vary(seed) * 2;
  const x = cx + vary(seed + 1) * 1.2;

  // Loose warp threads, drawn together towards the knot.
  let threads = "";
  for (let i = 0; i < 8; i++) {
    const from = round(cx - 13.1 + i * 3.75);
    const to = round(x - 2.6 + i * 0.75);
    threads += `M${from} ${STRIP - 1}C${from} ${STRIP + 9} ${to} ${round(knotY - 13)} ${to} ${round(knotY - 2)}`;
  }

  const cords = [-1, 1, 0].map((side, i) => {
    const end = HEIGHT - 11 + vary(seed + 5 + i) * 4;
    const spread = side * 6.4 + vary(seed + 8 + i) * 1.3;
    return cord(x + side * 2, knotY + 3, x + spread, end, vary(seed + 11 + i), seed + i * 3);
  });

  const top = round(knotY - 5);
  const knot =
    `<rect x="${round(x - 5.6)}" y="${top}" width="11.2" height="11" rx="4.6" fill="${COTTON}" stroke="${SHADOW}" stroke-width="1.1"/>` +
    // The wraps of the knot, the last one crossing over the others.
    line(
      `M${round(x - 4.7)} ${round(top + 3.6)}q4.7 2.4 9.4 -.6M${round(x - 4.9)} ${round(top + 7.6)}q4.9 2.4 9.8 -.6`,
      FOLD,
      1.1
    ) +
    line(`M${round(x - 3)} ${round(top + 9.4)}Q${round(x - 1)} ${round(top + 4)} ${round(x + 3.4)} ${round(top + 1.6)}`, LIT, 1.8);

  return line(threads, SHADOW, 2.6) + line(threads, COTTON, 1.5) + cords.join("") + knot;
}

/** One repeat. It may stretch a little, so whole tassels fill any width without gaps. */
function fringe(): string {
  const width = TASSELS * SPACING;
  const stripes = [YARN.madderDeep, YARN.teal, YARN.madder, YARN.saffron, YARN.madderDeep]
    .map((colour, i) => `<path fill="${colour}" d="M0 ${i * 1.8}h${width}v1.9H0z"/>`)
    .join("");
  // In flat weave the wefts pass over and under, leaving fine ribs.
  const ribs = `<path stroke="#000" stroke-opacity=".28" stroke-width="1" stroke-dasharray="1 2" d="M0 2.7h${width}M0 6.3h${width}"/><path stroke="#fff" stroke-opacity=".16" stroke-width="1" stroke-dasharray="1 2" stroke-dashoffset="1.5" d="M0 .9h${width}M0 4.5h${width}M0 8.1h${width}"/>`;
  const tassels = Array.from({ length: TASSELS }, (_, i) =>
    tassel((i + 0.5) * SPACING, i * 17 + 2)
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${HEIGHT}" viewBox="0 0 ${width} ${HEIGHT}" preserveAspectRatio="none" fill="none" stroke-linecap="round" stroke-linejoin="round">${tassels}${stripes}<g stroke-linecap="butt">${ribs}</g></svg>`;
}

export const FRINGE = svgUrl(fringe());
