import { useState, useTransition } from "react";
import type { AdminResult } from "./admin-actions";

export function useAdminAction(onDone?: (result: AdminResult) => void) {
  const [pending, startTransition] = useTransition();
  const [failure, setFailure] = useState<AdminResult>();

  const run = (work: () => Promise<AdminResult>) => {
    setFailure(undefined);
    startTransition(async () => {
      const result = await work();
      if (result.ok) {
        onDone?.(result);
      } else {
        setFailure(result);
      }
    });
  };

  return {
    pending,
    message: failure?.message,
    errors: failure?.errors ?? {},
    run,
  };
}
