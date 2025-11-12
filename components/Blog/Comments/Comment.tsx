import { CommentProps } from "@/types/comment.types";

export default function Comment({ content, author, createdAt }: CommentProps) {
  return (
    <div className="border border-gray-200 rounded-md p-4 mb-3 bg-gray-50">
      <p className="text-gray-800 mb-2">{content}</p>
      <p className="text-sm text-gray-500">
        {author || "Anonymous"} · {new Date(createdAt).toLocaleString()}
      </p>
    </div>
  );
}
