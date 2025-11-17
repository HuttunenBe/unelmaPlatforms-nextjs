"use client";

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
  showTitle?: boolean;
}

export default function CategoryButtons({
  title = "Browse by Category",
  categories,
  selectedCategory,
  onSelect,
  allLabel = "All Products",
  showTitle = true,
}: CategoryButtonsProps) {
  return (
    <section className="mb-2">
      {showTitle && (
        <h2 className="text-lg font-medium mb-3 text-white drop-shadow-sm">
          {title}
        </h2>
      )}

      <div className="flex flex-wrap items-center gap-3 text-sm justify-between">
        <span
          onClick={() => onSelect(null)}
          className={`
            cursor-pointer transition 
            ${
              selectedCategory === null
                ? "text-white font-semibold"
                : "text-gray-300 hover:text-white"
            }
          `}
        >
          {allLabel}
        </span>

        {categories.map((cat) => {
          const isActive = selectedCategory === cat.slug;
          return (
            <span
              key={cat.id}
              onClick={() => onSelect(cat.slug)}
              className={`
                cursor-pointer transition 
                ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-gray-300 hover:text-white"
                }
              `}
            >
              {cat.name}
            </span>
          );
        })}
      </div>
    </section>
  );
}
