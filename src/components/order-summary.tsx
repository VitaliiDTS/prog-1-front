import { formatPrice } from "@/lib/format";

interface SummaryRow {
  label: string;
  value: string;
  note?: string;
}

interface OrderSummaryProps {
  rows: SummaryRow[];
  total: string;
}

export function OrderSummary({ rows, total }: OrderSummaryProps) {
  return (
    <dl className="flex flex-col gap-2 text-[15px]">
      {rows.map((row) => (
        <div key={row.label} className="flex justify-between gap-4">
          <dt className="text-muted">
            {row.label}
            {row.note !== undefined && (
              <span className="text-muted"> · {row.note}</span>
            )}
          </dt>
          <dd className="tabular-nums">{formatPrice(row.value)}</dd>
        </div>
      ))}
      <div className="flex justify-between gap-4 border-t border-line pt-2.5 text-[17px] font-bold">
        <dt>Total</dt>
        <dd className="tabular-nums">{formatPrice(total)}</dd>
      </div>
    </dl>
  );
}
