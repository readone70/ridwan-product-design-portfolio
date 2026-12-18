import type { StaticImageData } from "next/image";

/**
 * Content model for the portfolio.
 *
 * Any string that starts with "TODO:" is rendered as a highlighted placeholder,
 * so gaps in the content stay visible on the page until they are filled in.
 */

export type Image = {
  src: string;
  alt: string;
  caption?: string;
};

export type Stat = {
  value: string; // "40%", "1,000", "3"
  label: string; // "of launch-month user target reached"
};

export type MetaItem = {
  label: string; // "Role", "Team", "Timeline", "Platform"
  value: string;
};

/** A single design decision: what we chose, why, and what we rejected. */
export type Decision = {
  title: string;
  body: string;
  alternatives?: string;
  image?: Image;
};

/** One step of a flow that crosses apps or user types (e.g. resident → gate → manager). */
export type FlowStep = {
  actor: string; // "Resident", "Security", "Manager"
  surface: string; // "Resident app", "Gate", "Manager app"
  action: string;
};

export type SystemFlow = {
  heading: string;
  body: string;
  steps: FlowStep[];
};

export type Feature = {
  title: string;
  body: string;
  image?: Image;
};

/**
 * A case study is a fixed sequence of sections. Every project fills the same
 * slots, so the case studies read consistently and gaps are easy to spot.
 */
export type CaseStudy = {
  slug: string;
  order: number;
  title: string; // "Yalla"
  headline: string; // sentence-style hook for the card and page header
  summary: string; // 1–2 sentences: what it is and what changed
  industry: string;
  platforms: string[];
  year: string;
  cover: Image;
  /** Brand colours: a light tint for backgrounds and a strong ink for accents. */
  accent: { tint: string; ink: string };
  /** Short outcome on the homepage card. */
  cardStats: Stat[];

  meta: MetaItem[];
  atAGlance: string;
  stats: Stat[];

  context: { heading: string; body: string[]; image?: Image };
  problem: {
    heading: string;
    body: string[];
    userNeed: string;
    businessNeed: string;
    image?: Image;
  };
  research: { heading: string; body: string[]; insights: string[] };
  decisions: { heading: string; intro?: string; items: Decision[] };
  solution: {
    heading: string;
    intro?: string;
    /** For multi-sided products: how one action travels between the apps. */
    flow?: SystemFlow;
    features: Feature[];
    gallery?: Image[];
  };
  impact: { heading: string; body: string[]; stats?: Stat[] };
  reflection: { heading: string; learnings: string[]; next?: string };

  deliverables: string[];
  links?: { label: string; href: string }[];
};

/** One piece of work on the More page: an image, with no case study behind it. */
export type GalleryItem = {
  /** Leave out to show the image on its own. */
  title?: string;
  image: StaticImageData;
  alt: string;
  /** Short line under the title, e.g. "Mobile app · 2024". */
  note?: string;
  /** Live site or project link. The whole card links to it. */
  href?: string;
  /** Span the full width instead of one column. Wide images are never cropped. */
  wide?: boolean;
  /** Which part to keep when the section crops, as a CSS object-position. Default: centre. */
  focus?: string;
};

export type GallerySection = {
  id: string; // used for the jump link, e.g. /more#brand
  title: string;
  /** Crop images to the same 7:5 shape, so titles in a row line up. */
  crop?: boolean;
  /** Columns on large screens. Default: 2. */
  columns?: 2 | 3;
  items: GalleryItem[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  summary: string;
};

export type Principle = { title: string; body: string };

export type Site = {
  name: string;
  role: string;
  /** Current employer, shown next to the role in the hero. */
  currentCompany?: string;
  location: string;
  heroTitle: string;
  heroSubtitle: string;
  availability: string;
  email: string;
  socials: { label: string; href: string }[];
  resumeUrl: string;
  principles: Principle[];
  process: { step: string; body: string }[];
  experience: ExperienceItem[];
  /** Side practice, shown on the About page and linked in the footer. */
  studio?: { name: string; url: string; body: string; clients: string[] };
  testimonials: { quote: string; name: string; title: string }[];
  about: {
    intro: string[];
    portrait?: Image;
    skills: { group: string; items: string[] }[];
    offTheClock: string[];
  };
};
