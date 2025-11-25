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
    <div className="text-center mb-10">
      <h1 className="text-3xl font-bold mb-3 text-primary-shade-70">
        Showing blogs for tag:{" "}
        <span className="text-primary">#{selectedTag}</span>
      </h1>

      <button
        onClick={onBackToAll}
        className="
          text-primary-shade-20 
          hover:text-primary
          underline 
          underline-offset-4
          transition-colors
          text-sm
        "
      >
        ← Back to all blogs
      </button>
    </div>
  );
}
