import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Gallery } from "@/components/experience/Gallery";
import { Timeline } from "@/components/experience/Timeline";
import { Motion } from "@/components/motion/Motion";
import { Action } from "@/components/ui/Action";
import { Page } from "@/components/ui/Page";
import { Ledger } from "@/components/work/Art";
import { certifications, chapters, education } from "@/lib/experience";
import { archive, getCaseStudy } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Chapter } from "@/lib/types";
import "../art.css";
import "./experience.css";

export const metadata = pageMeta({
  title: "Experience",
  description: "Three years as a UI developer at an advertising agency, a year and a half freelancing, and now full-stack software engineering at Aronsol.",
  path: "/experience",
});

const [madworks, freelance, aronsol] = chapters;
const agencySite = getCaseStudy("mad-works")!;

function Facts({ c }: { c: Chapter }) {
  return (
    <>
      <p className="sans t3">{c.role}</p>
      <p className="ui soft mt-2 text-[1.0625rem]">{c.duration}</p>
    </>
  );
}
function Duties({ c, className = "" }: { c: Chapter; className?: string }) {
  return (
    <div className={className}>
      <h3 className="sans text-[1.35rem]">What I did</h3>
      <ul className="mt-4">
        {c.responsibilities.map((r) => (
          <li key={r} className="border-t border-current/25 py-3">
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
function Tools({ c, className = "" }: { c: Chapter; className?: string }) {
  return (
    <div className={className}>
      <h3 className="sans text-[1.35rem]">What I used</h3>
      <p className="lead mt-3">{c.capabilities.join(", ")}.</p>
    </div>
  );
}

export default function Experience() {
  return (
    <Page>
      <Motion>
        <header className="wrap flex min-h-[78svh] flex-col justify-end pt-[calc(var(--header)+3rem)] pb-14">
          <h1 className="sans t1 !text-[clamp(3rem,8.6vw,10rem)] !leading-[0.92]">
            {["Every job moved me", "one layer deeper."].map((l, i) => (
              <span key={l} className="rise" style={{ "--i": i } as CSSProperties}>
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <p className="lead mt-8 max-w-[30em]">From the surface of a page to the systems that hold it up. The line below is drawn to scale.</p>
        </header>

        <Timeline segments={chapters.map(({ id, org, duration, years, current }) => ({ id, org, duration, years, current }))} />

        {/* 1. One big numeral, then the agency's own site */}
        <section id={madworks.id} aria-labelledby="mw-t" className="wrap pt-24 pb-[var(--section)] md:pt-32">
          <div className="grid12 gap-y-14">
            <div className="col-span-12 md:col-span-5">
              <span aria-hidden className="numeral giant">
                {madworks.number}
              </span>
            </div>
            <div className="col-span-12 md:col-span-7">
              <h2 id="mw-t" className="serif t1" data-lines>
                {madworks.org}
              </h2>
              <div className="mt-8">
                <Facts c={madworks} />
              </div>
              <p className="lead mt-10 max-w-[30em]">{madworks.lead}</p>
              <div className="mt-14 grid gap-10 sm:grid-cols-2">
                <Duties c={madworks} />
                <Tools c={madworks} />
              </div>
            </div>
          </div>
          <div className="grid12 mt-20 items-end gap-y-10 md:mt-28">
            <Link href="/work/mad-works" className="group col-span-12 md:col-span-8 md:-ml-[var(--g)]">
              <div className="pic aspect-[16/10]" data-wipe="left">
                <Image src={agencySite.cover!.src} alt={agencySite.cover!.alt} fill sizes="(min-width: 768px) 66vw, 92vw" className="object-cover transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.03]" />
              </div>
              <span className="link ui mt-4 inline-block font-[600] md:ml-[var(--g)]">The agency&apos;s own website</span>
            </Link>
            <blockquote className="serif t3 col-span-12 italic md:col-span-4 md:pl-6">{madworks.growth}</blockquote>
          </div>
        </section>

        {/* 2. Daylight, and a row of clients that moves sideways */}
        <section id={freelance.id} aria-labelledby="fr-t" className="on-light">
          <div className="wrap grid12 gap-y-12 pt-24 pb-16 md:pt-36 md:pb-24">
            <h2 id="fr-t" className="giant col-span-12 text-[clamp(4.4rem,21.5vw,24rem)]">
              Freelance
            </h2>
            <div className="col-span-12 md:col-span-4">
              <Facts c={freelance} />
              <p className="lead mt-8">{freelance.lead}</p>
            </div>
            <Duties c={freelance} className="col-span-12 md:col-span-4" />
            <Tools c={freelance} className="col-span-12 md:col-span-4" />
          </div>
          <Gallery>
            {freelance.samples.map((s) => {
              const c = getCaseStudy(s.slug!)!;
              return (
                <li key={s.name}>
                  <Link href={`/work/${s.slug}`} className="group block">
                    <div className="pic aspect-[16/10]">
                      <Image src={c.cover!.src} alt={c.cover!.alt} fill sizes="(min-width: 1024px) 60vw, 92vw" className="object-cover object-top transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.03]" />
                    </div>
                    <h3 className="sans t3 mt-5">{s.name}</h3>
                    <p className="soft">{s.note}</p>
                  </Link>
                </li>
              );
            })}
            <li className="reel-end">
              <p className="serif t2">{freelance.growth}</p>
              <p className="ui soft mt-8 max-w-[26em]">
                Across the agency and freelance years I worked on {archive.length} client websites. Some were agency work, some my own.{" "}
                <Link href="/work#archive" className="link font-[600]">
                  The full list
                </Link>
              </p>
            </li>
          </Gallery>
        </section>

        {/* 3. The page opened up: full-bleed still, then the ledger */}
        <section id={aronsol.id} aria-labelledby="ar-t" className="bg-plum">
          <div className="relative">
            <div className="pic aspect-[4/5] md:aspect-[16/8.4]" data-grow>
              <Image src="/film/system.webp" alt="A web page seen from the side, with its API, services and data stores connected behind it" fill sizes="100vw" data-drift="8" className="object-cover" />
            </div>
          </div>
          <div className="wrap grid12 gap-y-14 pt-16 pb-24 md:pt-24">
            <div className="col-span-12 md:col-span-7">
              <h2 id="ar-t" className="sans t1 !text-[clamp(3.6rem,10vw,11rem)]" data-lines>
                {aronsol.org}
              </h2>
              <div className="mt-6">
                <Facts c={aronsol} />
              </div>
            </div>
            <p className="lead col-span-12 self-end md:col-span-5">{aronsol.lead}</p>
            <Duties c={aronsol} className="col-span-12 md:col-span-6" />
            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <Tools c={aronsol} />
              <h3 className="sans mt-10 text-[1.35rem]">Work samples</h3>
              <ul className="mt-3">
                {aronsol.samples.map((s) => (
                  <li key={s.name} className="border-t border-rule py-3">
                    <Link href={`/work/${s.slug}`} className="link">
                      {s.name}
                    </Link>
                    <span className="soft block">{s.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap grid12 items-center gap-y-12 pb-[var(--section)]">
            <div className="col-span-12 lg:col-span-7" data-wipe="up">
              <Ledger />
            </div>
            <p className="sans t2 col-span-12 lg:col-span-4 lg:col-start-9">{aronsol.growth}</p>
          </div>
        </section>

        {/* The record */}
        <section id="education" aria-labelledby="ed-t" className="wrap section">
          <div className="grid12 gap-y-14">
            <h2 id="ed-t" className="serif t1 col-span-12 md:col-span-4" data-lines>
              On paper
            </h2>
            <div className="col-span-12 md:col-span-4">
              <h3 className="sans text-[1.35rem]">Education</h3>
              <ul className="mt-4">
                {education.map((e) => (
                  <li key={e.degree} className="border-t border-rule py-3">
                    {e.degree}
                    {e.year && `, ${e.year === "Pursuing" ? "pursuing" : e.year}`}
                    <span className="soft block">
                      {e.school}
                      {e.detail && `, ${e.detail}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-12 md:col-span-4">
              <h3 className="sans text-[1.35rem]">Certificates</h3>
              <ul className="mt-4">
                {certifications.map((c) => (
                  <li key={c.name} className="border-t border-rule py-3">
                    {c.name}
                    <span className="soft block">{c.issuer}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Action href={site.resumeUrl} download>
                  Download résumé
                </Action>
              </div>
            </div>
          </div>
        </section>
      </Motion>
    </Page>
  );
}
