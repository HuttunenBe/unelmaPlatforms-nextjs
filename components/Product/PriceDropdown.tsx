"use client";

import { useState, useRef, useEffect } from "react";
import { BiDollar } from "react-icons/bi";
import PriceFilter from "@/components/Product/PriceFilter/PriceFilter";

interface FiltersDropdownProps {
  minPrice: number;
  maxPrice: number;
  sliderMax: number;
  onApplyPrice: (min: number, max: number) => void;
  onClearAll: () => void;
}

export default function PriceDropdown({
  minPrice,
  maxPrice,
  sliderMax,
  onApplyPrice,
}: FiltersDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`
          flex items-center gap-1
          px-2 sm:px-3 py-1
          rounded-md border text-xs sm:text-sm
          transition cursor-pointer whitespace-nowrap
          ${
            open
              ? "bg-[#0E2839] text-white border-[#0E2839]"
              : "bg-white text-[#8E8B8B] border-gray-300 hover:bg-[#0E2839]/10"
          }
        `}
      >
        <BiDollar className="w-3.5 h-3.5" />
        Price Filter
      </button>

      {open && (
        <div
          className="
            absolute
            mt-2
            left-0 sm:right-0
            w-80
            bg-white
            rounded-xl shadow-lg border border-gray-200
            p-4 space-y-4 z-20
          "
        >
          <PriceFilter
            defaultMin={minPrice}
            defaultMax={maxPrice}
            sliderMax={sliderMax}
            onApply={(min, max) => {
              onApplyPrice(min, max);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
