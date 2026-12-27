import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { chapters } from "@/lib/experience";
import { journey, type Scene } from "@/lib/journey";
import { getCaseStudy } from "@/lib/projects";
import { portrait, site } from "@/lib/site";
import { Film } from "./Film";

const strip = chapters[1].samples.map((s) => getCaseStudy(s.slug!)!);

function Media({ s }: { s: Scene }) {
  const m = s.media;
  if (m.kind === "strip")
    return (
      <ul className="strip" data-strip>
        {strip.map((c) => (
          <li key={c.slug} className="pic">
            <Image src={c.cover!.src} alt={`${c.name} website`} width={1440} height={900} sizes="(min-width: 1024px) 60vw, 50vw" className="size-full object-cover object-top" />
          </li>
        ))}
      </ul>
    );
  const src = m.kind === "shot" ? m.src : `/film/${m.name}.webp`;
  return (
    <div className="fill" data-zoom>
      <Image src={src} alt={m.alt} fill sizes="(min-width: 1024px) 100vw, (min-width: 700px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

/** The home page's film. Without scripts, on phones, or with reduced motion it reads as eight illustrated chapters. */
export function Journey() {
  return (
    <Film labels={journey.map((s) => s.label)}>
      <section className="hero" data-media aria-labelledby="title">
        <div className="hero-in" data-hero>
          <h1 id="title" className="giant">
            <span className="hero-a" data-hero-a>
              <span>From</span> <span>pixels</span>
            </span>{" "}
            <span className="hero-b" data-hero-b>
              <span>to</span> <span>products.</span>
            </span>
          </h1>
          <Image src={portrait.src} alt={portrait.alt} width={portrait.w} height={portrait.h} loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 75vh, 110vw" className="hero-man" data-hero-man />
          <p className="hero-voice t3">
            <span className="serif italic">Designer at heart.</span>
            <br />
            <span className="sans">Engineer by evolution.</span>
          </p>
          <p className="hero-intro ui">
            I&apos;m {site.name}, a full-stack software engineer in Hyderabad. I started by drawing interfaces. Now I build what stands behind them too.
            <span className="hero-cue">Scroll to begin</span>
          </p>
        </div>
      </section>

      {journey.map((s, i) => (
        <section key={s.id} id={s.id} className="scene" data-scene={i} aria-labelledby={`${s.id}-t`} style={{ "--i": i } as CSSProperties}>
          <div className="media" data-media style={{ zIndex: (i + 1) * 2 }}>
            <div className="wipe" data-wipe-in>
              <Media s={s} />
            </div>
          </div>
          <div className="copy" data-copy>
            <h2 id={`${s.id}-t`} className={`${s.voice} t2`} data-c>
              {s.title}
            </h2>
            <div className="copy-b">
              <p className="lead" data-c>
                {s.text}
              </p>
              {s.facts && (
                <dl className="mt-8 space-y-4" data-c>
                  {s.facts.map((f) => (
                    <div key={f.term} className="border-t border-rule pt-3">
                      <dt className="sans text-[1.35rem]">{f.term}</dt>
                      <dd className="soft mt-1">{f.detail}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {s.link && (
                <p className="mt-7" data-c>
                  <Link href={s.link.href} className="link ui inline-block py-2 text-[1.0625rem] font-[600]">
                    {s.link.label}
                  </Link>
                </p>
              )}
            </div>
          </div>
        </section>
      ))}
    </Film>
  );
}
