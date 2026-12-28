import type { Metadata } from "next";
import Link from "next/link";
import { CartBar } from "@/components/cart-bar";
import { FavoriteHeart } from "@/components/favorite-heart";
import { FoodArt } from "@/components/food-art";
import { FoodPicture } from "@/components/food-picture";
import { MenuComponentCard } from "@/components/menu-component-card";
import { PriceLevel } from "@/components/price-level";
import { ReviewList } from "@/components/review-list";
import { Stars } from "@/components/stars";
import { StorkMessage } from "@/components/stork-message";
import {
  artTint,
  cuisineArt,
  dishArt,
  restaurantArt,
  type FoodArt as Art,
} from "@/lib/artwork";
import { currentAddress } from "@/lib/address";
import { loadRestaurant } from "@/lib/catalog";
import { getFavoriteIds } from "@/lib/favorites";
import { formatDistance, formatPrice } from "@/lib/format";
import { isPhoto } from "@/lib/photos";
import { getRestaurantReviews } from "@/lib/reviews";
import type { Rating, RestaurantDetail } from "@/lib/types";

export async function generateMetadata({
  params,
}: PageProps<"/restaurants/[id]">): Promise<Metadata> {
  const { id } = await params;
  const restaurant = await loadRestaurant(id);
  return { title: restaurant.name, description: restaurant.description };
}

export default async function RestaurantPage({
  params,
}: PageProps<"/restaurants/[id]">) {
  const { id } = await params;
  const restaurant = await loadRestaurant(id);
  const address = await currentAddress();
  const favorites = await getFavoriteIds();
  const reviews = await getRestaurantReviews(id);
  const favorite = favorites === null ? undefined : favorites.includes(id);
  const art = restaurantArt(restaurant.cuisines);
  const [left, right] = sideArt(restaurant, art);
  const menu = restaurant.menu.filter(
    (section) => section.components.length > 0,
  );

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-6 pb-18">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/" className="hover:text-accent-strong">
              Restaurants
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-ink">
            {restaurant.name}
          </li>
        </ol>
      </nav>

      <section className="overflow-hidden rounded-[28px] bg-white shadow-flat">
        {isPhoto(restaurant.photo) ? (
          <div className="relative h-50 sm:h-72">
            <FoodPicture
              photo={restaurant.photo}
              art={art}
              artSize={210}
              sizes="(min-width: 80rem) 76rem, 100vw"
              priority
            />
          </div>
        ) : (
          <div
            className={`flex h-50 items-end justify-center overflow-hidden ${artTint(art)}`}
          >
            <FoodArt art={left} size={150} className="-mb-2 hidden sm:block" />
            <FoodArt art={art} size={210} className="-mb-6" priority />
            <FoodArt
              art={right}
              size={140}
              className="-mb-1.5 hidden sm:block"
            />
          </div>
        )}
        <div className="flex flex-wrap items-start justify-between gap-6 px-6 pt-6 pb-6.5 sm:px-7">
          <div className="flex min-w-0 flex-[1_1_22rem] flex-col gap-2">
            <div className="flex items-start gap-3">
              <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em] text-balance">
                {restaurant.name}
              </h1>
              {favorite !== undefined && (
                <FavoriteHeart
                  restaurantId={restaurant.id}
                  restaurantName={restaurant.name}
                  favorite={favorite}
                  className="mt-0.5 shrink-0"
                />
              )}
            </div>
            <p className="text-[15px] text-muted">
              {restaurant.cuisines.join(" · ")} ·{" "}
              <PriceLevel level={restaurant.priceLevel} /> ·{" "}
              {restaurant.address}
            </p>
            {restaurant.description && (
              <p className="max-w-xl text-[15px] text-pretty">
                {restaurant.description}
              </p>
            )}
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <OpenStatus restaurant={restaurant} />
              <RatingBadge rating={restaurant.rating} />
              <span className="rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold">
                {openingHours(restaurant)}
              </span>
            </div>
          </div>
          <DeliveryFacts restaurant={restaurant} place={address.name} />
        </div>
      </section>

      {menu.length === 0 ? (
        <StorkMessage pose="look" title="This menu is empty for now">
          <p>The restaurant hasn’t added any dishes yet.</p>
        </StorkMessage>
      ) : (
        <>
          {menu.length > 1 && (
            <nav
              aria-label="Menu sections"
              className="sticky top-0 z-10 -mx-1 flex gap-1.5 overflow-x-auto bg-linen px-1 pt-1 pb-2.5 lg:top-[77px]"
            >
              {menu.map((section) => (
                <a
                  key={section.id}
                  href={`#section-${section.id}`}
                  className="flex min-h-10 shrink-0 items-center rounded-full bg-white px-3.5 text-sm font-semibold shadow-[inset_0_0_0_1px_var(--color-edge)] hover:text-accent-strong"
                >
                  {section.name}
                </a>
              ))}
            </nav>
          )}
          {menu.map((section) => (
            <section
              key={section.id}
              id={`section-${section.id}`}
              aria-labelledby={`heading-${section.id}`}
              className="flex scroll-mt-16 flex-col gap-3.5 lg:scroll-mt-36"
            >
              <h2
                id={`heading-${section.id}`}
                className="font-display text-[22px] font-medium tracking-tight"
              >
                {section.name}
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(min(19rem,100%),1fr))] gap-3">
                {section.components.map((component) => (
                  <MenuComponentCard
                    key={component.id}
                    component={component}
                    fallbackArt={art}
                    restaurantId={restaurant.id}
                    restaurantName={restaurant.name}
                  />
                ))}
              </div>
            </section>
          ))}
          <section
            id="reviews"
            aria-labelledby="reviews-heading"
            className="flex scroll-mt-16 flex-col gap-3.5 lg:scroll-mt-36"
          >
            <h2
              id="reviews-heading"
              className="font-display text-[22px] font-medium tracking-tight"
            >
              Reviews
              {reviews.count > 0 && (
                <span className="ml-2 text-base font-normal text-muted">
                  {reviews.average} out of 5 · {reviews.count}
                </span>
              )}
            </h2>
            <ReviewList reviews={reviews.reviews} />
          </section>
          <p className="text-[13px] text-muted">
            Dishes, prices and weights come from the restaurant’s public menus
            and are used for this course project only. The photos show similar
            food, not the dishes of this restaurant.{" "}
            <Link href="/photos" className="underline hover:text-accent-strong">
              Who took them
            </Link>
          </p>
          <CartBar
            restaurantId={restaurant.id}
            minOrder={restaurant.minOrder}
          />
        </>
      )}
    </main>
  );
}

function RatingBadge({ rating }: { rating: Rating }) {
  if (rating.count === 0) {
    return (
      <a
        href="#reviews"
        className="rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold hover:text-accent-strong"
      >
        No reviews yet
      </a>
    );
  }
  return (
    <a
      href="#reviews"
      className="flex items-center gap-1.5 rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold hover:text-accent-strong"
    >
      <Stars rating={rating.average} size={13} />
      {rating.average} · {rating.count}
    </a>
  );
}

function sideArt(restaurant: RestaurantDetail, main: Art): [Art, Art] {
  const candidates = [
    ...restaurant.cuisines.map(cuisineArt),
    ...restaurant.menu.flatMap((section) =>
      section.components.map((component) => dishArt(component.name, main)),
    ),
  ];
  const others = new Set(
    candidates.filter((art): art is Art => art !== undefined && art !== main),
  );
  const [left = main, right = main] = others;
  return [left, right];
}

function openingHours(restaurant: RestaurantDetail): string {
  return restaurant.opensAt === restaurant.closesAt
    ? "Open 24 hours"
    : `Hours ${restaurant.opensAt}–${restaurant.closesAt}`;
}

interface RestaurantProps {
  restaurant: RestaurantDetail;
}

function OpenStatus({ restaurant }: RestaurantProps) {
  if (restaurant.isOpen) {
    return (
      <span className="flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-[13px] font-semibold text-success-strong">
        <span
          aria-hidden="true"
          className="size-1.75 rounded-full bg-success"
        />
        Open now
      </span>
    );
  }
  return (
    <span className="rounded-full bg-blush px-2.5 py-1 text-[13px] font-semibold text-accent-strong">
      {restaurant.acceptingOrders
        ? `Closed · opens at ${restaurant.opensAt}`
        : "Not taking orders right now"}
    </span>
  );
}

interface DeliveryFactsProps extends RestaurantProps {
  place: string;
}

function DeliveryFacts({ restaurant, place }: DeliveryFactsProps) {
  const { delivery } = restaurant;
  const minimum = (
    <Fact
      label="Minimum order"
      value={formatPrice(restaurant.minOrder)}
      note="before delivery"
    />
  );

  if (!delivery) {
    return <dl className="flex flex-wrap gap-x-7 gap-y-3">{minimum}</dl>;
  }

  if (restaurant.isOpen && !delivery.available) {
    return (
      <dl className="flex flex-wrap gap-x-7 gap-y-3">
        <Fact
          label="Delivery"
          value="Out of range"
          note={`${formatDistance(delivery.distanceKm)} from ${place}`}
        />
        {minimum}
      </dl>
    );
  }

  return (
    <dl className="flex flex-wrap gap-x-7 gap-y-3">
      <Fact
        label="Delivery"
        value={`${delivery.etaMinutes} min`}
        note={`to ${place}`}
      />
      <Fact
        label="Delivery fee"
        value={formatPrice(delivery.fee)}
        note={`${formatDistance(delivery.distanceKm)} away`}
      />
      {minimum}
    </dl>
  );
}

interface FactProps {
  label: string;
  value: string;
  note: string;
}

function Fact({ label, value, note }: FactProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-xl font-bold">{value}</dd>
      <dd className="text-[13px] text-muted">{note}</dd>
    </div>
  );
}
