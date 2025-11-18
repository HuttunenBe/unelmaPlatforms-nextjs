"use client";

interface Props {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
}

export default function QuantityControl({ quantity, onDecrease, onIncrease }: Props) {
  return (
    <div
      className="
        inline-flex items-center 
        gap-2
        rounded-full 
        bg-gray-50/70
        border border-[rgba(13,37,53,0.08)]
        px-2.5 py-1.5
        shadow-inner
        select-none
      "
    >
      <button
        onClick={onDecrease}
        className="
          w-7 h-7 
          flex items-center justify-center
          rounded-full
          text-base sm:text-sm 
          font-semibold
          text-(--primary-shade-70)
          hover:bg-(--primary)/10
          active:scale-95
          transition-all duration-150
        "
      >
        –
      </button>

      <span
        className="
          min-w-8
          text-center
          text-sm sm:text-base 
          font-medium
          text-(--primary-shade-70)
        "
      >
        {quantity}
      </span>

      <button
        onClick={onIncrease}
        className="
          w-7 h-7 
          flex items-center justify-center
          rounded-full
          text-base sm:text-sm 
          font-semibold
          text-(--primary-shade-70)
          hover:bg-(--primary)/10
          active:scale-95
          transition-all duration-150
        "
      >
        +
      </button>
    </div>
  );
}
