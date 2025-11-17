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
    <div className="w-[400px] border bg-white rounded-xl p-6 my-6 border-gray-200">
      <h2 className="text-lg font-bold">Price Filter</h2>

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

        <div className="relative w-full h-2 bg-gray-200 rounded-md">
          <div
            ref={trackRef}
            className="absolute h-2 bg-linear-to-r from-blue-900 to-blue-400 rounded-md"
          ></div>
        </div>
      </div>

      <div className="flex justify-between mt-3 text-gray-600">
        <span>{currencySymbol}{minPrice.toLocaleString()}</span>
        <span>{currencySymbol}{maxPrice.toLocaleString()}</span>
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onApply(minPrice, maxPrice)}
          className="flex-1 bg-blue-500 text-white py-2 rounded-full transition cursor-pointer"
        >
          Apply
        </button>

        <button
          onClick={handleReset}
          className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-full hover:bg-gray-300 transition cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
