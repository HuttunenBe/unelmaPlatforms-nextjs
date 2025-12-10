"use client";

import {useTranslations} from "next-intl";
import CartItemCard from "./CartItemCard";

interface Props {
  items: {
    id: string;
    title: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  subtotal: number;
}

export default function CartItemsSection({
  items,
  onIncrease,
  onDecrease,
  onRemove,
  subtotal,
}: Props) {
  const t = useTranslations("Cart");

  const itemCount = items.length;
  const subtotalFormatted = `€${subtotal.toFixed(2)}`;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-2 sm:gap-3">
        <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.18em] text-primary-shade-20 opacity-80">
          {t("bagLabel")}
        </p>

        <h1
          className="
          text-3xl sm:text-4xl font-bold 
          text-primary-shade-70 leading-tight
        "
        >
          {t("title")}
        </h1>

        <p className="text-sm text-primary-shade-20 opacity-90">
          {t("summary", {
            count: itemCount,
            amount: subtotalFormatted,
          })}
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {items.map((item) => (
          <CartItemCard
            key={item.id}
            item={item}
            onIncrease={() => onIncrease(item.id)}
            onDecrease={() => onDecrease(item.id)}
            onRemove={() => onRemove(item.id)}
          />
        ))}
      </div>
    </div>
  );
}
