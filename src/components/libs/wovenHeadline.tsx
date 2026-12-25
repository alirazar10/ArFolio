"use client";

import { useEffect, useRef } from "react";
import { Loom } from "@/utils/loom";
import { GUL, Grid, type Yarn, gul } from "@/utils/weave";

/** How far down a word's box the rule goes: just below the baseline. */
const RULE_AT = 0.94;

/** Rows at the foot of the field that ease into the plain wool of the next edge. */
const HEM = 12;

/** Copies the headline's words onto the grid, where the browser placed them. */
function knotWords(grid: Grid, box: DOMRect, knot: number, words: NodeListOf<HTMLElement>) {
  const sheet = document.createElement("canvas");
  sheet.width = grid.width;
  sheet.height = grid.height;
  const ink = sheet.getContext("2d", { willReadFrequently: true })!;
  const lettersOf = (word: HTMLElement) => {
    const style = getComputedStyle(word);
    const rect = word.getBoundingClientRect();
    ink.clearRect(0, 0, sheet.width, sheet.height);
    ink.font = `${style.fontWeight} ${parseFloat(style.fontSize) / knot}px ${style.fontFamily}`;
    const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ink.measureText("x");
    // The browser centres the font's own height within the line height.
    const baseline = (rect.top - box.top) / knot + (rect.height / knot - up - down) / 2 + up;
    ink.fillText(word.textContent ?? "", (rect.left - box.left) / knot, baseline);
    const { data } = ink.getImageData(0, 0, sheet.width, sheet.height);
    return (x: number, y: number) => data[(y * sheet.width + x) * 4 + 3] > 120;
  };

  const layers = [...words].map((word) => ({ word, has: lettersOf(word) }));
  const paint = (dx: number, dy: number, yarn: (word: HTMLElement) => Yarn) => {
    for (const { word, has } of layers) {
      const colour = yarn(word);
      for (let y = 0; y < grid.height; y++) {
        for (let x = 0; x < grid.width; x++) if (has(x, y)) grid.set(x + dx, y + dy, colour);
      }
    }
  };
  // Bookkeepers rule a final total twice. The letters are knotted over the rule.
  const totals = [...words]
    .filter((word) => word.dataset.total)
    .map((word) => word.getBoundingClientRect());
  for (const top of new Set(totals.map((rect) => rect.top))) {
    const row = totals.filter((rect) => rect.top === top);
    const from = Math.round((row[0].left - box.left) / knot);
    const to = Math.round((row[row.length - 1].right - box.left) / knot);
    const height = row[0].height / knot;
    const y = Math.round((top - box.top) / knot + height * RULE_AT);
    const thick = height > 24 ? 2 : 1;
    grid.rect(from, y, to - from, thick, "saffron");
    grid.rect(from, y + thick * 2, to - from, thick, "saffron");
  }

  // A dark outline and drop keep the letters crisp against the field.
  for (const [dx, dy] of [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [1, 1],
    [2, 2],
    [1, 2],
    [2, 1],
  ]) {
    paint(dx, dy, () => "indigoDeep");
  }
  paint(0, 0, (word) => (word.dataset.total ? "saffron" : "wool"));
}

function heroRug(section: HTMLElement, knot: number): Grid {
  const box = section.getBoundingClientRect();
  const grid = new Grid(Math.ceil(box.width / knot), Math.ceil(box.height / knot), "madder");
  const words = section.querySelectorAll<HTMLElement>("[data-word]");
  const taken = [...section.querySelectorAll<HTMLElement>("[data-word], [data-quiet]")].map(
    (item) => {
      const { left, right, top, bottom, height } = item.getBoundingClientRect();
      // A word's box is taller than its letters, so motifs may tuck under it, but
      // running text gets clear space. The rule under a total hangs below its words.
      return {
        left,
        right,
        top: item.dataset.word === undefined ? top - 3 * knot : top + height * 0.08,
        bottom: bottom + (item.dataset.total ? 6 * knot : 0),
      };
    }
  );

  const centre = Math.floor(grid.width / 2);
  const edge = Math.ceil((box.width < 768 ? 12 : 56) / knot) + 2;
  /** Whether a motif reaching `rx` by `ry` knots from its centre has room. */
  const fits = (x: number, y: number, rx: number, ry: number) =>
    x - rx >= edge &&
    x + rx <= grid.width - edge &&
    y - ry >= 1 &&
    y + ry <= grid.height - HEM &&
    taken.every((rect) => {
      const px = box.left + x * knot;
      const py = box.top + y * knot;
      const [width, height] = [(rx + 2) * knot, (ry + 1) * knot];
      return (
        px + width < rect.left ||
        px - width > rect.right ||
        py + height < rect.top ||
        py - height > rect.bottom
      );
    });

  // Medallions stand in straight rows, with small flowers in between.
  const placed: [number, number][] = [];
  for (let j = 0; j * 26 < grid.height; j++) {
    for (let i = -12; i <= 12; i++) {
      const x = centre + i * 32;
      const y = 15 + j * 26;
      if (!fits(x, y, GUL.x, GUL.y)) continue;
      gul(grid, x, y);
      placed.push([x, y]);
    }
  }
  for (let j = 0; j * 6.5 < grid.height; j++) {
    for (let i = -48; i <= 48; i++) {
      if ((i + j) % 2) continue;
      const x = centre + i * 8;
      const y = Math.round(2 + j * 6.5);
      const clear = placed.every(
        ([px, py]) => Math.abs(x - px) / (GUL.x + 5) + Math.abs(y - py) / (GUL.y + 5) > 1
      );
      if (!clear || !fits(x, y, 3, 3)) continue;
      const yarns: [Yarn, Yarn] = j % 4 < 2 ? ["indigoDeep", "saffron"] : ["madderDeep", "rose"];
      grid.flower(x, y, ...yarns);
    }
  }
  knotWords(grid, box, knot, words);
  return grid;
}

/** Thins the pile at the hem, and around `data-quiet` text so it reads easily. */
function quieten(section: HTMLElement, grid: Grid, knot: number): Float32Array {
  const box = section.getBoundingClientRect();
  const rects = [...section.querySelectorAll("[data-quiet]")].map((item) =>
    item.getBoundingClientRect()
  );
  return Float32Array.from(grid.cells, (yarn, at) => {
    // Only the plain field thins; letters, their rule and the motifs stay whole.
    if (yarn !== "madder") return 1;
    const row = Math.floor(at / grid.width);
    const x = box.left + ((at % grid.width) + 0.5) * knot;
    const y = box.top + (row + 0.5) * knot;
    const away = Math.min(
      ...rects.map((rect) =>
        Math.hypot(
          Math.max(rect.left - x, 0, x - rect.right),
          Math.max(rect.top - y, 0, y - rect.bottom)
        )
      )
    );
    return Math.min(1, 0.2 + away / (knot * 12), (grid.height - row - 1) / HEM);
  });
}

/** Weaves the words marked `data-word` in the section around it into a rug. */
export default function WovenHeadline(): React.ReactElement {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = canvas.current!.closest("section")!;
    const loom = new Loom(canvas.current!);
    const events = new AbortController();
    let resize: ResizeObserver | undefined;

    document.fonts.ready.then(() => {
      if (events.signal.aborted) return;
      let size = "";
      resize = new ResizeObserver(() => {
        const { clientWidth: width, clientHeight: height } = section;
        const next = `${width}x${height}`;
        if (next === size) return;
        const first = size === "";
        size = next;
        const knot = width < 640 ? 3 : width < 1100 ? 4 : width < 1700 ? 5 : 6;
        const rug = heroRug(section, knot);
        loom.load(rug, knot, { pile: quieten(section, rug, knot) });
        loom.weave(first);
      });
      resize.observe(section);
    });

    section.addEventListener(
      "pointermove",
      (event) => {
        const { left, top } = section.getBoundingClientRect();
        loom.brush(event.clientX - left, event.clientY - top);
      },
      { signal: events.signal }
    );
    return () => {
      events.abort();
      resize?.disconnect();
      loom.stop();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 max-w-none"
    />
  );
}
