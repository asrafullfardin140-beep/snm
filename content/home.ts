/** Homepage-specific content shared by video and slider variants. */

export const homeSliderSlides = [
  {
    src: "/media/wall-blue-slide.webp",
    alt: "Resin river feature wall with blue LED lighting in a restaurant",
    kind: "Commercial",
    name: "Resin river feature wall",
    kb: "kb-in",
  },
  {
    src: "/media/library/ai-wall-staged.webp",
    alt: "Resin river feature wall above red leather booths in a restaurant",
    kind: "Commercial",
    name: "Restaurant feature wall",
    kb: "kb-out",
  },
  {
    src: "/media/shop1.webp",
    alt: "Woodworking shop with table saw and stacked lumber",
    kind: "Our shop",
    name: "Built in our own shop",
    kb: "kb-in",
  },
  {
    src: "/media/rec1.webp",
    alt: "Reception desk with a wood-slat feature wall",
    kind: "Commercial",
    name: "Office reception desk",
    kb: "kb-out",
  },
  {
    src: "/media/table-blue-v2.webp",
    alt: "Live-edge slabs with a blue resin river and bark inlays",
    kind: "Epoxy & Resin",
    name: "Blue river table",
    kb: "kb-in",
  },
  {
    src: "/media/table-red-v2.webp",
    alt: "Live-edge slabs with a deep red resin river and bark inlays",
    kind: "Epoxy & Resin",
    name: "Red river table",
    kb: "kb-out",
  },
  {
    src: "/media/off2.webp",
    alt: "Executive office with walnut millwork and lit shelving",
    kind: "Commercial",
    name: "Executive office millwork",
    kb: "kb-in",
  },
  {
    src: "/media/kit1.webp",
    alt: "Kitchen with wood and black cabinetry",
    kind: "Residential",
    name: "Wood and black kitchen",
    kb: "kb-out",
  },
  {
    src: "/media/cnc1.webp",
    alt: "CNC machine cutting a wood panel",
    kind: "Fabrication",
    name: "CNC precision cutting",
    kb: "kb-in",
  },
] as const;

export const selectedWork = [
  {
    href: "/projects",
    src: "/media/wall-blue.webp",
    alt: "Resin river feature wall lit with blue LEDs in a restaurant",
    title: "Resin river feature wall",
    meta: "Restaurant · Millwork, epoxy, installation",
    big: true,
  },
  {
    href: "/projects",
    src: "/media/table-blue-v2.webp",
    alt: "Blue resin river table",
    title: "Blue river table",
    meta: "Epoxy & resin",
  },
  {
    href: "/projects",
    src: "/media/install-crew.webp",
    alt: "SnM installers fitting the river wall",
    title: "Installing the wall",
    meta: "Installation",
  },
  {
    href: "/projects",
    src: "/media/table-red-v2.webp",
    alt: "Red resin river table",
    title: "Red river table",
    meta: "Epoxy & resin",
  },
  {
    href: "/projects",
    src: "/media/resin-bark-v2.webp",
    alt: "Bark pieces laid in a mould before a pour",
    title: "Before the pour",
    meta: "Fabrication",
  },
] as const;

export const scrollStory = [
  {
    src: "/media/stock/stock-blueprints.webp",
    alt: "Shop drawings and floor plans on a table",
    step: "Step 1",
    title: ["Drawn", "first."],
    body: "Every piece starts as a shop drawing, so sizes and details are agreed before anything is cut.",
  },
  {
    src: "/media/cnc1.webp",
    alt: "CNC machine cutting panels in the shop",
    step: "Step 2",
    title: ["Built", "in", "our", "shop."],
    body: "Cut, assembled and finished in our own workshop, under one roof.",
  },
  {
    src: "/media/install-crew.webp",
    alt: "SnM installers fitting a feature wall",
    step: "Step 3",
    title: ["Installed", "by", "one", "team."],
    body: "The people who built it fit it, so the finish you approved is the finish on site.",
  },
] as const;

export const homeServiceRows = [
  {
    href: "/services/millwork",
    title: "Millwork & Cabinetry",
    body: "Cabinets, panelling, counters and architectural woodwork.",
  },
  {
    href: "/services/epoxy",
    title: "Epoxy & Resin",
    body: "River tables, bar tops and one-of-one feature pieces.",
  },
  {
    href: "/services/design",
    title: "Design & Engineering",
    body: "Concepts, 3D models and shop drawings you approve first.",
  },
  {
    href: "/services/fit-out",
    title: "Interior Fit-Out",
    body: "Complete interiors, coordinated with your other trades.",
  },
] as const;
