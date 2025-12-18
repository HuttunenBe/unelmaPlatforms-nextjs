import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function NotFound() {
  const t = await getTranslations('NotFound');

  return (
    <section className="w-full min-h-screen bg-[#0A1A27] flex items-center justify-center py-28">
      <div className="max-w-xl mx-auto px-4">
        <div className="flex flex-col gap-8 bg-[#0F1D2B] rounded-3xl shadow-[0_18px_45px_rgba(0,0,0,0.08)] border border-gray-700 p-10 sm:p-12">
          <div className="flex flex-col text-center gap-4">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-200">
              404
            </h2>
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-200">
              {t('title')}
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              {t('description')}
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <Link
              href="/"
                          className="px-8 py-4 rounded-xl bg-primary text-white font-semibold text-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97]"
>
              {t('backHome')}
            </Link>
          </div>

          <p className="text-gray-300 text-sm text-center -mt-4">
            {t('orCheck')}{' '}
            <Link href="/blog" className="text-blue-400 hover:underline">
              {t('blogs')}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
