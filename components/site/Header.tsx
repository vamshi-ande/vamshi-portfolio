"use client";

import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

/** Pages that open on the lavender ground, where the header has to be dark. */
const light = ["/about", "/work/feedflow", "/work/magrofy-media"];

/** Transparent at the top, out of the way going down, back on a solid ground going up. */
export function Header() {
  const path = usePathname();
  const [mode, setMode] = useState<"top" | "shown" | "hidden">("top");
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const here = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      if (y < 40) setMode("top");
      else if (Math.abs(y - last) > 6) setMode(y > last ? "hidden" : "shown");
      last = y;
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [path]);

  useEffect(() => {
    // Lets sticky bars on a page step down when the header is over them.
    document.documentElement.dataset.header = mode;
  }, [mode]);

  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color] duration-300 focus-within:translate-y-0 ${mode === "hidden" ? "-translate-y-full" : ""} ${mode === "shown" ? "bg-ink" : ""} ${mode === "top" && light.includes(path) ? "text-ink" : "text-paper"}`}
    >
      <div className="wrap flex h-[var(--header)] items-center justify-between">
        <Link href="/" className="ui flex min-h-11 items-center text-[1.0625rem] font-[680]" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="ui flex gap-8 text-[1rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={here(n.href) ? "page" : undefined} className="group relative flex min-h-11 items-center">
                  {n.label}
                  {here(n.href) ? (
                    <motion.span layoutId="here" aria-hidden className="absolute bottom-1.5 left-0 h-[3px] w-full bg-current" transition={{ duration: 0.5, ease: [0.76, 0, 0.18, 1] }} />
                  ) : (
                    <span aria-hidden className="absolute bottom-1.5 left-0 h-[3px] w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" onClick={show} aria-haspopup="dialog" aria-expanded={open} className="ui -mr-3 flex min-h-11 items-center px-3 text-[1.0625rem] font-[600] md:hidden">
          Menu
        </button>
      </div>

      <dialog ref={dialog} onClose={() => setOpen(false)} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-plum text-paper backdrop:bg-ink md:hidden">
        <AnimatePresence>
          {open && (
            <motion.div
              className="wrap flex h-full flex-col pb-8"
              initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.18, 1] }}
            >
              <div className="flex h-[var(--header)] flex-none items-center justify-between">
                <span className="ui text-[1.0625rem] font-[680]">{site.name}</span>
                <button type="button" onClick={() => dialog.current?.close()} className="ui -mr-3 flex min-h-11 items-center px-3 text-[1.0625rem] font-[600]">
                  Close
                </button>
              </div>
              <nav aria-label="Menu" className="my-auto">
                <ul>
                  {nav.map((n) => (
                    <li key={n.href}>
                      <Link
                        href={n.href}
                        onClick={() => dialog.current?.close()}
                        aria-current={here(n.href) ? "page" : undefined}
                        className="giant block py-2 text-[clamp(3rem,17vw,6rem)] text-paper aria-[current=page]:text-lavender"
                      >
                        {n.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <a href={`mailto:${site.email}`} className="link lead">
                {site.email}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </header>
  );
}
