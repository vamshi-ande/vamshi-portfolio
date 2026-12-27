"use client";

import { AnimatePresence, useMotionValue, useSpring } from "motion/react";
import * as motion from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type Entry = { name: string; note: string; slug: string; src: string };

/** The rest of the case studies as a list. A pointer brings up the picture; touch and keyboard just follow the link. */
export function Index({ entries }: { entries: Entry[] }) {
  const [on, setOn] = useState<Entry | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 260, damping: 32 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  return (
    <div
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setOn(null)}
    >
      <ul>
        {entries.map((e) => (
          <li key={e.slug} className="border-t border-rule last:border-b">
            <Link
              href={`/work/${e.slug}`}
              onPointerEnter={(p) => {
                if (p.pointerType !== "mouse") return;
                if (!on) {
                  sx.jump(p.clientX);
                  sy.jump(p.clientY);
                }
                setOn(e);
              }}
              className={`grid items-baseline gap-x-8 py-5 transition-colors md:grid-cols-[1fr_24rem] md:py-7 ${on && on !== e ? "text-soft" : ""}`}
            >
              <span className="sans t2">{e.name}</span>
              <span className="mt-1 md:mt-0">{e.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {on && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed top-0 left-0 z-20 w-[min(26rem,34vw)]"
            style={{ x: sx, y: sy, translateX: "8%", translateY: "-50%" }}
            initial={{ clipPath: "inset(45% 45% 45% 45%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(50% 50% 50% 50%)" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.18, 1] }}
          >
            <Image key={on.src} src={on.src} alt="" width={1440} height={900} sizes="26rem" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
