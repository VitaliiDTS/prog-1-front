export interface RestaurantDraft {
  name: string;
  description: string;
  address: string;
  lat: number;
  lng: number;
  cuisines: string[];
  priceLevel: number;
  minOrder: string;
  deliveryRadiusKm: number;
  avgPrepMinutes: number;
  opensAt: string;
  closesAt: string;
  photo: string | null;
}

interface MenuEntryDraft {
  sectionId: string;
  name: string;
  description: string;
  photo: string | null;
}

export interface DishDraft extends MenuEntryDraft {
  type: "ITEM";
  price: string;
  weightGrams: number | null;
}

export interface PartDraft {
  componentId: string;
  quantity: number;
}

export interface ComboDraft extends MenuEntryDraft {
  type: "COMBO";
  discountPercent: number;
  parts: PartDraft[];
}

export function formText(form: FormData, name: string): string {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}
