export type Img = { src: string; alt: string; w: number; h: number };

export type Category =
  | "Full-stack"
  | "E-commerce"
  | "Publishing"
  | "Real estate"
  | "Healthcare"
  | "Hospitality"
  | "Retail"
  | "Brand & studio"
  | "Product"
  | "Internal tool"
  | "Other";

/** Where a project really stands. Shown wherever a project is named. */
export type Status = "Live" | "Internal" | "In development" | "Concept";

export type Diagram =
  | {
      kind: "layers";
      title: string;
      caption?: string;
      layers: { name: string; items: string[] }[];
    }
  | {
      kind: "flow";
      title: string;
      caption?: string;
      steps: { label: string; detail: string }[];
    }
  | {
      kind: "entities";
      title: string;
      caption?: string;
      groups: { name: string; entities: string[] }[];
      relations: string[];
    };

export type CaseStudy = {
  slug: string;
  name: string;
  client?: string;
  year: string;
  kind: "platform" | "website";
  status: Status;
  statusNote: string;
  categories: Category[];
  /** One-line positioning used in lists. */
  tagline: string;
  headline: string;
  summary: string;
  role: string;
  stack: string[];
  links: { label: string; href: string }[];
  /** Missing when there is nothing public to show; `art` is drawn instead. */
  cover?: Img;
  mobile?: Img;
  art?: "ledger" | "pipeline";
  secondary?: Img;
  gallery: Img[];
  /** Counts read straight from the codebase — not outcomes. */
  facts?: { value: string; label: string }[];
  overview: string;
  context?: string;
  problem?: string;
  objectives?: string[];
  responsibilities: string[];
  approach?: string;
  frontend?: string[];
  backend?: string[];
  data?: string[];
  auth?: string[];
  features?: { title: string; body: string }[];
  integrations?: { name: string; use: string }[];
  challenges?: { problem: string; solution: string }[];
  diagrams?: Diagram[];
  note?: string;
};

export type ArchiveEntry = {
  name: string;
  category: Category;
  role: string;
  tech: string;
  href?: string;
  /** Internal case study, when one exists. */
  slug?: string;
  thumb?: Img;
};

export type Chapter = {
  id: string;
  number: string;
  org: string;
  role: string;
  duration: string;
  /** Length on the proportional timeline, in years. */
  years: number;
  current?: boolean;
  lead: string;
  responsibilities: string[];
  capabilities: string[];
  samples: { name: string; note: string; slug?: string; href?: string }[];
  growth: string;
};
