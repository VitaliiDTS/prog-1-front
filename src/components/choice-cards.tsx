"use client";

import type { ReactNode } from "react";

export interface Choice<T extends string> {
  value: T;
  label: string;
  note: ReactNode;
  disabled?: boolean;
}

interface ChoiceCardsProps<T extends string> {
  name: string;
  legend: string;
  choices: Choice<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function ChoiceCards<T extends string>({
  name,
  legend,
  choices,
  value,
  onChange,
}: ChoiceCardsProps<T>) {
  return (
    <fieldset className="flex flex-col gap-2.5">
      <legend className="sr-only">{legend}</legend>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {choices.map((choice) => (
          <label
            key={choice.value}
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3.5 ${
              value === choice.value
                ? "border-ink bg-white"
                : "border-edge bg-white"
            } ${choice.disabled === true ? "cursor-not-allowed opacity-55" : ""}`}
          >
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={value === choice.value}
              disabled={choice.disabled}
              onChange={() => onChange(choice.value)}
              className="mt-1 size-4.5 accent-accent"
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <strong className="font-semibold">{choice.label}</strong>
              <span className="text-sm text-muted">{choice.note}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
