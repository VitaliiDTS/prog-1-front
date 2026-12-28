"use client";

import { DeleteButton } from "@/components/delete-button";
import { FormAlert } from "@/components/form-alert";
import { FormField } from "@/components/form-field";
import { SubmitButton } from "@/components/submit-button";
import { addSection, deleteSection, renameSection } from "@/lib/admin-actions";
import { formText } from "@/lib/admin-drafts";
import type { MenuSection } from "@/lib/types";
import { useAdminAction } from "@/lib/use-admin-action";

interface AdminSectionFormProps {
  restaurantId: string;
  section?: MenuSection;
  onDone: () => void;
}

export function AdminSectionForm({
  restaurantId,
  section,
  onDone,
}: AdminSectionFormProps) {
  const { pending, message, errors, run } = useAdminAction(onDone);

  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = formText(new FormData(event.currentTarget), "name");
    run(() =>
      section === undefined
        ? addSection(restaurantId, name)
        : renameSection(section.id, name),
    );
  };

  return (
    <form onSubmit={save} className="flex flex-col gap-4">
      <FormAlert message={message} />
      <FormField
        label="Name"
        name="name"
        maxLength={100}
        defaultValue={section?.name}
        error={errors.name}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SubmitButton pending={pending} pendingLabel="Saving…">
          {section === undefined ? "Add the section" : "Save changes"}
        </SubmitButton>
        {section !== undefined && (
          <DeleteButton
            what={section.name}
            pending={pending}
            onDelete={() => run(() => deleteSection(section.id))}
          />
        )}
      </div>
    </form>
  );
}
