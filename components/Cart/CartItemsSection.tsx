"use client";

import CartItemCard from "./CartItemCard";

interface Props {
  items: {
    id: number;
    title: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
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
  return (
    <div className="flex flex-col gap-10">

      <div className="flex flex-col gap-2 sm:gap-3">
        <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.18em] text-(--primary-shade-20) opacity-80">
          Your bag
        </p>

        <h1 className="
          text-3xl sm:text-4xl font-bold 
          text-(--primary-shade-70) leading-tight
        ">
          Shopping Cart
        </h1>

        <p className="text-sm text-(--primary-shade-20) opacity-90">
          {items.length} item{items.length > 1 ? "s" : ""} • Subtotal{" "}
          <span className="font-semibold text-(--primary-shade-70)">
            ${subtotal.toFixed(2)}
          </span>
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
