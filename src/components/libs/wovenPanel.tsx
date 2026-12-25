"use client";

import { useEffect, useRef } from "react";
import { Loom } from "@/utils/loom";
import { projectRug } from "@/utils/weave";

/** The rug's border, in knots. It stays as a frame around the picture. */
const FRAME = 6;
/** Quick, so the pattern never keeps anyone waiting for the product. */
const WEAVE_MS = 900;
const HOLD_MS = 300;

interface WovenPanelProps {
  slug: string;
  className?: string;
  /** A picture under the wool, which parts to show it once it has been woven. */
  children?: React.ReactNode;
}

export default function WovenPanel({
  slug,
  className = "",
  children,
}: WovenPanelProps): React.ReactElement {
  const box = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = box.current!;
    const loom = new Loom(canvas.current!);
    const events = new AbortController();
    const under = picture.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let woven = false;
    let timer = 0;
    // Hidden from here, not in the markup, so it shows without JavaScript.
    if (under) under.style.opacity = "0";

    const lay = () => {
      const { width, height } = element.getBoundingClientRect();
      // Whole motifs need about 72 by 62 knots, so small panels get finer ones.
      const knot = Math.max(2, Math.min(7, Math.floor(Math.min(width / 80, height / 66) * 2) / 2));
      const rug = projectRug(slug, Math.ceil(width / knot), Math.ceil(height / knot));
      loom.load(rug, knot, { keep: FRAME });
      if (under) {
        // Exactly the opening in the frame, so no edge of the picture is covered.
        const edge = FRAME * knot;
        under.style.inset = `${edge}px auto auto ${edge}px`;
        under.style.width = `${rug.width * knot - edge * 2}px`;
        under.style.height = `${rug.height * knot - edge * 2}px`;
        under.dataset.framed = "";
      }
      if (woven) loom.weave(false);
    };

    let size = "";
    const resize = new ResizeObserver(() => {
      const next = `${element.clientWidth}x${element.clientHeight}`;
      if (next === size) return;
      size = next;
      lay();
    });
    resize.observe(element);

    const enter = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        enter.disconnect();
        woven = true;
        loom.weave(true, WEAVE_MS);
        if (!under) return;
        const open = () => {
          under.style.opacity = "1";
          loom.part(true);
        };
        if (still) open();
        else timer = window.setTimeout(open, WEAVE_MS + HOLD_MS);
      },
      { threshold: 0.15 }
    );
    enter.observe(element);

    element.addEventListener(
      "pointermove",
      (event) => {
        const { left, top } = element.getBoundingClientRect();
        loom.brush(event.clientX - left, event.clientY - top);
      },
      { signal: events.signal }
    );

    return () => {
      events.abort();
      clearTimeout(timer);
      resize.disconnect();
      enter.disconnect();
      loom.stop();
    };
  }, [slug]);

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      {children && (
        <div ref={picture} className="absolute inset-0">
          {children}
        </div>
      )}
      <canvas ref={canvas} aria-hidden className="absolute left-0 top-0 max-w-none" />
    </div>
  );
}
