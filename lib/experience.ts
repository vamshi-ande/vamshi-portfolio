import type { Chapter } from "./types";

// Durations are as Vamshi gave them. No calendar dates are shown because none have been confirmed for publication.
export const chapters: Chapter[] = [
  {
    id: "madworks",
    number: "1",
    org: "Madworks India Advertising Ltd.",
    role: "UI Developer",
    duration: "About 3 years",
    years: 3,
    lead: "An advertising agency in Hyderabad. I designed pages in Figma in the morning and argued with browsers about them in the afternoon.",
    responsibilities: [
      "Interface design in Figma",
      "Responsive builds in HTML, CSS and JavaScript",
      "PHP and SQL for forms and content",
      "WordPress sites for clients who edit their own pages",
    ],
    capabilities: ["Figma", "HTML", "CSS", "JavaScript", "PHP", "SQL", "WordPress"],
    samples: [{ name: "MAD Works", note: "The agency's own website", slug: "mad-works" }],
    growth: "Doing both jobs taught me that a design isn't finished when it looks right. It's finished when it survives a long name, a slow phone and a client's own photos.",
  },
  {
    id: "freelance",
    number: "2",
    org: "Freelance",
    role: "Designer and developer",
    duration: "About 1.5 years",
    years: 1.5,
    lead: "No account manager, no hand-off. I spoke to the client, drew the pages, built them and answered the phone afterwards.",
    responsibilities: [
      "Scoping work directly with business owners",
      "Design and development from first sketch to launch",
      "Hosting, domains and changes after launch",
    ],
    capabilities: ["Client communication", "UI design", "JavaScript", "PHP", "SQL", "WordPress", "Hosting and launch"],
    samples: [
      { name: "Terranova Green Energy", note: "Lithium inverters and batteries", slug: "terranova-green-energy" },
      { name: "Eden Haven Properties", note: "Serviced apartments, London", slug: "eden-haven-properties" },
      { name: "Krishé", note: "A Hyderabad developer and its microsite", slug: "krishe" },
      { name: "RS Brothers", note: "Sarees and ethnic wear", slug: "rs-brothers" },
      { name: "Modern Monk Labs", note: "Robotics company", slug: "modern-monk-labs" },
    ],
    growth: "When it's your name on the invoice, you learn to ask what a page is for before asking what it should look like.",
  },
  {
    id: "aronsol",
    number: "3",
    org: "Aronsol",
    role: "Full-Stack Software Engineer",
    duration: "Current role",
    years: 1,
    current: true,
    lead: "A group with companies in visual effects, media and technology. Here the work moved behind the screen: ledgers, permissions, imports, and the interfaces people use all day.",
    responsibilities: [
      "Features across a FastAPI and PostgreSQL back end and a Next.js front end",
      "Petty cash, vendor invoices, overtime and bid-sheet imports for the AronFX Workspace",
      "Interface redesign of the workspace",
      "Websites for the group's companies, including a lead API",
    ],
    capabilities: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "MongoDB", "Access control", "Docker", "GSAP"],
    samples: [
      { name: "AronFX Workspace", note: "Internal tool and petty cash", slug: "aronfx-workspace" },
      { name: "Aron Media", note: "Network site and lead API", slug: "aron-media" },
      { name: "AronFX website", note: "VFX studio site", slug: "aron-fx" },
    ],
    growth: "A button is a promise. Engineering is making sure it's kept when two people press it at once.",
  },
];

export const education = [
  { degree: "MCA", school: "Amity University (Online)", year: "Pursuing", detail: "" },
  { degree: "B.Sc, MPIC", school: "Silver Jubilee Government College", year: "2016", detail: "70%" },
  { degree: "Intermediate, MPC", school: "SR Educational Academy", year: "2013", detail: "90%" },
  { degree: "SSC", school: "VVH School", year: "", detail: "90%" },
] as const;

export const certifications = [
  { name: "React", issuer: "IBM" },
  { name: "Responsive Web Design", issuer: "freeCodeCamp" },
  { name: "Frontend Development with Excellence", issuer: "Coding Ninjas" },
  { name: "Web Designer", issuer: "Ace Web Academy" },
] as const;
