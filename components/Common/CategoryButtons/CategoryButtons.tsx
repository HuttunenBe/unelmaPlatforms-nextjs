'use client';

import { useTranslations } from 'next-intl';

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
  title,
  categories,
  selectedCategory,
  onSelect,
  allLabel,
  showTitle = true,
}: CategoryButtonsProps) {
  const t = useTranslations('CategoryButtons');

  const resolvedTitle = title ?? t('title');
  const resolvedAllLabel = allLabel ?? t('allLabel');

  return (
    <section className="mb-2">
      {showTitle && (
        <h2 className="text-lg font-medium mb-3 text-white drop-shadow-sm">
          {resolvedTitle}
        </h2>
      )}

      <div className="flex flex-col items-center text-center gap-2 text-sm md:flex-row md:items-center md:text-left md:gap-0">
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
          {resolvedAllLabel}
        </span>

        {categories.map(cat => {
          const isActive = selectedCategory === cat.slug;

          return (
            <span key={cat.id} className="flex items-center">
              {/* Separator */}
              <span
                aria-hidden="true"
                className="hidden md:inline-block mx-4 h-5 w-px bg-black"
              />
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
