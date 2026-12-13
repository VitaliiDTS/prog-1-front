export interface Cuisine {
  id: string;
  name: string;
  slug: string;
}

export interface DeliveryEstimate {
  available: boolean;
  distanceKm: number;
  etaMinutes: number;
}

export interface RestaurantSummary {
  id: string;
  name: string;
  description: string;
  address: string;
  cuisines: string[];
  priceLevel: number;
  minOrder: string;
  avgPrepMinutes: number;
  isOpen: boolean;
  location: { lat: number; lng: number };
  delivery: DeliveryEstimate | null;
}

export interface MenuItem {
  type: "ITEM";
  id: string;
  name: string;
  description: string;
  price: string;
  available: boolean;
}

export interface ComboPart {
  quantity: number;
  component: MenuComponent;
}

export interface ComboMeal {
  type: "COMBO";
  id: string;
  name: string;
  description: string;
  price: string;
  fullPrice: string;
  discountPercent: number;
  available: boolean;
  parts: ComboPart[];
}

export type MenuComponent = MenuItem | ComboMeal;

export interface MenuSection {
  id: string;
  name: string;
  components: MenuComponent[];
}

export interface RestaurantDetail extends RestaurantSummary {
  menu: MenuSection[];
}
