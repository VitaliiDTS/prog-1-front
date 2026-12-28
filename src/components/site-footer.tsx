import Image from "next/image";
import Link from "next/link";
import { ApiStatus } from "@/components/api-status";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="page-container flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7 text-sm text-muted">
        <p className="flex items-center gap-2.5">
          <Image src="/brand/mark.svg" alt="" width={28} height={28} />
          leleka · a course project at Lviv Polytechnic
        </p>
        <Link href="/photos" className="hover:text-accent-strong">
          Photo credits
        </Link>
        <ApiStatus />
      </div>
    </footer>
  );
}
