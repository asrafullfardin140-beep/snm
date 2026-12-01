/**
 * Unified project gallery data for /projects (industry × service filters).
 * Paths point at public/media copied from design-draft/media.
 */

export type Project = {
  n: string;
  ind: string;
  svc: string[];
  src: string;
  alt: string;
  sample: boolean;
};

export const industries: [string, string][] = [
  ["office", "Offices"],
  ["hosp", "Restaurants & hospitality"],
  ["retail", "Retail"],
  ["health", "Healthcare"],
  ["home", "Homes"],
];

export const services: [string, string][] = [
  ["millwork", "Millwork & cabinetry"],
  ["epoxy", "Epoxy & resin"],
  ["fabrication", "Fabrication"],
  ["install", "Installation"],
  ["fitout", "Interior fit-out"],
  ["design", "Design & engineering"],
];

export const projects: Project[] = [
  {
    n: "Resin river feature wall",
    ind: "hosp",
    svc: ["millwork", "epoxy", "fabrication", "install"],
    src: "/media/wall-blue.webp",
    alt: "Resin river feature wall lit with blue LEDs in a restaurant dining room",
    sample: false,
  },
  {
    n: "River wall by day",
    ind: "hosp",
    svc: ["millwork", "epoxy", "fabrication", "install"],
    src: "/media/wall-day.webp",
    alt: "Live-edge wood feature wall with a resin river, installed in a restaurant",
    sample: false,
  },
  {
    n: "River wall, warm light",
    ind: "hosp",
    svc: ["millwork", "epoxy", "fabrication", "install"],
    src: "/media/wall-amber.webp",
    alt: "Resin river wall lit with amber and blue LEDs",
    sample: false,
  },
  {
    n: "Installing the river wall",
    ind: "hosp",
    svc: ["install", "fitout"],
    src: "/media/install-crew.webp",
    alt: "SnM installers fitting a live-edge feature wall in a restaurant",
    sample: false,
  },
  {
    n: "Blue river table",
    ind: "home",
    svc: ["epoxy", "fabrication"],
    src: "/media/table-blue-v2.webp",
    alt: "Live-edge slabs with a blue resin river and bark inlays",
    sample: false,
  },
  {
    n: "Red river table",
    ind: "home",
    svc: ["epoxy", "fabrication"],
    src: "/media/table-red-v2.webp",
    alt: "Live-edge slabs with a deep red resin river and bark inlays",
    sample: false,
  },
  {
    n: "Bark inlay before the pour",
    ind: "home",
    svc: ["epoxy", "fabrication"],
    src: "/media/resin-bark-v2.webp",
    alt: "Bark pieces and live-edge strips laid in a mould before a resin pour",
    sample: false,
  },
  {
    n: "Office reception desk",
    ind: "office",
    svc: ["millwork", "install"],
    src: "/media/rec1.webp",
    alt: "Office reception desk with a wood-slat feature wall",
    sample: true,
  },
  {
    n: "Reception lounge",
    ind: "office",
    svc: ["millwork", "fitout"],
    src: "/media/rec3.webp",
    alt: "Wood reception area with a lit front",
    sample: true,
  },
  {
    n: "Executive office",
    ind: "office",
    svc: ["millwork", "fitout"],
    src: "/media/off2.webp",
    alt: "Executive office with walnut millwork and lit shelving",
    sample: true,
  },
  {
    n: "Retail display wall",
    ind: "retail",
    svc: ["millwork", "fabrication"],
    src: "/media/ret1.webp",
    alt: "Retail display wall with lit shelving",
    sample: true,
  },
  {
    n: "Office fit-out",
    ind: "office",
    svc: ["fitout", "install"],
    src: "/media/reno1.webp",
    alt: "Office interior being fitted out",
    sample: true,
  },
  {
    n: "Wood feature wall",
    ind: "office",
    svc: ["millwork"],
    src: "/media/w1.webp",
    alt: "Vertical slatted wood wall panels",
    sample: true,
  },
  {
    n: "Kitchen in oak",
    ind: "home",
    svc: ["millwork", "install"],
    src: "/media/kit1.webp",
    alt: "Kitchen with wood and black cabinetry",
    sample: true,
  },
  {
    n: "Kitchen with island",
    ind: "home",
    svc: ["millwork"],
    src: "/media/kit2.webp",
    alt: "Wood kitchen with an island",
    sample: true,
  },
  {
    n: "Vanity",
    ind: "home",
    svc: ["millwork"],
    src: "/media/van1.webp",
    alt: "Bathroom vanity in wood and white",
    sample: true,
  },
  {
    n: "Walk-in closet",
    ind: "home",
    svc: ["millwork"],
    src: "/media/clo1.webp",
    alt: "Walk-in closet with lit shelving",
    sample: true,
  },
  {
    n: "Walnut closet",
    ind: "home",
    svc: ["millwork"],
    src: "/media/clo2.webp",
    alt: "Walnut-panelled walk-in closet",
    sample: true,
  },
  {
    n: "Media wall",
    ind: "home",
    svc: ["millwork", "install"],
    src: "/media/tv2.webp",
    alt: "Built-in wood media wall with lit shelves",
    sample: true,
  },
  {
    n: "Kitchen installation",
    ind: "home",
    svc: ["install"],
    src: "/media/inst3.webp",
    alt: "Kitchen cabinets being installed",
    sample: true,
  },
  {
    n: "CNC machining",
    ind: "",
    svc: ["fabrication"],
    src: "/media/cnc1.webp",
    alt: "CNC machine cutting a wood panel",
    sample: true,
  },
  {
    n: "Spray finishing",
    ind: "",
    svc: ["fabrication"],
    src: "/media/fin1.webp",
    alt: "Spray finishing a wood panel",
    sample: true,
  },
  {
    n: "3D design",
    ind: "",
    svc: ["design"],
    src: "/media/cad1.webp",
    alt: "Designer working on a 3D model in CAD",
    sample: true,
  },
  {
    n: "Drawings at the workstation",
    ind: "",
    svc: ["design"],
    src: "/media/cad2.webp",
    alt: "Drawings and a monitor at a design workstation",
    sample: true,
  },
];

/** Filter helper shared by the Projects gallery. */
export function matchProject(
  p: Project,
  ind: string,
  svc: string,
): boolean {
  return (ind === "all" || p.ind === ind) && (svc === "all" || p.svc.includes(svc));
}

export function projectTags(p: Project): string {
  const indLabel = Object.fromEntries(industries);
  const svcLabel = Object.fromEntries(services);
  return [indLabel[p.ind], p.svc.map((x) => svcLabel[x]).join(", ")]
    .filter(Boolean)
    .join(" · ");
}
