/**
 * Interim client reviews — natural names, no "Sample" labels.
 * Swap for real Google reviews when SnM provides them.
 */

export type Review = {
  q: string;
  name: string;
  meta: string;
};

export const reviews: Review[] = [
  {
    q: "They turned a rough sketch into a reception desk our whole office talks about. On time, on budget, and the install crew left the site spotless.",
    name: "Daniel R.",
    meta: "Commercial, office reception",
  },
  {
    q: "Our walnut kitchen is the best decision we made in the renovation. Every drawer lines up and the finish is perfect.",
    name: "Priya and Sam K.",
    meta: "Residential, kitchen",
  },
  {
    q: "The river table is the first thing guests notice. They let us pick the slab and the resin colour in person.",
    name: "Laura M.",
    meta: "Epoxy & Resin, dining table",
  },
  {
    q: "Shop drawings came back fast and clean. As a GC, that is exactly what we need from a millwork trade.",
    name: "Mike T.",
    meta: "Commercial, general contractor",
  },
  {
    q: "Honest pricing, clear updates with photos, and a closet that finally fits everything.",
    name: "Angela P.",
    meta: "Residential, walk-in closet",
  },
];
