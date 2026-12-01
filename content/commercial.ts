/** Commercial landing page data. */

export const commercialFilters = [
  { id: "all", label: "All" },
  { id: "office", label: "Offices" },
  { id: "retail", label: "Retail" },
  { id: "fitout", label: "Fit-outs" },
  { id: "walls", label: "Feature walls" },
] as const;

export const commercialGallery = [
  {
    c: "office",
    cat: "Office",
    name: "Office reception desk",
    src: "/media/rec1.webp",
    alt: "Sculpted white reception desk",
  },
  {
    c: "retail",
    cat: "Retail",
    name: "Retail display wall",
    src: "/media/ret1.webp",
    alt: "Bar counter with lit shelving",
  },
  {
    c: "walls",
    cat: "Feature walls",
    name: "Resin river wall, lit",
    src: "/media/wall-amber.webp",
    alt: "Resin river feature wall lit with amber and blue LEDs",
  },
  {
    c: "walls",
    cat: "Feature walls",
    name: "Resin river feature wall",
    src: "/media/wall-day.webp",
    alt: "Live-edge wood feature wall with a resin river",
  },
  {
    c: "fitout",
    cat: "Fit-out",
    name: "Feature wall install",
    src: "/media/install-crew.webp",
    alt: "SnM installers fitting a live-edge feature wall in a restaurant",
  },
  {
    c: "office",
    cat: "Office",
    name: "Executive office millwork",
    src: "/media/off2.webp",
    alt: "Corporate lobby with stone wall",
  },
] as const;

export const commercialLogos = [
  "General contractors",
  "Design firms",
  "Developers",
  "Retail brands",
  "Hospitality groups",
  "Architects",
  "Restaurant groups",
  "Property managers",
] as const;

export const commercialReviews = [
  {
    q: "Shop drawings came back fast and clean, and the install crew worked around our other trades without a single complaint.",
    name: "Mike T.",
    meta: "General contractor, office fit-out",
  },
  {
    q: "They engineered our curved reception desk when two other shops said it could not be done.",
    name: "Rachel D.",
    meta: "Interior designer",
  },
  {
    q: "Six retail locations, identical fixtures, all delivered on the same week. That consistency is rare.",
    name: "Kevin L.",
    meta: "Retail operations manager",
  },
  {
    q: "The resin bar top is the centrepiece of our restaurant. Guests photograph it every night.",
    name: "Marco B.",
    meta: "Restaurant owner",
  },
];
