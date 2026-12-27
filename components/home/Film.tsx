"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FILM, gsap, useGSAP } from "@/components/motion/gsap";
import type { Drive } from "@/components/object/Scene";
import { journey, type Len } from "@/lib/journey";

const Scene = dynamic(() => import("@/components/object/Scene"), { ssr: false });

/** Timeline units. A scene takes `STEP`: the frame moves for `MOVE`, then rests. */
const LEAD = 0.35;
const STEP = 2;
const MOVE = 1;
const TOTAL = LEAD + STEP * journey.length;

const at = (id: string) => journey.findIndex((s) => s.id === id);
const [DESIGN, SYSTEM, PRODUCT] = [at("design"), at("engineering"), at("products")];
const start = (i: number) => LEAD + i * STEP;

const webgl = () => {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
};

const makeDrive = (): { current: Drive } => ({
  current: {
    pose: 0,
    tilt: [0, 0],
    // Centre and size of the clear area in each pose, matching the frames in lib/journey.ts.
    focus: [
      [0.34, 0.49, 0.34, 0.5],
      [0.34, 0.49, 0.5, 0.62],
      [0.32, 0.5, 0.56, 0.86],
      [0.68, 0.52, 0.56, 0.8],
    ],
  },
});

/**
 * Pins the stage (CSS sticky) and runs one scrubbed timeline. A single frame, four CSS variables on the stage,
 * is the window every picture is seen through: it closes on the portrait and opens again, chapter by chapter.
 */
export function Film({ children, labels }: { children: ReactNode; labels: string[] }) {
  const film = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const [scene, setScene] = useState<"off" | "loading" | "ready">("off");
  const [drive] = useState(makeDrive);

  // The 3D scene is fetched only for the pinned film, once the page is idle.
  useEffect(() => {
    const mq = matchMedia(FILM);
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let id: ReturnType<typeof setTimeout>;
    const check = () => {
      if (!mq.matches) setScene("off");
      else if (!saver && webgl()) id = setTimeout(() => setScene((s) => (s === "off" ? "loading" : s)), 1200);
    };
    check();
    mq.addEventListener("change", check);
    return () => {
      clearTimeout(id);
      mq.removeEventListener("change", check);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FILM, () => {
        const st = stage.current!;
        const q = gsap.utils.selector(film);
        const d = drive.current;
        const W = () => st.clientWidth;
        const H = () => st.clientHeight;
        const px = (v: Len, side: () => number) => (typeof v === "string" ? (parseFloat(v) / 100) * H() : (v / 100) * side());
        const rect = (i: number) => {
          const [x, y, w, h] = i < 0 ? [0, 0, 100, 100] : journey[i].frame;
          return { "--x": () => `${px(x, W)}px`, "--y": () => `${px(y, H)}px`, "--w": () => `${px(w, W)}px`, "--h": () => `${px(h, H)}px` };
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: film.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.floor((self.progress * TOTAL - LEAD - MOVE * 0.4) / STEP)),
          },
          onUpdate: () => d.invalidate?.(),
        });

        const media = q("[data-scene] [data-media]");
        const wipes = q("[data-scene] [data-wipe-in]");
        const copies = q("[data-copy]");
        const gl = q("[data-gl]");
        const glWipe = q("[data-gl-wipe]");
        const shut = "inset(100% 0% 0% 0%)";
        const full = "inset(0% 0% 0% 0%)";

        gsap.set(st, Object.fromEntries(Object.entries(rect(-1)).map(([k, v]) => [k, v()])));
        gsap.set(gl, { visibility: "hidden" });
        gsap.set(q("[data-c]"), { clipPath: "inset(0% 0% 100% 0%)" });

        // The portrait slides into the closing frame so the face is the last thing seen.
        tl.to(q("[data-hero-a]"), { xPercent: -14, duration: MOVE }, LEAD)
          .to(q("[data-hero-b]"), { xPercent: 14, duration: MOVE }, LEAD)
          .to(q("[data-hero]"), { x: () => px(journey[0].frame[0], W) + px(journey[0].frame[2], W) / 2 - W() * 0.5, y: () => H() * 0.06, duration: MOVE, ease: "power2.inOut" }, LEAD)
          .to(q("[data-hero] > p"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.3 }, LEAD)
          .set(q(".hero"), { visibility: "hidden" }, LEAD + 1.4);

        journey.forEach((s, i) => {
          const t = start(i);
          const slow = i === 0 ? 0.55 : 0;
          tl.fromTo(st, rect(i - 1), { ...rect(i), duration: MOVE, ease: "power2.inOut", immediateRender: false }, t);
          tl.fromTo(wipes[i], { clipPath: shut }, { clipPath: full, duration: 0.8, ease: "power2.inOut" }, t + slow);
          tl.fromTo(media[i], { visibility: "hidden" }, { visibility: "visible", duration: 0.001 }, t + slow);
          if (i + 1 < journey.length) tl.set(media[i], { visibility: "hidden" }, start(i + 1) + 1.4);
          const zoom = q(`[data-scene="${i}"] [data-zoom]`);
          if (zoom.length) tl.fromTo(zoom, { scale: 1.16 }, { scale: 1, duration: STEP + 0.6, ease: "power1.out" }, t + slow);

          const lines = copies[i].querySelectorAll("[data-c]");
          tl.fromTo(lines, { clipPath: "inset(0% 0% 100% 0%)", y: 60 }, { clipPath: "inset(0% 0% -20% 0%)", y: 0, duration: 0.55, ease: "power3.out", stagger: 0.09 }, t + 0.55 + slow / 2);
          if (i + 1 < journey.length) tl.to(lines, { clipPath: "inset(100% 0% 0% 0%)", y: -50, duration: 0.35, ease: "power2.in", immediateRender: false }, start(i + 1));
        });

        const reel = q("[data-strip]")[0];
        tl.fromTo(reel, { x: 0 }, { x: () => W() - reel.scrollWidth, duration: STEP + 0.3 }, start(at("freelance")) + 0.2);

        // The object: idea → interface, then system → product without a cut.
        const show = (i: number) => {
          tl.set(gl, { visibility: "visible", zIndex: (i + 1) * 2 + 1 }, start(i));
          tl.fromTo(glWipe, { clipPath: shut }, { clipPath: full, duration: 0.8, ease: "power2.inOut", immediateRender: false }, start(i));
        };
        show(DESIGN);
        tl.fromTo(d, { pose: 0 }, { pose: 1, duration: 1.1 }, start(DESIGN) + 0.6);
        tl.set(gl, { visibility: "hidden" }, start(DESIGN + 1) + 1);
        show(SYSTEM);
        tl.fromTo(d, { pose: 1 }, { pose: 2, duration: 1.3, immediateRender: false }, start(SYSTEM) + 0.3);
        tl.set(gl, { zIndex: (PRODUCT + 1) * 2 + 1 }, start(PRODUCT));
        tl.fromTo(d, { pose: 2 }, { pose: 3, duration: 1.3, immediateRender: false }, start(PRODUCT));
        tl.set(gl, { visibility: "hidden" }, start(PRODUCT + 1) + 1);
        tl.set({}, {}, TOTAL);

        // Pointer turns the object slightly.
        const move = (e: PointerEvent) => {
          d.tilt = [(e.clientX / W()) * 2 - 1, (e.clientY / H()) * 2 - 1];
          if (gl[0]?.style.visibility === "visible") d.invalidate?.();
        };
        addEventListener("pointermove", move, { passive: true });
        return () => removeEventListener("pointermove", move);
      });
    },
    { scope: film },
  );

  const go = (i: number, smooth = true) => {
    const f = film.current!;
    const top = f.getBoundingClientRect().top + scrollY;
    const range = f.offsetHeight - innerHeight;
    scrollTo({ top: i < 0 ? top : top + ((start(i) + 1.45) / TOTAL) * range, behavior: smooth ? "smooth" : "instant" });
  };

  return (
    <div
      ref={film}
      className="film"
      onFocus={(e) => {
        // Chapters stay in the tab order. If a link inside a hidden one is reached, take the film there.
        const el = (e.target as HTMLElement).closest<HTMLElement>("[data-scene]");
        if (el && matchMedia(FILM).matches && Number(el.dataset.scene) !== active) go(Number(el.dataset.scene), false);
      }}
    >
      <div ref={stage} className="stage">
        {children}
        <div className="media film-gl" data-gl aria-hidden data-ready={scene === "ready"}>
          <div className="wipe" data-gl-wipe>
            {scene !== "off" && <Scene drive={drive.current} onReady={() => setScene("ready")} />}
          </div>
        </div>
      </div>
      <nav className="rail ui" aria-label="Chapters">
        <ol>
          {labels.map((l, i) => (
            <li key={l}>
              <button type="button" onClick={() => go(i)} aria-current={active === i ? "step" : undefined} data-past={active > i}>
                {l}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
