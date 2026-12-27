import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Motion } from "@/components/motion/Motion";
import { Action } from "@/components/ui/Action";
import { Page } from "@/components/ui/Page";
import { Status } from "@/components/ui/Status";
import { Art } from "@/components/work/Art";
import { caseStudies, featured, getCaseStudy } from "@/lib/projects";
import { ld, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import type { CaseStudy, Diagram } from "@/lib/types";
import "../../art.css";
import "./case.css";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return pageMeta({ title: `${c.name}, case study`, description: c.summary, path: `/work/${c.slug}`, image: c.cover });
}

/**
 * Params are URL data under Cache Components, so they're read inside Suspense. Every real slug is
 * prerendered; unknown slugs never reach this page because proxy.ts answers them with a true 404.
 */
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<main id="main" className="min-h-svh flex-1" />}>
      <Case params={params} />
    </Suspense>
  );
}

/** The ground each project's opening stands on. */
const ground: Record<string, string> = {
  feedflow: "on-light",
  "mai-care": "bg-plum",
  vfxflow: "bg-shirt",
  "magrofy-media": "on-light",
  "eden-haven-properties": "bg-plum",
  "modern-monk-labs": "bg-shirt",
  "rs-brothers": "bg-shirt",
};

function Section({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section aria-label={title} className={`wrap grid12 gap-y-8 pt-24 md:pt-36 ${className}`}>
      <h2 className="sans t3 col-span-12 lg:col-span-3">{title}</h2>
      <div className="col-span-12 lg:col-span-9">{children}</div>
    </section>
  );
}

function Drawing({ d }: { d: Diagram }) {
  if (d.kind === "flow")
    return (
      <ol className="flow">
        {d.steps.map((s) => (
          <li key={s.label}>
            <h3 className="sans text-[1.35rem]">{s.label}</h3>
            <p className="soft mt-1">{s.detail}</p>
          </li>
        ))}
      </ol>
    );
  const rows = d.kind === "layers" ? d.layers.map((l) => ({ name: l.name, items: l.items })) : d.groups.map((g) => ({ name: g.name, items: g.entities }));
  return (
    <>
      <dl className="layers">
        {rows.map((r) => (
          <div key={r.name}>
            <dt className="sans text-[1.35rem]">{r.name}</dt>
            <dd className="ui">
              {r.items.map((i) => (
                <span key={i}>{i}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      {d.kind === "entities" && <p className="soft mt-6 prose">{d.relations.join(". ")}.</p>}
    </>
  );
}

const Points = ({ items }: { items: string[] }) => (
  <ul>
    {items.map((i) => (
      <li key={i} className="border-t border-rule py-3.5">
        {i}
      </li>
    ))}
  </ul>
);

function Opening({ c }: { c: CaseStudy }) {
  const g = ground[c.slug] ?? "bg-ink";
  return (
    <header className={g}>
      <div className="wrap grid12 gap-y-10 pt-[calc(var(--header)+3.5rem)] pb-14 md:pb-20">
        <div className="col-span-12 flex flex-wrap items-center justify-between gap-4">
          <Link href="/work" className="link ui inline-block py-2 font-[600]">
            All work
          </Link>
          <Status s={c.status}>{c.statusNote}</Status>
        </div>
        <h1 className="sans col-span-12 text-[clamp(3rem,10.4vw,12rem)] !leading-[0.88]">
          <span className="rise">
            <span>{c.name}</span>
          </span>
        </h1>
        <p className="serif t2 col-span-12 lg:col-span-8">{c.headline}</p>
      </div>
      {c.cover ? (
        c.kind === "platform" && c.mobile ? (
          <div className="open-pair">
            <div className="pic">
              <Image src={c.cover.src} alt={c.cover.alt} width={c.cover.w} height={c.cover.h} loading="eager" fetchPriority="high" sizes="(min-width: 768px) 78vw, 100vw" />
            </div>
            <div className="pic phone">
              <Image src={c.mobile.src} alt={c.mobile.alt} width={c.mobile.w} height={c.mobile.h} loading="eager" fetchPriority="high" sizes="(min-width: 768px) 20vw, 40vw" />
            </div>
          </div>
        ) : (
          <div className="pic aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/8.6]">
            <Image src={c.cover.src} alt={c.cover.alt} fill loading="eager" fetchPriority="high" sizes="100vw" data-drift="8" className="object-cover object-top" />
          </div>
        )
      ) : (
        c.art && (
          <div className="wrap pb-20 md:pb-32">
            <Art kind={c.art} />
          </div>
        )
      )}
    </header>
  );
}

async function Case({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const order = [...featured, ...caseStudies.filter((x) => !featured.includes(x))];
  const next = order[(order.indexOf(c) + 1) % order.length];
  const engine = [
    { title: "Front end", items: c.frontend },
    { title: "Back end", items: c.backend },
    { title: "Data", items: c.data },
    { title: "Access", items: c.auth },
  ].filter((g) => g.items?.length);
  const wide = c.gallery.filter((g) => g.w > g.h);
  const tall = [...(c.kind === "website" && c.mobile ? [c.mobile] : []), ...c.gallery.filter((g) => g.w < g.h)];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.name,
    headline: c.headline,
    description: c.summary,
    url: `${site.url}/work/${c.slug}`,
    ...(c.cover && { image: `${site.url}${c.cover.src}` }),
    creator: { "@type": "Person", name: site.name, url: site.url },
    keywords: c.stack.join(", "),
  };

  return (
    <Page>
      <Motion>
        <article>
          <Opening c={c} />

          <div className="wrap grid12 gap-y-14 pt-20 md:pt-32">
            <div className="col-span-12 lg:col-span-7">
              <p className="lead !text-[clamp(1.4rem,2.2vw,2.2rem)] !leading-[1.32]">{c.summary}</p>
              <p className="prose mt-8">{c.overview}</p>
              {c.context && <p className="prose mt-5">{c.context}</p>}
              {c.links.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-4">
                  {c.links.map((l) => (
                    <Action key={l.href} href={l.href} external>
                      Visit {l.label}
                    </Action>
                  ))}
                </div>
              )}
            </div>
            <dl className="col-span-12 lg:col-span-4 lg:col-start-9">
              {(
                [
                  ["My part", c.role],
                  ["Client", c.client],
                  ["When", c.year],
                  ["Built with", c.stack.join(", ")],
                ] as const
              ).map(
                ([t, d]) =>
                  d && (
                    <div key={t} className="border-t border-rule py-4">
                      <dt className="sans text-[1.15rem]">{t}</dt>
                      <dd className="soft mt-1">{d}</dd>
                    </div>
                  ),
              )}
            </dl>
          </div>

          {c.facts && (
            <dl className="wrap facts pt-24 md:pt-32">
              {c.facts.map((f) => (
                <div key={f.label}>
                  <dt className="ui soft">{f.label}</dt>
                  <dd className="sans">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {c.problem && (
            <section aria-labelledby="prob" className="wrap grid12 gap-y-6 pt-24 md:pt-40">
              <h2 id="prob" className="sans t3 col-span-12 lg:col-span-3">
                The hard part
              </h2>
              <p className="serif t2 col-span-12 !leading-[1.16] lg:col-span-9">{c.problem}</p>
            </section>
          )}

          <Section title="What I did">
            <Points items={c.responsibilities} />
          </Section>

          {wide[0] && (
            <div className="pic mt-24 aspect-[16/10] md:mt-36 md:ml-[calc(var(--g)*3)]" data-wipe="left">
              <Image src={wide[0].src} alt={wide[0].alt} fill sizes="95vw" className="object-cover object-top" />
            </div>
          )}

          {c.features && (
            <Section title="What it does">
              <ul className="grid gap-x-[calc(var(--col)*2)] sm:grid-cols-2">
                {c.features.map((f) => (
                  <li key={f.title} className="border-t border-rule py-6">
                    <h3 className="serif t3">{f.title}</h3>
                    <p className="soft mt-2">{f.body}</p>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {(wide[1] || tall[0]) && (
            <div className="wrap grid12 items-end gap-y-6 pt-24 md:pt-36">
              {wide[1] && (
                <div className="col-span-12 md:col-span-8" data-wipe="up">
                  <Image src={wide[1].src} alt={wide[1].alt} width={wide[1].w} height={wide[1].h} sizes="(min-width: 768px) 64vw, 92vw" />
                </div>
              )}
              {tall[0] && (
                <div className="col-span-7 md:col-span-3 md:col-start-10" data-wipe="up">
                  <Image src={tall[0].src} alt={tall[0].alt} width={tall[0].w} height={tall[0].h} sizes="(min-width: 768px) 24vw, 55vw" />
                </div>
              )}
            </div>
          )}

          {engine.length > 0 && (
            <section aria-labelledby="eng" className="mt-24 bg-plum py-24 md:mt-36 md:py-36">
              <div className="wrap">
                <h2 id="eng" className="sans t1 mb-14" data-lines>
                  Under the page
                </h2>
                <div className="grid gap-x-[calc(var(--col)*2.5)] gap-y-14 md:grid-cols-2">
                  {engine.map((g) => (
                    <div key={g.title}>
                      <h3 className="sans text-[1.35rem]">{g.title}</h3>
                      <div className="mt-4">
                        <Points items={g.items!} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {c.diagrams?.map((d) => (
            <Section key={d.title} title={d.title}>
              {d.caption && <p className="lead prose mb-8">{d.caption}</p>}
              <Drawing d={d} />
            </Section>
          ))}

          {c.challenges && (
            <section aria-labelledby="chal" className="on-light mt-24 md:mt-36">
              <div className="wrap py-24 md:py-36">
                <h2 id="chal" className="serif t1 mb-14 max-w-[12em]" data-lines>
                  Where it could go wrong
                </h2>
                <dl>
                  {c.challenges.map((x) => (
                    <div key={x.problem} className="grid12 gap-y-3 border-t border-ink/30 py-8">
                      <dt className="serif t3 col-span-12 italic lg:col-span-5">{x.problem}</dt>
                      <dd className="col-span-12 lg:col-span-6 lg:col-start-7">{x.solution}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          )}

          {wide.length > 2 && (
            <div className="wrap grid gap-[var(--col)] pt-24 md:grid-cols-2 md:pt-36">
              {wide.slice(2).map((g, i) => (
                <div key={g.src} className={i % 2 ? "md:mt-28" : ""} data-wipe="up">
                  <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 768px) 46vw, 92vw" />
                </div>
              ))}
            </div>
          )}

          {c.note && <p className="wrap soft prose pt-20">{c.note}</p>}

          <Link href={`/work/${next.slug}`} className="group mt-[var(--section)] block bg-plum transition-colors duration-500 hover:bg-violet">
            <span className="wrap block py-20 md:py-28">
              <span className="lead block">Next</span>
              <span className="sans t1 mt-3 block !text-[clamp(3rem,9vw,10rem)]">{next.name}</span>
            </span>
          </Link>
        </article>
      </Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonLd)} />
    </Page>
  );
}
