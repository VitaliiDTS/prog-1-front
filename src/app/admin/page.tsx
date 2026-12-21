import type { Metadata } from "next";
import Link from "next/link";
import { AdminOrderRow } from "@/components/admin-order-row";
import { getBoard, getUsers, requireAdmin } from "@/lib/admin";
import { ROLE_LABELS } from "@/lib/roles";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  await requireAdmin("/admin");
  const [orders, users] = await Promise.all([getBoard(), getUsers()]);
  const open = orders.filter(
    (order) =>
      order.status !== "DELIVERED" &&
      order.status !== "CANCELLED" &&
      order.status !== "REJECTED",
  );
  const closed = orders.filter((order) => !open.includes(order));

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-7 pb-18">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
          Admin
        </h1>
        <Link
          href="/admin/restaurants"
          className="flex min-h-12 items-center rounded-2xl border border-edge bg-white px-5 font-semibold hover:bg-sand"
        >
          Restaurants and menus
        </Link>
      </div>

      <section className="flex flex-col gap-3.5">
        <h2 className="font-display text-xl font-medium tracking-tight">
          Orders in the kitchen
        </h2>
        {open.length === 0 ? (
          <p className="rounded-[20px] bg-white px-5 py-6 text-muted shadow-flat">
            Nothing is cooking right now.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {open.map((order) => (
              <li key={order.id}>
                <AdminOrderRow order={order} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-3.5">
        <h2 className="font-display text-xl font-medium tracking-tight">
          Closed orders
        </h2>
        {closed.length === 0 ? (
          <p className="rounded-[20px] bg-white px-5 py-6 text-muted shadow-flat">
            No orders have been closed yet.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {closed.map((order) => (
              <li key={order.id}>
                <AdminOrderRow order={order} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-3.5">
        <h2 className="font-display text-xl font-medium tracking-tight">
          People
        </h2>
        <ul className="flex flex-col gap-2">
          {users.map((user) => (
            <li
              key={user.id}
              className="flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-[20px] bg-white px-5 py-3.5 shadow-flat"
            >
              <strong className="font-semibold">{user.name}</strong>
              <span className="text-sm text-muted">{user.email}</span>
              {user.phone !== null && (
                <span className="text-sm text-muted">{user.phone}</span>
              )}
              <span className="ml-auto rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold">
                {ROLE_LABELS[user.role]}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
