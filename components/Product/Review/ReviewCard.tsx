"use client";

import { Review } from "@/types/review.types";
import { StarIcon, CheckBadgeIcon } from "@heroicons/react/24/solid";

export default function ReviewCard({ review }: { review: Review }) {
  console.log(review)
  const username =
    review.user?.username ||
    (review.user?.email
      ? review.user.email.split("@")[0]
      : "Anonymous User");

  return (
    <div
      className="
        w-full p-5 
        rounded-2xl 
        bg-white/70 
        backdrop-blur 
        shadow-[0_8px_30px_rgba(0,0,0,0.06)]
        border border-white-shade-30
        flex flex-col gap-4
        transition hover:shadow-lg
      "
    >
      <div className="flex items-center gap-2">
        <p className="font-semibold text-primary-shade-70 text-sm">
          {username}
        </p>

        <div className="flex items-center gap-1">
          <CheckBadgeIcon className="w-4 h-4 text-primary" />
          <span className="text-xs text-primary-shade-20">
            Verified Buyer
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, idx) => (
          <StarIcon
            key={idx}
            className={`w-5 h-5 ${
              idx < review.rating
                ? "text-yellow-400"
                : "text-primary-shade-20/30"
            }`}
          />
        ))}
      </div>

      {review.title && (
        <h4 className="text-lg font-semibold text-primary-shade-70">
          {review.title}
        </h4>
      )}

      <p className="text-primary-shade-70/90 leading-relaxed">
        {review.review}
      </p>

      <p className="text-xs text-primary-shade-20/70">
        {new Date(review.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
    </div>
  );
}
