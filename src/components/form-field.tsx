import type { HTMLInputTypeAttribute } from "react";

interface FormFieldProps {
  label: string;
  name: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  maxLength?: number;
}

export function FormField({
  label,
  name,
  type = "text",
  autoComplete,
  defaultValue,
  error,
  hint,
  optional,
  maxLength,
}: FormFieldProps) {
  const hintId = hint === undefined ? undefined : `${name}-hint`;
  const errorId = error === undefined ? undefined : `${name}-error`;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
        {optional && (
          <span className="ml-1.5 font-normal text-muted">optional</span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        maxLength={maxLength}
        required={!optional}
        aria-invalid={error === undefined ? undefined : true}
        aria-describedby={describedBy === "" ? undefined : describedBy}
        className={`min-h-12 rounded-2xl border bg-white px-4 text-base ${
          error === undefined ? "border-edge" : "border-accent-strong"
        }`}
      />
      {error !== undefined && (
        <p id={errorId} className="text-sm font-medium text-accent-strong">
          {error}
        </p>
      )}
      {hint !== undefined && (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
