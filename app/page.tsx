import Image from "next/image";
import Link from "next/link";
import { Journey } from "@/components/home/Journey";
import { Motion } from "@/components/motion/Motion";
import { Action } from "@/components/ui/Action";
import { Page } from "@/components/ui/Page";
import { Status } from "@/components/ui/Status";
import { getCaseStudy } from "@/lib/projects";
import { portrait } from "@/lib/site";
import "./home.css";

const clikit = getCaseStudy("clikit")!;
const mai = getCaseStudy("mai-care")!;
const crawl = getCaseStudy("crawl-and-thrill")!;

export default function Home() {
  return (
    <Page>
      <Journey />
      <Motion>
        <section aria-labelledby="picked" className="pt-[var(--section)]">
          <div className="wrap grid12 pb-14 md:pb-24">
            <h2 id="picked" className="sans t1 col-span-12 lg:col-span-8" data-lines>
              Three things I&apos;d show you first.
            </h2>
          </div>

          {/* 1: the picture opens to the full width of the page, the name stands on its edge */}
          <article className="relative">
            <Link href={`/work/${clikit.slug}`} className="group block" aria-labelledby="p-clikit">
              <div className="pic aspect-[4/5] md:aspect-[16/9]" data-grow>
                <Image src={clikit.cover!.src} alt={clikit.cover!.alt} fill sizes="100vw" className="object-cover object-top transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.03]" />
              </div>
              <div className="wrap relative z-1 -mt-[0.42em] text-[clamp(3.6rem,12.5vw,13rem)] leading-none">
                <h3 id="p-clikit" className="giant pick-title inline-block bg-ink pt-[0.12em] pr-[0.2em]">
                  Clikit.pro
                </h3>
              </div>
            </Link>
            <div className="wrap grid12 gap-y-4 pt-6">
              <p className="lead col-span-12 md:col-span-6">{clikit.tagline} I designed it, built it and run it.</p>
              <Status s={clikit.status} className="col-span-12 self-start md:col-span-3 md:col-start-10" />
            </div>
          </article>

          {/* 2: a light spread, phone standing in front of the desktop */}
          <article className="on-light mt-[var(--section)]">
            <Link href={`/work/${mai.slug}`} className="group wrap grid12 items-end gap-y-10 py-20 md:py-0" aria-labelledby="p-mai">
              <div className="col-span-12 md:col-span-4 md:py-32">
                <h3 id="p-mai" className="serif t1" data-lines>
                  Mai Care
                </h3>
                <p className="lead mt-6">A shop for customers, a portal for resellers and the back office that runs both.</p>
                <Status s={mai.status} className="mt-8" />
              </div>
              <div className="relative col-span-12 pb-[16%] md:col-span-7 md:col-start-6 md:py-28">
                <div className="pic ml-[18%] aspect-[16/10] md:mr-[calc(var(--g)*-1)]" data-wipe="left">
                  <Image src={mai.cover!.src} alt={mai.cover!.alt} fill sizes="(min-width: 768px) 60vw, 90vw" className="object-cover object-top" />
                </div>
                <div className="pic absolute bottom-0 left-0 aspect-[9/17] w-[34%] border-[6px] border-ink md:bottom-12">
                  <Image src={mai.mobile!.src} alt={mai.mobile!.alt} fill sizes="(min-width: 768px) 22vw, 34vw" className="object-cover object-top transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.03]" />
                </div>
              </div>
            </Link>
          </article>

          {/* 3: picture bleeds off the right edge, words tucked under it */}
          <article className="pt-[var(--section)]">
            <Link href={`/work/${crawl.slug}`} className="group grid12 items-end gap-y-8 pl-[var(--g)]" aria-labelledby="p-crawl">
              <div className="order-2 col-span-12 pr-[var(--g)] md:order-1 md:col-span-4 md:pr-0">
                <h3 id="p-crawl" className="giant text-[clamp(3.6rem,8.4vw,9rem)] leading-[0.86]">
                  Crawl
                  <br />
                  and Thrill
                </h3>
                <p className="lead mt-6">Small trucks, serious terrain. An adventure club&apos;s site, illustrated and animated in code.</p>
                <Status s={crawl.status} className="mt-8" />
              </div>
              <div className="pic order-1 col-span-12 aspect-[16/11] md:order-2 md:col-span-7 md:col-start-6 md:aspect-[16/10]" data-wipe="up">
                <Image src={crawl.cover!.src} alt={crawl.cover!.alt} fill sizes="(min-width: 768px) 60vw, 95vw" className="object-cover object-top" />
              </div>
            </Link>
          </article>

          <div className="wrap pt-20">
            <Action href="/work">All of my work</Action>
          </div>
        </section>

        <section aria-labelledby="closing" className="on-light mt-[var(--section)] overflow-hidden">
          <div className="wrap grid12 items-end">
            <div className="col-span-12 pt-20 md:col-span-7 md:py-32">
              <h2 id="closing">
                <span className="serif t1 block italic" data-lines>
                  I design it as if I&apos;ll be the one using it.
                </span>
                <span className="sans t1 mt-5 block" data-lines>
                  I build it as if I&apos;ll be the one fixing it.
                </span>
              </h2>
              <div className="mt-12 flex flex-wrap gap-4">
                <Action href="/contact" light>
                  Start a conversation
                </Action>
              </div>
            </div>
            <Image src={portrait.src} alt="" width={portrait.w} height={portrait.h} sizes="(min-width: 768px) 40vw, 90vw" className="closing-man col-span-12 mx-auto mt-10 w-[88%] max-w-none md:col-span-5 md:mt-0 md:w-full" />
          </div>
        </section>
      </Motion>
    </Page>
  );
}
