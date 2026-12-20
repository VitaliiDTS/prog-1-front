"use client";

import { MAX_QUANTITY } from "@/lib/cart";

interface QuantityStepperProps {
  value: number;
  label: string;
  min?: number;
  onChange: (value: number) => void;
}

export function QuantityStepper({
  value,
  label,
  min = 1,
  onChange,
}: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-1 rounded-2xl bg-sand p-1">
      <StepButton
        label={`Fewer ${label}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        −
      </StepButton>
      <output className="min-w-8 text-center font-semibold tabular-nums">
        {value}
      </output>
      <StepButton
        label={`More ${label}`}
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
      >
        +
      </StepButton>
    </div>
  );
}

interface StepButtonProps {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: string;
}

function StepButton({ label, disabled, onClick, children }: StepButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="size-9 rounded-xl bg-white text-lg font-bold shadow-flat disabled:opacity-40"
    >
      {children}
    </button>
  );
}
