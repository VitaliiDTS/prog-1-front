import Image from "next/image";
import type { FoodArt as Art } from "@/lib/artwork";

interface FoodArtProps {
  art: Art;
  size: number;
  className?: string;
  priority?: boolean;
}

export function FoodArt({ art, size, className, priority }: FoodArtProps) {
  return (
    <Image
      src={`/food/${art}.svg`}
      alt=""
      width={size}
      height={size}
      priority={priority}
      className={className}
    />
  );
}
