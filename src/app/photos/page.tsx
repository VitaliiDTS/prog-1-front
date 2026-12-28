import type { Metadata } from "next";
import Image from "next/image";
import { PHOTO_CREDITS } from "@/lib/photo-credits";
import { photoLabel, PHOTOS, photoSrc } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Who took the photos on Leleka and how they are licensed",
};

export default function PhotosPage() {
  return (
    <main className="page-container flex flex-1 flex-col gap-6 pt-7 pb-18">
      <div className="flex max-w-2xl flex-col gap-2">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
          Photo credits
        </h1>
        <p className="text-pretty text-muted">
          The photos show similar food, not the dishes of the restaurants on
          Leleka. They are free to use under the licences below. We cropped them
          and made the files smaller.
        </p>
        <p className="text-pretty text-muted">
          Addresses and opening hours of some restaurants come from
          OpenStreetMap,{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            className="whitespace-nowrap underline hover:text-accent-strong"
          >
            © OpenStreetMap contributors
          </a>
          .
        </p>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(19rem,100%),1fr))] gap-3">
        {PHOTOS.map((name) => {
          const credit = PHOTO_CREDITS[name];
          return (
            <li
              key={name}
              className="flex gap-3.5 rounded-[18px] bg-white p-3 shadow-flat"
            >
              <Image
                src={photoSrc(name)}
                alt={photoLabel(name)}
                width={120}
                height={80}
                className="h-20 w-30 flex-none rounded-xl object-cover"
              />
              <div className="flex min-w-0 flex-col gap-0.5 text-[13px]">
                <a
                  href={credit.source}
                  className="line-clamp-2 font-semibold break-words underline hover:text-accent-strong"
                >
                  {credit.title}
                </a>
                <span className="break-words">{credit.author}</span>
                {credit.licenseUrl === null ? (
                  <span className="text-muted">{credit.license}</span>
                ) : (
                  <a
                    href={credit.licenseUrl}
                    className="self-start text-muted underline hover:text-accent-strong"
                  >
                    {credit.license}
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
