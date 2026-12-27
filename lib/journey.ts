/**
 * The home film. One frame runs through every chapter and widens as the story does.
 * `frame` is [x, y, width, height]; numbers are % of the stage, "h" values are % of its height (so a square stays square).
 * `voice` is the type: the early chapters speak in the serif, the later ones in the grotesque.
 */
export type Len = number | `${number}h`;
export type Scene = {
  id: string;
  label: string;
  voice: "serif" | "sans";
  title: string;
  text: string;
  facts?: { term: string; detail: string }[];
  link?: { href: string; label: string };
  frame: [Len, Len, Len, Len];
  media:
    | { kind: "still"; name: string; alt: string }
    | { kind: "object"; name: "interface" | "system" | "product"; alt: string }
    | { kind: "shot"; src: string; alt: string }
    | { kind: "strip" };
};

export const journey: Scene[] = [
  {
    id: "beginning",
    label: "Beginning",
    voice: "serif",
    title: "It started small, with wanting to know how things work.",
    text: "College, a notebook and more questions than answers. I didn't know the word for what I wanted to do yet.",
    frame: [10, 24, "52h", "52h"],
    media: { kind: "still", name: "begin", alt: "A small plum block beside a blank notebook and a pencil, in window light" },
  },
  {
    id: "education",
    label: "Education",
    voice: "serif",
    title: "Science first. Computers after.",
    text: "The degree gave me the habit of proof. The master's, which I'm still working on, gives names to the things I build by day.",
    facts: [
      { term: "B.Sc, MPIC", detail: "Silver Jubilee Government College, 2016" },
      { term: "MCA", detail: "Amity University (Online), pursuing" },
    ],
    frame: [56, 9, 37, 82],
    media: { kind: "still", name: "study", alt: "The same block, now resting on a stack of cloth-bound books" },
  },
  {
    id: "design",
    label: "Design",
    voice: "serif",
    title: "Then I found out that a block could become a page.",
    text: "Spacing, type, colour, order. I learned that people trust what looks cared for, and that care can be measured in pixels.",
    frame: [5, 11, 58, 76],
    media: { kind: "object", name: "interface", alt: "The block opened out into the layout of a web page: menu, headline, picture and three panels" },
  },
  {
    id: "madworks",
    label: "Madworks",
    voice: "serif",
    title: "Someone paid me to care about pixels.",
    text: "UI Developer at Madworks India Advertising for about three years. I drew interfaces in Figma, then built them, and learned what happens to a design on a real phone.",
    link: { href: "/experience#madworks", label: "The Madworks years" },
    frame: [38, 0, 62, 100],
    media: { kind: "shot", src: "/work/mad-works/desktop.jpg", alt: "The MAD Works agency website, which I designed and built" },
  },
  {
    id: "freelance",
    label: "Freelance",
    voice: "sans",
    title: "On my own, I did every job.",
    text: "About a year and a half of freelancing. Energy, property, fashion, robotics. Each client taught me to ask what the page was for.",
    link: { href: "/experience#freelance", label: "Working independently" },
    frame: [0, 26, 100, 48],
    media: { kind: "strip" },
  },
  {
    id: "engineering",
    label: "Engineering",
    voice: "sans",
    title: "Behind the page, there was a machine.",
    text: "At Aronsol I work as a Full-Stack Software Engineer. Interfaces still matter. So do the APIs, permissions, ledgers and databases standing behind them.",
    link: { href: "/experience#aronsol", label: "My current role" },
    frame: [0, 0, 64, 100],
    media: { kind: "object", name: "system", alt: "The page seen from the side, with its API, services and data stores connected behind it" },
  },
  {
    id: "products",
    label: "Products",
    voice: "sans",
    title: "So I started building the whole thing.",
    text: "Clikit.pro is live. FeedFlow is on the bench. My own products, from the first sketch to the server they run on.",
    link: { href: "/work", label: "See what I've built" },
    frame: [0, 0, 100, 100],
    media: { kind: "object", name: "product", alt: "The same pieces assembled as a laptop and phone running Clikit.pro" },
  },
  {
    id: "future",
    label: "Next",
    voice: "sans",
    title: "The frame keeps getting wider.",
    text: "I'm finishing the MCA, still learning, and looking for harder problems to be useful on.",
    frame: [0, 0, 100, 100],
    media: { kind: "still", name: "future", alt: "The block on the threshold of a long doorway, with light at the far end" },
  },
];
