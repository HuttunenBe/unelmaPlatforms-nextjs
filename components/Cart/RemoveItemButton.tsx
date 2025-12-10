"use client";

import {TrashIcon} from "@heroicons/react/24/outline";
import {useTranslations} from "next-intl";

interface Props {
  onRemove: () => void;
}

export default function RemoveItemButton({onRemove}: Props) {
  const t = useTranslations("Cart");

  return (
    <button
      onClick={onRemove}
      className="
        inline-flex items-center gap-1.5
        text-xs sm:text-sm
        text-(--primary-shade-20)
        px-3 py-2
        rounded-lg
        hover:bg-red-50 
        hover:text-red-600
        active:scale-[0.96]
        transition-all duration-200
        select-none
        cursor-pointer
      "
    >
      <TrashIcon className="w-4 h-4 sm:w-4 sm:h-4" />
      <span>{t("removeItem")}</span>
    </button>
  );
}
