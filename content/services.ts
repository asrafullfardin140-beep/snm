/**
 * Services hub + detail page content.
 * Slugs map to App Router /services/[slug].
 */

export type ServiceDetail = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  hero: string;
  lede: string;
  image?: string;
  video?: string;
  faqs: { q: string; a: string }[];
  rows?: { title: string; body: string }[];
};

export const servicesHub = {
  title: "Services",
  description:
    "One partner from concept to completion: millwork and cabinetry, epoxy and resin, design and engineering, fabrication, installation, interior fit-out and trade coordination.",
  eyebrow: "Custom Millwork. Innovative Design. Complete Building Solutions.",
  h1: "One partner, from concept to completion.",
  lede: "Design, manufacturing, installation and trade coordination under one roof — so you have one team accountable from the first sketch to the last hinge.",
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "millwork",
    title: "Millwork & Cabinetry",
    metaTitle: "Custom Millwork and Cabinetry",
    description:
      "Custom cabinetry, reception desks, wall panelling and architectural woodwork designed, built and installed by SnM.",
    hero: "Millwork & Cabinetry",
    lede: "Cabinets, panelling, counters and architectural woodwork — priced from your drawings and installed by our crew.",
    image: "/media/kit2.webp",
    rows: [
      { title: "Kitchen cabinets", body: "Custom boxes, doors and islands made to your drawings." },
      { title: "Reception desks", body: "One-off centrepieces for lobbies and offices." },
      { title: "Wall panelling", body: "Slatted, board-and-batten and feature walls." },
      { title: "Vanities", body: "Bath and powder room cabinetry." },
      { title: "Closets", body: "Walk-in and reach-in systems." },
      { title: "Built-ins", body: "Media walls, shelving and storage." },
      { title: "Counters", body: "Solid wood and laminate worktops." },
      { title: "Architectural woodwork", body: "Doors, frames and specialty pieces." },
    ],
    faqs: [
      {
        q: "Can you build from my architect’s drawings?",
        a: "Yes. We price from your set and produce shop drawings for approval before building.",
      },
      {
        q: "How long does custom cabinetry take?",
        a: "Lead times depend on scope — we confirm a schedule with your approved shop drawings.",
      },
      {
        q: "Do you install, or only manufacture?",
        a: "Both. Our own crew installs everything we build.",
      },
    ],
  },
  {
    slug: "epoxy",
    title: "Epoxy & Resin",
    metaTitle: "Epoxy and Resin Tables, Counters and Wall Pieces",
    description:
      "River tables, epoxy countertops, bar tops and lit resin wall pieces designed and poured in the SnM shop.",
    hero: "Epoxy & Resin",
    lede: "River tables, bar tops and one-of-one feature pieces — poured in our shop with slabs you approve.",
    video: "/media/resin.mp4",
    image: "/media/table-blue-v2.webp",
    rows: [
      { title: "River dining tables", body: "Live-edge slabs with a coloured resin river." },
      { title: "Bar tops", body: "Durable pours for hospitality counters." },
      { title: "Feature walls", body: "Lit resin rivers set into wood panels." },
      { title: "Desks and conference", body: "Statement pieces for offices." },
      { title: "Inlays", body: "Bark, stone and custom embeds." },
      { title: "Repairs", body: "Touch-ups and refinishing for existing resin work." },
    ],
    faqs: [
      {
        q: "How long does a resin table take?",
        a: "Most pours need curing time after the design is approved — we share a clear timeline up front.",
      },
      {
        q: "How much does a river table cost?",
        a: "Pricing depends on slab, size and base. Send a sketch and we will give a budget range.",
      },
      {
        q: "Will the resin yellow or scratch?",
        a: "We use UV-stable resin and a hard-wearing topcoat. Care instructions come with every piece.",
      },
      {
        q: "Can I see the slab before you pour?",
        a: "Yes. You can visit the shop or approve the slab from photos and video.",
      },
    ],
  },
  {
    slug: "design",
    title: "Design & Engineering",
    metaTitle: "Design and Engineering, Shop Drawings and 3D Models",
    description:
      "Concepts, 3D models and shop drawings you approve before SnM cuts a single panel.",
    hero: "Design & Engineering",
    lede: "From a rough idea to shop drawings — so sizes and details are agreed before anything is cut.",
    image: "/media/cad1.webp",
    faqs: [
      {
        q: "Do I pay for design separately?",
        a: "Design work is scoped with your project — ask us how fees apply to your build.",
      },
      {
        q: "How many revisions are included?",
        a: "We include revision rounds in the design scope and confirm that before we start.",
      },
      {
        q: "Can you work with my designer?",
        a: "Yes. We often take a designer’s concept and engineer it for production.",
      },
    ],
  },
  {
    slug: "fit-out",
    title: "Interior Fit-Out",
    metaTitle: "Interior Fit-Out",
    description:
      "Complete interiors coordinated with your other trades, led by one SnM site lead.",
    hero: "Interior Fit-Out",
    lede: "Complete interiors with one team and a single site lead — millwork plus coordinated trades.",
    image: "/media/reno1.webp",
    faqs: [
      {
        q: "How large a space can you take on?",
        a: "We take on spaces of many sizes — tell us the square footage and we will confirm fit.",
      },
      {
        q: "Do you handle permits?",
        a: "Permit responsibility is agreed at kickoff with you or your architect.",
      },
      {
        q: "Can you work while we stay open?",
        a: "Yes. We can phase work and schedule noisy tasks after hours.",
      },
    ],
  },
  {
    slug: "fabrication",
    title: "Custom Fabrication",
    metaTitle: "Custom Fabrication and CNC",
    description:
      "CNC machining, prototypes and production runs in SnM’s own workshop.",
    hero: "Custom Fabrication",
    lede: "Cut, assembled and finished under one roof — from a single sample to a commercial rollout.",
    image: "/media/shop1.webp",
    faqs: [
      {
        q: "Can you build from our architect's drawings?",
        a: "Yes. We review them, produce shop drawings if needed and fabricate to the approved set.",
      },
      {
        q: "Can you make one sample first?",
        a: "Yes. A prototype lets you approve size, finish and detail before the full run.",
      },
      {
        q: "Do you take on production runs?",
        a: "Yes, for commercial rollouts. Share quantities and we will plan production.",
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation",
    metaTitle: "Installation",
    description:
      "SnM’s own install crew fits what the shop built, working around other trades.",
    hero: "Installation",
    lede: "The people who built it fit it — so the finish you approved is the finish on site.",
    image: "/media/install-crew.webp",
    faqs: [
      {
        q: "Do you install pieces you didn't make?",
        a: "We primarily install what we build. Ask us if you need help with another maker’s pieces.",
      },
      {
        q: "Can you work around other trades?",
        a: "Yes. We book install days with your site lead and keep the area clean as we go.",
      },
      {
        q: "What if something needs adjusting later?",
        a: "Call us. We come back to adjust doors, hardware and finishes under our workmanship warranty.",
      },
    ],
  },
  {
    slug: "trades",
    title: "Trade Coordination",
    metaTitle: "Trade Coordination",
    description:
      "Electrical, plumbing and mechanical coordinated by SnM’s site lead with licensed subcontractors.",
    hero: "Trade Coordination",
    lede: "Specialised trades scheduled through one SnM site lead so millwork and site work stay aligned.",
    image: "/media/reno1.webp",
    faqs: [
      {
        q: "Are your electricians and plumbers licensed?",
        a: "Yes. Specialised trade work is done by qualified subcontractors under our site lead.",
      },
      {
        q: "Who do I call during the project?",
        a: "Your SnM site lead, for every trade.",
      },
      {
        q: "Can you work with our own electrician?",
        a: "Yes. We'll coordinate with them and fit our schedule around theirs.",
      },
    ],
  },
];

export function getService(slug: string) {
  return serviceDetails.find((s) => s.slug === slug);
}

export const serviceSlugs = serviceDetails.map((s) => s.slug);

/** Epoxy material sampler (wood × resin). */
export const epoxyWoods = {
  walnut: { label: "Black walnut", hex: "#5E2306", grain: "#2E1103" },
  oak: { label: "White oak", hex: "#B88A55", grain: "#8A6034" },
  maple: { label: "Maple", hex: "#E2C597", grain: "#B9965F" },
} as const;

export const epoxyResins = {
  teal: { label: "Ocean teal", hex: "#0D999E" },
  clear: { label: "Clear", hex: "#CFE0DD" },
  smoke: { label: "Smoke", hex: "#3A3633" },
  amber: { label: "Amber", hex: "#DE701E" },
} as const;

export const epoxyGallery = [
  {
    c: "table",
    cat: "Table",
    name: "Blue river table",
    src: "/media/table-blue-v2.webp",
    alt: "Live-edge slabs with a blue resin river and bark inlays",
  },
  {
    c: "table",
    cat: "Table",
    name: "Red river table",
    src: "/media/table-red-v2.webp",
    alt: "Live-edge slabs with a deep red resin river and bark inlays",
  },
  {
    c: "shop",
    cat: "In the shop",
    name: "Bark set before the pour",
    src: "/media/resin-bark-v2.webp",
    alt: "Bark pieces and live-edge strips laid in a mould before the resin pour",
  },
] as const;
