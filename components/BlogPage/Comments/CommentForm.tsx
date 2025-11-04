'use client';

import { useSession } from "next-auth/react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import SocialLoginPrompt from "./SocialLoginPrompt";
import { useState } from "react";
import { postCommentAction } from "@/lib/actions/comments.actions";

interface CommentFormProps {
  blogId: string;
}

export default function CommentForm({ blogId }: CommentFormProps) {
  const { data: session } = useSession();
  const [content, setContent] = useState("");

  const [state, formAction] = useActionState(postCommentAction, {
    success: false,
    message: "",
  });

  if (!session) {
    return <SocialLoginPrompt />;
  }

  const handleSubmit = (formData: FormData) => {
    formAction(formData);
    setContent("");
  };

  return (
    <div style={{ maxWidth: "30rem", margin: "1rem 0" }}>
      <form
        action={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        <label htmlFor="content">Your comment</label>
        <textarea
          id="content"
          name="content"
          placeholder="Write a comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          style={{
            minHeight: "5rem",
            padding: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #ccc",
          }}
        />
        <input type="hidden" name="blogId" value={blogId} />

        <SubmitButton />

        {state.message && (
          <p
            style={{
              color: state.success ? "green" : "red",
              marginTop: "0.5rem",
            }}
          >
            {state.message}
          </p>
        )}
      </form>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "0.5rem 1rem",
        borderRadius: "0.5rem",
        border: "none",
        backgroundColor: pending ? "#aaa" : "#0070f3",
        color: "white",
        cursor: pending ? "not-allowed" : "pointer",
      }}
    >
      {pending ? "Sending..." : "Send Comment"}
    </button>
  );
}

