export const PRICE_LEVELS = [1, 2, 3];

const PRICE_LEVEL_NAMES = ["Budget", "Mid-range", "Premium"];

function hryvniaFormat(fractionDigits: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "UAH",
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

const wholeHryvnias = hryvniaFormat(0);
const hryvniasWithKopecks = hryvniaFormat(2);

export function formatPrice(amount: string): string {
  const value = Number(amount);
  const format = Number.isInteger(value) ? wholeHryvnias : hryvniasWithKopecks;
  return format.format(value);
}

export function formatPriceLevel(level: number): string {
  return "₴".repeat(level);
}

export function priceLevelName(level: number): string {
  return PRICE_LEVEL_NAMES[level - 1] ?? `Price level ${level}`;
}

export function formatDistance(km: number): string {
  return `${km.toFixed(1)} km`;
}

export function formatWeight(grams: number): string {
  return `${grams} g`;
}

const SERVICE_TIME_ZONE = "Europe/Kyiv";

const clockTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: SERVICE_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
});

export function formatTime(iso: string): string {
  return clockTime.format(new Date(iso));
}

const calendarDay = new Intl.DateTimeFormat("en-GB", {
  timeZone: SERVICE_TIME_ZONE,
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function formatDate(iso: string): string {
  return calendarDay.format(new Date(iso));
}

const dayAndTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: SERVICE_TIME_ZONE,
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatDateTime(iso: string): string {
  return dayAndTime.format(new Date(iso));
}
