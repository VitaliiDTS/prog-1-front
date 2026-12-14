import { formatPrice } from "@/lib/format";
import type { ComboPart, MenuComponent } from "@/lib/types";

interface MenuComponentCardProps {
  component: MenuComponent;
}

export function MenuComponentCard({ component }: MenuComponentCardProps) {
  const discounted =
    component.type === "COMBO" && component.price !== component.fullPrice;

  return (
    <article
      className={`flex flex-col gap-2 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800 ${
        component.available ? "" : "opacity-60"
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-medium">{component.name}</h3>
        <p className="shrink-0 text-sm font-semibold">
          {discounted && (
            <del className="mr-2 font-normal text-zinc-600 dark:text-zinc-400">
              <span className="sr-only">Full price </span>
              {formatPrice(component.fullPrice)}
            </del>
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
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Not available right now
        </p>
      )}
    </article>
  );
}

interface ComboContentsProps {
  parts: ComboPart[];
}

function ComboContents({ parts }: ComboContentsProps) {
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
