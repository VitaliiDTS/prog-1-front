export interface ReviewFormState {
  attempt: number;
  saved: boolean;
  message?: string;
  errors: Record<string, string>;
}

export const emptyReviewState: ReviewFormState = {
  attempt: 0,
  saved: false,
  errors: {},
};
