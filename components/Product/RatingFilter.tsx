"use client";

interface RatingFilterProps {
  initialRating?: number;
  onSelect: (rating: number | null) => void;
}

export default function RatingFilter({
  initialRating = 0,
  onSelect,
}: RatingFilterProps) {
  const ratings = [4, 3, 2, 1];

  return (
    <div className="bg-white rounded-l p-4 mb-6 border border-gray-200">
      <h2 className="text-lg font-medium text-gray-800 mb-3">Rating Filter</h2>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onSelect(null)}
          className={`px-3 py-1 border rounded-full text-sm transition ${
            initialRating === 0
              ? "bg-blue-500 text-white border-blue-500"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          Show All
        </button>

        {ratings.map((r) => (
          <button
            key={r}
            onClick={() => onSelect(r)}
            className={`px-3 py-1 border rounded-full text-sm transition ${
              initialRating === r
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            Up to {r} ⭐️
          </button>
        ))}
      </div>
    </div>
  );
}
