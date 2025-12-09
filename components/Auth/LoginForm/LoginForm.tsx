'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signInFormSchema } from '@/lib/schemas/user.schema';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';
import SocialButtons from './SocialButtons';
import { useTranslations } from 'next-intl';

export default function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  const t = useTranslations('Login');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const username = form.get('username') as string;
    const password = form.get('password') as string;

    const parsed = signInFormSchema.safeParse({ username, password });
    if (!parsed.success) {
      setError(parsed.error.issues.map(e => e.message).join(', '));
      setLoading(false);
      return;
    }

    const res = await signIn('credentials', {
      redirect: false,
      identifier: username,
      password,
      callbackUrl,
    });

    setLoading(false);
    if (res?.error) {
      setError(res.error);
    } else {
      router.push(res?.url || callbackUrl);
    }
  };

  return (
    <div className="w-full max-w-md bg-white text-primary-shade-70 rounded-xl shadow-lg p-6 sm:p-8 md:p-10">
      <h2 className="text-center text-3xl text-primary-shade-70 mb-4 sm:mb-6">
        {t('title')}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
        <div>
          <label htmlFor="username" className="text-sm text-primary-shade-70">
            {t('labelUsername')}
          </label>
          <input
            type="text"
            name="username"
            placeholder={t('placeholderUsername')}
            className="w-full mt-1 p-3 rounded-lg border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="text-sm text-primary-shade-70">
            {t('labelPassword')}
          </label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            className="w-full mt-1 p-3 rounded-lg border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" id="remember" className="h-4 w-4" />
          <label htmlFor="remember" className="text-sm text-primary-shade-70">
            {t('rememberMe')}
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="relative w-full py-3 px-5 bg-primary text-white font-semibold rounded-lg border-2 border-transparent overflow-hidden transition-colors duration-300 ease-out hover:border-transparent group disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex justify-center items-center">
              <LoadingSpinner size="small" color="#fff" />
            </span>
          ) : (
            <>
              <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white bg-primary transform -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </span>
              <span className="absolute inset-0 flex items-center justify-center text-white transition-transform duration-300 ease-out transform group-hover:translate-x-full">
                {t('submit')}
              </span>
              <span className="invisible">{t('submit')}</span>
            </>
          )}
        </button>

        {error && <p className="text-red-400 text-center text-sm">{error}</p>}
      </form>

      <SocialButtons callbackUrl={callbackUrl} />

      <div className="mt-6 flex flex-col items-center text-sm text-primary-shade-70 gap-1">
        <Link href="/register" className="hover:underline">
          {t('createAccount')}
        </Link>
        <Link href="/forgot-password" className="hover:underline">
          {t('forgotPassword')}
        </Link>
      </div>
    </div>
  );
}