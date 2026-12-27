import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Motion } from "@/components/motion/Motion";
import { Action } from "@/components/ui/Action";
import { Page } from "@/components/ui/Page";
import { Status } from "@/components/ui/Status";
import { Ledger, Pipeline } from "@/components/work/Art";
import { Index } from "@/components/work/Index";
import { Reel } from "@/components/work/Reel";
import { alsoBuilt, archive, featured } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import type { CaseStudy, Status as S } from "@/lib/types";
import "../art.css";
import "./work.css";

export const metadata = pageMeta({
  title: "My Work",
  description: "Six products and platforms: Clikit.pro, FeedFlow, Mai Care, Crawl and Thrill Club, the AronFX Workspace and VFXFlow. Plus the client websites that came before them.",
  path: "/work",
});

const [clikit, feedflow, mai, crawl, aronfx, vfxflow] = featured;

const meaning: Record<S, string> = {
  Live: "Public, in use",
  Internal: "Built and in use, but private",
  "In development": "Being built now",
  Concept: "Designed, not built",
};

const modules = ["Campaigns", "Responses", "Point of sale", "Invoices", "Inventory", "Appointments", "Storefront", "Team", "Payroll", "Support", "Signal"];

/** What every room owes its visitor: what it is, what I did, what it's made of, where it stands. */
function Placard({ c, children }: { c: CaseStudy; children?: ReactNode }) {
  return (
    <div>
      <Status s={c.status}>{c.statusNote}</Status>
      {children ?? <p className="lead mt-5">{c.summary}</p>}
      <dl className="mt-8">
        <dt className="sans text-[1.15rem]">My part</dt>
        <dd className="soft mt-1">{c.role}.</dd>
        <dt className="sans mt-5 text-[1.15rem]">Built with</dt>
        <dd className="soft mt-1">{c.stack.slice(0, 9).join(", ")}.</dd>
      </dl>
    </div>
  );
}
const More = ({ c, light }: { c: CaseStudy; light?: boolean }) => (
  <div className="mt-10 flex flex-wrap gap-4">
    <Action href={`/work/${c.slug}`} light={light}>
      {c.status === "Concept" ? "Read the concept" : "Read the case study"}
    </Action>
    {c.links[0] && (
      <Action href={c.links[0].href} external light={light}>
        Visit {c.links[0].label}
      </Action>
    )}
  </div>
);
const Number = ({ n }: { n: number }) => (
  <span aria-hidden className="room-n giant">
    {n}
  </span>
);

export default function Work() {
  return (
    <Page>
      <Motion>
        {/* The plan of the exhibition: every project by where it stands */}
        <header className="wrap grid12 min-h-svh content-between gap-y-16 pt-[calc(var(--header)+3rem)] pb-14">
          <h1 className="giant col-span-12 text-[clamp(5rem,23.6vw,27rem)]">
            {["Things", "I made"].map((l, i) => (
              <span key={l} className="rise !leading-[0.84]" style={{ "--i": i } as CSSProperties}>
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <p className="lead col-span-12 self-end lg:col-span-4">Six rooms. Some are open to the public, one is locked, one is still full of ladders and one is only a drawing. Each says so at the door.</p>
          <dl className="col-span-12 grid gap-x-[var(--col)] gap-y-8 self-end sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:grid-cols-4">
            {(Object.keys(meaning) as S[]).map((s) => (
              <div key={s} className="border-t border-rule pt-3">
                <dt>
                  <Status s={s} />
                  <span className="ui soft block">{meaning[s]}</span>
                </dt>
                {featured
                  .filter((c) => c.status === s)
                  .map((c) => (
                    <dd key={c.slug} className="ui mt-2 text-[1.0625rem]">
                      <a href={`#${c.slug}`} className="link inline-block py-0.5">
                        {c.name}
                      </a>
                    </dd>
                  ))}
              </div>
            ))}
          </dl>
        </header>

        {/* 1. Clikit: one screen, four faces */}
        <section id={clikit.slug} aria-labelledby="r1" className="pt-[var(--section)]">
          <div className="wrap flex items-end justify-between gap-6">
            <h2 id="r1" className="sans t1 !text-[clamp(3.4rem,10.5vw,12rem)]" data-lines>
              {clikit.name}
            </h2>
            <Number n={1} />
          </div>
          <Reel
            shots={[
              { ...clikit.cover!, caption: "Read: guides and stories" },
              { ...clikit.secondary!, caption: "Find: the tools hub" },
              { ...clikit.gallery[0], caption: "Work it out: a loan, in sliders" },
              { ...clikit.gallery[3], caption: "See it: where the money goes" },
            ]}
          />
          <div className="wrap grid12 gap-y-8 pt-14">
            <p className="serif t2 col-span-12 lg:col-span-6">{clikit.headline}</p>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <Placard c={clikit} />
              <More c={clikit} />
            </div>
          </div>
        </section>

        {/* 2. FeedFlow: the scope is the picture */}
        <section id={feedflow.slug} aria-labelledby="r2" className="on-light mt-[var(--section)] overflow-hidden">
          <div className="wrap grid12 gap-y-14 py-24 md:py-36">
            <div className="col-span-12 flex items-end justify-between gap-6">
              <Number n={2} />
              <h2 id="r2" className="sans t1 text-right !text-[clamp(3.4rem,10.5vw,12rem)]" data-lines>
                {feedflow.name}
              </h2>
            </div>
            <ul className="modules serif col-span-12 lg:col-span-5" aria-label="Modules">
              {modules.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <div className="col-span-12 lg:col-span-7">
              <div className="pic lg:-mr-[calc(var(--g)*2.4)]" data-wipe="left">
                <Image src={feedflow.cover!.src} alt={feedflow.cover!.alt} width={2160} height={1240} sizes="(min-width: 1024px) 64vw, 92vw" />
              </div>
              <p className="ui soft mt-3">Landing page. The numbers in the preview are sample data.</p>
              <div className="mt-12 lg:ml-[14%]">
                <p className="serif t3 mb-8">{feedflow.headline}</p>
                <Placard c={feedflow} />
                <More c={feedflow} light />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Mai Care: one phone, three kinds of people around it */}
        <section id={mai.slug} aria-labelledby="r3" className="mai bg-plum">
          <div className="wrap mai-in">
            <div className="mai-l">
              <h2 id="r3" className="serif t1 !text-[clamp(3.6rem,6.8vw,8rem)]" data-lines>
                {mai.name}
              </h2>
              <p className="serif t3 mt-8 italic">{mai.headline}</p>
            </div>
            <div className="mai-phone pic">
              <Image src={mai.mobile!.src} alt={mai.mobile!.alt} width={780} height={1688} sizes="(min-width: 1024px) 28vw, 78vw" />
            </div>
            <div className="mai-r">
              <Number n={3} />
              <ul className="mb-10">
                {[
                  ["Families", "Period care, maternity and baby care, delivered across India."],
                  ["Resellers", "Their own prices, papers, orders and returns."],
                  ["The team", "Warehouses, refunds and stock, each with only the access they need."],
                ].map(([t, d]) => (
                  <li key={t} className="border-t border-rule py-4">
                    <h3 className="sans text-[1.35rem]">{t}</h3>
                    <p className="soft mt-1">{d}</p>
                  </li>
                ))}
              </ul>
              <Placard c={mai}>{null}</Placard>
              <More c={mai} />
            </div>
          </div>
        </section>

        {/* 4. Crawl and Thrill: you walk into the picture */}
        <section id={crawl.slug} aria-labelledby="r4">
          <div className="pic aspect-[16/10]" data-grow>
            <Image src={crawl.cover!.src} alt={crawl.cover!.alt} fill sizes="100vw" className="object-cover object-top" />
          </div>
          <div className="wrap grid12 relative z-1 -mt-[5vw] gap-y-10 md:-mt-[11vw]">
            <div className="col-span-11 bg-ink pt-8 pr-[var(--col)] md:col-span-8 md:pt-12">
              <h2 id="r4" className="giant text-[clamp(3.5rem,11vw,12.5rem)]" data-lines>
                Crawl and Thrill
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p className="serif t3 mb-8">{crawl.headline}</p>
              <More c={crawl} />
            </div>
            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <Number n={4} />
              <Placard c={crawl} />
            </div>
            <div className="pic col-span-12 mt-8 aspect-[16/10] md:col-span-9 md:col-start-4 md:mr-[calc(var(--g)*-1)]" data-wipe="up">
              <Image src={crawl.secondary!.src} alt={crawl.secondary!.alt} fill sizes="(min-width: 768px) 76vw, 92vw" className="object-cover" />
            </div>
          </div>
        </section>

        {/* 5. AronFX: a sheet of paper on a dark desk */}
        <section id={aronfx.slug} aria-labelledby="r5" className="wrap grid12 section items-start gap-y-14">
          <div className="col-span-12 lg:col-span-7 lg:row-start-1 lg:pt-24" data-wipe="up">
            <Ledger />
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:row-start-1">
            <Number n={5} />
            <h2 id="r5" className="sans t1 mt-6" data-lines>
              {aronfx.name}
            </h2>
            <p className="serif t3 mt-5 mb-8 italic">{aronfx.headline}</p>
            <Placard c={aronfx} />
            <More c={aronfx} />
          </div>
        </section>

        {/* 6. VFXFlow: a drawing, and nothing more yet */}
        <section id={vfxflow.slug} aria-labelledby="r6" className="bg-shirt py-24 md:py-36">
          <div className="wrap">
            <div className="flex items-end justify-between gap-6">
              <h2 id="r6" className="sans t1 !text-[clamp(3.4rem,10.5vw,12rem)]" data-lines>
                {vfxflow.name}
              </h2>
              <Number n={6} />
            </div>
            <div className="my-16 border border-dashed border-lavender p-[clamp(1rem,3vw,3rem)] md:my-24">
              <Pipeline />
            </div>
            <div className="grid12 on-shirt gap-y-8">
              <p className="serif t2 col-span-12 lg:col-span-6">{vfxflow.headline}</p>
              <div className="col-span-12 lg:col-span-5 lg:col-start-8">
                <Placard c={vfxflow} />
                <More c={vfxflow} />
              </div>
            </div>
          </div>
        </section>

        {/* The store room */}
        <section aria-labelledby="also" className="wrap pt-[var(--section)]">
          <h2 id="also" className="serif t1 mb-14 max-w-[12em]" data-lines>
            Also built, for other people.
          </h2>
          <Index entries={alsoBuilt.map((c) => ({ name: c.name, note: c.tagline, slug: c.slug, src: c.cover!.src }))} />
        </section>

        <section id="archive" aria-labelledby="arch" className="wrap grid12 section gap-y-8">
          <h2 id="arch" className="sans t3 col-span-12 lg:col-span-3">
            All {archive.length} client websites
          </h2>
          <ul className="col-span-12 gap-x-[var(--col)] sm:columns-2 lg:col-span-9 lg:columns-3">
            {archive.map((a) => (
              <li key={a.name} className="break-inside-avoid border-t border-rule py-2.5">
                {a.slug ? (
                  <Link href={`/work/${a.slug}`} className="link">
                    {a.name}
                  </Link>
                ) : a.href ? (
                  <a href={a.href} target="_blank" rel="noopener noreferrer" className="link">
                    {a.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  a.name
                )}
                <span className="ui soft block">{a.category}</span>
              </li>
            ))}
          </ul>
        </section>
      </Motion>
    </Page>
  );
}
