import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function UnderConstructionPage() {
  const t = await getTranslations('UnderConstruction');

  return (
    <div className="flex items-center justify-center min-h-screen p-40 bg-[#0A1A27]">
      <div className="max-w-xl text-center">
        <h2 className="text-6xl font-extrabold text-gray-200 mb-4">
          {t('ohNo')}
        </h2>

        <h3 className="text-4xl font-semibold text-gray-200 mb-6">
          {t('title')}
        </h3>

        <p className="text-gray-200 mb-10 text-xl">
          {t('description')}
        </p>

        <div className="mb-6">
          <Link
            href="/"
            className="px-10 py-4 bg-blue-600 font-semibold rounded-2xl text-gray-200 hover:bg-blue-700 transition"
          >
            {t('backHome')}
          </Link>
        </div>

        <p className="text-sm text-gray-200">
          {t('orExplore')}{' '}
          <Link href="/blog" className="text-blue-400 hover:underline">
            {t('blogsLink')}
          </Link>
        </p>
      </div>
    </div>
  );
}
