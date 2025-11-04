import { CommentProps } from "@/types/comment.types";

export default function Comment({ content, author, createdAt }: CommentProps) {
  return (
    <div >
      <p >{content}</p>
      <p >
        {author} · {new Date(createdAt).toLocaleString()}
      </p>
    </div>
  );
}
