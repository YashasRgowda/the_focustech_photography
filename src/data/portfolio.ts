// The portfolio frames, in curated order. `allOrder` places a frame in the "All" mosaic (1 = first);
// frames without it appear only in their own collection. Within a collection, list order is the
// reading order, arranged so the two-column spread balances.
import type { CategoryId } from "./categories";

export type PortfolioItem = {
  slug: string;
  category: Exclude<CategoryId, "all">;
  allOrder?: number;
  alt: string;
};

export const PORTFOLIO: PortfolioItem[] = [
  { slug: "wedding-garlands", category: "wedding", allOrder: 1, alt: "Bride and groom in jasmine and rose garlands, the bride resting her head on his shoulder" },
  { slug: "wedding-golden-door", category: "wedding", alt: "Bride and groom embracing before an ornate golden carved door" },
  { slug: "wedding-forehead-kiss", category: "wedding", allOrder: 6, alt: "Groom kissing the bride's forehead as they sit together at the mandap" },
  { slug: "wedding-mandap", category: "wedding", allOrder: 12, alt: "Bride and groom smiling at each other before a floral mandap" },
  { slug: "wedding-blessings", category: "wedding", alt: "Family showering the smiling bride with blessings during the ceremony" },
  { slug: "wedding-bride-portrait", category: "wedding", alt: "A bride in a red and gold silk saree and temple jewellery" },
  { slug: "wedding-white-veil", category: "wedding", alt: "A bride in a white veil and tiara leaning into her groom" },
  { slug: "prewedding-lotus-boat", category: "prewedding", allOrder: 2, alt: "A couple celebrating in a wooden boat filled with pink lotus flowers" },
  { slug: "prewedding-moonlight", category: "prewedding", alt: "A couple silhouetted against a glowing full moon" },
  { slug: "prewedding-lightbulb", category: "prewedding", allOrder: 7, alt: "A couple in red embracing beneath a single glowing bulb at night" },
  { slug: "prewedding-blue-gown", category: "prewedding", allOrder: 9, alt: "A woman in a flowing royal-blue gown dipped by her partner in a forest stream" },
  { slug: "prewedding-lake-reflection", category: "prewedding", alt: "A couple in a red gown and suit embracing beside a still quarry lake" },
  { slug: "prewedding-palace", category: "prewedding", alt: "A couple seated among carved golden pillars in a palace courtyard" },
  { slug: "prewedding-curtains", category: "prewedding", alt: "A couple in white framed by flowing red and ivory curtains at dusk" },
  { slug: "prewedding-golden-grass", category: "prewedding", alt: "A couple embracing in tall golden grass at sunset" },
  { slug: "engagement-ring-closeup", category: "engagement", allOrder: 4, alt: "Close-up of a couple's hands showing the engagement ring, foreheads touching" },
  { slug: "engagement-forehead", category: "engagement", alt: "An engaged couple resting their foreheads together, eyes closed" },
  { slug: "engagement-rings-monochrome", category: "engagement", alt: "Black and white portrait of a couple holding up their rings" },
  { slug: "engagement-ring-drop", category: "engagement", alt: "A gold ring falling into a hennaed palm" },
  { slug: "engagement-rings-rose", category: "engagement", alt: "Diamond engagement rings beside a pink rose on a dark sparkling surface" },
  { slug: "engagement-ring-exchange", category: "engagement", alt: "Groom placing a ring on the bride's finger at their engagement ceremony" },
  { slug: "maternity-lanterns", category: "maternity", allOrder: 3, alt: "Expecting mother in an orange silk saree beneath glowing brass lanterns" },
  { slug: "maternity-blush", category: "maternity", alt: "Expecting mother in a blush gown and flower crown" },
  { slug: "maternity-kiss", category: "maternity", alt: "A father-to-be kneeling to kiss his wife's baby bump" },
  { slug: "maternity-temple", category: "maternity", allOrder: 11, alt: "Expecting mother with a flowing silk pallu against carved temple stone" },
  { slug: "maternity-swing", category: "maternity", alt: "An expecting couple on a floral garden swing" },
  { slug: "babyshower-blessing", category: "babyshower", allOrder: 8, alt: "A husband tenderly kissing his wife's baby bump at the baby shower" },
  { slug: "babyshower-portrait", category: "babyshower", alt: "Mother-to-be in a magenta and gold silk saree" },
  { slug: "babyshower-yellow", category: "babyshower", alt: "Mother-to-be in a yellow silk saree looking over her shoulder" },
  { slug: "babyshower-smile", category: "babyshower", alt: "Smiling mother-to-be in a purple and yellow saree before a floral wall" },
  { slug: "newborn-swing", category: "newborn", allOrder: 5, alt: "A swaddled newborn sleeping on a little wooden swing hung with flowers" },
  { slug: "newborn-moon", category: "newborn", alt: "A sleeping newborn on a golden crescent moon" },
  { slug: "baby-portrait", category: "newborn", alt: "Portrait of a curly-haired toddler gazing into the camera" },
  { slug: "newborn-heart", category: "newborn", alt: "A newborn swaddled in a heart-shaped basket with fresh flowers" },
  { slug: "newborn-chair", category: "newborn", alt: "A newborn sleeping on a tiny green chair with white roses" },
  { slug: "birthday-sunflower", category: "birthday", allOrder: 10, alt: "A toddler on a wooden scooter in a sunflower-themed set" },
  { slug: "birthday-sailor", category: "birthday", alt: "A little boy in a sailor cap sitting in a toy boat" },
  { slug: "birthday-balloons", category: "birthday", alt: "A one-year-old in a black and white dress beside a lilac balloon arch" },
  { slug: "birthday-princess", category: "birthday", alt: "A little girl in a pale blue princess dress among pastel balloons" },
  { slug: "events-utsava", category: "events", alt: "A deity adorned in red silk, gold and marigold garlands" },
  { slug: "events-utsava-detail", category: "events", alt: "Gold ornaments and jasmine on a decorated deity during a festival" },
  { slug: "events-inauguration", category: "events", alt: "Guests lighting a brass lamp to inaugurate a new store" },
];
