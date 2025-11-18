"use client";

import Image from "next/image";
import QuantityControl from "./QuantityControl";
import RemoveItemButton from "./RemoveItemButton";

interface Props {
  item: {
    id: number;
    title: string;
    price: number;
    quantity: number;
    image: string;
  };
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export default function CartItemCard({ item, onIncrease, onDecrease, onRemove }: Props) {
  return (
    <div
      className="
        flex flex-col md:flex-row md:items-center
        gap-5 md:gap-8
        p-5 rounded-2xl bg-white/90 backdrop-blur
        shadow-[0_10px_35px_rgba(0,0,0,0.08)]
        hover:shadow-[0_18px_48px_rgba(0,0,0,0.12)]
        transition-all duration-300
      "
    >
      <div
        className="
          relative 
          w-full h-40 
          xs:h-44
          sm:h-48
          md:w-32 md:h-32 
          bg-gray-50 rounded-xl overflow-hidden 
          border border-[rgba(13,37,53,0.06)]
        "
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-contain p-4"
        />
      </div>

      <div className="flex-1 flex flex-col gap-4 md:gap-3">

        <div
          className="
            flex flex-col 
            xs:flex-row xs:justify-between xs:items-start
            gap-2
          "
        >
          <h2
            className="
              text-base xs:text-lg md:text-xl 
              font-semibold 
              text-(--primary-shade-70)
              leading-snug
              wrap-break-word
              max-w-full
            "
          >
            {item.title}
          </h2>

          <p
            className="
              text-(--primary-shade-70) font-semibold
              text-base md:text-lg
              whitespace-nowrap
              self-start xs:self-auto
            "
          >
            ${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>

        <div
          className="
            flex flex-col sm:flex-row 
            sm:items-center justify-between 
            gap-3 sm:gap-4
          "
        >
          <QuantityControl
            quantity={item.quantity}
            onDecrease={onDecrease}
            onIncrease={onIncrease}
          />

          <div className="flex sm:justify-end">
            <RemoveItemButton onRemove={onRemove} />
          </div>
        </div>
      </div>
    </div>
  );
}
