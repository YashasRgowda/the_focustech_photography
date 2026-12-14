import type { CategoryId } from "./categories";

// The "Collections" grid: one card per occasion, opening the portfolio on that collection.
// The first two are the large feature cards (7 + 5 columns); the rest sit three to a row.
export type Collection = {
  category: Exclude<CategoryId, "all">;
  title: string;
  description: string;
  slug: string;
  alt: string;
  /** CSS object-position for the crop */
  position?: string;
  size?: "lg" | "md";
};

export const COLLECTIONS: Collection[] = [
  {
    category: "wedding",
    title: "Weddings",
    description: "Rituals, revelry and the quiet in-between.",
    slug: "wedding-golden-door",
    alt: "Bride and groom embracing before an ornate golden carved door",
    position: "40% 45%",
    size: "lg",
  },
  {
    category: "prewedding",
    title: "Pre-Wedding",
    description: "Your story, before the big day.",
    slug: "prewedding-moonlight",
    alt: "A couple holding hands, silhouetted against a glowing full moon",
    size: "md",
  },
  {
    category: "engagement",
    title: "Engagement",
    description: "Rings, promises and first beginnings.",
    slug: "engagement-rings-monochrome",
    alt: "Black and white portrait of a couple smiling as they hold up their engagement rings",
    position: "50% 50%",
  },
  {
    category: "maternity",
    title: "Maternity",
    description: "The glow of waiting, gracefully held.",
    slug: "maternity-blush",
    alt: "Expecting mother in a blush tulle gown and flower crown, cradling her bump",
    position: "50% 30%",
  },
  {
    category: "babyshower",
    title: "Baby Shower",
    description: "Blessings for the little one on the way.",
    slug: "babyshower-portrait",
    alt: "Mother-to-be in a magenta and gold silk saree at her baby shower",
    position: "50% 30%",
  },
  {
    category: "newborn",
    title: "Newborn & Baby",
    description: "Tiny fingers, sleepy smiles, first everything.",
    slug: "newborn-moon",
    alt: "A sleeping newborn swaddled on a golden crescent moon surrounded by stars",
    position: "45% 50%",
  },
  {
    category: "birthday",
    title: "Birthdays",
    description: "Milestones worth remembering.",
    slug: "birthday-sailor",
    alt: "A little boy in a sailor cap sitting in a toy boat against a seaside backdrop",
    position: "50% 60%",
  },
  {
    category: "events",
    title: "Corporate & Events",
    description: "Launches, ceremonies and gatherings.",
    slug: "events-utsava",
    alt: "A richly adorned deity in red silk, gold ornaments and marigold garlands",
    position: "50% 35%",
  },
];
