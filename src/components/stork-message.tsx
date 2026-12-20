import Image from "next/image";
import type { ReactNode } from "react";

const POSES = {
  look: { src: "/brand/stork-look.svg", width: 110, height: 140 },
  sleep: { src: "/brand/stork-sleep.svg", width: 140, height: 140 },
  stand: { src: "/brand/stork-stand.svg", width: 110, height: 140 },
};

interface StorkMessageProps {
  pose: keyof typeof POSES;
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
  const image = POSES[pose];

  return (
    <section
      role={alert ? "alert" : undefined}
      className="flex flex-col items-center gap-4 rounded-[28px] bg-white px-6 py-10 text-center shadow-flat"
    >
      <Image src={image.src} alt="" width={image.width} height={image.height} />
      <h2 className="font-display text-xl font-medium tracking-tight text-balance">
        {title}
      </h2>
      {children && (
        <div className="max-w-md text-muted text-pretty">{children}</div>
      )}
      {action}
    </section>
  );
}
