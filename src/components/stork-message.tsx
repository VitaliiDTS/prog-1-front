import Image from "next/image";
import type { ReactNode } from "react";
import { STORKS } from "@/lib/storks";

const TINTS = {
  look: "bg-blush",
  sleep: "bg-mist",
};

interface StorkMessageProps {
  pose: keyof typeof TINTS;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  alert?: boolean;
}

export function StorkMessage({
  pose,
  title,
  children,
  action,
  alert,
}: StorkMessageProps) {
  const stork = STORKS[pose];

  return (
    <section
      role={alert ? "alert" : undefined}
      className="overflow-hidden rounded-[28px] bg-white text-center shadow-flat"
    >
      <div className={`flex justify-center py-6 ${TINTS[pose]}`}>
        <Image
          src={stork.src}
          alt=""
          width={stork.width}
          height={stork.height}
        />
      </div>
      <div className="flex flex-col items-center gap-4 px-6 pt-7 pb-9">
        <h2 className="font-display text-xl font-medium tracking-tight text-balance">
          {title}
        </h2>
        {children && (
          <div className="max-w-md text-muted text-pretty">{children}</div>
        )}
        {action}
      </div>
    </section>
  );
}
