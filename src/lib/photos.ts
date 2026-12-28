export const PHOTOS = [
  "avocado-toast",
  "bacon-burger",
  "badrijani",
  "baklava",
  "banh-mi",
  "bbq-ribs",
  "beef-bowl",
  "beet-salad",
  "berry-drink",
  "borscht",
  "brownie",
  "burger",
  "burger-fries",
  "caesar-salad",
  "caprese",
  "carbonara",
  "cheese-plate",
  "cheeseburger",
  "cheesecake",
  "chicken-bowl",
  "chicken-skewers",
  "chicken-soup",
  "chocolate-cake",
  "churros",
  "coffee",
  "cookies",
  "crepes-berries",
  "croissant",
  "croissant-chocolate",
  "croissant-sandwich",
  "cucumber-salad",
  "cutlets",
  "dark-chocolate",
  "doner",
  "dragon-roll",
  "eclair",
  "eel-nigiri",
  "falafel",
  "fried-rice",
  "fries",
  "granola",
  "greek-salad",
  "grilled-chicken",
  "grilled-fish",
  "gyoza",
  "hot-chocolate",
  "hummus",
  "ice-cream",
  "katsu",
  "kebab-sandwich",
  "khachapuri",
  "khachapuri-adjaruli",
  "kharcho",
  "khinkali",
  "kimchi",
  "lagman",
  "lemonade",
  "lobio",
  "lula-kebab",
  "macarons",
  "manti",
  "miso-soup",
  "mochi",
  "mozzarella-sticks",
  "napoleon",
  "nuggets",
  "panna-cotta",
  "pecan-pie",
  "philadelphia-roll",
  "pho",
  "pide",
  "pistachio-chocolate",
  "pizza-ham",
  "pizza-margherita",
  "pizza-pepperoni",
  "pizza-white",
  "plov",
  "poke-bowl",
  "pumpkin-soup",
  "ramen",
  "ramen-egg",
  "raspberry-cake",
  "salmon-nigiri",
  "salmon-salad",
  "scrambled-eggs",
  "seafood-pasta",
  "shashlik",
  "shkmeruli",
  "smoothie",
  "steak",
  "stir-fried-noodles",
  "stuffed-pepper",
  "sushi-rolls",
  "sweet-sour-chicken",
  "syrnyky",
  "thai-tea",
  "tom-yum",
  "tomato-salad",
  "tomato-soup",
] as const;

export type PhotoName = (typeof PHOTOS)[number];

const KNOWN: ReadonlySet<string> = new Set(PHOTOS);

export function isPhoto(name: string | null): name is PhotoName {
  return name !== null && KNOWN.has(name);
}

export function photoSrc(name: PhotoName): string {
  return `/photos/${name}.webp`;
}

export function photoLabel(name: PhotoName): string {
  const words = name.replaceAll("-", " ");
  return words[0].toUpperCase() + words.slice(1);
}

export function findPhotos(search: string): PhotoName[] {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  return PHOTOS.filter((name) => words.every((word) => name.includes(word)));
}
