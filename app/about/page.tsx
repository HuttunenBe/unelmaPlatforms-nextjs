'use client';
import Link from 'next/link';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function About() {
  const t = useTranslations('About');

  return (
    <>
      {/* HERO */}
      <section className="bg-white">
        <div
          className="
            flex justify-center
            px-4 pt-6 pb-10     
            sm:px-6 sm:pt-8 sm:pb-12
            lg:px-[55px] lg:pt-[40px] lg:pb-[80px] 
          "
        >
          <div className="relative w-full max-w-[1810px] aspect-[1810/920] overflow-hidden">
            <Image
              src="/about/hero.jpg"
              alt={t('hero.alt')}
              fill
              className="object-cover"
              priority
            />

            <div className="absolute inset-0 flex items-center justify-center px-4">
              <h1
                className="
                  text-center
                  text-3xl
                  sm:text-4xl
                  md:text-5xl
                  lg:text-6xl
                  xl:text-7xl
                  font-semibold
                  leading-tight
                  text-white
                  drop-shadow-lg
                "
              >
                <span className="block">{t('hero.line1')}</span>
                <span className="block">{t('hero.line2')}</span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="relative w-full min-h-screen flex items-center justify-center">
        <Image
          src="/about/us.jpg"
          alt={t('identity.bgAlt')}
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="" />

        <div className="relative bg-white max-w-3xl w-full mx-4 py-26 px-16 rounded-sm shadow-md text-center">
          <h2 className="text-6xl font-semibold mb-14">{t('aboutUs.title')}</h2>

          <div className="mx-auto max-w-xl text-center">
            <p className="text-black text-normal leading-loose">
              {t('aboutUs.p1')}
              <br className="hidden sm:block" />
            </p>

            <p className="text-black text-normal leading-loose mb-14">
              {t('aboutUs.p2')}
            </p>
          </div>
          <Link href="/underConstruction">
            <button className="px-6 py-3 text-normal bg-primary text-white rounded-md transition">
              {t('aboutUs.cta')}
            </button>
          </Link>
        </div>
      </section>

      {/* ABOUT COMPANY */}
      <section className="bg-white py-24">
        <div
          className="
            flex justify-center
            px-4
            sm:px-6
            lg:px-[55px]
          "
        >
          <div className="w-full max-w-[1810px] grid grid-cols-1 lg:grid-cols-5 gap-24 items-center">
            <div className="w-full lg:col-span-2">
              <div className="relative w-full h-[850px] lg:h-[1000px] overflow-hidden shadow-md">
                <Image
                  src="/about/comp.jpg"
                  alt={t('aboutCompany.imgAlt')}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center items-center text-center lg:col-span-3">
              <h2 className="text-6xl font-semibold mb-10 text-black">
                {t('aboutCompany.title')}
              </h2>

              <div className="space-y-6 text-black leading-relaxed max-w-xl">
                <p>{t('aboutCompany.p1')}</p>
                <p>{t('aboutCompany.p2')}</p>
                <p>{t('aboutCompany.p3')}</p>
              </div>
              <Link href="/underConstruction">
                <button className="mt-10 px-6 py-3 text-normal bg-primary text-white rounded-md transition w-fit">
                  {t('aboutCompany.cta')}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* IDENTITY */}
      <section className="bg-white py-24">
        <div
          className="
            flex justify-center
            px-4
            sm:px-6
            lg:px-[55px]
          "
        >
          <div className="w-full max-w-[1810px] grid grid-cols-1 lg:grid-cols-5 gap-24 items-center">
            <div className="flex flex-col justify-center items-center text-center lg:col-span-3">
              <h2 className="text-6xl font-semibold mb-10 text-black">
                {t('identity.title')}
              </h2>

              <div className="space-y-6 text-black leading-relaxed max-w-xl">
                <p>{t('identity.p1')}</p>
                <p>{t('identity.p2')}</p>
                <p>{t('identity.p3')}</p>
              </div>
              <Link href="/underConstruction">
                <button className="mt-10 px-6 py-3 text-normal bg-primary text-white rounded-md transition w-fit">
                  {t('identity.cta')}
                </button>
              </Link>
            </div>

            <div className="w-full lg:col-span-2">
              <div className="relative w-full h-[850px] lg:h-[1000px] overflow-hidden shadow-md">
                <Image
                  src="/about/iden.jpg"
                  alt={t('identity.imgAlt')}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
