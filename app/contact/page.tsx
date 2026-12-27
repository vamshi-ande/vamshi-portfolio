import Image from "next/image";
import type { CSSProperties } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Motion } from "@/components/motion/Motion";
import { Action } from "@/components/ui/Action";
import { Page } from "@/components/ui/Page";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import "./contact.css";

export const metadata = pageMeta({
  title: "Contact",
  description: `Write to ${site.name} about engineering roles, freelance projects and collaborations: ${site.email}, LinkedIn, GitHub or the form.`,
  path: "/contact",
});

export default function Contact() {
  return (
    <Page>
      <Motion>
        <section className="next" aria-labelledby="next-t">
          <h1 id="next-t" className="giant">
            {["The next", "chapter", "starts", "here."].map((l, i) => (
              <span key={l} className="rise" style={{ "--i": i } as CSSProperties}>
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <div className="next-pic pic">
            <Image src="/film/next.webp" alt="An open notebook with blank pages, a pencil and a small plum block in window light" fill loading="eager" fetchPriority="high" sizes="(min-width: 900px) 58vw, 100vw" className="object-cover" />
          </div>
          <div className="next-text">
            <p className="lead">I&apos;m always interested in meaningful engineering opportunities, creative collaborations and building products that solve real problems.</p>
            <a href={`mailto:${site.email}`} className="link sans t3 mt-7 inline-block break-all">
              {site.email}
            </a>
          </div>
        </section>

        <section aria-labelledby="write" className="on-light">
          <div className="wrap grid12 gap-y-16 py-24 md:py-36">
            <div className="col-span-12 lg:col-span-4">
              <h2 id="write" className="serif t1" data-lines>
                Write the first line.
              </h2>
              <div className="mt-12 space-y-8">
                <div>
                  <h3 className="sans text-[1.35rem]">Hiring?</h3>
                  <p className="mt-2 max-w-[24em]">I work as a full-stack engineer today, with a designer&apos;s eye for the front of it. My résumé fits on one page.</p>
                  <div className="mt-5">
                    <Action href={site.resumeUrl} download light>
                      Download résumé
                    </Action>
                  </div>
                </div>
                <div>
                  <h3 className="sans text-[1.35rem]">Building something?</h3>
                  <p className="mt-2 max-w-[24em]">I take on freelance projects and collaborations where I can own the work from the first sketch to the server.</p>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <ContactForm />
            </div>
          </div>
        </section>

        <section aria-labelledby="else" className="wrap section">
          <h2 id="else" className="sr-only">
            Elsewhere
          </h2>
          <ul>
            {site.socials.map((s) => (
              <li key={s.label} className="border-t border-rule last:border-b">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="else group">
                  <span className="giant">{s.label}</span>
                  <span className="ui text-[1.0625rem]">
                    {s.handle}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Motion>
    </Page>
  );
}
