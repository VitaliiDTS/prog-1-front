import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  size?: number;
}

export function BrandLogo({ size = 36 }: BrandLogoProps) {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-xl">
      <Image src="/brand/mark.svg" alt="" width={size} height={size} />
      <span className="font-display text-xl font-bold tracking-[-0.04em]">
        leleka
      </span>
    </Link>
  );
}
