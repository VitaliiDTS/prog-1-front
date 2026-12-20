import Image from "next/image";
import Link from "next/link";
import { CuisineTiles } from "@/components/cuisine-tiles";
import { FilterChips } from "@/components/filter-chips";
import { FoodArt } from "@/components/food-art";
import { RestaurantCard } from "@/components/restaurant-card";
import { StorkMessage } from "@/components/stork-message";
import type { FoodArt as Art } from "@/lib/artwork";
import {
  getCuisines,
  getRestaurants,
  hasFilters,
  type RestaurantFilters,
} from "@/lib/catalog";
import { currentAddress } from "@/lib/address";
import { getFavoriteIds } from "@/lib/favorites";
import { formatPrice } from "@/lib/format";
import {
  firstValue,
  maxEta,
  priceLevel,
  searchText,
  sortOrder,
} from "@/lib/search-params";
import type { RestaurantSummary } from "@/lib/types";

const GRID =
  "grid grid-cols-[repeat(auto-fill,minmax(min(15.5rem,100%),1fr))] gap-5";

const COLLECTIONS: {
  title: string;
  text: string;
  cuisine: string;
  art: Art;
  tint: string;
}[] = [
  {
    title: "Ukrainian classics",
    text: "Borscht, nalysnyky and ribs over the fire",
    cuisine: "ukrainian",
    art: "borscht",
    tint: "bg-blush",
  },
  {
    title: "Light and healthy",
    text: "Bowls and Tom Yum soups",
    cuisine: "healthy",
    art: "bowl",
    tint: "bg-mint",
  },
  {
    title: "Something sweet",
    text: "Cakes, éclairs and handmade chocolate",
    cuisine: "desserts",
    art: "cake",
    tint: "bg-mist",
  },
];

async function loadCatalog(filters: RestaurantFilters) {
  try {
    const [cuisines, restaurants] = await Promise.all([
      getCuisines(),
      getRestaurants(filters),
    ]);
    return { cuisines, restaurants };
  } catch {
    return null;
  }
}

export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const filters: RestaurantFilters = {
    cuisine: firstValue(params.cuisine),
    priceLevel: priceLevel(params.priceLevel),
    q: searchText(params.q),
    maxEta: maxEta(params.maxEta),
    sort: sortOrder(params.sort),
  };
  const catalog = await loadCatalog(filters);
  const address = await currentAddress();
  const favorites = await getFavoriteIds();
  const filtering = hasFilters(filters);

  return (
    <main className="page-container flex flex-1 flex-col gap-11 pt-7 pb-18">
      {catalog ? (
        <>
          {!filtering && (
            <Hero restaurants={catalog.restaurants} place={address.name} />
          )}
          <CuisineTiles cuisines={catalog.cuisines} filters={filters} />
          {!filtering && <Collections />}
          <Results
            restaurants={catalog.restaurants}
            filters={filters}
            favorites={favorites}
          />
        </>
      ) : (
        <StorkMessage
          pose="sleep"
          title="We can’t reach the restaurants right now"
          alert
        >
          <p>Check that the API is running, then refresh the page.</p>
        </StorkMessage>
      )}
    </main>
  );
}

interface HeroProps {
  restaurants: RestaurantSummary[];
  place: string;
}

function Hero({ restaurants, place }: HeroProps) {
  const deliveries = restaurants.flatMap((restaurant) =>
    restaurant.isOpen && restaurant.delivery?.available
      ? [restaurant.delivery]
      : [],
  );
  const fastest = Math.min(...deliveries.map((d) => d.etaMinutes));
  const cheapest = Math.min(...deliveries.map((d) => Number(d.fee)));

  return (
    <section className="flex flex-wrap items-center gap-x-8 gap-y-6 overflow-hidden rounded-[28px] bg-ink px-6 py-10 text-white sm:px-12 sm:py-11">
      <div className="flex min-w-0 flex-[1_1_27rem] flex-col gap-4.5">
        <p className="flex items-center gap-2 self-start rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-semibold">
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${
              deliveries.length > 0 ? "bg-[#7ed6a0]" : "bg-edge"
            }`}
          />
          {deliveries.length === 1
            ? "1 place delivers here now"
            : `${deliveries.length} places deliver here now`}
        </p>
        <h1 className="font-display text-[clamp(2rem,5vw,2.9rem)] leading-[1.06] font-bold tracking-[-0.035em] text-balance">
          Lviv’s kitchens, flown to your door
        </h1>
        <p className="max-w-[30rem] text-[17px] leading-normal text-[#c9d0df]">
          {deliveries.length > 0
            ? `The fastest order reaches ${place} in about ${fastest} minutes, with delivery from ${formatPrice(String(cheapest))}.`
            : "Every kitchen is closed right now. Browse the menus and come back when they open."}
        </p>
        {deliveries.length > 0 && (
          <a
            href="#open-now"
            className="flex min-h-12 items-center self-start rounded-2xl bg-accent px-5.5 text-[15px] font-semibold text-white hover:brightness-110"
          >
            See what’s open
          </a>
        )}
      </div>
      <Image
        src="/brand/stork-fly.svg"
        alt=""
        width={420}
        height={240}
        priority
        className="h-auto w-full max-w-60 flex-[0_1_27.5rem] sm:max-w-[27.5rem]"
      />
    </section>
  );
}

function Collections() {
  return (
    <section
      aria-labelledby="collections-heading"
      className="flex flex-col gap-4"
    >
      <h2
        id="collections-heading"
        className="font-display text-[22px] font-medium tracking-tight"
      >
        Collections
      </h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(20rem,100%),1fr))] gap-4">
        {COLLECTIONS.map((collection) => (
          <li key={collection.cuisine}>
            <Link
              href={`/?cuisine=${collection.cuisine}`}
              className={`relative flex min-h-38 flex-col gap-1.5 overflow-hidden rounded-[22px] px-6 py-5.5 ${collection.tint}`}
            >
              <strong className="font-display text-[19px] font-medium tracking-tight">
                {collection.title}
              </strong>
              <span className="max-w-44 text-sm text-[#4a5368]">
                {collection.text}
              </span>
              <FoodArt
                art={collection.art}
                size={130}
                className="absolute right-2 -bottom-1.5"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

interface ResultsProps {
  restaurants: RestaurantSummary[];
  filters: RestaurantFilters;
  favorites: string[] | null;
}

function Results({ restaurants, filters, favorites }: ResultsProps) {
  const liked = (id: string) =>
    favorites === null ? undefined : favorites.includes(id);
  const open = restaurants.filter((restaurant) => restaurant.isOpen);
  const later = restaurants.filter((restaurant) => !restaurant.isOpen);

  return (
    <>
      <section
        id="open-now"
        aria-labelledby="open-heading"
        className="flex scroll-mt-28 flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h2
              id="open-heading"
              className="font-display text-[22px] font-medium tracking-tight"
            >
              Open now · {open.length}
            </h2>
            {hasFilters(filters) && (
              <p className="text-sm text-muted">
                {filters.q ? `Results for “${filters.q}”` : "Filtered list"} ·{" "}
                <Link href="/" className="font-semibold text-accent-strong">
                  Clear all
                </Link>
              </p>
            )}
          </div>
          <FilterChips filters={filters} />
        </div>
        {restaurants.length === 0 ? (
          <StorkMessage
            pose="look"
            title={
              filters.q
                ? `No restaurants match “${filters.q}”`
                : "Nothing matches these filters"
            }
          >
            <p>
              {filters.q
                ? "Check the spelling or search for another name."
                : "Try another cuisine or price level, or clear the filters."}
            </p>
          </StorkMessage>
        ) : open.length > 0 ? (
          <ul className={GRID}>
            {open.map((restaurant) => (
              <li key={restaurant.id}>
                <RestaurantCard
                  restaurant={restaurant}
                  favorite={liked(restaurant.id)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">None of these places is open right now.</p>
        )}
      </section>

      {later.length > 0 && (
        <section
          aria-labelledby="later-heading"
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-3.5">
            <Image src="/brand/stork-sleep.svg" alt="" width={64} height={64} />
            <div className="flex flex-col gap-0.5">
              <h2
                id="later-heading"
                className="font-display text-[22px] font-medium tracking-tight"
              >
                Opening later · {later.length}
              </h2>
              <p className="text-sm text-muted">
                You can browse their menus before they open.
              </p>
            </div>
          </div>
          <ul className={GRID}>
            {later.map((restaurant) => (
              <li key={restaurant.id}>
                <RestaurantCard
                  restaurant={restaurant}
                  favorite={liked(restaurant.id)}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
