import Image from "next/image";
import type { ReactNode } from "react";

interface AuthCardProps {
  title: string;
  intro: string;
  panelTitle: string;
  panelText: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthCard({
  title,
  intro,
  panelTitle,
  panelText,
  children,
  footer,
}: AuthCardProps) {
  return (
    <div className="grid w-full max-w-4xl overflow-hidden rounded-[28px] bg-white shadow-card lg:grid-cols-[1fr_20rem]">
      <div className="flex flex-col gap-5 px-6 py-8 sm:px-9">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-[26px] leading-tight font-bold tracking-[-0.03em]">
            {title}
          </h1>
          <p className="text-muted text-pretty">{intro}</p>
        </div>
        {children}
        <p className="text-sm text-muted">{footer}</p>
      </div>
      <aside className="order-first flex flex-col items-center gap-3 bg-ink px-6 py-8 text-center text-white lg:order-last lg:justify-center">
        <Image src="/brand/stork-stand.svg" alt="" width={110} height={140} />
        <strong className="font-display text-lg font-medium tracking-tight">
          {panelTitle}
        </strong>
        <p className="max-w-64 text-sm text-[#c9d0df] text-pretty">
          {panelText}
        </p>
      </aside>
    </div>
  );
}
