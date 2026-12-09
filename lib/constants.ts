export interface NavItem {
  name: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { name: "Services", href: "/#services" },
  { name: "Our Work", href: "/#work" },
  { name: "Industries", href: "/#industries" },
  { name: "How It Works", href: "/#process" },
  { name: "FAQ", href: "/#faq" },
];

export const HERO_WORDS = ["restaurants", "hotels", "villas", "salons", "shops", "jewellers"];

export const BENEFITS = [
  { icon: "target", title: "Built to bring customers", text: "Every page has one job: turn visitors into enquiries, bookings and sales." },
  { icon: "palette", title: "Designed around your brand", text: "A look that feels like your business, never a copied template." },
  { icon: "smartphone", title: "Perfect on every phone", text: "Most of your customers browse on mobile, so we design for it first." },
  { icon: "life-buoy", title: "We stay after launch", text: "Updates, fixes and improvements from a team that knows your project." },
] as const;

export type OfferingId = "website" | "software" | "dashboard" | "automation";

export interface Offering {
  id: OfferingId;
  tab: string;
  title: string;
  pitch: string;
  points: string[];
  /** Which contact-form service this maps to */
  service: string;
  /** id of a LIVE_PROJECTS entry shown as proof */
  projectId?: string;
}

export const OFFERINGS: Offering[] = [
  {
    id: "website",
    tab: "Websites & Online Stores",
    title: "A website that wins you customers",
    pitch: "Look credible the moment someone finds you, and make it effortless for them to call, book or buy.",
    points: [
      "Custom design that matches your brand",
      "Enquiry, booking and WhatsApp buttons that convert",
      "Online stores and product catalogues",
      "Fast, mobile-friendly and easy to update",
    ],
    service: "Website Development",
    projectId: "salon-sonali",
  },
  {
    id: "software",
    tab: "Business Software",
    title: "Software that runs your shop for you",
    pitch: "Replace notebooks and spreadsheets with a system for billing, stock and daily operations.",
    points: [
      "Point of sale and billing",
      "Inventory and supplier tracking",
      "QR ordering for restaurants and cafés",
      "Sales reports you can trust",
    ],
    service: "Custom Software",
    projectId: "ciamox",
  },
  {
    id: "dashboard",
    tab: "Dashboards & Reports",
    title: "See your whole business at a glance",
    pitch: "Turn scattered numbers into clear charts so you can make decisions with confidence.",
    points: [
      "Live charts and key figures",
      "Compare costs, sales and performance over time",
      "Clean views for phone and desktop",
      "Built around the numbers you actually watch",
    ],
    service: "Custom Software",
    projectId: "solar-analytics",
  },
  {
    id: "automation",
    tab: "Automation",
    title: "Automation that gives you your time back",
    pitch: "Let the repetitive work happen on its own, from order alerts to invoices and follow-ups.",
    points: [
      "Automatic WhatsApp and email notifications",
      "Orders, stock and accounts kept in sync",
      "Forms that go straight into your workflow",
      "Smart assistants for common customer questions",
    ],
    service: "Business Automation",
  },
];

export interface Industry {
  id: string;
  label: string;
  headline: string;
  build: string[];
  service: string;
  projectId?: string;
}

export const INDUSTRIES: Industry[] = [
  {
    id: "restaurants",
    label: "Restaurants & Cafés",
    headline: "Fill more tables and run service smoothly",
    build: ["A mouth-watering website with menu and reservations", "POS, stock control and QR table ordering", "Daily sales and waste reports"],
    service: "Custom Software",
    projectId: "ciamox",
  },
  {
    id: "salons",
    label: "Salons & Spas",
    headline: "Get more bookings without the phone tag",
    build: ["An elegant site with your services, team and gallery", "Online booking and WhatsApp enquiry buttons", "Reminders that reduce no-shows"],
    service: "Website Development",
    projectId: "salon-sonali",
  },
  {
    id: "jewellery",
    label: "Jewellery & Luxury",
    headline: "Show your craft the way it deserves",
    build: ["A premium, image-led brand website", "Collections, bespoke enquiry and FAQ", "Private consultations booked over WhatsApp"],
    service: "Website Development",
    projectId: "stones-and-stories",
  },
  {
    id: "retail",
    label: "Shops & Retail",
    headline: "Sell more and never lose track of stock",
    build: ["An online store or product catalogue", "Billing, barcode scanning and stock alerts", "Reports for every branch in one place"],
    service: "E-commerce",
  },
  {
    id: "energy",
    label: "Solar & Energy",
    headline: "Make your numbers easy to understand",
    build: ["Live monitoring dashboards", "Generation versus bill comparisons", "Customer-friendly reports"],
    service: "Custom Software",
    projectId: "solar-analytics",
  },
  {
    id: "hotels",
    label: "Hotels & Villas",
    headline: "Turn visitors into guests and fill more rooms",
    build: ["A stunning website with rooms, gallery and rates", "Direct booking and enquiry requests", "WhatsApp concierge for instant replies to guests", "Simple reports on enquiries and bookings"],
    service: "Website Development",
  },
  {
    id: "other",
    label: "Something else",
    headline: "If you run a business, we can help",
    build: ["A website that builds trust", "Custom tools for the way you work", "Automation for the tasks you repeat"],
    service: "Website Development",
  },
];

export const HOW_STEPS = [
  { step: "01", title: "Tell us your idea", text: "A free, friendly chat about your business and goals. No jargon, no pressure." },
  { step: "02", title: "See the plan and design", text: "We send a clear proposal and a design preview so you know exactly what you are getting." },
  { step: "03", title: "We build and refine", text: "We build it, test it on real devices and adjust until you are happy." },
  { step: "04", title: "Launch and grow", text: "We take it live, show you how to use it and stay on hand for support and improvements." },
];

export const FAQS = [
  {
    q: "How much does a website or system cost?",
    a: "It depends on what you need. A simple business website is very different from a custom system. Tell us about your project and we will send a clear, no-surprise quote, usually after a short free call.",
  },
  {
    q: "How long will it take?",
    a: "Smaller websites can often be ready in a few weeks, while larger systems take longer. We agree a timeline with you before we start, so you always know what to expect.",
  },
  {
    q: "Will it work well on mobile phones?",
    a: "Yes. Everything we build is designed mobile-first and tested on real phones, tablets and computers.",
  },
  {
    q: "Can I update the content myself?",
    a: "Yes. We can build it so you can change text, photos and prices without a developer, and we will show you how.",
  },
  {
    q: "Do you help after the website is live?",
    a: "Yes. We can look after hosting, updates and new features, so you are never left on your own.",
  },
  {
    q: "I already have a website. Can you improve it?",
    a: "Absolutely. We can redesign it, speed it up and make it better at turning visitors into customers.",
  },
];

export const CONTACT_SERVICES = [
  { value: "Website Development", label: "A website", hint: "Business site, landing page", icon: "globe" },
  { value: "E-commerce", label: "An online store", hint: "Sell products online", icon: "shopping-bag" },
  { value: "Custom Software", label: "Business software", hint: "POS, stock, dashboards", icon: "layout" },
  { value: "Business Automation", label: "Automation", hint: "Save time on repeat tasks", icon: "zap" },
  { value: "Not sure yet", label: "Not sure yet", hint: "Let's figure it out together", icon: "help" },
] as const;

export const CONTACT_BUDGET_TIERS = ["Not sure yet", "Starter project", "Growing business", "Larger system"];

export type PreviewKind = "pos" | "analytics" | "jewellery" | "salon";

export interface LiveProject {
  id: string;
  name: string;
  type: string;
  domain: string;
  url: string;
  summary: string;
  highlights: string[];
  tags: string[];
  preview: PreviewKind;
  /** [from, to] gradient colours used for the card's preview stage */
  accent: [string, string];
  /** Optional real screenshot in /public/work */
  image?: string;
  /** What we delivered (factual, from the live site) */
  delivered: string[];
  /** Optional: fill in to show on the case-study page */
  challenge?: string;
  solution?: string;
  result?: string;
}

export const LIVE_PROJECTS: LiveProject[] = [
  {
    id: "ciamox",
    name: "Ciamox",
    type: "Restaurant Software · Product",
    domain: "ciamox.app",
    url: "https://www.ciamox.app/",
    summary:
      "A complete restaurant system: Windows POS, inventory, QR mobile ordering and analytics, sold as a one-time purchase with a free trial and product site.",
    highlights: ["POS & inventory", "QR mobile ordering", "Sales analytics", "Free-trial flow"],
    tags: ["Software Product", "Web Platform", "POS"],
    delivered: ["Product marketing website", "Pricing and one-time purchase flow", "Free-trial request form", "Instruction video hub"],
    preview: "pos",
    accent: ["#fff3e6", "#ffe0c2"],
    image: "/work/ciamox.png",
  },
  {
    id: "solar-analytics",
    name: "Solar Analytics",
    type: "Energy Dashboard · Web App",
    domain: "solaredge.anujajay.com",
    url: "https://solaredge.anujajay.com",
    summary:
      "A dark-mode solar monitoring dashboard that compares inverter generation against electricity bills, with live output gauges, billing-period totals and earnings, in one clear view.",
    highlights: ["Live power gauge", "Inverter vs bill comparison", "Billing-period & earnings totals"],
    tags: ["Web App", "Data Visualisation"],
    delivered: ["Analytics dashboard web app", "Interactive bar and line charts", "Live output gauge and daily target", "Light and dark themes"],
    preview: "analytics",
    accent: ["#e8f6ff", "#cdeafb"],
    image: "/work/solar-analytics.png",
  },
  {
    id: "stones-and-stories",
    name: "Stones & Stories with Oshadi",
    type: "Jewellery Brand · Website",
    domain: "stonesandstorieswithoshadi.com",
    url: "https://stonesandstorieswithoshadi.com/",
    summary:
      "An elegant brand site for a Ceylon gemstone and jewellery house, with collections, bespoke services, FAQ and WhatsApp consultations.",
    highlights: ["Collection galleries", "Bespoke enquiry", "WhatsApp booking"],
    tags: ["Brand Website", "E-commerce Ready"],
    delivered: ["Brand website design and build", "Collection galleries", "Bespoke enquiry and FAQ", "WhatsApp consultation booking"],
    preview: "jewellery",
    accent: ["#f3eefc", "#e2d8f8"],
    image: "/work/stones-and-stories.png",
  },
  {
    id: "salon-sonali",
    name: "Salon Sonali",
    type: "Beauty Studio · Website",
    domain: "salon-sonali.vercel.app",
    url: "https://salon-sonali.vercel.app/services",
    summary:
      "A luxury hair and beauty studio site with a filterable services menu, team, gallery and booking calls to action.",
    highlights: ["Filterable services", "Team & gallery", "Booking CTA"],
    tags: ["Business Website", "Booking"],
    delivered: ["Business website design and build", "Filterable services menu", "Team and gallery pages", "Booking calls to action"],
    preview: "salon",
    accent: ["#fdeef3", "#fbd9e5"],
    image: "/work/salon-sonali.png",
  },
];
