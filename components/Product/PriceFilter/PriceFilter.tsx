'use client';
 
import { useEffect, useRef, useState } from 'react';
 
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
  currencySymbol = '$',
}: PriceFilterProps) {
  const safeSliderMax = sliderMax > 0 ? sliderMax : 1;
 
  const [minPrice, setMinPrice] = useState(defaultMin ?? 0);
  const [maxPrice, setMaxPrice] = useState(
    defaultMax !== undefined ? defaultMax : safeSliderMax,
  );
 
  const trackRef = useRef<HTMLDivElement | null>(null);
  const minGap = Math.round(safeSliderMax * 0.02);
 
  useEffect(() => {
    const timer = setTimeout(() => {
      onApply(minPrice, maxPrice);
    }, 400);
 
    return () => clearTimeout(timer);
  }, [minPrice, maxPrice]);
 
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
 
  return (
    <div className="w-full flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex-1 space-y-3">
        {/* VALUES */}
        <div className="flex justify-between text-xs sm:text-sm text-gray-500">
          <span>
            {currencySymbol}
            {(minPrice / 1000).toLocaleString(undefined, {
              maximumFractionDigits: 2,
            })}
          </span>
          <span>
            {currencySymbol}
            {(maxPrice / 1000).toLocaleString(undefined, {
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
 
        {/* RANGE SLIDER */}
        <div className="relative h-9 w-full">
          {/* MIN RANGE */}
          <input
            type="range"
            min={0}
            max={safeSliderMax}
            value={minPrice}
            onChange={e => {
              const value = Number(e.target.value);
              if (maxPrice - value < minGap) return;
              setMinPrice(value);
            }}
            className="
              absolute w-full z-20 pointer-events-none bg-transparent
              appearance-none
 
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-primary
              [&::-webkit-slider-thumb]:border-2
              [&::-webkit-slider-thumb]:border-primary
              [&::-webkit-slider-thumb]:pointer-events-auto
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-webkit-slider-thumb]:relative
              [&::-webkit-slider-thumb]:z-30
              [&::-webkit-slider-thumb]:-translate-y-2

              [&::-moz-range-thumb]:w-5
              [&::-moz-range-thumb]:h-5
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-primary
              [&::-moz-range-thumb]:border-2
              [&::-moz-range-thumb]:border-primary
              [&::-moz-range-thumb]:cursor-pointer
            "
          />
 
          {/* MAX RANGE */}
          <input
            type="range"
            min={0}
            max={safeSliderMax}
            value={maxPrice}
            onChange={e => {
              const value = Number(e.target.value);
              if (value - minPrice < minGap) return;
              setMaxPrice(value);
            }}
            className="
              absolute w-full z-20 pointer-events-none bg-transparent
              appearance-none
 
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-primary
              [&::-webkit-slider-thumb]:border-2
              [&::-webkit-slider-thumb]:border-primary
              [&::-webkit-slider-thumb]:pointer-events-auto
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-webkit-slider-thumb]:relative
              [&::-webkit-slider-thumb]:z-30
              [&::-webkit-slider-thumb]:-translate-y-2

              [&::-moz-range-thumb]:w-5
              [&::-moz-range-thumb]:h-5
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-primary
              [&::-moz-range-thumb]:border-2
              [&::-moz-range-thumb]:border-primary
              [&::-moz-range-thumb]:cursor-pointer
            "
          />
 
          {/* TRACK LINE */}
          <div className="relative w-full h-[5px] bg-[#dcdcdc] rounded-full">
            <div
              ref={trackRef}
              className="absolute h-[5px] bg-[#0E2839] rounded-full"
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}