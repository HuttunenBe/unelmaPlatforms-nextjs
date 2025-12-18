'use client';

import { Review } from '@/types/review.types';
import { StarIcon, CheckBadgeIcon } from '@heroicons/react/24/solid';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';

export default function ReviewCard({ review }: { review: Review }) {
  const t = useTranslations('ProductReview');
  const locale = useLocale();

  console.log(review)

  const user = review.users_permissions_user;

  const username =
    user?.username ||
    (user?.email ? user.email.split('@')[0] : t('anonymousUser'));

  const formattedDate = new Date(review.date).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      className="
        w-full p-5 my-5
        rounded-lg 
        bg-white/70 
        backdrop-blur 
        shadow-[0_8px_30px_rgba(0,0,0,0.06)]
        border border-white-shade-30
        flex flex-col gap-4
        transition hover:shadow-lg
      "
    >
      <div className="flex items-center gap-3">
        {/* <Avatar name={username} /> */}

        <div className="shrink-0">
                  {(review.users_permissions_user.avatar?.url && !review.users_permissions_user.avatar?.url.startsWith('/')) ? (
                    <Image
                      width={10}
                      height={10}
                      src={review.users_permissions_user.avatar?.url}
                      alt={review.users_permissions_user.avatar?.url ?? t('avatarAlt')}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary-shade-20 flex items-center justify-center text-sm font-medium text-white">
                      {username?.[0]?.toUpperCase() ?? 'A'}
                    </div>
                  )}
                </div>

        <div className="flex flex-col">
          <p className="font-semibold text-primary-shade-70 text-sm">
            {username}
          </p>

          <div className="flex items-center gap-1">
            <CheckBadgeIcon className="w-4 h-4 text-primary" />
            <span className="text-xs text-white-shade-60">
              {t('verifiedBuyer')}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 mt-2">
        {Array.from({ length: 5 }).map((_, idx) => (
          <StarIcon
            key={idx}
            className={`w-5 h-5 ${
              idx < review.rating
                ? 'text-white-shade-80'
                : 'text-primary-shade-20/30'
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

      <p className="text-xs text-black">{formattedDate}</p>
    </div>
  );
}
