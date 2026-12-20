"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Modal } from "@/components/modal";
import { formatTime } from "@/lib/format";
import {
  readAllNotifications,
  readNotification,
} from "@/lib/notification-actions";
import type { Inbox, Notification } from "@/lib/types";

interface NotificationBellProps {
  inbox: Inbox;
}

export function NotificationBell({ inbox }: NotificationBellProps) {
  const [streamed, setStreamed] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  useEffect(() => {
    const source = new EventSource("/api/notifications/stream");
    source.addEventListener("notification", (event) => {
      const arrived = JSON.parse(event.data) as Omit<Notification, "read">;
      setStreamed((earlier) => [{ ...arrived, read: false }, ...earlier]);
    });
    return () => {
      source.close();
    };
  }, []);

  const known = new Set(inbox.items.map((item) => item.id));
  const fresh = streamed.filter((item) => !known.has(item.id));
  const items = [...fresh, ...inbox.items];
  const unread = inbox.unread + fresh.length;

  const settle = (action: () => Promise<unknown>) => {
    startTransition(async () => {
      await action();
      setStreamed([]);
      router.refresh();
    });
  };

  const openItem = (item: Notification) => {
    setOpen(false);
    settle(() => readNotification(item.id));
    if (item.orderId !== null) {
      router.push(`/orders/${item.orderId}`);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative flex size-12 flex-none items-center justify-center rounded-2xl border border-edge bg-white hover:bg-sand"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-accent"
        >
          <path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7" />
          <path d="M10.5 20a2 2 0 0 0 3 0" />
        </svg>
        <span className="sr-only">
          Notifications{unread > 0 ? `, ${unread} unread` : ""}
        </span>
        {unread > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex min-w-6 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-white">
            {unread}
          </span>
        )}
      </button>

      <Modal open={open} title="Notifications" onClose={() => setOpen(false)}>
        <div className="flex flex-col gap-4 px-5 py-6 sm:px-6">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Notifications
          </h2>
          {items.length === 0 ? (
            <p className="text-[15px] text-muted">
              Nothing yet. Place an order and we will keep you posted.
            </p>
          ) : (
            <ul className="flex max-h-[60vh] flex-col gap-2 overflow-y-auto">
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => openItem(item)}
                    className={`flex w-full flex-col gap-1 rounded-2xl px-4 py-3 text-left hover:bg-sand ${
                      item.read ? "bg-white" : "bg-linen"
                    }`}
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span
                        className={
                          item.read ? "font-medium" : "font-semibold text-ink"
                        }
                      >
                        {item.title}
                      </span>
                      <span className="flex-none text-xs text-muted tabular-nums">
                        {formatTime(item.createdAt)}
                      </span>
                    </span>
                    <span className="text-sm text-muted">{item.body}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {unread > 0 && (
            <button
              type="button"
              disabled={pending}
              onClick={() => settle(readAllNotifications)}
              className="min-h-12 rounded-2xl border border-edge px-4 font-semibold hover:bg-sand disabled:opacity-60"
            >
              Mark everything as read
            </button>
          )}
        </div>
      </Modal>
    </>
  );
}
