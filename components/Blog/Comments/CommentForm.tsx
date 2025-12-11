'use client';

import {useSession} from 'next-auth/react';
import {useActionState} from 'react';
import {useFormStatus} from 'react-dom';
import {useState} from 'react';
import {postCommentAction} from '@/lib/actions/comments.actions';
import Link from 'next/link';
import {useTranslations, useLocale} from 'next-intl';

interface CommentFormProps {
  blogId: string;
}

export default function CommentForm({blogId}: CommentFormProps) {
  const {data: session} = useSession();
  const [content, setContent] = useState('');
  const [state, formAction] = useActionState(postCommentAction, {
    success: false,
    message: '',
  });

  const t = useTranslations('Blogs');
  const locale = useLocale();

  if (!session)
    return (
      <div>
        <p className="text-gray-600">
          {t('commentLoginPrompt')}{' '}
          <Link
            className="text-primary font-medium"
            href={`/${locale}/login`}
          >
            {t('commentLoginLink')}
          </Link>{' '}
          {t('commentLoginSuffix')}
        </p>
      </div>
    );

  const handleSubmit = (formData: FormData) => {
    formAction(formData);
    setContent('');
  };

  return (
    <div className="max-w-xl mt-10 bg-white shadow-md rounded-2xl p-6 sm:p-8">
      <form action={handleSubmit} className="flex flex-col gap-4">
        <label
          htmlFor="content"
          className="text-sm font-semibold text-primary-shade-70"
        >
          {t('commentLabel')}
        </label>

        <textarea
          id="content"
          name="content"
          placeholder={t('commentPlaceholder')}
          value={content}
          onChange={e => setContent(e.target.value)}
          required
          className="
            min-h-28 p-3 
            rounded-xl 
            bg-white-shade-20/20
            text-primary-shade-70
            placeholder:text-white-shade-30
            focus:outline-none focus:ring-2 focus:ring-primary/60
            resize-none
          "
        />

        <input type="hidden" name="blogId" value={blogId} />

        <SubmitButton />
        {state.message && (
          <p
            className={`text-sm mt-1 ${
              state.success ? 'text-green-600' : 'text-red-600'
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
  const {pending} = useFormStatus();
  const t = useTranslations('Blogs');

  return (
    <button
      type="submit"
      disabled={pending}
      className={`
        w-full py-3 rounded-xl 
        text-white font-semibold text-base 
        transition-all duration-200
        ${
          pending
            ? 'bg-white-shade-30 cursor-not-allowed'
            : 'bg-primary hover:bg-primary-shade-20 hover:scale-[1.015] active:scale-[0.985]'
        }
      `}
    >
<<<<<<< HEAD
      {pending ? 'Sending...' : 'Send Comment'}
=======
      {pending ? t('commentSending') : t('commentSend')}
>>>>>>> bfab1c95673cc07d04ddd18aff523ea99b67d4b9
    </button>
  );
}
