"use client";

import { useActionState } from "react";
import { FormAlert } from "@/components/form-alert";
import { FormField } from "@/components/form-field";
import { SubmitButton } from "@/components/submit-button";
import { signIn } from "@/lib/auth-actions";
import { emptyAuthState } from "@/lib/auth-form-state";

interface SignInFormProps {
  next?: string;
}

export function SignInForm({ next }: SignInFormProps) {
  const [state, action, pending] = useActionState(signIn, emptyAuthState);

  return (
    <form
      key={state.attempt}
      action={action}
      className="flex flex-col gap-4"
      noValidate
    >
      {next !== undefined && <input type="hidden" name="next" value={next} />}
      <FormAlert message={state.message} />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values.email}
        error={state.errors.email}
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        error={state.errors.password}
      />
      <SubmitButton pending={pending} pendingLabel="Signing in…">
        Sign in
      </SubmitButton>
    </form>
  );
}
