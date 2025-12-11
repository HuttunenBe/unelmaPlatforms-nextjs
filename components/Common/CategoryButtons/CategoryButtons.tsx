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
  showTitle?: boolean;
}

export default function CategoryButtons({
  title = 'Browse by Category',
  categories,
  selectedCategory,
  onSelect,
  allLabel = 'All Products',
  showTitle = true,
}: CategoryButtonsProps) {
  return (
    <section className="mb-2">
      {showTitle && (
        <h2 className="text-lg font-medium mb-3 text-white drop-shadow-sm">
          {title}
        </h2>
      )}

      <div className="flex items-center text-sm">
        {/* ALL */}
        <span
          onClick={() => onSelect(null)}
          className={`
  cursor-pointer px-2 pb-0.5 border-b-2
  ${
    selectedCategory === null
      ? 'text-[--primary] border-[--primary]'
      : 'text-[--primary-shade-70] border-transparent hover:text-[--primary-shade-20]'
  }
`}
        >
          {allLabel}
        </span>

        {categories.map(cat => {
          const isActive = selectedCategory === cat.slug;

          return (
            <span key={cat.id} className="flex items-center">
              {/* Separator */}
              <span aria-hidden="true" className="mx-4 h-5 w-px bg-black" />
              {/* REST */}
              <span
                onClick={() => onSelect(cat.slug)}
                className={`
                  cursor-pointer transition px-2 pb-0.5 border-b-2
                  ${
                    isActive
                      ? 'text-[--primary] border-[--primary]'
                      : 'text-[--primary-shade-70] border-transparent hover:text-[--primary-shade-20]'
                  }
                `}
              >
                {cat.name}
              </span>
            </span>
          );
        })}
      </div>
    </section>
  );
}
