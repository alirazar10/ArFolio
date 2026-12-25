import { type Grid, YARN, YARNS } from "./weave";

const SHADES = 9;
const MIDDLE = 4;
const PART_MS = 700;

/** Lightens (up to 1) or darkens (down to -1) a colour. */
const shade = (hex: string, amount: number): string => {
  const target = amount > 0 ? 255 : 0;
  const mix = Math.abs(amount);
  const channel = (at: number) => {
    const value = parseInt(hex.slice(at, at + 2), 16);
    return Math.round(value + (target - value) * mix);
  };
  return `rgb(${channel(1)} ${channel(3)} ${channel(5)})`;
};

/** A repeatable random number from 0 to 1 for each knot. */
const noise = (x: number, y: number): number => {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

/**
 * Knots a grid onto a canvas, row by row from the bottom as on a real loom.
 * The pile can be brushed with a pointer, or parted to show what lies beneath.
 */
export class Loom {
  private readonly context: CanvasRenderingContext2D;
  private readonly still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  private grid!: Grid;
  private knot = 6;
  private size = 6;
  private atlas!: HTMLCanvasElement;
  private lean = new Float32Array();
  /** Each knot's yarn (a row of the atlas) and natural shade. */
  private rows = new Uint8Array();
  private shades = new Float32Array();
  /** How large each knot was last drawn, so parting can skip unchanged ones. */
  private drawn = new Float32Array();
  private keep = 0;
  private pile?: Float32Array;
  private brushed = new Set<number>();
  private hand?: { x: number; y: number };
  private wovenFrom = 0;
  private startedAt = 0;
  private duration = 0;
  private parted = 0;
  private partGoal = 0;
  private centre = { x: 0, y: 0 };
  private frame = 0;
  private last = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.context = canvas.getContext("2d")!;
  }

  /**
   * Puts a new pattern on the loom. Call `weave` to start knotting it. The outer
   * `keep` knots stay as a frame when the pile is parted, and `pile` can thin the
   * wool, from 1 for full knots to 0 for none.
   */
  load(grid: Grid, knot: number, { keep = 0, pile }: { keep?: number; pile?: Float32Array } = {}) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.grid = grid;
    this.knot = knot;
    this.size = Math.max(2, Math.round(knot * ratio));
    this.canvas.width = grid.width * this.size;
    this.canvas.height = grid.height * this.size;
    this.canvas.style.width = `${grid.width * knot}px`;
    this.canvas.style.height = `${grid.height * knot}px`;
    this.keep = keep;
    this.pile = pile;
    const count = grid.width * grid.height;
    this.lean = new Float32Array(count);
    this.drawn = new Float32Array(count);
    this.rows = Uint8Array.from(grid.cells, (yarn) => YARNS.indexOf(yarn));
    this.shades = Float32Array.from({ length: count }, (_, at) => {
      const x = at % grid.width;
      const y = Math.floor(at / grid.width);
      // Hand-dyed wool varies from row to row; weavers call it abrash.
      const abrash = Math.sin(y * 0.21) * 0.7 + (noise(0, y) - 0.5) * 1.1;
      return MIDDLE + abrash + (noise(x, y) - 0.5) * 1.3;
    });
    this.brushed.clear();
    this.wovenFrom = grid.height;
    this.startedAt = 0;
    this.spin();
  }

  weave(animate: boolean, duration = 1500) {
    this.duration = duration;
    if (animate && !this.still) {
      this.startedAt = performance.now();
      this.run();
      return;
    }
    this.startedAt = 0;
    this.wovenFrom = 0;
    this.drawAll();
  }

  /** Strokes the pile: one way it catches the light, the other it darkens. */
  brush(x: number, y: number) {
    if (this.still || !this.grid) return;
    // Not every phone browser reports how far a pointer moved, so work it out.
    const dx = x - (this.hand?.x ?? x);
    const dy = y - (this.hand?.y ?? y);
    this.hand = { x, y };
    const { width, height } = this.grid;
    const cx = x / this.knot;
    const cy = y / this.knot;
    const reach = 7;
    const push = Math.max(-1, Math.min(1, (dx - dy) / 12));
    for (let j = Math.floor(cy - reach); j <= cy + reach; j++) {
      for (let i = Math.floor(cx - reach); i <= cx + reach; i++) {
        if (i < 0 || j < 0 || i >= width || j >= height) continue;
        const near = 1 - Math.hypot(i - cx, j - cy) / reach;
        if (near <= 0) continue;
        const at = j * width + i;
        this.lean[at] += (push - this.lean[at]) * Math.min(1, near * 1.4);
        this.brushed.add(at);
      }
    }
    this.run();
  }

  /** Opens the pile outwards from a point, or closes it again. */
  part(open: boolean, x = this.canvas.clientWidth / 2, y = this.canvas.clientHeight / 2) {
    if (!this.grid) return;
    if (open && this.parted === 0) this.centre = { x: x / this.knot, y: y / this.knot };
    this.partGoal = open ? 1 : 0;
    if (this.still) {
      this.parted = this.partGoal;
      this.drawAll();
      return;
    }
    this.run();
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  /** Draws one knot in every yarn and shade, to stamp from later. */
  private spin() {
    const s = this.size;
    this.atlas = document.createElement("canvas");
    this.atlas.width = s * SHADES;
    this.atlas.height = s * YARNS.length;
    const c = this.atlas.getContext("2d")!;
    YARNS.forEach((yarn, row) => {
      for (let level = 0; level < SHADES; level++) {
        const x = level * s;
        const y = row * s;
        const light = (level - MIDDLE) * 0.075;
        const tone = (extra: number) =>
          shade(YARN[yarn], Math.max(-0.7, Math.min(0.6, light + extra)));
        c.fillStyle = tone(-0.32);
        c.fillRect(x, y, s, s);
        // Two slanted strands make the "V" of a knot.
        const gap = Math.max(1, Math.round(s * 0.12));
        const half = s / 2;
        const slant = s * 0.28;
        for (const [side, extra] of [
          [0, 0.07],
          [1, -0.05],
        ] as const) {
          c.fillStyle = tone(extra);
          c.beginPath();
          const outer = side ? x + s : x;
          const inner = x + half;
          c.moveTo(outer, y);
          c.lineTo(inner, y + slant);
          c.lineTo(inner, y + s);
          c.lineTo(outer, y + s - slant - gap / 2);
          c.fill();
        }
      }
    });
  }

  private draw(x: number, y: number, scale = 1) {
    const s = this.size;
    const px = x * s;
    const py = y * s;
    const at = y * this.grid.width + x;
    this.drawn[at] = scale;
    const pile = this.pile ? this.pile[at] : 1;
    if (scale < 1 || pile < 1) this.context.clearRect(px, py, s, s);
    if (scale <= 0) return;
    const level = this.shades[at] + this.lean[at] * 3;
    const column = Math.max(0, Math.min(SHADES - 1, Math.round(level)));
    const row = this.rows[at];
    const inset = (s * (1 - scale)) / 2;
    this.context.globalAlpha = pile;
    this.context.drawImage(
      this.atlas,
      column * s,
      row * s,
      s,
      s,
      px + inset,
      py + inset,
      s * scale,
      s * scale
    );
  }

  private drawRows(from: number, to: number) {
    for (let y = from; y < to; y++) {
      for (let x = 0; x < this.grid.width; x++) this.draw(x, y, this.openness(x, y));
    }
  }

  private drawAll() {
    this.drawRows(this.wovenFrom, this.grid.height);
  }

  private drawParting() {
    const { width, height } = this.grid;
    for (let y = this.wovenFrom; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const scale = Math.fround(this.openness(x, y));
        if (scale !== this.drawn[y * width + x]) this.draw(x, y, scale);
      }
    }
  }

  /** How much of a knot shows: 1 is whole, 0 is parted. */
  private openness(x: number, y: number): number {
    if (this.parted === 0) return 1;
    const { width, height } = this.grid;
    if (Math.min(x, y, width - 1 - x, height - 1 - y) < this.keep) return 1;
    const { x: cx, y: cy } = this.centre;
    const furthest = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy));
    const edge = 14;
    const front = this.parted * (furthest + edge);
    const distance = Math.hypot(x - cx, y - cy) + noise(y, x) * 5 - 5;
    return Math.max(0, Math.min(1, (distance - front + edge) / edge));
  }

  private run() {
    if (this.frame) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number) => {
    const elapsed = Math.min(50, now - this.last);
    this.last = now;
    let busy = false;

    if (this.startedAt) {
      const progress = Math.min(1, Math.max(0, now - this.startedAt) / this.duration);
      const from = Math.floor(this.grid.height * (1 - progress) ** 1.6);
      this.drawRows(from, this.wovenFrom);
      this.wovenFrom = Math.min(this.wovenFrom, from);
      if (progress === 1) this.startedAt = 0;
      else busy = true;
    }

    if (this.parted !== this.partGoal) {
      const step = elapsed / PART_MS;
      this.parted =
        this.partGoal > this.parted
          ? Math.min(this.partGoal, this.parted + step)
          : Math.max(this.partGoal, this.parted - step);
      this.drawParting();
      busy = true;
    }

    if (this.brushed.size) {
      const fade = 0.5 ** (elapsed / 900);
      for (const at of this.brushed) {
        this.lean[at] *= fade;
        if (Math.abs(this.lean[at]) < 0.05) {
          this.lean[at] = 0;
          this.brushed.delete(at);
        }
        const y = Math.floor(at / this.grid.width);
        const x = at % this.grid.width;
        if (y >= this.wovenFrom) this.draw(x, y, this.openness(x, y));
      }
      busy = true;
    }

    this.frame = busy ? requestAnimationFrame(this.tick) : 0;
  };
}
