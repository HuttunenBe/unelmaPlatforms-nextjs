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
}

export default function CategoryButtons({
  title = "Browse by Category",
  categories,
  selectedCategory,
  onSelect,
  allLabel = "Show All",
}: CategoryButtonsProps) {
  const baseClasses =
    "px-4 py-[6px] rounded-lg border text-sm font-medium transition-colors cursor-pointer";

  return (
    <section className="mb-4">
      <h2 className="text-lg font-medium mb-3 text-white">{title}</h2>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.slug;
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.slug)}
              className={
                isSelected
                  ? `${baseClasses} bg-[#0E2839] text-white border-[#0E2839]`
                  : `${baseClasses} bg-white text-[#8E8B8B] border-gray-300 hover:bg-[#0E2839]/10`
              }
            >
              {cat.name}
            </button>
          );
        })}

        <button
          onClick={() => onSelect(null)}
          className={
            selectedCategory === null
              ? `${baseClasses} bg-[#0E2839] text-white border-[#0E2839]`
              : `${baseClasses} bg-white text-[#8E8B8B] border-gray-300 hover:bg-[#0E2839]/10`
          }
        >
          {allLabel}
        </button>
      </div>
    </section>
  );
}
