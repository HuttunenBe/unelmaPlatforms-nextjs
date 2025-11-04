import { CommentItem } from "@/types/comment.types";
import Comment from "./Comment";
import CommentForm from "./CommentForm";

interface CommentListProps {
  comments: CommentItem[];
  blogId: string;
}

export default function CommentList({ comments, blogId }: CommentListProps) {

  console.log(comments)
  return (
    <div>
      {comments.length === 0 && <p>No comments yet.</p>}
      
      {comments.map((item: CommentItem) => (
        <Comment
          key={item.id}
          content={item.content}
          createdAt={item.createdAt}
          // will fix later
          author={item.users_permissions_user?.username ?? 'Someone'}
        />
      ))}

      <CommentForm blogId={blogId} />
    </div>
  );
}

