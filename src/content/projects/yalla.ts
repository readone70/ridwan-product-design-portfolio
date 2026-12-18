import type { CaseStudy } from "../types";
import { local } from "./img";

export const yalla: CaseStudy = {
  slug: "yalla",
  order: 1,
  title: "Yalla",
  headline: "Building an ethical and interest-free savings and investment app for Nigeria",
  summary:
    "Yalla was our startup's answer to a gap in Nigerian fintech: young Muslim professionals who wanted to save and invest without interest. I led product design and ran the engineering team day to day. We took it from idea to the App Store and Play Store in a year, and users deposited ₦5M in the first two months.",
  industry: "Fintech",
  platforms: ["iOS", "Android"],
  year: "2022",
  accent: { tint: "#e2f0e8", ink: "#0b6b47" },
  cover: local("yalla", "cover-app-screens.webp", "Yalla savings and investment app screens: home, purse, savings and investments"),
  cardStats: [
    { value: "₦5M", label: "in user deposits in the first two months" },
    { value: "3–4 → 1–2 days", label: "bug turnaround after I took over QA triage" },
  ],

  meta: [
    { label: "Role", value: "Product Designer · Product Team Co-lead" },
    { label: "Team", value: "Founder, 2 engineers (frontend & backend), contract QA tester, and me" },
    { label: "Timeline", value: "12 months, concept to launch (2022)" },
    { label: "Platform", value: "iOS & Android (no longer live)" },
    { label: "Market", value: "Nigeria" },
  ],
  atAGlance:
    "Many Muslim savers in Nigeria avoid earning interest because of their faith. But most savings apps are built on it, so they had few options that worked for them. Yalla offered ethical and interest-free savings plans, including a dedicated Hajj and Umrah plan that came from user research, plus investments in commodities and mutual funds. As the founding product designer, I designed the app end to end. I also ran the two engineers day to day and took over the QA feedback loop, which halved our bug turnaround time. We launched on both app stores. The app reached ₦5M in user deposits in its first two months, and investors were impressed. The business later wound down because the model for investing deposits profitably without interest was never solved. That taught me as much as the launch did.",
  stats: [
    { value: "₦5M", label: "in user deposits in the first two months" },
    { value: "~400", label: "users in month one: 40% of a 1,000 target" },
    { value: "50%", label: "faster bug resolution: 3–4 days down to 1–2" },
  ],

  context: {
    heading: "Saving without interest shouldn't mean saving under your mattress.",
    body: [
      "Yalla was our own startup. It was a founder, two engineers, a contract QA tester and me, building a savings and investment app for Nigeria in 2022.",
      "Our audience was young adults and professionals aged 18–45. They already saved money, mostly with conventional banks and fintech apps. But those products are built on interest, which their faith prohibits. Nigeria has one of the largest Muslim populations in the world, and many devout savers were left with a hard choice: use a product that conflicted with their faith, or keep their money out of the financial system.",
    ],
  },

  problem: {
    heading: "Good savings apps existed, but none were ethical and interest-free.",
    body: [
      "Our users didn't need persuading to save. They were already disciplined savers with banking and fintech apps on their phones. What they lacked was an ethical and interest-free option that felt as easy and trustworthy as the apps they already used.",
      "That set a high bar. Yalla had to match the speed and polish of established fintech apps, explain how interest-free returns work, honestly and simply, and earn enough trust for people to hand over real money.",
    ],
    userNeed:
      "Save and invest regularly in a way that fits my faith, in an app as easy to use as the fintech apps I already trust.",
    businessNeed:
      "Launch on iOS and Android within a year, reach 1,000 users in the first month, and attract deposits.",
  },

  research: {
    heading: "Thirty conversations with people who already save.",
    body: [
      "With no research budget, I combined interviews, a survey and informal conversations to reach about 30 people in our target group. I asked how they saved today, which apps they used, and what they would want from an ethical and interest-free alternative.",
    ],
    insights: [
      "The demand was real and specific. People weren't avoiding savings apps, they were avoiding interest. Being interest-free was the reason to switch, not a nice-to-have.",
      "They were experienced fintech users. Familiar fintech apps set their expectations, so any extra friction would feel like a step backwards. Yalla's flows had to be at least as simple.",
      "Saving had a purpose beyond returns. People were excited about the product, and the most common question from interviewees was whether they could save towards Hajj or Umrah. For many users, a savings goal mattered as much as the return on it. We later added Hajj and Umrah savings as a dedicated plan option as a direct result.",
    ],
  },

  decisions: {
    heading: "Key decisions.",
    intro: "An ethical and interest-free finance app has to balance ease of use, trust, regulation and faith. These decisions shaped Yalla most.",
    items: [
      {
        title: "Verify identity up front, at sign-up",
        body: "Nigerian regulation required identity verification (KYC) before users could hold money with us, so whether to ask was never the question. When to ask was. I put it in sign-up, before users could create a plan. That adds friction at the start, but once someone decides to save, nothing stands between that decision and their first deposit. It also tells users from the first screen that Yalla is a regulated financial product, not a side project.",
        alternatives:
          "Letting people explore first and verify later. That lowers sign-up friction, but it creates a blocking step at the worst possible moment: right when someone is ready to put money in.",
      },
      {
        title: "Show returns as a percentage, with an honest disclaimer",
        body: "Investment returns were shown as a percentage, next to a clear statement that returns are not guaranteed and that the value of an investment may go up or down. Interest-free products can't pay a fixed rate. Returns come from real assets like commodities and mutual funds, so a fixed naira projection would have overpromised, and could have read as interest by another name. The percentage gave users a fair way to compare plans without implying a guarantee.",
        alternatives:
          "Projecting a naira amount ('you'll earn ₦X'). It's more motivating, but it reads as a promise we couldn't keep.",
      },
      {
        title: "Telling users plainly where their money goes",
        body: "We made the ethical and interest-free promise in plain language: deposits were invested only in ethical, interest-free assets, such as commodities and mutual funds. We kept it to a simple statement users could understand at a glance, rather than financial or religious terminology.",
        alternatives:
          "Formal proof, such as an independent advisory board or a certification. We didn't pursue it at launch. Looking back, I think that was a mistake (see reflection).",
      },
      {
        title: "Different minimums for saving and investing",
        body: "The ₦50,000 investment minimum was set by our fund manager partners, so it wasn't ours to change. We could set the savings minimum, though, and we set it low at ₦1,000 so anyone could start. The design gives users two clear entry points: start saving small, and move up to investing when ready. Each plan shows its minimum up front, so no one finds out at checkout that they can't afford it.",
      },
      {
        title: "A home screen that answers 'where is my money?'",
        body: "The home screen shows exactly three things: wallet balance, savings plans and investment plans. In a new finance app, trust comes from seeing your money clearly, so everything else is one tap away.",
      },
    ],
  },

  solution: {
    heading: "The product.",
    intro:
      "From download to first saving takes four steps: sign up and verify, tap 'Create a savings plan', choose a plan type, and start saving.",
    features: [
      {
        title: "Savings goals",
        body: "Save towards something specific, like rent, a trip or a gadget, with progress tracked against the target.",
      },
      {
        title: "Hajj & Umrah savings",
        body: "A dedicated plan for saving towards pilgrimage. It came directly from research: whether users could save for Hajj or Umrah was the most common question in our interviews, so we made it a plan option of its own.",
      },
      {
        title: "Locked savings",
        body: "Lock money away for a fixed period, for people who want protection from their own impulse spending.",
      },
      {
        title: "Auto-save",
        body: "Set a schedule once and Yalla saves automatically, so the habit doesn't depend on remembering.",
      },
      {
        title: "Wallet",
        body: "One balance to fund plans from and withdraw to. It's always the first thing on the home screen.",
      },
      {
        title: "Investments",
        body: "Ethical, interest-free commodity and mutual fund investments from ₦50,000, with returns shown honestly as non-guaranteed.",
      },
    ],
    gallery: [],
  },

  impact: {
    heading: "Launch, results, and what happened next.",
    body: [
      "We launched on the App Store and Play Store within the planned year. In the first month we reached about 400 users, 40% of the founder's 1,000-user target, with no elaborate marketing campaign behind the launch. In the first two months, users deposited ₦5M, and investors were impressed by both the idea and the product.",
      "Running the build process mattered as much as designing the app. Before I stepped in, QA feedback went through the engineers and stalled. Bugs and improvements took 3–4 days to resolve. I became the single point of contact. I took feedback from the QA tester, turned it into tasks for the right developer, followed up, and reported back. Resolution time dropped to 1–2 days.",
      "App store ratings were mixed, around 3–4 stars. Users loved the idea and the solution but wanted smoother processes and more features. That was a clear roadmap we never got to build.",
      "Yalla later stopped operating. The product worked, but the business model didn't. Without interest, the only way to pay returns was to invest users' money in ethical, interest-free assets profitably, and the founder couldn't find a way to do that at a sustainable margin.",
    ],
  },

  reflection: {
    heading: "What I learned.",
    learnings: [
      "Design the business model, not just the experience. Our users and our UX were validated. What failed was how we would invest deposits profitably without interest. Next time I'd push for research on the business side as early as user research, and I'd test the riskiest assumption first, even when it isn't a design question.",
      "A promise isn't proof. We told users their money was invested in ethical, interest-free assets, but we never showed them. For a product like this, that claim is the core of the product's value, so it needs evidence. Today I'd design for verifiable trust: a named advisory board or certification on the home screen, a plain-language view of where each plan's money is invested, a simple explainer of how profit is shared, and an ethical and interest-free label on every plan.",
      "Launch needs distribution. We cut marketing to ship on time, and reached 40% of the target on product and word of mouth alone. I'd now treat acquisition as part of the product plan, not something that happens after launch.",
      "Owning the feedback loop is design work too. Halving bug turnaround came from fixing who talks to whom, not from a tool. It's the clearest example I have of a process change having a product-level impact.",
    ],
  },

  deliverables: [
    "User research (30 participants)",
    "Product strategy & product design",
    "Mobile app UI/UX (iOS & Android)",
    "User flows & journey mapping",
    "Engineering coordination & sprint management",
    "QA triage & product testing",
  ],
  links: [{ label: "View on Contra", href: "https://contra.com/p/sAkbQW3W-yalla-savings-and-investment-app" }],
};
