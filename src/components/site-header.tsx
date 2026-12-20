import { Suspense } from "react";
import { AccountMenu } from "@/components/account-menu";
import { CartButton } from "@/components/cart-button";
import { BrandLogo } from "@/components/brand-logo";
import { HeaderSearch, SearchBox } from "@/components/header-search";
import { NotificationBell } from "@/components/notification-bell";
import { DELIVERY_POINT } from "@/lib/delivery-point";
import { getInbox } from "@/lib/inbox";
import { currentUser } from "@/lib/session";

export async function SiteHeader() {
  const user = await currentUser().catch(() => null);
  const inbox = user === null ? null : await getInbox();

  return (
    <header className="border-b border-line bg-linen/95 backdrop-blur lg:sticky lg:top-0 lg:z-20">
      <div className="page-container flex flex-wrap items-center gap-x-5 gap-y-3 py-3.5">
        <BrandLogo />
        <p className="hidden min-h-12 items-center gap-2.5 rounded-2xl border border-edge bg-white px-4 sm:flex lg:max-xl:hidden">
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
            className="shrink-0 text-accent"
          >
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <span className="flex flex-col leading-tight">
            <span className="text-xs text-muted">Deliver to</span>
            <strong className="text-sm font-semibold">
              {DELIVERY_POINT.name}, {DELIVERY_POINT.address}
            </strong>
          </span>
        </p>
        <Suspense fallback={<SearchBox />}>
          <HeaderSearch />
        </Suspense>
        <CartButton />
        {inbox !== null && <NotificationBell inbox={inbox} />}
        <AccountMenu user={user} />
      </div>
    </header>
  );
}
