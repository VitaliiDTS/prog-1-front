interface FormAlertProps {
  message?: string;
}

export function FormAlert({ message }: FormAlertProps) {
  if (message === undefined) {
    return null;
  }

  return (
    <p
      role="alert"
      className="rounded-2xl bg-blush px-4 py-3 text-sm font-medium text-ink"
    >
      {message}
    </p>
  );
}
