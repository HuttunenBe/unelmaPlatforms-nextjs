'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

import SearchControls from '@/components/Common/SearchControls/SearchControls';
import CategoryButtons from '@/components/Common/CategoryButtons/CategoryButtons';
import ProductList from '@/components/Product/ProductList';
import { ProductCategory, Product } from '@/types/product.types';
import PriceFilter from './PriceFilter/PriceFilter';

interface ProductSearchAndListProps {
  initialProducts: Product[];
  strapiUrl: string;
  categories: ProductCategory[];
  initialSearch?: string;
  initialCategory?: string;
  initialMinPrice?: number;
  initialMaxPrice?: number;
  initialMinRating?: number;
  maxValue: number;
}

export default function ProductSearchAndList({
  initialProducts,
  strapiUrl,
  categories,
  initialSearch = '',
  initialCategory = '',
  initialMinPrice,
  initialMaxPrice,
  initialMinRating = 0,
  maxValue,
}: ProductSearchAndListProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('Products');

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory || null,
  );

  const [minPrice, setMinPrice] = useState(initialMinPrice ?? 0);
  const [maxPrice, setMaxPrice] = useState(
    initialMaxPrice !== undefined ? initialMaxPrice : maxValue,
  );

  const [selectedRating, setSelectedRating] = useState(initialMinRating);

  const base = `/${locale}/products`;

  const updateURL = (
    query?: string,
    category?: string | null,
    min?: number,
    max?: number,
    rating?: number,
  ) => {
    const params = new URLSearchParams();

    if (query) params.set('search', query);
    if (category) params.set('category', category);
    if (min != null) params.set('minPrice', String(min));
    if (max != null) params.set('maxPrice', String(max));
    if (rating && rating > 0) params.set('minRating', String(rating));

    const queryString = params.toString();
    router.push(queryString ? `${base}?${queryString}` : base);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    updateURL(query, selectedCategory, minPrice, maxPrice, selectedRating);
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    updateURL(searchQuery, category, minPrice, maxPrice, selectedRating);
  };

  const handlePriceApply = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
    updateURL(searchQuery, selectedCategory, min, max, selectedRating);
  };

  const handleRatingSelect = (rating: number | null) => {
    const newRating = rating ?? 0;
    setSelectedRating(newRating);
    updateURL(searchQuery, selectedCategory, minPrice, maxPrice, newRating);
  };

  const handleClear = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setMinPrice(0);
    setMaxPrice(maxValue);
    setSelectedRating(0);
    router.push(base);
  };

  return (
    <div className="max-w-450 mx-auto px-6 py-8 sm:py-12">
      <div className="mb-10 p-4 sm:p-5 space-y-5">
        {/* SEARCH AND RATING BLOCK */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <SearchControls
              searchQuery={searchQuery}
              onSearch={handleSearch}
              onClear={handleClear}
              placeholder={t('searchPlaceholder')}
              rating={selectedRating}
              onRatingChange={handleRatingSelect}
              showRating={true}
            />
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="flex flex-col items-center gap-4">
          <CategoryButtons
            title={t('categoryTitle')}
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={handleCategorySelect}
            allLabel={t('allProductsLabel')}
            showTitle={false}
          />

          <div className="w-full max-w-md">
            <PriceFilter
              defaultMin={minPrice}
              defaultMax={maxPrice}
              sliderMax={maxValue}
              onApply={handlePriceApply}
            />
          </div>
        </div>
      </div>

      {initialProducts.length > 0 ? (
        <ProductList
          initialProducts={initialProducts}
          strapiUrl={strapiUrl}
          categories={categories}
          initialCategory={initialCategory}
        />
      ) : (
        <p className="text-center text-color-primary-shade-70 mt-12">
          {t('noProductsForFilters')}
        </p>
      )}
    </div>
  );
}
