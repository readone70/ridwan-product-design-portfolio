import type { CaseStudy } from "../types";
import { local } from "./img";

export const carbiz: CaseStudy = {
  slug: "carbiz",
  order: 3,
  title: "Carbiz",
  headline: "An automotive marketplace across three connected platforms",
  summary:
    "I designed the UX and UI for Carbiz, a marketplace for buying cars, parts and accessories from verified merchants. The work covered three connected products: a customer mobile app, a merchant web app and an admin dashboard.",
  industry: "Automotive · Marketplace",
  platforms: ["Mobile app", "Web app", "Dashboard"],
  year: "2025",
  accent: { tint: "#efe8fc", ink: "#6b3fd4" },
  cover: local("carbiz", "cover-home-hero.webp", "Carbiz customer app home screen"),
  cardStats: [
    { value: "3", label: "platforms in one ecosystem" },
    { value: "8", label: "core feature areas designed" },
  ],

  meta: [
    { label: "Role", value: "UX/UI Designer (freelance)" },
    { label: "Products", value: "Customer mobile app · Merchant web app · Admin dashboard" },
    { label: "Market", value: "Nigeria" },
    { label: "Tools", value: "Figma" },
  ],
  atAGlance:
    "Buying a car or a spare part usually means jumping between showrooms, parts markets, social media and phone calls, with no easy way to tell a reliable seller from an unreliable one. Carbiz brings vehicles, parts and merchants into one marketplace. I designed all three sides: discovery-to-checkout for customers, store and order management for merchants, and oversight of the whole marketplace for admins.",
  stats: [
    { value: "3", label: "connected platforms: customer, merchant, admin" },
    { value: "8", label: "core feature areas, from discovery to delivery" },
    { value: "4", label: "shopping categories: cars, parts, electronics, oils" },
  ],

  context: {
    heading: "Buying a car, or a part for one, is scattered.",
    body: [
      "Carbiz is an all-in-one automotive marketplace. Customers can buy vehicles, shop for parts, electronics and oils, and buy from merchants in one place.",
      "The usual alternative is fragmented. Cars and parts are sold through showrooms, roadside markets, social media and classified listings. Prices are inconsistent, sellers are hard to verify, and delivery is arranged one phone call at a time.",
    ],
  },

  problem: {
    heading: "Three audiences, one transaction.",
    body: [
      "A marketplace only works if every side is served. Customers need to find what they want and trust who they're buying from. Merchants need tools to run a store without a technical team. Admins need oversight of the whole operation.",
    ],
    userNeed: "Customers: find the right car or part quickly, know who's selling it, pay the way they prefer, and get it delivered.",
    businessNeed:
      "Give merchants business tools that make them want to sell on Carbiz, and give admins control over marketplace quality and operations.",
  },

  research: {
    heading: "Mapping the ecosystem.",
    body: [
      "I started with UX research, journey mapping and information architecture across all three platforms, because a single order touches every side. The customer places it, the merchant fulfils it, and the admin oversees it.",
    ],
    insights: [
      "Cars and parts are different purchases. A car is a big, considered decision where trust in the seller matters most. Parts and oils are quick, repeat purchases where speed matters most. One app had to support both.",
      "Statuses must mean the same thing everywhere. 'Paid' and 'Processing' are seen by the customer, set by the merchant and monitored by the admin, so each status needed one clear definition across all three products.",
      "Merchants had to onboard themselves. For the marketplace to grow, a business needed to be able to sign up, list products and start selling without help from the Carbiz team.",
    ],
  },

  decisions: {
    heading: "Key decisions.",
    intro: "Most decisions came down to supporting very different purchases in one catalogue, and making sellers trustworthy.",
    items: [
      {
        title: "Category-first discovery, with search always in reach",
        body: "The home screen opens with four categories (cars, parts, electronics, oils) so customers start from what they came for, with search and filters fixed at the top. Hot deals show the original price struck through. A wishlist heart on every product card lets people save a big purchase to come back to, which suits a car purchase that takes days or weeks to decide.",
        image: local("carbiz", "customer-home.webp", "Customer home: search, categories and hot deals"),
      },
      {
        title: "Show who's selling, up front",
        body: "Every product page names the merchant, with an 'Official Store' badge for verified sellers, before the description. On a marketplace, who sells the item matters as much as the item, especially at car prices.",
        image: local("carbiz", "product-detail.webp", "Product detail page with the verified merchant shown up front"),
      },
      {
        title: "A checkout that matches how people pay",
        body: "The cart puts delivery address, payment method and order summary on one screen. Customers can pay by card, cash or Apple Pay, add a promo code and choose a delivery type. The order summary shows the subtotal, discount and total before they commit.",
        image: local("carbiz", "cart-checkout.webp", "Cart and checkout: delivery address, payment method, order summary and promo code"),
      },
      {
        title: "A merchant app built around orders",
        body: "Merchants land on a dashboard with revenue, products sold and customers, followed by recent orders. Each order shows its payment status, delivery status and payment channel, and the merchant can add the delivery rider's details, so fulfilment happens in the app rather than over the phone.",
        image: local("carbiz", "merchant-dashboard.webp", "Merchant dashboard and order details with payment status, delivery status and rider info"),
      },
    ],
  },

  solution: {
    heading: "The ecosystem.",
    features: [
      {
        title: "Customer mobile app",
        body: "Category browsing, search and filters, hot deals, product pages with merchant details, a wishlist, cart and checkout with several payment options, and order tracking. Four tabs: Home, Wishlist, Cart and Account.",
      },
      {
        title: "Merchant web app",
        body: "Self-serve sign-up, a sales dashboard, product listing (category, price, stock, size, colour, photos), order management with payment and delivery status, and payouts.",
        image: local("carbiz", "merchant-signup.webp", "Merchant sign-up and product listing form"),
      },
      {
        title: "Admin dashboard",
        body: "Platform management and oversight of marketplace operations across customers, merchants and orders.",
      },
      {
        title: "Shared design system",
        body: "One set of UI components across mobile and web, so the three platforms look and behave like one product.",
      },
    ],
  },

  impact: {
    heading: "Where it landed.",
    body: [
      "I delivered UX research, journey maps, information architecture, high-fidelity UI and interactive prototypes for all three platforms, built on a shared component system.",
      "The result is one ecosystem, not three separate apps. A product listed by a merchant appears in the customer's catalogue, and an order placed by a customer becomes a task in the merchant's dashboard, with status shared across all three sides.",
    ],
  },

  reflection: {
    heading: "What I learned.",
    learnings: [
      "Design the data before the screens. When three products show the same order, the hard part is agreeing what each status means and who can change it. The screens follow from that.",
      "Trust is the product in a marketplace. Small signals, like a verified-store badge and a clear order summary, matter more at car prices than at parts prices.",
      "Next time I'd test checkout and merchant onboarding with real buyers and sellers early, and track conversion from product page to order, as well as how long a merchant takes to list their first product.",
    ],
  },

  deliverables: [
    "UX research & UX design",
    "Mobile app UI/UX",
    "Merchant web app design",
    "Admin dashboard design",
    "User flows & journey mapping",
    "Information architecture",
    "UI components & design system",
    "Interactive prototypes",
  ],
  links: [{ label: "View on Contra", href: "https://contra.com/p/3qRsNksP-carbiz-all-in-one-automotive-marketplace" }],
};
