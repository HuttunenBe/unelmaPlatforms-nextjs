import { CommentProps } from "@/types/comment.types";

export default function Comment({
  content,
  author,
  createdAt,
  canEdit,
  onEdit,
  onDelete,
  onLike,
}: CommentProps & {
  canEdit?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onLike?: () => void;
}) {
  return (
    <div className="flex gap-4 p-4 ">
      <div className="shrink-0">
        <div className="w-10 h-10 rounded-full bg-primary-shade-20 flex items-center justify-center text-sm font-medium text-white">
          {author?.[0]?.toUpperCase() ?? "A"}
        </div>
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-gray-900">{author || "Anonymous"}</p>
          <span className="text-xs text-gray-400">
            {new Date(createdAt).toLocaleDateString()}
          </span>
        </div>

        <p className="mt-1 text-gray-700 leading-relaxed">
          {content}
        </p>

        <div className="mt-3 flex gap-4 text-sm text-gray-500">
          <button
            onClick={onLike}
            className="hover:text-gray-700 transition"
          >
            Like
          </button>

          {canEdit && (
            <>
              <button
                onClick={onEdit}
                className="hover:text-gray-700 transition"
              >
                Edit
              </button>
              <button
                onClick={onDelete}
                className="hover:text-red-600 transition"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
