import type { CSSProperties } from "react";
import { FRINGE } from "@/utils/fringe";
import { BORDER, CORD, GOLD, GUARD, HOOKS, KNOTS, THREAD } from "@/utils/weave";
import Footer from "./footer";
import Navbar from "./navbar";

interface LayoutProps {
  children: React.ReactNode;
}

const TILES = {
  "--border": BORDER,
  "--guard": GUARD,
  "--cord": CORD,
  "--gold": GOLD,
  "--hooks": HOOKS,
  "--thread": THREAD,
  "--knots": KNOTS,
} as CSSProperties;

export default function Layout({ children }: LayoutProps): React.ReactElement {
  return (
    <div style={TILES}>
      <a
        href="#main"
        className="fixed left-4 top-3 z-50 -translate-y-20 bg-saffron px-4 py-2 font-semibold text-night focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="rug outline-none">
        {children}
      </main>
      <div
        aria-hidden
        className="h-[72px] bg-night bg-size-[90px_72px] [background-repeat:round_no-repeat] md:h-[96px] md:bg-size-[120px_96px]"
        style={{ backgroundImage: FRINGE }}
      />
      <Footer />
    </div>
  );
}
