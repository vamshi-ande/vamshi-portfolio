"use client";

import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { useId, useState } from "react";

const views = [
  {
    key: "designer",
    label: "As a designer",
    voice: "serif",
    notes: [
      ["Its words", "It says what happens next, with the amount. Nobody should guess what “Submit” costs."],
      ["Its size", "Big enough for a thumb on a moving bus."],
      ["Its place", "Alone. If two things shout, neither is heard."],
    ],
  },
  {
    key: "engineer",
    label: "As an engineer",
    voice: "sans",
    notes: [
      ["Two presses", "One payment. The request carries a key, and the server only honours it once."],
      ["A dropped connection", "The order is there when you come back, or it never happened. Nothing in between."],
      ["The last item", "Stock is reserved in the same transaction, so two people can't buy one thing."],
    ],
  },
] as const;

/** One button, read twice. The point of the page in a thing you can press. */
export function Readings() {
  const [i, setI] = useState(0);
  const id = useId();
  const v = views[i];
  return (
    <div className="grid12 items-start gap-y-10">
      <div className="col-span-12 lg:col-span-5">
        <div role="tablist" aria-label="Two ways to read a button" className="ui flex text-[1.0625rem] font-[600]">
          {views.map((o, n) => (
            <button
              key={o.key}
              id={`${id}-${n}`}
              role="tab"
              type="button"
              aria-selected={n === i}
              aria-controls={`${id}-panel`}
              tabIndex={n === i ? 0 : -1}
              onClick={() => setI(n)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                setI(1 - i);
                document.getElementById(`${id}-${1 - i}`)?.focus();
              }}
              className="relative min-h-12 flex-1 pr-4 text-left"
            >
              {o.label}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-rule" />
              {n === i && <motion.span layoutId={`${id}-u`} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-lavender" transition={{ duration: 0.5, ease: [0.76, 0, 0.18, 1] }} />}
            </button>
          ))}
        </div>
        <div aria-hidden className="mt-10 grid aspect-[5/3] place-items-center bg-[#6d5c96]">
          <motion.div layout className="ui relative border-ink bg-ink px-8 py-5 text-[1.25rem] font-[640] text-paper" animate={{ outlineOffset: i ? 14 : 0, outlineColor: i ? "#efe9f1" : "#110c13" }} style={{ outlineStyle: "dashed", outlineWidth: 1 }} transition={{ duration: 0.5, ease: [0.76, 0, 0.18, 1] }}>
            Pay ₹499
          </motion.div>
        </div>
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${i}`} className="col-span-12 lg:col-span-6 lg:col-start-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.dl key={v.key} initial={{ clipPath: "inset(0% 100% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% -5% 0%)" }} exit={{ clipPath: "inset(0% 0% 0% 100%)" }} transition={{ duration: 0.4, ease: [0.76, 0, 0.18, 1] }}>
            {v.notes.map(([t, d]) => (
              <div key={t} className="border-b border-rule py-6 first:pt-0">
                <dt className={`${v.voice} t3 ${v.voice === "serif" ? "italic" : ""}`}>{t}</dt>
                <dd className="lead mt-2">{d}</dd>
              </div>
            ))}
          </motion.dl>
        </AnimatePresence>
      </div>
    </div>
  );
}
