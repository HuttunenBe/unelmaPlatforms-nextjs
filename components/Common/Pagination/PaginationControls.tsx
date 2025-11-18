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
    <div className="flex items-center justify-center gap-6 p-10">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={!hasPrevPage}
        className={`
          px-4 py-2 rounded-md text-sm font-medium border
          transition-all duration-200
          ${
            hasPrevPage
              ? "bg-white text-[#0E2839] border-gray-300 hover:bg-[#0E2839] hover:text-white"
              : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
          }
        `}
      >
        ← Prev
      </button>

      <span className="text-sm text-gray-600 font-medium">
        Page {pagination.page} / {pagination.pageCount}
      </span>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={!hasNextPage}
        className={`
          px-4 py-2 rounded-md text-sm font-medium border
          transition-all duration-200
          ${
            hasNextPage
              ? "bg-white text-[#0E2839] border-gray-300 hover:bg-[#0E2839] hover:text-white"
              : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
          }
        `}
      >
        Next →
      </button>
    </div>
  );
}
