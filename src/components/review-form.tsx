"use client";

import { useActionState, useState } from "react";
import { FormAlert } from "@/components/form-alert";
import { Star } from "@/components/stars";
import { SubmitButton } from "@/components/submit-button";
import { leaveReview } from "@/lib/review-actions";
import { emptyReviewState } from "@/lib/review-state";

interface ReviewFormProps {
  orderId: string;
  restaurantName: string;
}

const LABELS = ["Bad", "Poor", "Fine", "Good", "Great"];

export function ReviewForm({ orderId, restaurantName }: ReviewFormProps) {
  const [state, action, pending] = useActionState(
    leaveReview,
    emptyReviewState,
  );
  const [rating, setRating] = useState(0);

  return (
    <form
      action={action}
      className="flex flex-col gap-4 rounded-[20px] bg-white px-5 py-5 shadow-flat sm:px-6"
    >
      <input type="hidden" name="orderId" value={orderId} />
      <input type="hidden" name="rating" value={rating} />
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-xl font-medium tracking-tight">
          How was it?
        </h2>
        <p className="text-[15px] text-muted">
          Tell other people what {restaurantName} was like. You can review this
          order once.
        </p>
      </div>
      <FormAlert message={state.message} />
      <fieldset className="flex flex-col gap-1.5">
        <legend className="text-sm font-semibold">Your rating</legend>
        <div className="flex items-center gap-2">
          <span className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
                aria-pressed={rating === star}
                onClick={() => setRating(star)}
                className="rounded-full p-0.5 hover:brightness-110"
              >
                <Star filled={star <= rating} size={28} />
              </button>
            ))}
          </span>
          {rating > 0 && (
            <span className="text-sm text-muted">{LABELS[rating - 1]}</span>
          )}
        </div>
        {state.errors.rating !== undefined && (
          <p className="text-sm text-accent-strong">{state.errors.rating}</p>
        )}
      </fieldset>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">
          A few words
          <span className="ml-1.5 font-normal text-muted">optional</span>
        </span>
        <textarea
          name="text"
          rows={3}
          maxLength={500}
          placeholder="The borscht was hot and the courier was quick"
          className="rounded-2xl border border-edge bg-white px-4 py-3 text-base"
        />
        {state.errors.text !== undefined && (
          <span className="text-sm text-accent-strong">
            {state.errors.text}
          </span>
        )}
      </label>
      <SubmitButton pending={pending} pendingLabel="Sending…">
        Leave the review
      </SubmitButton>
    </form>
  );
}
