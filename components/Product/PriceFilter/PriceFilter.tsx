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
    <div
      className="
        w-full 
        border bg-white rounded-xl 
        p-4 sm:p-6 my-6 
        border-gray-200
      "
    >
      <h2 className="text-base sm:text-lg font-bold text-[#0E2839]">
        Price Filter
      </h2>

      <div className="relative mt-4 h-10">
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

        <div className="relative w-full h-2 bg-[#E5E5E5] rounded-md">
          <div
            ref={trackRef}
            className="absolute h-2 bg-[#0E2839] rounded-md"
          ></div>
        </div>
      </div>

      <div className="flex justify-between mt-3 text-[#8E8B8B] font-medium text-sm sm:text-base">
        <span>
          {currencySymbol}
          {minPrice.toLocaleString()}
        </span>
        <span>
          {currencySymbol}
          {maxPrice.toLocaleString()}
        </span>
      </div>

      <div className="flex gap-3 mt-5 flex-col sm:flex-row">
        <button
          onClick={() => onApply(minPrice, maxPrice)}
          className="
            flex-1 bg-[#0E2839] text-white py-2 rounded-lg
            hover:bg-[#0B1F2C] transition font-medium
          "
        >
          Apply
        </button>

        <button
          onClick={handleReset}
          className="
            flex-1 bg-[#F2F2F2] text-[#0E2839] py-2 rounded-lg 
            hover:bg-[#E6E6E6] transition font-medium
          "
        >
          Reset
        </button>
      </div>
    </div>
  );
}
