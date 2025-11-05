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

  if (!session) return <SocialLoginPrompt />;

  const handleSubmit = (formData: FormData) => {
    formAction(formData);
    setContent("");
  };

  return (
    <div className="max-w-lg mt-6">
      <form
        action={handleSubmit}
        className="flex flex-col gap-3"
      >
        <label htmlFor="content" className="text-sm font-medium text-gray-700">
          Your comment
        </label>
        <textarea
          id="content"
          name="content"
          placeholder="Write a comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          className="min-h-[5rem] p-3 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input type="hidden" name="blogId" value={blogId} />

        <SubmitButton />

        {state.message && (
          <p
            className={`text-sm mt-1 ${
              state.success ? "text-green-600" : "text-red-600"
            }`}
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
      className={`px-4 py-2 rounded-md text-white text-sm transition-colors ${
        pending
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {pending ? "Sending..." : "Send Comment"}
    </button>
  );
}
