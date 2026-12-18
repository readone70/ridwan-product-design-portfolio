/**
 * Résumé content. Contact details come from site.ts; this file holds the
 * résumé-specific wording (tighter, bullet-style, ATS-friendly).
 *
 * After editing, regenerate the PDF:  npm run resume:pdf
 */

export type ResumeRole = {
  company: string;
  role: string;
  period: string;
  context?: string; // one line describing the company/product
  bullets: string[];
};

export const resume = {
  headline: "Product Designer: fintech, legal tech, proptech and marketplaces",
  summary:
    "Product designer who designs products people trust with their money, homes and purchases. I work end to end, from user research and information architecture to high-fidelity UI and design systems, and I stay close to engineering and QA through launch. Founding-team experience taking an ethical and interest-free savings and investment app from concept to market.",

  experience: [
    {
      company: "Stecs",
      role: "Product Designer",
      period: "2026 – Present",
      context: "Ethical and interest-free digital bank: payments, savings and investments",
      bullets: [
        "Redesigned the savings vault flow, where customers save towards goals in locked or flexible vaults.",
      ],
    },
    {
      company: "Excelia Studio",
      role: "Founder & Designer (Side practice)",
      period: "2024 – Present",
      context: "Website, UI/UX and brand design studio",
      bullets: [
        "Design and build websites and brands for founders and small businesses, including Hearthub, Phoenix Analytica and Dinoberg Tech.",
      ],
    },
    {
      company: "Carbiz",
      role: "UX/UI Designer (Freelance)",
      period: "2025",
      context: "Automotive marketplace",
      bullets: [
        "Designed the UX and UI for a three-sided marketplace: a customer mobile app, a merchant web app and an admin dashboard.",
        "Delivered journey maps, information architecture, interactive prototypes and a shared component system covering discovery, checkout, order management and merchant onboarding.",
      ],
    },
    {
      company: "ToNote",
      role: "Product Designer",
      period: "2024",
      context: "Remote online notarisation and e-signing platform (ToSign, ToNotarise)",
      bullets: [
        "Designed the identity verification step for remote notarisation, where signers prove who they are before a certified notary can seal their document.",
      ],
    },
    {
      company: "Propatize",
      role: "Product Designer",
      period: "2023 – 2024",
      context: "Property management platform for estates",
      bullets: [
        "Led end-to-end design of three connected products: a manager web dashboard, a manager mobile app and a resident mobile app.",
        "Interviewed property managers and residents, then mapped cross-app flows for payments, maintenance and guest access.",
        "Designed key flows: maintenance requests confirmed by residents, paying several bills at once, time-limited guest invites, and role-based team permissions.",
        "Built a shared design system and supported engineering through implementation.",
      ],
    },
    {
      company: "Yalla",
      role: "Product Designer & Product Team Co-lead (Founding team)",
      period: "2022",
      context: "Ethical and interest-free savings and investment app",
      bullets: [
        "Took the app from concept to launch on iOS and Android in 12 months, reaching ₦5M in user deposits in the first two months.",
        "Reached about 400 users (40% of a 1,000-user target) in the first month after launch.",
        "Ran research with about 30 target users. The most common request, saving for Hajj and Umrah, became a dedicated savings plan.",
        "Managed two engineers day to day and took over QA triage, cutting bug resolution time from 3–4 days to 1–2.",
      ],
    },
  ] satisfies ResumeRole[],

  // Years left out on purpose: not needed for an experienced designer.
  education: [
    { title: "BSc, Geography & Planning", detail: "" },
    { title: "Google UX Design Professional Certificate", detail: "Coursera" },
  ],

  skills: [
    { group: "Product", items: "Product strategy, stakeholder alignment, requirements, QA coordination" },
    { group: "UX", items: "User interviews, journey mapping, information architecture, user flows, prototyping" },
    { group: "UI", items: "Mobile (iOS & Android), web apps & dashboards, design systems, UX writing" },
    { group: "Domains", items: "Fintech, ethical and interest-free finance, legal tech, proptech, marketplaces" },
    { group: "Tools", items: "Figma" },
  ],
};
