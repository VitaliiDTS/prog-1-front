interface StarsProps {
  rating: number;
  size?: number;
}

export function Stars({ rating, size = 15 }: StarsProps) {
  return (
    <span className="inline-flex gap-0.5 align-middle">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} filled={star <= Math.round(rating)} size={size} />
      ))}
    </span>
  );
}

export function Star({
  filled,
  size = 15,
}: {
  filled: boolean;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      className={filled ? "text-accent" : "text-edge"}
    >
      <path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6.1-5.3-2.9-5.3 2.9 1.1-6.1L3.4 9.4l6-.8z" />
    </svg>
  );
}
