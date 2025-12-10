'use client';

import Link from 'next/link';
import CountrySelect from '../CountrySelect/CountrySelect';
import { signUserUp } from '@/lib/actions/user.actions';
import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';
import { useTranslations } from 'next-intl';

export default function SignUpForm() {
  const t = useTranslations('Auth');

  const [state, formAction] = useActionState(signUserUp, {
    success: false,
    message: '',
  });

  const SignUpButton = () => {
    const { pending } = useFormStatus();
    return (
      <button
        type="submit"
        disabled={pending}
        className="
          w-full py-3 px-5 
          bg-primary text-white font-semibold 
          rounded-lg hover:bg-[#256c9d] 
          transition disabled:opacity-50 
          flex justify-center
        "
      >
        {pending ? <LoadingSpinner size="small" color="#fff" /> : t('submit')}
      </button>
    );
  };

  return (
    <div
      className="
        w-full max-w-md 
        bg-white text-primary-shade-70 
        rounded-xl shadow-lg
        p-6 sm:p-8 md:p-10
      "
    >
      <h2 className="text-center text-3xl text-primary-shade-70 mb-4 sm:mb-6">
        {t('signUpTitle')}
      </h2>

      <form action={formAction} className="flex flex-col gap-4 sm:gap-5">
        <div>
          <label htmlFor="name" className="text-sm text-primary-shade-70">
            {t('name')}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder={t('placeholderName')}
            className="w-full mt-1 p-3 rounded-lg border border-gray-300
                       bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label htmlFor="username" className="text-sm text-primary-shade-70">
            {t('username')}
          </label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder={t('placeholderUsername')}
            className="w-full mt-1 p-3 rounded-lg border border-gray-300
                       bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="text-sm text-primary-shade-70">
            {t('email')}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder={t('placeholderEmail')}
            className="w-full mt-1 p-3 rounded-lg border border-gray-300
                       bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <CountrySelect />

        <div>
          <label htmlFor="password" className="text-sm text-primary-shade-70">
            {t('password')}
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder={t('placeholderPassword')}
            className="w-full mt-1 p-3 rounded-lg border border-gray-300
                       bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="text-sm text-primary-shade-70">
            {t('confirmPassword')}
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder={t('placeholderPasswordConfirm')}
            className="w-full mt-1 p-3 rounded-lg border border-gray-300
                       bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <SignUpButton />
      </form>

      {state.message && (
        <p
          className={`mt-4 text-center font-medium ${
            state.success ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {state.message}
        </p>
      )}

      <div className="mt-6 text-center text-sm text-primary-shade-70">
        <Link href="/login" className="hover:underline">
          {t('alreadyHaveAccount')}
        </Link>
      </div>
    </div>
  );
}