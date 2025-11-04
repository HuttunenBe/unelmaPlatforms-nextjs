"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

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
    <div style={styles.container}>
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={!hasPrevPage}
        style={{
          ...styles.button,
          ...(hasPrevPage ? styles.buttonActive : styles.buttonDisabled),
        }}
      >
        ← Previous
      </button>

      <span style={styles.text}>
        Page {pagination.page} of {pagination.pageCount}
      </span>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={!hasNextPage}
        style={{
          ...styles.button,
          ...(hasNextPage ? styles.buttonActive : styles.buttonDisabled),
        }}
      >
        Next →
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    marginTop: "2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
  },
  button: {
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    cursor: "pointer",
    fontSize: "0.9rem",
    transition: "all 0.2s ease-in-out",
  },
  buttonActive: {
    backgroundColor: "#e6e6e6",
    color: "#000",
  },
  buttonDisabled: {
    backgroundColor: "#f2f2f2",
    color: "#999",
    cursor: "not-allowed",
  },
  text: {
    fontSize: "0.9rem",
    color: "#555",
  },
};
