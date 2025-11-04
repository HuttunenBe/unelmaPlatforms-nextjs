"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface PaginationControlsProps {
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export default function PaginationControls({ pagination }: PaginationControlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = pagination.page;
  const hasNextPage = currentPage < pagination.pageCount;
  const hasPrevPage = currentPage > 1;

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage.toString());
    router.push(`?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex items-center justify-between gap-4 m-8">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={!hasPrevPage}
        className={`px-4 py-2 rounded-md border text-sm transition-colors duration-200 ${
          hasPrevPage
            ? "bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300"
            : "bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed"
        }`}
      >
        ← Previous
      </button>

      <span className="text-sm text-gray-600">
        Page {pagination.page} of {pagination.pageCount}
      </span>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={!hasNextPage}
        className={`px-4 py-2 rounded-md border text-sm transition-colors duration-200 ${
          hasNextPage
            ? "bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300"
            : "bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed"
        }`}
      >
        Next →
      </button>
    </div>
  );
}

