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
};

const CUISINE_ART: [cuisine: string, art: FoodArt][] = [
  ["pizza", "pizza"],
  ["sushi", "sushi"],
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
  [/roll|sushi|dragon/i, "sushi"],
  [/bowl|salad|tom yum|miso|asian broth/i, "bowl"],
  [/borscht|soup|broth/i, "borscht"],
  [/ribs|steak|grill|patty|chicken|turkey|beef|mackerel|dorado/i, "ribs"],
  [/eggs|syrnyk|nalysnyky|pancake/i, "breakfast"],
  [/chocolate|brownie/i, "chocolate"],
  [/cake|tart|napoleon|éclair|macaron|ice cream|oreshki/i, "cake"],
  [/uzvar|coffee|latte|\btea\b/i, "coffee"],
];

export function cuisineArt(cuisine: string): FoodArt | undefined {
  const name = cuisine.toLowerCase();
  return CUISINE_ART.find(([known]) => known === name)?.[1];
}

export function restaurantArt(cuisines: string[]): FoodArt {
  const names = new Set(cuisines.map((cuisine) => cuisine.toLowerCase()));
  return CUISINE_ART.find(([known]) => names.has(known))?.[1] ?? "bowl";
}

export function dishArt(name: string, fallback: FoodArt): FoodArt {
  return DISH_ART.find(([pattern]) => pattern.test(name))?.[1] ?? fallback;
}

export function artTint(art: FoodArt): string {
  return TINTS[art];
}
