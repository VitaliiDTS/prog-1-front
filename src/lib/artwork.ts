export const FOOD_ART = [
  "croissant",
  "borscht",
  "ribs",
  "burger",
  "pizza",
  "sushi",
  "bowl",
  "chocolate",
  "breakfast",
  "coffee",
  "cake",
  "noodles",
  "pasta",
  "onigiri",
  "fries",
  "khinkali",
  "doner",
  "pide",
] as const;

export type FoodArt = (typeof FOOD_ART)[number];

const TINTS: Record<FoodArt, string> = {
  croissant: "bg-sand",
  borscht: "bg-mist",
  ribs: "bg-sand",
  burger: "bg-mist",
  pizza: "bg-blush",
  sushi: "bg-mist",
  bowl: "bg-mint",
  chocolate: "bg-blush",
  breakfast: "bg-sand",
  coffee: "bg-blush",
  cake: "bg-blush",
  noodles: "bg-mint",
  pasta: "bg-sand",
  onigiri: "bg-mint",
  fries: "bg-mist",
  khinkali: "bg-sand",
  doner: "bg-mint",
  pide: "bg-blush",
};

const CUISINE_ART: [cuisine: string, art: FoodArt][] = [
  ["pizza", "pizza"],
  ["sushi", "sushi"],
  ["georgian", "khinkali"],
  ["kebab", "doner"],
  ["middle-eastern", "pide"],
  ["burgers", "burger"],
  ["grill", "ribs"],
  ["bakery", "croissant"],
  ["chocolate", "chocolate"],
  ["healthy", "bowl"],
  ["desserts", "cake"],
  ["breakfast", "breakfast"],
  ["coffee", "coffee"],
  ["ukrainian", "borscht"],
  ["italian", "pasta"],
  ["japanese", "onigiri"],
  ["asian", "noodles"],
  ["american", "fries"],
];

const DISH_ART: [RegExp, FoodArt][] = [
  [/croissant/i, "croissant"],
  [/burger/i, "burger"],
  [/pizza/i, "pizza"],
  [/khinkali|manti|gyoza/i, "khinkali"],
  [/doner|falafel/i, "doner"],
  [/pide|khachapuri|cheburek|kubdari/i, "pide"],
  [/roll|sushi|dragon/i, "sushi"],
  [/bowl|salad|ramen|tom yum|miso|asian broth|muhammara/i, "bowl"],
  [/borscht|soup|broth|shurpa/i, "borscht"],
  [
    /ribs|steak|grill|patty|chicken|turkey|beef|mackerel|dorado|odzhakhuri/i,
    "ribs",
  ],
  [/eggs|syrnyk|nalysnyky|pancake/i, "breakfast"],
  [/chocolate|brownie/i, "chocolate"],
  [/cake|tart|napoleon|éclair|macaron|ice cream|oreshki/i, "cake"],
  [/uzvar|coffee|latte|juice|smoothie|ayran|\btea\b/i, "coffee"],
];

export function cuisineArt(cuisine: string): FoodArt | undefined {
  const slug = cuisineSlug(cuisine);
  return CUISINE_ART.find(([known]) => known === slug)?.[1];
}

export function restaurantArt(cuisines: string[]): FoodArt {
  const slugs = new Set(cuisines.map(cuisineSlug));
  return CUISINE_ART.find(([known]) => slugs.has(known))?.[1] ?? "bowl";
}

export function dishArt(name: string, fallback: FoodArt): FoodArt {
  return DISH_ART.find(([pattern]) => pattern.test(name))?.[1] ?? fallback;
}

export function artTint(art: FoodArt): string {
  return TINTS[art];
}

function cuisineSlug(cuisine: string): string {
  return cuisine.toLowerCase().replaceAll(" ", "-");
}
