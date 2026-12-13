import { formatPrice } from "@/lib/format";
import type { ComboPart, MenuComponent } from "@/lib/types";

export function MenuComponentCard({ component }: { component: MenuComponent }) {
  const discounted =
    component.type === "COMBO" && component.price !== component.fullPrice;

  return (
    <article
      className={`flex flex-col gap-2 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800 ${
        component.available ? "" : "opacity-50"
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-medium">{component.name}</h3>
        <p className="shrink-0 text-sm font-semibold">
          {discounted && (
            <span className="mr-2 font-normal text-zinc-400 line-through">
              {formatPrice(component.fullPrice)}
            </span>
          )}
          {formatPrice(component.price)}
        </p>
      </div>
      {component.description && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {component.description}
        </p>
      )}
      {component.type === "COMBO" && <ComboContents parts={component.parts} />}
      {!component.available && (
        <p className="text-sm text-zinc-500">Not available right now</p>
      )}
    </article>
  );
}

function ComboContents({ parts }: { parts: ComboPart[] }) {
  return (
    <ul className="ml-4 list-disc text-sm text-zinc-600 dark:text-zinc-400">
      {parts.map((part) => (
        <li key={part.component.id}>
          {part.quantity} × {part.component.name}
          {part.component.type === "COMBO" && (
            <ComboContents parts={part.component.parts} />
          )}
        </li>
      ))}
    </ul>
  );
}
