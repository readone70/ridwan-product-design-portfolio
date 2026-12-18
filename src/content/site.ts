import type { Site } from "./types";

export const site: Site = {
  name: "Ridwan Maruf",
  role: "Product Designer",
  location: "Nigeria · Open to remote",
  heroTitle:
    "I don't hand off designs.\nI _ship_ products.",
  heroSubtitle:
    "On Yalla's founding team, I designed the app, ran the engineers and fixed our QA loop. We launched, and users trusted it with ₦5M in deposits in the first two months. I bring that same ownership to every team I join.",
  availability: "Open to product design roles with international teams, remote-first.",
  email: "ridwanslab@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ridwan-maruf-52978a157/" },
    { label: "Contra", href: "https://contra.com/ridwan_maruf_jdq89wnh" },
    { label: "Excelia Studio", href: "https://www.exceliastudio.com/" },
  ],
  resumeUrl: "/resume", // request page: visitors email you; generate the PDF to send with `npm run resume:pdf`

  principles: [
    {
      title: "Trust is a feature",
      body: "Payments, gate access and investments only work if people believe the screen. I design for clarity first: clear amounts, clear status, instant receipts.",
    },
    {
      title: "Design the whole system",
      body: "Most of my products have more than one side: residents and managers, customers, merchants and admins. I design the flows between them, not only the screens inside each one.",
    },
    {
      title: "Shipping is part of the job",
      body: "I work alongside engineers and testers through build and QA. A design is done when it is live and working, not when the Figma file is handed off.",
    },
  ],

  process: [
    { step: "Understand", body: "Talk to the people on every side of the product, map their current workarounds, and agree on what success means with stakeholders." },
    { step: "Structure", body: "Information architecture, user flows and journey maps before pixels. Most problems get solved here." },
    { step: "Design & prototype", body: "High-fidelity flows on top of a shared component system, prototyped and tested early." },
    { step: "Ship & iterate", body: "Work with engineering and QA through build, tighten feedback loops, and iterate after launch." },
  ],

  experience: [
    {
      company: "Stecs",
      role: "Product Designer",
      period: "2026 – Present",
      summary: "Redesigned the savings vault flow for Stecs, an ethical and interest-free digital banking app for Nigeria covering payments, savings vaults and investments.",
    },
    {
      company: "Excelia Studio",
      role: "Founder & Designer (side practice)",
      period: "2024 – Present",
      summary: "Run a design studio alongside my product work, designing and building websites, UI/UX and brand identities for founders and small businesses.",
    },
    {
      company: "Carbiz",
      role: "UX/UI Designer (Freelance)",
      period: "2025",
      summary: "Freelance project: designed a customer mobile app, merchant web app and admin dashboard for an automotive marketplace.",
    },
    {
      company: "ToNote",
      role: "Product Designer",
      period: "2024",
      summary: "Designed the identity verification step for remote notarisation at ToNote, Africa's first remote online notarisation platform, where people sign and notarise legal documents without visiting an office.",
    },
    {
      company: "Propatize",
      role: "Product Designer",
      period: "2023 – 2024",
      summary: "Designed a property management platform end to end: a manager web dashboard and mobile app, plus a resident app for payments, maintenance and guest access.",
    },
    {
      company: "Yalla (founding team)",
      role: "Product Designer & Product Team Co-lead",
      period: "2022",
      summary: "Designed an ethical and interest-free savings and investment app for Nigeria and ran its engineering team day to day, from concept to launch on iOS and Android. It reached ₦5M in user deposits in the first two months.",
    },
  ],

  studio: {
    name: "Excelia Studio",
    url: "https://www.exceliastudio.com/",
    body: "Alongside my product work, I run Excelia Studio, where I design and build websites, brands and UI for founders and small businesses. It keeps me close to the whole job: strategy, visual design and getting a live site out the door.",
    clients: ["Hearthub", "Phoenix Analytica", "Dinoberg Tech", "InkTribe", "Yalla Ride", "Propatize"],
  },

  // Add quotes from a founder, PM or engineer. The section stays hidden while empty.
  testimonials: [],

  about: {
    // Cropped to head and shoulders on purpose: keep arms and hands out of frame.
    portrait: { src: "/portrait.png", alt: "Portrait of Ridwan Maruf" },
    intro: [
      "I'm Ridwan. I design products people trust.",
      "At Yalla, an ethical and interest-free fintech startup where I was on the founding team, I designed the product and also ran engineering day to day and the QA loop through launch. That shaped how I work: I design with the business model, the build and the launch in mind, not just the screens.",
      "Since then I've designed multi-sided platforms: a property management system for Nigerian estates, and an automotive marketplace for customers, merchants and admins. In both, the hardest problems sat between users rather than inside a single app.",
      "Today I'm a product designer at Stecs, an ethical and interest-free digital bank, which brings the finance problem I first worked on at Yalla full circle. Before that, at ToNote, I designed for remote notarisation and e-signing, another product where people need to trust the screen with something that matters.",
      "I'm looking to bring that experience to a product team building at scale, especially in fintech, proptech or marketplaces.",
    ],
    skills: [
      { group: "Product", items: ["Product strategy", "Stakeholder alignment", "Requirements", "QA coordination"] },
      { group: "UX", items: ["User interviews", "Journey mapping", "Information architecture", "User flows", "Prototyping"] },
      { group: "UI", items: ["Mobile UI (iOS & Android)", "Web apps & dashboards", "Design systems", "UX writing"] },
      { group: "Tools", items: ["Figma"] },
    ],
    // 1–3 personal details make the About page feel human. Hidden while empty.
    offTheClock: [],
  },
};
