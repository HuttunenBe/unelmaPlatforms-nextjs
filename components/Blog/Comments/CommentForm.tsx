'use client';

import { useSession, signIn } from 'next-auth/react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useState } from 'react';
import { postCommentAction } from '@/lib/actions/comments.actions';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

interface CommentFormProps {
  blogId: string;
}

export default function CommentForm({ blogId }: CommentFormProps) {
  const { data: session } = useSession();
  const [content, setContent] = useState('');
  const [state, formAction] = useActionState(postCommentAction, {
    success: false,
    message: '',
  });

  const t = useTranslations('Blogs');

  if (!session)
    return (
      <div className="mt-4 text-sm text-gray-600 text-center">
        {t('commentLoginPrompt')}{' '}
        <button
          onClick={() =>
            signIn(undefined, { callbackUrl: window.location.href })
          }
          className="font-medium text-primary hover:underline"
        >
          {t('commentLoginLink')}
        </button>{' '}
        {t('commentLoginSuffix')}
      </div>
    );

  const handleSubmit = (formData: FormData) => {
    formAction(formData);
    setContent('');
  };

  return (
    <form action={handleSubmit} className="mt-6 flex gap-4 items-start">
      <div className="shrink-0">
        <div className="w-10 h-10 rounded-full bg-primary-shade-20 flex items-center justify-center text-sm font-medium text-white overflow-hidden relative">
          {session.user?.image ? (
            <Image
              src={session.user.image}
              alt={session.user.name ?? 'User avatar'}
              fill
              className="object-cover"
            />
          ) : (
            (session.user?.name?.[0]?.toUpperCase() ?? 'U')
          )}
        </div>
      </div>

      <div className="flex-1">
        <div className="group rounded-lg px-2 py-1 transition-colors focus-within:bg-gray-50">
          <textarea
            name="content"
            placeholder={t('commentPlaceholder')}
            value={content}
            onChange={e => setContent(e.target.value)}
            required
            rows={2}
            className="
              w-full resize-none bg-transparent
              border-b border-gray-300
              pb-1 text-sm text-gray-800
              placeholder:text-gray-400
              focus:outline-none
              focus:border-primary
              transition-colors
            "
          />
        </div>

        <input type="hidden" name="blogId" value={blogId} />

        <div className="mt-2 flex items-center justify-between">
          {state.message && (
            <p
              className={`text-xs ${
                state.success ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {state.message}
            </p>
          )}

          <SubmitButton />
        </div>
      </div>
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  const t = useTranslations('Blogs');

  return (
    <button
      type="submit"
      disabled={pending}
      className={`
        inline-flex items-center gap-1 mx-auto bg-primary
        rounded-md border border-primary
        px-3 py-2 text-sm font-medium
        transition-all duration-200 cursor-pointer
        ${
          pending
            ? 'text-gray-400 border-gray-300 cursor-not-allowed'
            : 'text-white hover:bg-white hover:text-primary'
        }
      `}
    >
      {pending ? t('commentSending') : t('commentSend')}
    </button>
  );
}
