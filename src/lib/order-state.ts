export interface PlaceOrderState {
  attempt: number;
  orderId?: string;
  needsPayment?: boolean;
  message?: string;
}

export const emptyPlaceOrderState: PlaceOrderState = { attempt: 0 };
