"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import { HERO, MENU_ITEM } from "@/content";

/** The homepage section crossing the middle of the screen, if any. */
function useActiveSection(pathname: string): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return pathname === "/" ? active : null;
}

export default function Navbar(): React.ReactElement {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(usePathname());

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-night text-[#fdf3df]">
      <nav aria-label="Main" className="shell flex h-16 flex-wrap items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-2xl leading-none">
          {HERO.name}
        </Link>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-me-2.5 grid size-11 place-items-center md:hidden"
        >
          {open ? <IoClose size={26} /> : <IoMenu size={26} />}
        </button>
        <ul
          id="menu"
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-0 top-16 flex-col bg-night px-[1.875rem] pb-7 pt-2 shadow-2xl md:static md:flex md:flex-row md:gap-8 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {MENU_ITEM.map(({ label, value }) => (
            <li key={value}>
              <Link
                href={`/#${value}`}
                onClick={() => setOpen(false)}
                aria-current={active === value ? "location" : undefined}
                className="block py-3 text-[#e6cfc4] underline-offset-8 hover:text-white aria-[current]:text-saffron aria-[current]:underline max-md:text-xl"
              >
                {label}
              </Link>
            </li>
          ))}
          <li aria-hidden className="cord absolute inset-x-0 bottom-0 md:hidden" />
        </ul>
      </nav>
    </header>
  );
}
