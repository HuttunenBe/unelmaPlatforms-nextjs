"use client";

interface PriceLineProps {
  label: string;
  value: string;
}

export default function PriceLine({ label, value }: PriceLineProps) {
  return (
    <div
      className="
        flex items-center justify-between 
        text-sm sm:text-base
        gap-2
      "
    >
      <span
        className="
          text-(--primary-shade-20)
          truncate
        "
      >
        {label}
      </span>

      <span
        className="
          text-(--primary-shade-70) 
          font-semibold 
          whitespace-nowrap
        "
      >
        {value}
      </span>
    </div>
  );
}
