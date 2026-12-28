import Image from "next/image";
import { FoodArt } from "@/components/food-art";
import { artTint, type FoodArt as Art } from "@/lib/artwork";
import { isPhoto, photoSrc } from "@/lib/photos";

interface FoodPictureProps {
  photo: string | null;
  art: Art;
  artSize: number;
  sizes: string;
  dimmed?: boolean;
  priority?: boolean;
}

export function FoodPicture({
  photo,
  art,
  artSize,
  sizes,
  dimmed,
  priority,
}: FoodPictureProps) {
  const look = dimmed ? "opacity-55 grayscale-60" : "";

  return (
    <span
      className={`absolute inset-0 flex items-center justify-center overflow-hidden rounded-[inherit] ${
        dimmed ? "bg-dusk" : artTint(art)
      }`}
    >
      {isPhoto(photo) ? (
        <Image
          src={photoSrc(photo)}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${look}`}
        />
      ) : (
        <FoodArt
          art={art}
          size={artSize}
          priority={priority}
          className={look}
        />
      )}
    </span>
  );
}
