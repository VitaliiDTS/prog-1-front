"use client";

import { useActionState } from "react";
import { FormAlert } from "@/components/form-alert";
import { FormField } from "@/components/form-field";
import { SubmitButton } from "@/components/submit-button";
import { updateProfile } from "@/lib/profile-actions";
import { emptyProfileState } from "@/lib/profile-state";
import type { User } from "@/lib/types";

interface ProfileFormProps {
  user: User;
}

export function ProfileForm({ user }: ProfileFormProps) {
  const [state, action, pending] = useActionState(
    updateProfile,
    emptyProfileState,
  );

  return (
    <form
      key={state.attempt}
      action={action}
      className="flex flex-col gap-4 rounded-[20px] bg-white px-5 py-5 shadow-flat sm:px-6"
    >
      <FormAlert message={state.message} />
      {state.saved && state.message === undefined && (
        <p role="status" className="rounded-2xl bg-sand px-4 py-3 text-sm">
          Saved.
        </p>
      )}
      <FormField
        label="Name"
        name="name"
        autoComplete="name"
        maxLength={80}
        defaultValue={state.values.name ?? user.name}
        error={state.errors.name}
      />
      <FormField
        label="Phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        maxLength={20}
        optional
        defaultValue={state.values.phone ?? user.phone ?? ""}
        error={state.errors.phone}
        hint="The courier calls this number when the order arrives."
      />
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">Email</span>
        <p className="min-h-12 rounded-2xl bg-sand px-4 py-3">{user.email}</p>
      </div>
      <SubmitButton pending={pending} pendingLabel="Saving…">
        Save changes
      </SubmitButton>
    </form>
  );
}
