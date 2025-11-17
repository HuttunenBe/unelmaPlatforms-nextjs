"use client";

import { useEffect, useRef, useState } from "react";
import "./PriceFilter.css";

interface PriceFilterProps {
  defaultMin?: number;
  defaultMax?: number;
  sliderMax: number;
  onApply: (min: number, max: number) => void;
  currencySymbol?: string;
}

export default function PriceFilter({
  defaultMin = 0,
  defaultMax,
  sliderMax,
  onApply,
  currencySymbol = "$",
}: PriceFilterProps) {
  const safeSliderMax = sliderMax > 0 ? sliderMax : 1;

  const [minPrice, setMinPrice] = useState(defaultMin ?? 0);
  const [maxPrice, setMaxPrice] = useState(
    defaultMax !== undefined ? defaultMax : safeSliderMax
  );

  const trackRef = useRef<HTMLDivElement | null>(null);
  const minGap = Math.round(safeSliderMax * 0.02);

  const updateTrack = () => {
    if (!trackRef.current) return;

    const minPercent = (minPrice / safeSliderMax) * 100;
    const maxPercent = (maxPrice / safeSliderMax) * 100;

    trackRef.current.style.left = `${minPercent}%`;
    trackRef.current.style.right = `${100 - maxPercent}%`;
  };

  useEffect(() => {
    updateTrack();
  }, [minPrice, maxPrice, safeSliderMax]);

  const handleReset = () => {
    setMinPrice(0);
    setMaxPrice(safeSliderMax);
    onApply(0, safeSliderMax);
  };

  return (
    <div className="
      w-full 
      flex flex-col sm:flex-row
      sm:items-center
      gap-3
    ">
      <div className="flex-1 space-y-2">
        <div className="flex justify-between text-[11px] text-gray-400">
          <span>
            {currencySymbol}
            {minPrice.toLocaleString()}
          </span>
          <span>
            {currencySymbol}
            {maxPrice.toLocaleString()}
          </span>
        </div>

        <div className="relative h-6 w-full">
          <input
            type="range"
            min={0}
            max={safeSliderMax}
            value={minPrice}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (maxPrice - value < minGap) return;
              setMinPrice(value);
            }}
          />

          <input
            type="range"
            min={0}
            max={safeSliderMax}
            value={maxPrice}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (value - minPrice < minGap) return;
              setMaxPrice(value);
            }}
          />

          <div className="relative w-full h-[3px] bg-[#dcdcdc] rounded">
            <div
              ref={trackRef}
              className="absolute h-[3px] bg-[#0E2839] rounded"
            ></div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 self-end sm:self-auto flex-wrap">
        <button
          onClick={handleReset}
          className="
            px-3 py-1 text-xs rounded-md
            text-[#8E8B8B] border border-gray-300
            bg-white
            hover:bg-[#0E2839]/10 hover:text-[#0E2839]
            transition-colors
          "
        >
          Reset
        </button>

        <button
          onClick={() => onApply(minPrice, maxPrice)}
          className="
            px-3 py-1 text-xs rounded-md
            bg-[#0E2839] text-white border border-[#0E2839]
            hover:bg-white hover:text-[#0E2839]
            transition-colors shadow-sm
          "
        >
          Apply
        </button>
      </div>
    </div>
  );
}
