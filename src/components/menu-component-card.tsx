import { FoodArt } from "@/components/food-art";
import { artTint, dishArt, type FoodArt as Art } from "@/lib/artwork";
import { formatPrice, formatWeight } from "@/lib/format";
import type { MenuComponent } from "@/lib/types";

interface MenuComponentCardProps {
  component: MenuComponent;
  fallbackArt: Art;
}

export function MenuComponentCard({
  component,
  fallbackArt,
}: MenuComponentCardProps) {
  const art = dishArt(component.name, fallbackArt);
  const discounted =
    component.type === "COMBO" && component.price !== component.fullPrice;

  return (
    <article
      className={`flex gap-3.5 rounded-[18px] bg-white p-3.5 shadow-flat ${
        component.available ? "" : "opacity-60"
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h3 className="leading-snug font-semibold">{component.name}</h3>
        {component.description && (
          <p className="line-clamp-3 text-[13px] leading-snug text-muted">
            {component.description}
          </p>
        )}
        {component.type === "COMBO" && (
          <ul className="text-[13px] leading-snug text-muted">
            {component.parts.map((part) => (
              <li key={part.component.id}>
                {part.quantity} × {part.component.name}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-auto pt-1 text-sm">
          <strong
            className={`font-bold ${discounted ? "text-accent-strong" : ""}`}
          >
            {formatPrice(component.price)}
          </strong>
          {discounted && (
            <del className="ml-1.5 text-muted">
              <span className="sr-only">Full price </span>
              {formatPrice(component.fullPrice)}
            </del>
          )}
          {component.weightGrams !== null && (
            <span className="text-muted">
              {" "}
              · {formatWeight(component.weightGrams)}
            </span>
          )}
        </p>
        {!component.available && (
          <p className="text-[13px] font-semibold text-muted">
            Not available right now
          </p>
        )}
      </div>
      <div
        className={`relative flex size-26 flex-none items-center justify-center rounded-2xl ${artTint(art)}`}
      >
        <FoodArt art={art} size={84} />
        {component.type === "COMBO" && component.discountPercent > 0 && (
          <span className="absolute top-2 left-2 rounded-lg bg-accent px-2 py-0.5 text-xs font-bold text-white">
            −{component.discountPercent}%
          </span>
        )}
      </div>
    </article>
  );
}
