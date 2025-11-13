import { CommentItem } from "@/types/comment.types";
import Comment from "./Comment";
import CommentForm from "./CommentForm";

interface CommentListProps {
  comments: CommentItem[];
  blogId: string;
}

export default function CommentList({ comments, blogId }: CommentListProps) {
  return (
    <div className="space-y-4">
      {comments.length === 0 && (
        <p className="text-gray-600">No comments yet. Be the first to share your thoughts!</p>
      )}

      {comments.map((item: CommentItem) => (
        <Comment
          key={item.id}
          content={item.content}
          createdAt={item.createdAt}
          author={item.users_permissions_user?.username ?? "Someone"}
        />
      ))}

      <CommentForm blogId={blogId} />
    </div>
  );
}

