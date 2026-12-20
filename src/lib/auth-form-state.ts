export interface AuthFormState {
  attempt: number;
  message?: string;
  values: Record<string, string>;
  errors: Record<string, string>;
}

export const emptyAuthState: AuthFormState = {
  attempt: 0,
  values: {},
  errors: {},
};
