// Occasions the studio shoots. One entry per portfolio tab; `id` is also the value used by
// "filter links" (collection cards, footer) to open the portfolio on that collection.
export type CategoryId =
  | "all"
  | "wedding"
  | "prewedding"
  | "engagement"
  | "maternity"
  | "babyshower"
  | "newborn"
  | "birthday"
  | "events";

export type Category = {
  id: CategoryId;
  /** Portfolio tab text */
  tab: string;
  /** Used in "Plan your … shoot" */
  label: string;
  /** Caption shown on a portfolio frame (and in the lightbox) */
  caption: string;
  /** Matching <option> in the enquiry form */
  occasion: string;
};

export const CATEGORIES: Category[] = [
  { id: "all", tab: "All", label: "All", caption: "", occasion: "" },
  { id: "wedding", tab: "Weddings", label: "Weddings", caption: "Weddings", occasion: "Wedding" },
  { id: "prewedding", tab: "Pre-Wedding", label: "Pre-Wedding", caption: "Pre-Wedding", occasion: "Pre-Wedding" },
  { id: "engagement", tab: "Engagement", label: "Engagement", caption: "Engagement", occasion: "Engagement" },
  { id: "maternity", tab: "Maternity", label: "Maternity", caption: "Maternity", occasion: "Maternity" },
  { id: "babyshower", tab: "Baby Shower", label: "Baby Shower", caption: "Baby Shower", occasion: "Baby Shower" },
  { id: "newborn", tab: "Newborn & Baby", label: "Newborn & Baby", caption: "Newborn & Baby", occasion: "Newborn & Baby" },
  { id: "birthday", tab: "Birthdays", label: "Birthdays", caption: "Birthdays", occasion: "Birthday" },
  { id: "events", tab: "Events", label: "Corporate & Events", caption: "Events", occasion: "Corporate & Event" },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<CategoryId, Category>;

export const isCategoryId = (value: string | undefined | null): value is CategoryId =>
  !!value && value in CATEGORY_BY_ID;

/** Options in the enquiry form, in order. */
export const OCCASION_OPTIONS = [...CATEGORIES.filter((c) => c.id !== "all").map((c) => c.occasion), "Something else"];
