"use client";

interface BlogTagHeaderProps {
  selectedTag: string;
  onBackToAll: () => void;
}

export default function BlogTagHeader({
  selectedTag,
  onBackToAll,
}: BlogTagHeaderProps) {
  if (!selectedTag) return null;

  return (
    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold mb-3 text-gray-800">
        Showing blogs for tag:{" "}
        <span className="text-blue-600">#{selectedTag}</span>
      </h1>

      <button
        onClick={onBackToAll}
        className="text-blue-700 underline hover:text-blue-800 transition text-sm cursor-pointer"
      >
        ← Back to all blogs
      </button>
    </div>
  );
}
