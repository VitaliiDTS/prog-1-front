"use client";

import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/modal";
import {
  findPhotos,
  isPhoto,
  photoLabel,
  photoSrc,
  type PhotoName,
} from "@/lib/photos";

interface PhotoFieldProps {
  value: string | null;
  error?: string;
  onChange: (photo: PhotoName | null) => void;
}

const BUTTON =
  "min-h-11 rounded-2xl border border-edge px-4 text-sm font-semibold hover:bg-sand";

export function PhotoField({ value, error, onChange }: PhotoFieldProps) {
  const [choosing, setChoosing] = useState(false);
  const [search, setSearch] = useState("");
  const photo = isPhoto(value) ? value : null;
  const found = findPhotos(search);

  const pick = (name: PhotoName) => {
    onChange(name);
    setChoosing(false);
    setSearch("");
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold">
        Photo
        <span className="ml-1.5 font-normal text-muted">optional</span>
      </span>
      <div className="flex flex-wrap items-center gap-3">
        {photo !== null && (
          <Image
            src={photoSrc(photo)}
            alt={photoLabel(photo)}
            width={96}
            height={64}
            className="h-16 w-24 rounded-xl object-cover"
          />
        )}
        <button
          type="button"
          onClick={() => setChoosing(true)}
          className={BUTTON}
        >
          {photo === null ? "Choose a photo" : "Change the photo"}
        </button>
        {photo !== null && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className={BUTTON}
          >
            Remove the photo
          </button>
        )}
      </div>
      {error !== undefined && (
        <p className="text-sm font-medium text-accent-strong">{error}</p>
      )}

      <Modal
        open={choosing}
        title="Choose a photo"
        onClose={() => setChoosing(false)}
      >
        <div className="flex flex-col gap-4 px-5 py-6 sm:px-6">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Choose a photo
          </h2>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
              }
            }}
            aria-label="Search the photos"
            placeholder="Soup, pizza, coffee…"
            className="min-h-12 rounded-2xl border border-edge px-4 text-base"
          />
          {found.length === 0 ? (
            <p role="status" className="text-muted">
              No photo with this name.
            </p>
          ) : (
            <ul className="grid max-h-[55vh] grid-cols-2 gap-3 overflow-y-auto p-1 sm:grid-cols-3">
              {found.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => pick(name)}
                    aria-pressed={name === photo}
                    className="flex w-full flex-col gap-1.5 rounded-2xl p-1 text-left text-[13px] font-semibold hover:bg-sand aria-pressed:bg-ink aria-pressed:text-white"
                  >
                    <Image
                      src={photoSrc(name)}
                      alt=""
                      width={150}
                      height={100}
                      className="aspect-[3/2] w-full rounded-xl object-cover"
                    />
                    <span className="px-1 pb-0.5">{photoLabel(name)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Modal>
    </div>
  );
}
