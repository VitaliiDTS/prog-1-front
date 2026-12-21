"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/auth-actions";
import type { User } from "@/lib/types";

interface AccountMenuProps {
  user: User | null;
}

const AUTH_PAGES = ["/sign-in", "/sign-up"];

export function AccountMenu({ user }: AccountMenuProps) {
  const pathname = usePathname();

  if (user === null) {
    if (AUTH_PAGES.some((page) => pathname.startsWith(page))) {
      return null;
    }

    return (
      <Link
        href={`/sign-in?next=${encodeURIComponent(pathname)}`}
        className="flex min-h-12 items-center rounded-2xl bg-accent px-5 text-[15px] font-semibold text-white hover:brightness-110"
      >
        Sign in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      {user.role === "admin" && (
        <Link
          href="/admin"
          className="hidden min-h-12 items-center rounded-2xl border border-edge px-4 text-[15px] font-semibold hover:bg-sand sm:flex"
        >
          Admin
        </Link>
      )}
      <Link
        href="/account"
        className="flex flex-col leading-tight hover:text-accent-strong"
      >
        <span className="text-xs text-muted">Your account</span>
        <strong className="text-sm font-semibold">{user.name}</strong>
      </Link>
      <form action={signOut}>
        <button
          type="submit"
          className="min-h-12 rounded-2xl border border-edge px-4 text-[15px] font-semibold hover:bg-sand"
        >
          Sign out
        </button>
      </form>
    </div>
  );
}
