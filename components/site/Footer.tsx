import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="wrap ui flex flex-wrap items-baseline justify-between gap-x-12 gap-y-6 border-t border-rule bg-ink py-10">
      <p>
        {site.name}, {site.location}
      </p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="link inline-block py-1.5">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="flex flex-wrap gap-x-6 gap-y-1">
        {site.socials.slice(0, 3).map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="link inline-block py-1.5">
              {s.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
