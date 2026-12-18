import type { CaseStudy } from "../types";
import { local } from "./img";

/**
 * Propatize was published on Contra as two projects (manager app + resident app).
 * They are combined here into one two-sided case study.
 */
export const propatize: CaseStudy = {
  slug: "propatize",
  order: 2,
  title: "Propatize",
  headline: "One platform for estate managers, residents and the gate between them",
  summary:
    "I designed Propatize end to end, a property management platform for Nigerian estates. Managers run payments, maintenance, communication and access from a web dashboard and a companion mobile app. Residents pay bills, report issues and invite guests from their phone.",
  industry: "Proptech",
  platforms: ["Web dashboard", "Mobile app"],
  year: "2023–2024",
  accent: { tint: "#e8e9fd", ink: "#4f46e5" },
  cover: local("propatize", "cover-dashboard-laptop.webp", "Propatize manager dashboard on a laptop"),
  cardStats: [
    { value: "3", label: "connected products for 2 user groups" },
    { value: "6", label: "modules, from payments to gate access" },
  ],

  meta: [
    { label: "Role", value: "Product Designer, end to end: research to final prototype" },
    { label: "Products", value: "Manager web dashboard · Manager mobile app · Resident mobile app" },
    { label: "Market", value: "Residential and mixed-use estates, Nigeria" },
    { label: "Tools", value: "Figma" },
  ],
  atAGlance:
    "Estates were being run on spreadsheets, WhatsApp groups and paper gate logs, and residents and management didn't trust each other. I interviewed managers and residents, then designed three connected products: a web dashboard where managers run the estate, a mobile app for managers on the move, and a resident app for paying, reporting and inviting guests. The core idea is that every action on one side shows up on the other. A leaking sink reported by a resident becomes a tracked job for the manager, and it isn't closed until the resident confirms it's fixed.",
  stats: [
    { value: "3", label: "connected products: manager web, manager mobile, resident mobile" },
    { value: "6", label: "modules: home, units, payments, communication, community, access" },
    { value: "2", label: "user groups interviewed: property managers and residents" },
  ],

  context: {
    heading: "Estates were run on spreadsheets, group chats and gate logbooks.",
    body: [
      "Propatize is property management software for gated estates in Nigeria. Estates range from blocks of flats and duplexes to terraces and shops, and a single property company often manages several of them. The platform brings payments, maintenance, resident communication and gate access into one system.",
      "The platform has two audiences who see the same problems from opposite sides. Facility managers need control and visibility across every unit they manage. Residents need convenience, and a reason to trust that management is listening.",
    ],
    image: local("propatize", "manager-dashboard.webp", "Manager dashboard: payments, calendar, request counts, announcements and community posts"),
  },

  problem: {
    heading: "Nobody could see what anyone else was doing.",
    body: [
      "Managers juggled separate tools for payments and complaints, plus phone calls with security to coordinate gate access. Residents struggled to reach management at all, let alone follow up on a request.",
      "Both sides felt the same symptoms. Maintenance was slow. Payments and receipts were unclear. Announcements got missed. Guest access was manual and insecure. As a result, trust between residents and management was low.",
    ],
    userNeed:
      "Residents: pay, report problems and let guests in without chasing anyone, and see that something is happening.",
    businessNeed:
      "Managers: one place to track payments, resolve complaints and control access across every estate, with less manual coordination with security staff.",
  },

  research: {
    heading: "Talking to both sides of the gate.",
    body: [
      "I interviewed property managers and residents about how payments, complaints and visitor access worked day to day, and where each one broke down. I then mapped the flows between the two groups, because most of the problems sat in the handoffs rather than within either side.",
    ],
    insights: [
      "Silence felt like neglect. Residents had no way to track their requests, so a slow response and no response looked the same to them. Visible status mattered as much as speed.",
      "Payments lacked a shared record. Residents had no clear proof of what they'd paid, and managers had poor visibility into what had come in. Both sides needed to look at the same record.",
      "Gate access was manual. Guest entry was handled by hand at the gate, which was slow, insecure, and gave residents no control over who was expected and when.",
    ],
  },

  decisions: {
    heading: "Key decisions.",
    intro: "With three products for two audiences, most decisions came down to what each side sees, and who gets the final word.",
    items: [
      {
        title: "The manager's home screen answers: what needs my attention?",
        body: "Managers land on one dashboard. It shows the payment position (balance, paid, overdue, receivables, debts), maintenance requests counted by status, a calendar, recent announcements and community activity. An estate switcher in the header lets a property company move between estates without logging in again. Everything else is one click away in six modules: Units, Payments, Communication, Community and Access, plus Home.",
        image: local("propatize", "payments.webp", "Payments module: expected, paid and outstanding totals, with bills by status"),
      },
      {
        title: "A request isn't resolved until the resident says so",
        body: "Residents report an issue with a title, description and photo. Managers update its status (received, in progress, resolved) and chat with the resident in the same thread. But the resident has the final word: they mark the request as resolved in their app, and the manager's view shows that confirmation. The resident's home screen also nudges them to close out pending requests. Because the person who raised a problem confirms its fix, the status can be trusted, which addresses the trust problem directly.",
        image: local("propatize", "maintenance-request.webp", "Manager view of a maintenance request: details, photo, chat thread and status timeline"),
      },
      {
        title: "Pay several bills in one go",
        body: "Bills appear on the resident's home screen with clear tags (overdue, debt, upcoming) and a Pay Now button. In the Payment tab, overdue and upcoming bills are listed separately, and residents can tick several bills and pay them together. Checkout shows the total and the service fee before payment, with card or bank transfer. Each payment lands in the same record the manager sees.",
        image: local("propatize", "resident-checkout.webp", "Resident checkout with total and service fee, next to a request with status timeline and chat"),
      },
      {
        title: "Guest invites with a start and end time",
        body: "Instead of managing guests by hand at the gate, residents create a guest invite with the visitor's name, phone number, visitor type, and a start and end time. Access is limited to the window the resident set, so security knows exactly who is expected and when, and managers can monitor guest entries from the Access module.",
        image: local("propatize", "guest-invite-community.webp", "Resident app: creating a guest invite, and the community feed"),
      },
      {
        title: "Guardrails on money and permissions",
        body: "Managers create a bill once, for all units or for a single unit, and choose who pays: tenants or owners. After a bill is issued, only its title and due date can be edited, so payment records can't be quietly rewritten. Property companies can also add team members with access limited to the estates assigned to them. Each member gets full access, or view-only or edit rights module by module.",
        image: local("propatize", "bill-details-announcement.webp", "Bill details with edit restrictions, and the announcement composer"),
      },
    ],
  },

  solution: {
    heading: "Three products, one connected experience.",
    intro:
      "Payments, maintenance, communication and access all run through the same platform, and each side sees what it needs.",
    flow: {
      heading: "One leaking sink, two people, two apps",
      body: "A maintenance request shows how the products connect: each step on one side produces a visible result on the other.",
      steps: [
        { actor: "Resident", surface: "Resident app", action: "Reports a leaking sink with a description and a photo." },
        { actor: "Manager", surface: "Web dashboard", action: "Sees the new request on the dashboard and opens it with the resident's unit and details." },
        { actor: "Manager", surface: "Web or mobile", action: "Moves it to 'In progress' and replies in the request thread with a plumber's visit time." },
        { actor: "Resident", surface: "Resident app", action: "Follows the status timeline and chats in the same thread." },
        { actor: "Resident", surface: "Resident app", action: "Marks it resolved once fixed, and the manager sees the confirmation." },
      ],
    },
    features: [
      {
        title: "Manager web dashboard",
        body: "The control centre. Units holds the register of units, tenants and owners. Payments covers bills, receivables, debts and rent. Communication covers requests and announcements, with a rich-text composer, banners and attachments. There's also a community feed and gate access. Settings covers the company profile, team permissions, bank accounts and the subscription plan.",
        image: local("propatize", "units.webp", "Units module: register of units with tenants, zones and unit types"),
      },
      {
        title: "Manager mobile app",
        body: "A companion for managers on the move. It shows dues collected against dues pending, and gives quick access to requests, debts and expected guests, with request statuses updatable from the phone.",
        image: local("propatize", "mobile-apps.webp", "Manager mobile app, resident home screen and request detail"),
      },
      {
        title: "Resident mobile app",
        body: "Four tabs cover what residents do most: Home, Payment, Request and Access. Home shows bills due, pending requests and announcements, with shortcuts to Community, Service, Market and Buy Power for prepaid electricity.",
        image: local("propatize", "resident-home-checkout.webp", "Resident app: home screen and checkout"),
      },
      {
        title: "Team and permissions",
        body: "Property companies add staff, assign them to specific estates, and control what each person can view or edit.",
        image: local("propatize", "settings.webp", "Settings: bank details, and a team member's assigned estates and access permissions"),
      },
    ],
    gallery: [
      local("propatize", "resident-home-bills.webp", "Resident home: bills tagged overdue and debt, with Pay Now"),
      local("propatize", "resident-home-requests.webp", "Resident home with pending-request nudge, and paying several bills at once"),
      local("propatize", "resident-app-screens.webp", "Resident app screens: requests, invites, community, payments and checkout"),
    ],
  },

  impact: {
    heading: "Where it landed.",
    body: [
      "I delivered high-fidelity designs and interactive prototypes for all three products, plus a shared design system so they look and feel like one platform. I then worked with the engineering team through implementation, refining the designs based on feedback.",
      "The design changes what each side can see. Residents get a record of every payment and a live status for every request. Managers get one view of money, maintenance and access across all their estates, instead of spreadsheets, group chats and gate logbooks.",
    ],
  },

  reflection: {
    heading: "What I learned.",
    learnings: [
      "In a two-sided product, the handoffs matter most. Every action in one app needs a clear result in the other. That's why I mapped flows between residents and managers before designing either app.",
      "Trust comes from letting the right person have the final word. Letting residents confirm a fix, and locking bills once issued, are small rules with an outsized effect on whether people believe the system.",
      "Next time I'd define success metrics from day one, such as time to resolve a request, the share of bills paid on time, and active residents per estate. That way the effect of the design is measurable, not just visible.",
    ],
  },

  deliverables: [
    "User interviews (managers & residents)",
    "User flows & wireframes",
    "Manager web dashboard",
    "Manager & resident mobile apps",
    "Interactive prototypes",
    "Design system",
    "UX writing",
    "Developer handoff & implementation support",
  ],
  links: [
    { label: "Manager app on Contra", href: "https://contra.com/p/WkeMvOgL-propatize-property-management-app" },
    { label: "Resident app on Contra", href: "https://contra.com/p/A3OY7Loq-propatize-resident-app-property-management" },
  ],
};
