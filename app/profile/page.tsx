'use client';

import {useSession, signOut} from 'next-auth/react';
import {useTranslations, useLocale} from 'next-intl';

export default function Page() {
  const {data: session, status} = useSession();
  const t = useTranslations('Profile');
  const locale = useLocale();

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f8fa]">
        <p className="text-gray-600 text-lg">{t('loading')}</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f8fa]">
        <p className="text-gray-700 text-lg">{t('notLoggedIn')}</p>
      </div>
    );
  }

  const displayName = session.user?.name || session.user?.email || '';

  return (
    <div className="min-h-screen w-full bg-[#f5f8fa] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-[#0e2839] text-white rounded-xl shadow-lg p-8 sm:p-10 flex flex-col items-center gap-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          {t('welcome', {name: displayName})}
        </h2>

        <p className="text-gray-300 text-sm sm:text-base text-center">
          {t('loggedInAs')}{' '}
          <span className="text-white">{session.user?.email}</span>
        </p>

        <button
          onClick={() => signOut({callbackUrl: `/${locale}`})}
          className="
            mt-4 px-5 py-2
            bg-primary hover:bg-[#256c9d]
            text-white font-semibold 
            rounded-lg
            transition
          "
        >
          {t('logout')}
        </button>
      </div>
    </div>
  );
}
