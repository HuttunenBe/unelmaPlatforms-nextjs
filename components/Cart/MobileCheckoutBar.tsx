"use client";

import {useTranslations} from "next-intl";

interface Props {
  total: number;
}

export default function MobileCheckoutBar({total}: Props) {
  const t = useTranslations("Cart");

  return (
    <div
      className="
        fixed inset-x-0 
        bottom-23
        z-40
        md:hidden 
        px-4
      "
    >
      <div
        className="
          max-w-7xl mx-auto
          bg-white/95 backdrop-blur-xl
          border border-[rgba(13,37,53,0.08)]
          shadow-[0_-10px_30px_rgba(0,0,0,0.14)]
          rounded-2xl
          px-4 py-3.5
          flex items-center justify-between gap-4
        "
      >
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.16em] text-primary-shade-20">
            {t("mobileTotalLabel")}
          </span>
          <span className="text-lg font-semibold text-primary-shade-70">
            €{total.toFixed(2)}
          </span>
        </div>

        <button
          className="
            flex-1 ml-2 py-2.5 
            rounded-xl 
            bg-primary hover:bg-primary-shade-20
            text-white font-semibold text-sm
            transition-transform duration-150
            hover:scale-[1.02] active:scale-[0.97]
            shadow-[0_12px_32px_rgba(42,125,177,0.25)]
          "
        >
          {t("mobileCheckoutCta")}
        </button>
      </div>
    </div>
  );
}
