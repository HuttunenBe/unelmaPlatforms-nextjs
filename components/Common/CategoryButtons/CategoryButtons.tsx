'use client';

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface CategoryButtonsProps {
  title?: string;
  categories: Category[];
  selectedCategory: string | null;
  onSelect: (category: string | null) => void;
  allLabel?: string;
}

export default function CategoryButtons({
  title = "Browse by Category",
  categories,
  selectedCategory,
  onSelect,
  allLabel = "Show All",
}: CategoryButtonsProps) {
  return (
    <section className="mb-4">
      <h2 className="text-lg font-medium mb-2 text-gray-800">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.slug)}
            className={`px-3 py-1 border transition-colors cursor-pointer rounded-full ${
              selectedCategory === cat.slug
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {cat.name}
          </button>
        ))}

        <button
          onClick={() => onSelect(null)}
          className={`px-3 py-1 border transition-colors cursor-pointer rounded-full ${
            selectedCategory === null
              ? "bg-blue-500 text-white border-blue-500"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {allLabel}
        </button>
      </div>
    </section>
  );
}
