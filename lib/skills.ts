import { getCaseStudy } from "./projects";

/** Every technology here appears in the projects it is mapped to. */
const map: { group: string; items: [string, string[]][] }[] = [
  {
    group: "Design",
    items: [
      ["Figma", ["mad-works", "terranova-green-energy", "eden-haven-properties"]],
      ["Interface design", ["clikit", "feedflow", "crawl-and-thrill"]],
      ["Motion with GSAP", ["crawl-and-thrill", "clikit", "aron-media"]],
      ["Responsive design", ["rs-brothers", "krishe", "mai-care"]],
    ],
  },
  {
    group: "Interface",
    items: [
      ["Next.js", ["clikit", "feedflow", "mai-care", "aronfx-workspace"]],
      ["React", ["clikit", "feedflow", "mai-care", "crawl-and-thrill"]],
      ["TypeScript", ["feedflow", "mai-care", "crawl-and-thrill"]],
      ["Tailwind CSS", ["clikit", "feedflow", "mai-care"]],
      ["TipTap editors", ["clikit", "feedflow", "magrofy-media"]],
    ],
  },
  {
    group: "Engine room",
    items: [
      ["REST APIs", ["mai-care", "clikit", "magrofy-media"]],
      ["Sign-in and access control", ["mai-care", "clikit", "aronfx-workspace"]],
      ["Python and FastAPI", ["aronfx-workspace"]],
      ["Background jobs", ["mai-care", "feedflow"]],
      ["PHP", ["mad-works", "rs-brothers"]],
    ],
  },
  {
    group: "Data",
    items: [
      ["MongoDB and Mongoose", ["mai-care", "clikit", "feedflow"]],
      ["PostgreSQL", ["aronfx-workspace"]],
      ["Ledgers and transactions", ["mai-care", "aronfx-workspace", "feedflow"]],
      ["Razorpay and Shiprocket", ["mai-care"]],
    ],
  },
  {
    group: "Delivery",
    items: [
      ["Vitest, Jest, Playwright", ["mai-care", "clikit"]],
      ["GitHub Actions", ["mai-care"]],
      ["PWA and Capacitor", ["clikit"]],
      ["Docker", ["aronfx-workspace"]],
    ],
  },
];

export const skills = map.map((g) => ({
  group: g.group,
  items: g.items.map(([name, slugs]) => ({ name, used: slugs.map((s) => ({ slug: s, name: getCaseStudy(s)!.name })) })),
}));
