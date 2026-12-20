import { Suspense } from "react";
import { AccountMenu } from "@/components/account-menu";
import { CartButton } from "@/components/cart-button";
import { BrandLogo } from "@/components/brand-logo";
import { HeaderSearch, SearchBox } from "@/components/header-search";
import { AddressPicker } from "@/components/address-picker";
import { NotificationBell } from "@/components/notification-bell";
import { addressLine, currentAddress } from "@/lib/address";
import { getInbox } from "@/lib/inbox";
import { currentUser } from "@/lib/session";

export async function SiteHeader() {
  const user = await currentUser().catch(() => null);
  const address = await currentAddress();
  const inbox = user === null ? null : await getInbox();

  return (
    <header className="border-b border-line bg-linen/95 backdrop-blur lg:sticky lg:top-0 lg:z-20">
      <div className="page-container flex flex-wrap items-center gap-x-5 gap-y-3 py-3.5">
        <BrandLogo />
        <AddressPicker address={address} line={addressLine(address)} />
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
