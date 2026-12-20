"use client";

import { useActionState } from "react";
import { FormAlert } from "@/components/form-alert";
import { FormField } from "@/components/form-field";
import { SubmitButton } from "@/components/submit-button";
import { signUp } from "@/lib/auth-actions";
import { emptyAuthState } from "@/lib/auth-form-state";

interface SignUpFormProps {
  next?: string;
}

export function SignUpForm({ next }: SignUpFormProps) {
  const [state, action, pending] = useActionState(signUp, emptyAuthState);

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
        label="Name"
        name="name"
        autoComplete="name"
        maxLength={80}
        defaultValue={state.values.name}
        error={state.errors.name}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values.email}
        error={state.errors.email}
      />
      <FormField
        label="Phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        maxLength={20}
        optional
        defaultValue={state.values.phone}
        error={state.errors.phone}
        hint="So the courier can reach you."
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        maxLength={128}
        error={state.errors.password}
        hint="At least 8 characters."
      />
      <SubmitButton pending={pending} pendingLabel="Creating the account…">
        Create account
      </SubmitButton>
    </form>
  );
}
