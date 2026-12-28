"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { DeleteButton } from "@/components/delete-button";
import { FormAlert } from "@/components/form-alert";
import { FormField } from "@/components/form-field";
import { Modal } from "@/components/modal";
import { PhotoField } from "@/components/photo-field";
import { PlaceSearch } from "@/components/place-search";
import { SubmitButton } from "@/components/submit-button";
import { deleteRestaurant, saveRestaurant } from "@/lib/admin-actions";
import { formText } from "@/lib/admin-drafts";
import { formatPriceLevel, PRICE_LEVELS, priceLevelName } from "@/lib/format";
import type { Cuisine, Place, RestaurantDetail } from "@/lib/types";
import { useAdminAction } from "@/lib/use-admin-action";

interface AdminRestaurantFormProps {
  cuisines: Cuisine[];
  restaurant?: RestaurantDetail;
}

interface Spot {
  address: string;
  lat: number;
  lng: number;
}

export function AdminRestaurantForm({
  cuisines,
  restaurant,
}: AdminRestaurantFormProps) {
  const router = useRouter();
  const [spot, setSpot] = useState<Spot | null>(
    restaurant === undefined
      ? null
      : { address: restaurant.address, ...restaurant.location },
  );
  const [photo, setPhoto] = useState(restaurant?.photo ?? null);
  const [searching, setSearching] = useState(false);
  const saving = useAdminAction(({ id }) =>
    router.push(`/admin/restaurants/${restaurant?.id ?? id}`),
  );
  const deleting = useAdminAction(() => router.push("/admin/restaurants"));
  const pending = saving.pending || deleting.pending;
  const { errors } = saving;

  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (spot === null) {
      return;
    }
    const form = new FormData(event.currentTarget);
    const number = (name: string) => Number(formText(form, name));
    saving.run(() =>
      saveRestaurant(restaurant?.id, {
        ...spot,
        name: formText(form, "name"),
        description: formText(form, "description"),
        cuisines: form.getAll("cuisines").map(String),
        priceLevel: number("priceLevel"),
        minOrder: formText(form, "minOrder"),
        deliveryRadiusKm: number("deliveryRadiusKm"),
        avgPrepMinutes: number("avgPrepMinutes"),
        opensAt: formText(form, "opensAt"),
        closesAt: formText(form, "closesAt"),
        photo,
      }),
    );
  };

  const pick = (place: Place) => {
    setSpot({ address: shortAddress(place), lat: place.lat, lng: place.lng });
    setSearching(false);
  };

  return (
    <>
      <form
        onSubmit={save}
        className="flex max-w-2xl flex-col gap-5 rounded-[20px] bg-white px-5 py-5 shadow-flat sm:px-6"
      >
        <FormField
          label="Name"
          name="name"
          maxLength={100}
          defaultValue={restaurant?.name}
          error={errors.name}
        />
        <FormField
          label="Description"
          name="description"
          rows={3}
          maxLength={500}
          optional
          defaultValue={restaurant?.description}
          error={errors.description}
        />
        <PhotoField value={photo} error={errors.photo} onChange={setPhoto} />

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">Address</span>
          <div className="flex flex-wrap items-center gap-3">
            {spot !== null && <span>{spot.address}</span>}
            <button
              type="button"
              onClick={() => setSearching(true)}
              className="min-h-11 rounded-2xl border border-edge px-4 text-sm font-semibold hover:bg-sand"
            >
              {spot === null ? "Find the address" : "Change the address"}
            </button>
          </div>
          <p className="text-sm text-muted">
            The courier starts from this point on the map.
          </p>
        </div>

        <Chips legend="Cuisines" error={errors.cuisines}>
          {cuisines.map((cuisine) => (
            <Chip
              key={cuisine.id}
              type="checkbox"
              name="cuisines"
              value={cuisine.slug}
              checked={restaurant?.cuisines.includes(cuisine.name)}
            >
              {cuisine.name}
            </Chip>
          ))}
        </Chips>

        <Chips legend="Price level" error={errors.priceLevel}>
          {PRICE_LEVELS.map((level) => (
            <Chip
              key={level}
              type="radio"
              name="priceLevel"
              value={String(level)}
              checked={level === (restaurant?.priceLevel ?? PRICE_LEVELS[0])}
            >
              <span aria-hidden="true">{formatPriceLevel(level)}&nbsp;</span>
              {priceLevelName(level)}
            </Chip>
          ))}
        </Chips>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            label="Minimum order, ₴"
            name="minOrder"
            type="number"
            min={0}
            max={999999.99}
            step={0.01}
            defaultValue={restaurant?.minOrder ?? "150"}
            error={errors.minOrder}
          />
          <FormField
            label="Delivers within, km"
            name="deliveryRadiusKm"
            type="number"
            min={0.1}
            max={50}
            step={0.1}
            defaultValue={String(restaurant?.deliveryRadiusKm ?? 5)}
            error={errors.deliveryRadiusKm}
          />
          <FormField
            label="Cooks in, min"
            name="avgPrepMinutes"
            type="number"
            min={1}
            max={180}
            defaultValue={String(restaurant?.avgPrepMinutes ?? 20)}
            error={errors.avgPrepMinutes}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Opens"
            name="opensAt"
            type="time"
            defaultValue={restaurant?.opensAt ?? "09:00"}
            error={errors.opensAt}
          />
          <FormField
            label="Closes"
            name="closesAt"
            type="time"
            defaultValue={restaurant?.closesAt ?? "21:00"}
            error={errors.closesAt}
            hint="The same time in both fields means open 24 hours."
          />
        </div>

        <FormAlert message={saving.message ?? deleting.message} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SubmitButton
            pending={saving.pending}
            pendingLabel="Saving…"
            disabled={spot === null || deleting.pending}
          >
            {restaurant === undefined ? "Add the restaurant" : "Save changes"}
          </SubmitButton>
          {restaurant !== undefined && (
            <DeleteButton
              what={restaurant.name}
              pending={pending}
              onDelete={() =>
                deleting.run(() => deleteRestaurant(restaurant.id))
              }
            />
          )}
        </div>
      </form>

      <Modal
        open={searching}
        title="Where is the restaurant?"
        onClose={() => setSearching(false)}
      >
        <div className="flex flex-col gap-4 px-5 py-6 sm:px-6">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Where is the restaurant?
          </h2>
          <PlaceSearch onPick={pick} />
        </div>
      </Modal>
    </>
  );
}

function shortAddress({ name, address }: Place): string {
  const areas = address.split(", ");
  return `${name}, ${areas.includes("Lviv") ? "Lviv" : areas[0]}`;
}

interface ChipsProps {
  legend: string;
  error?: string;
  children: ReactNode;
}

function Chips({ legend, error, children }: ChipsProps) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
      {error !== undefined && (
        <p className="text-sm font-medium text-accent-strong">{error}</p>
      )}
    </fieldset>
  );
}

interface ChipProps {
  type: "checkbox" | "radio";
  name: string;
  value: string;
  checked?: boolean;
  children: ReactNode;
}

function Chip({ type, name, value, checked, children }: ChipProps) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center rounded-full border border-edge bg-white px-4 text-sm font-semibold hover:border-muted has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
      <input
        type={type}
        name={name}
        value={value}
        defaultChecked={checked}
        className="sr-only"
      />
      {children}
    </label>
  );
}
