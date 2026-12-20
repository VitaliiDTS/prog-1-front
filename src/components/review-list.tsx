import { Stars } from "@/components/stars";
import { formatDateTime } from "@/lib/format";
import type { Review } from "@/lib/types";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <p className="rounded-[20px] bg-white px-5 py-6 text-muted shadow-flat">
        No reviews yet. Order something and be the first.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {reviews.map((review) => (
        <li
          key={review.id}
          className="flex flex-col gap-1.5 rounded-[20px] bg-white px-5 py-4 shadow-flat"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <strong className="font-semibold">{review.authorName}</strong>
            <Stars rating={review.rating} />
            <span className="text-sm text-muted">
              {formatDateTime(review.createdAt)}
            </span>
          </div>
          {review.text !== "" && <p className="text-pretty">{review.text}</p>}
        </li>
      ))}
    </ul>
  );
}
