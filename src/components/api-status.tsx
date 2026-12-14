"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";

type Status = "checking" | "ok" | "down";

const LABELS: Record<Status, string> = {
  checking: "Checking the API connection…",
  ok: "API is up",
  down: "API is unreachable",
};

const DOT_COLORS: Record<Status, string> = {
  checking: "bg-zinc-400",
  ok: "bg-emerald-500",
  down: "bg-red-500",
};

export function ApiStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_URL}/health`, { signal: controller.signal })
      .then((res) => setStatus(res.ok ? "ok" : "down"))
      .catch(() => {
        if (!controller.signal.aborted) setStatus("down");
      });

    return () => controller.abort();
  }, []);

  return (
    <p
      role="status"
      className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400"
    >
      <span
        aria-hidden="true"
        className={`inline-block h-2.5 w-2.5 rounded-full ${DOT_COLORS[status]}`}
      />
      {LABELS[status]}
    </p>
  );
}
