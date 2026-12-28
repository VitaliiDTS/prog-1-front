export interface Cuisine {
  id: string;
  name: string;
  slug: string;
}

export interface DeliveryEstimate {
  available: boolean;
  distanceKm: number;
  etaMinutes: number;
  fee: string;
}

export interface Rating {
  average: number;
  count: number;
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
  acceptingOrders: boolean;
  opensAt: string;
  closesAt: string;
  location: { lat: number; lng: number };
  photo: string | null;
  rating: Rating;
  delivery: DeliveryEstimate | null;
}

export interface MenuItem {
  type: "ITEM";
  id: string;
  name: string;
  description: string;
  price: string;
  weightGrams: number | null;
  available: boolean;
  photo: string | null;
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
  weightGrams: number | null;
  available: boolean;
  photo: string | null;
  parts: ComboPart[];
}

export type MenuComponent = MenuItem | ComboMeal;

export interface MenuSection {
  id: string;
  name: string;
  components: MenuComponent[];
}

export interface RestaurantDetail extends RestaurantSummary {
  deliveryRadiusKm: number;
  menu: MenuSection[];
}

export type Role = "customer" | "courier" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  role: Role;
}

export interface Session {
  accessToken: string;
  tokenType: "Bearer";
  expiresIn: number;
  user: User;
}

export type DeliveryType = "STANDARD" | "EXPRESS" | "PICKUP";
export type PaymentMethod = "CARD_ONLINE" | "CASH";

export type OrderStatus =
  | "PENDING_PAYMENT"
  | "PLACED"
  | "ACCEPTED"
  | "PREPARING"
  | "READY"
  | "DELIVERING"
  | "DELIVERED"
  | "CANCELLED"
  | "REJECTED";

export interface DeliveryOptionQuote {
  type: DeliveryType;
  available: boolean;
  unavailableReason: string | null;
  deliveryFee: string;
  serviceFee: string;
  adjustments: Adjustment[];
  total: string;
  etaMinutes: number;
  pointsUsed: number;
}

export interface LoyaltyStatus {
  points: number;
  regular: boolean;
  plus: boolean;
}

export interface CartQuote {
  loyalty: LoyaltyStatus;
  restaurantId: string;
  restaurantName: string;
  isOpen: boolean;
  minOrder: string;
  foodSubtotal: string;
  belowMinimum: boolean;
  unavailableItems: string[];
  options: DeliveryOptionQuote[];
}

export interface OrderLine {
  componentId: string | null;
  name: string;
  unitPrice: string;
  quantity: number;
  note: string;
  total: string;
}

export interface Adjustment {
  label: string;
  amount: string;
}

export interface OrderStatusEntry {
  status: OrderStatus;
  at: string;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  status: OrderStatus;
  deliveryType: DeliveryType;
  paymentMethod: PaymentMethod;
  address: string | null;
  comment: string;
  lines: OrderLine[];
  foodSubtotal: string;
  deliveryFee: string;
  serviceFee: string;
  adjustments: Adjustment[];
  total: string;
  etaMinutes: number;
  closeReason: string | null;
  canCancel: boolean;
  needsPayment: boolean;
  createdAt: string;
  statusChangedAt: string;
  history: OrderStatusEntry[];
}

export interface PlacedOrder {
  order: Order;
  message: string;
  paid: boolean;
}

export interface Notification {
  id: string;
  orderId: string | null;
  kind: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface Inbox {
  items: Notification[];
  unread: number;
}

export interface OrderStatusMessage {
  orderId: string;
  status: OrderStatus;
  at: string;
  etaMinutes: number;
  closeReason: string | null;
}

export interface MapPoint {
  label: string;
  lat: number;
  lng: number;
}

export interface DeliveryPlan {
  orderId: string;
  status: OrderStatus;
  restaurant: MapPoint;
  destination: MapPoint | null;
  route: [number, number][];
  distanceKm: number;
  courier: { lat: number; lng: number; progress: number } | null;
}

export interface CourierPosition {
  orderId: string;
  lat: number;
  lng: number;
  progress: number;
  arrived: boolean;
}

export interface Place {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface LoyaltyEntry {
  id: string;
  orderId: string | null;
  points: number;
  reason: string;
  createdAt: string;
}

export interface Loyalty {
  points: number;
  pointsValue: string;
  deliveredOrders: number;
  regular: boolean;
  ordersUntilRegular: number;
  regularDiscountPercent: number;
  plus: boolean;
  plusUntil: string | null;
  plusPrice: string;
  plusDays: number;
  maxShareOfOrderPercent: number;
  history: LoyaltyEntry[];
}

export interface PaymentPage {
  url: string | null;
}

export interface TestBankPayment {
  purpose: string;
  amount: string;
  open: boolean;
  returnUrl: string;
}

export interface Review {
  id: string;
  orderId: string;
  restaurantId: string;
  authorName: string;
  rating: number;
  text: string;
  createdAt: string;
}

export interface RestaurantReviews {
  restaurantId: string;
  average: number;
  count: number;
  reviews: Review[];
}
