import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function UnderConstructionPage() {
  const t = await getTranslations('UnderConstruction');

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A1A27] px-4 sm:px-8">
      <div className="w-full max-w-xl text-center">
        <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-100">
          {t('ohNo')}
        </h2>

        <h3 className="mb-6 text-xl sm:text-2xl md:text-3xl font-semibold text-gray-200">
          {t('title')}
        </h3>
        <p className="mb-10 text-base sm:text-lg leading-relaxed text-gray-300">
          {t('description')}
        </p>
        <div className="mb-6">
          <Link
            href="/" 
            className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-[#0A1A27]"
          >
            {t('backHome')}
          </Link>
        </div>
        <p className="text-sm sm:text-base text-gray-400">
          {t('orExplore')}{' '}
          <Link
            href="/blog"
            className="font-medium text-blue-400 hover:text-blue-300 hover:underline"
          >
            {t('blogsLink')}
          </Link>
        </p>
      </div>
    </div>
  );
}
