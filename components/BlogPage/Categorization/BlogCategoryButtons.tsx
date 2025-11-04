'use client';

interface BlogCategory {
  id: number;
  name: string;
  slug: string;
}

interface BlogCategoryButtonsProps {
  categories: BlogCategory[];
  selectedCategory: string | null;
  setType: (category: string | null) => void;
}

export default function BlogCategoryButtons({
  categories,
  selectedCategory,
  setType,
}: BlogCategoryButtonsProps) {
  return (
    <section className="mb-4">
      <h2 className="text-lg font-medium mb-2 text-gray-800">
        Browse Blogs by Category
      </h2>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setType(cat.slug)}
            className={`px-3 py-1 border transition-colors cursor-pointer ${
              selectedCategory === cat.slug
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {cat.name}
          </button>
        ))}

        <button
          onClick={() => setType(null)}
          className={`px-3 py-1 border transition-colors cursor-pointer ${
            selectedCategory === null
              ? "bg-blue-500 text-white border-blue-500"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          Show All
        </button>
      </div>
    </section>
  );
}
