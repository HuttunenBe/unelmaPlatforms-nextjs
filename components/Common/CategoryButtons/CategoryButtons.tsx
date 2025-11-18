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

      <div className="flex flex-wrap items-center gap-3 text-sm">
      <span
          onClick={() => onSelect(null)}
          className={`
            cursor-pointer transition 
            ${
              selectedCategory === null
                ? "font-semibold text-(--primary)"
                : "text-(--primary-shade-70) hover:text-(--primary-shade-20)"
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
                  ? "font-semibold text-(--primary)"
                  : "text-(--primary-shade-70) hover:text-(--primary-shade-20)"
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
