"use client";

import {useTranslations} from "next-intl";

export default function CouponForm() {
  const t = useTranslations("Cart");

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <label className="text-sm font-medium text-(--primary-shade-70)">
        {t("couponLabel")}
      </label>

      <div
        className="
          flex flex-col xs:flex-row 
          gap-3
        "
      >
        <input
          type="text"
          placeholder={t("couponPlaceholder")}
          className="
            flex-1
            px-4 py-2.5
            rounded-xl
            bg-gray-50
            border border-[rgba(13,37,53,0.06)]
            text-sm text-primary-shade-70
            placeholder-primary-shade-20/70
            focus:outline-none focus:ring-2 focus:ring-primary
            transition
          "
        />

        <button
          className="
            w-full xs:w-auto
            px-5 py-2.5
            rounded-xl 
            text-white font-semibold text-sm
            bg-primary hover:bg-primary-shade-20
            transition-transform duration-200
            hover:scale-[1.02]
            active:scale-[0.97]
            whitespace-nowrap
            cursor-pointer
          "
        >
          {t("couponApply")}
        </button>
      </div>

      <p className="text-xs text-primary-shade-20 leading-relaxed">
        {t("couponHint")}
      </p>
    </div>
  );
}
