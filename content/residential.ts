/** Residential landing page data. */

export const residentialFilters = [
  { id: "all", label: "All" },
  { id: "kitchen", label: "Kitchens" },
  { id: "bath", label: "Baths" },
  { id: "closet", label: "Closets" },
  { id: "resin", label: "Resin pieces" },
] as const;

export const residentialGallery = [
  {
    c: "kitchen",
    cat: "Kitchen",
    name: "Walnut kitchen and island",
    src: "/media/kit2.webp",
    alt: "Walnut kitchen with a large island",
  },
  {
    c: "closet",
    cat: "Closet",
    name: "Walnut walk-in closet",
    src: "/media/clo2.webp",
    alt: "Walnut-panelled walk-in closet",
  },
  {
    c: "bath",
    cat: "Bath",
    name: "Oak vanity, powder room",
    src: "/media/van1.webp",
    alt: "Wood vanity with stone basin",
  },
  {
    c: "kitchen",
    cat: "Kitchen",
    name: "Oak and charcoal kitchen",
    src: "/media/kit1.webp",
    alt: "Kitchen with oak cabinets and charcoal tall units",
  },
  {
    c: "resin",
    cat: "Resin",
    name: "Live-edge resin table",
    src: "/media/t1.webp",
    alt: "Live-edge wood slab with black resin",
  },
  {
    c: "closet",
    cat: "Built-in",
    name: "Built-in media wall",
    src: "/media/tv2.webp",
    alt: "Built-in wood media wall with lit shelves",
  },
] as const;

export const residentialReviews = [
  {
    q: "Our walnut kitchen is the best decision we made in the renovation. Every drawer lines up and the finish is perfect.",
    name: "Priya and Sam K.",
    meta: "Kitchen",
  },
  {
    q: "Honest pricing, clear updates with photos, and a closet that finally fits everything.",
    name: "Angela P.",
    meta: "Walk-in closet",
  },
  {
    q: "They protected our floors, cleaned up every day and finished a day early.",
    name: "James W.",
    meta: "Built-ins",
  },
  {
    q: "The river table is the first thing guests notice. We picked the slab and resin colour in person.",
    name: "Laura M.",
    meta: "Resin dining table",
  },
];

/** Soft interim ranges — no bracket placeholders. */
export const costGuide = [
  { label: "Kitchen", range: "Custom quote" },
  { label: "Vanity", range: "Custom quote" },
  { label: "Walk-in closet", range: "Custom quote" },
  { label: "River dining table", range: "Custom quote" },
] as const;
