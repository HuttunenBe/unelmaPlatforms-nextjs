"use client";

import { useState } from "react";

interface PriceFilterProps {
  initialMin?: number;
  initialMax?: number;
  onApply: (min: number, max: number) => void;
  currencySymbol?: string;
}

export default function PriceFilter({
  initialMin = 0,
  initialMax = 50000,
  onApply,
  currencySymbol = "$",
}: PriceFilterProps) {
  const [minPrice, setMinPrice] = useState(initialMin);
  const [maxPrice, setMaxPrice] = useState(initialMax);

  const handleApply = () => onApply(minPrice, maxPrice);

  return (
    <div className="bg-white p-5 mb-6 border border-gray-200">
     Filter by price is coming soon! 🦭
    </div>
  );
}
