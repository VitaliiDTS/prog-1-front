export interface PlaceOrderState {
  attempt: number;
  orderId?: string;
  payUrl?: string;
  message?: string;
}

export const emptyPlaceOrderState: PlaceOrderState = { attempt: 0 };
