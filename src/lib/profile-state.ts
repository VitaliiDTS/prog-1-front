export interface ProfileFormState {
  attempt: number;
  saved: boolean;
  message?: string;
  values: Record<string, string>;
  errors: Record<string, string>;
}

export const emptyProfileState: ProfileFormState = {
  attempt: 0,
  saved: false,
  values: {},
  errors: {},
};
