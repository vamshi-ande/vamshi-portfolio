import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Readings } from "@/components/about/Readings";
import { Motion } from "@/components/motion/Motion";
import { Action } from "@/components/ui/Action";
import { Page } from "@/components/ui/Page";
import { certifications, education } from "@/lib/experience";
import { pageMeta } from "@/lib/seo";
import { portrait, site } from "@/lib/site";
import { skills } from "@/lib/skills";
import "./about.css";

export const metadata = pageMeta({
  title: "About",
  description: `${site.name} is a designer who became an engineer: B.Sc, now pursuing an MCA, building interfaces and the systems behind them from Hyderabad.`,
  path: "/about",
});

const beliefs = [
  { title: "Care shows.", text: "People can't always say why a page feels right. They still know. So I spend time on the parts nobody will mention." },
  { title: "Ask what it's for.", text: "A feature without a reason is a cost with a launch date. The first question saves more time than the best code." },
  { title: "Keep the promise.", text: "Every button says something will happen. My job is to make sure it does, once, and correctly." },
];

export default function About() {
  return (
    <Page>
      <Motion>
        {/* Cover */}
        <section className="on-light cover-spread" aria-labelledby="about-t">
          <h1 id="about-t" className="serif">
            <span className="rise">
              <span>I still look at</span>
            </span>
            <span className="rise" style={{ "--i": 1 } as CSSProperties}>
              <span>the spacing</span>
            </span>
            <span className="rise" style={{ "--i": 2 } as CSSProperties}>
              <span>first.</span>
            </span>
          </h1>
          <Image src={portrait.src} alt={portrait.alt} width={portrait.w} height={portrait.h} loading="eager" fetchPriority="high" sizes="(min-width: 900px) 52vw, 105vw" className="cover-man" />
          <div className="cover-text">
            <p className="lead">
              I&apos;m {site.name}. I live in Hyderabad and I build software for a living, but I came in through the design door. Before I worried about databases, I worried about line height.
            </p>
            <p className="lead mt-5">Both worries stayed. That turned out to be useful.</p>
          </div>
        </section>

        {/* Education: picture bleeds left, the record runs down the right */}
        <section aria-labelledby="edu-t" className="grid12 items-stretch">
          <div className="pic col-span-12 aspect-[16/11] md:sticky md:top-20 md:col-span-5 md:my-24 md:aspect-[4/5] md:self-start">
            <Image src="/film/study.webp" alt="A plum block resting on a stack of cloth-bound books in window light" fill sizes="(min-width: 768px) 42vw, 100vw" data-drift="8" className="object-cover object-[78%_50%]" />
          </div>
          <div className="col-span-12 self-center px-[var(--g)] py-24 md:col-span-6 md:col-start-7 md:pl-0">
            <h2 id="edu-t" className="serif t1" data-lines>
              A science student who kept redrawing the notes.
            </h2>
            <p className="lead mt-8">
              Maths, physics and chemistry came first, then a B.Sc. I&apos;m now working through an MCA alongside my job, which is a good way to find out on Monday why something broke on Friday.
            </p>
            <ol className="mt-14">
              {education.map((e, i) => (
                <li key={e.degree} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-rule py-5">
                  <h3 className={`sans ${i < 2 ? "t2" : "text-[1.35rem]"}`}>{e.degree}</h3>
                  <p className="ui text-[1.0625rem]">{e.year}</p>
                  <p className="soft mt-1">
                    {e.school}
                    {e.detail && `, ${e.detail}`}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* From design to engineering */}
        <section aria-labelledby="read-t" className="wrap section">
          <div className="grid12 mb-16 gap-y-8 md:mb-24">
            <h2 id="read-t" className="t1 col-span-12 lg:col-span-9">
              <span className="serif block italic" data-lines>
                I used to draw the button.
              </span>
              <span className="sans mt-3 block" data-lines>
                Now I also answer for what it does.
              </span>
            </h2>
            <p className="lead col-span-12 md:col-span-6 md:col-start-7">
              Design taught me to notice. Engineering taught me to follow through. I don&apos;t switch between them any more. I read the same thing twice.
            </p>
          </div>
          <Readings />
        </section>

        {/* Philosophy: three statements walking down the page beside the portrait */}
        <section aria-labelledby="phil-t" className="beliefs bg-plum">
          <h2 id="phil-t" className="sr-only">
            What I hold on to
          </h2>
          <div className="beliefs-man">
            <Image src={portrait.src} alt="" width={portrait.w} height={portrait.h} sizes="(min-width: 900px) 44vw, 100vw" />
          </div>
          <ol>
            {beliefs.map((b) => (
              <li key={b.title}>
                <h3 className="serif t1" data-lines>
                  {b.title}
                </h3>
                <p className="lead mt-5">{b.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills, set like an index at the back of a book */}
        <section aria-labelledby="skill-t" className="wrap section">
          <div className="grid12 gap-y-14">
            <div className="col-span-12 lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 id="skill-t" className="sans t1" data-lines>
                  Index
                </h2>
                <p className="lead mt-6 max-w-[22em]">What I work with, and where to find it in use. Nothing is listed that I haven&apos;t shipped or built with.</p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              {skills.map((g) => (
                <section key={g.group} className="mb-14" aria-labelledby={`sk-${g.group}`}>
                  <h3 id={`sk-${g.group}`} className="serif t3 mb-3 text-lavender italic">
                    {g.group}
                  </h3>
                  <ul className="index">
                    {g.items.map((s) => (
                      <li key={s.name}>
                        <span className="sans text-[1.35rem]">{s.name}</span>
                        <span className="ui index-refs">
                          {s.used.map((u) => (
                            <Link key={u.slug} href={`/work/${u.slug}`} className="link py-1">
                              {u.name}
                            </Link>
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* Interests and learning */}
        <section aria-labelledby="int-t" className="on-light">
          <div className="wrap grid12 items-end gap-y-12 py-24 md:py-40">
            <div className="col-span-12 md:col-span-7">
              <h2 id="int-t" className="serif t1" data-lines>
                After work, more of the same, by choice.
              </h2>
              <p className="lead mt-8 max-w-[30em]">
                I build small products to see if an idea holds up. Clikit began that way. I read about how other people run theirs, I try new tools on things that can&apos;t break, and I&apos;m a student again.
              </p>
              <div className="mt-10">
                <Action href="/experience" light>
                  How I got here
                </Action>
              </div>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <h3 className="sans text-[1.35rem]">Courses finished</h3>
              <ul className="mt-4">
                {certifications.map((c) => (
                  <li key={c.name} className="border-t border-ink/30 py-3">
                    {c.name}
                    <span className="soft block">{c.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Motion>
    </Page>
  );
}
