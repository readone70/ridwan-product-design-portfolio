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
