// components/home/ServicesGrid.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

type ServiceId =
  | 'cyber'
  | 'dataManagement'
  | 'dataScience'
  | 'cloud'
  | 'aiMl'
  | 'webMobile';

const services: { id: ServiceId; icon: string; href: string }[] = [
  {
    id: 'cyber',
    icon: '/services-section/cyber.svg',
    href: '/services/cyber-security',
  },
  {
    id: 'dataManagement',
    icon: '/services-section/datam.svg',
    href: '/services/data-management',
  },
  {
    id: 'dataScience',
    icon: '/services-section/datas.svg',
    href: '/services/data-science',
  },
  {
    id: 'cloud',
    icon: '/services-section/cloud.svg',
    href: '/services/cloud-services',
  },
  {
    id: 'aiMl',
    icon: '/services-section/ai.svg',
    href: '/services/ai-machine-learning',
  },
  {
    id: 'webMobile',
    icon: '/services-section/web.svg',
    href: '/services/web-mobile-development',
  },
];

export default function ServicesGrid() {
  const t = useTranslations('Services');

  const [index, setIndex] = useState(0);
  const n = services.length;

  const viewportRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = viewportRef.current;
      if (!el) return;
      const w = el.getBoundingClientRect().width; // can be fractional
      setVw(Math.round(w)); // avoid sub-pixel drift
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const next = () => setIndex(i => (i + 1) % n);
  const prev = () => setIndex(i => (i - 1 + n) % n);

  // swipe
  const startX = useRef<number | null>(null);
  const deltaX = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    deltaX.current = 0;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (startX.current == null) return;
    deltaX.current = e.touches[0].clientX - startX.current;
  };
  const onTouchEnd = () => {
    const threshold = 50;
    if (deltaX.current <= -threshold) next();
    else if (deltaX.current >= threshold) prev();
    startX.current = null;
    deltaX.current = 0;
  };

  return (
    <section
      className="relative w-full py-10 md:py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/services-section/background-services.avif')",
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
        <h2 className="mb-8 md:mb-18 text-center text-white text-xl md:text-3xl font-semibold">
          {t('sectionTitle')}
        </h2>

        {/* MOBILE */}
        <div
          ref={viewportRef}
          className="relative md:hidden overflow-hidden select-none"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex will-change-transform"
            style={{
              transform: `translate3d(-${index * vw}px, 0, 0)`,
              transition: 'transform 300ms ease',
            }}
          >
            {services.map((s, i) => (
              <article
                key={s.id}
                className="flex-none"
                style={{ width: vw ? `${vw}px` : '100%' }}
              >
                <div className="mx-auto max-w-sm px-8 py-2 text-center flex flex-col items-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center">
                    <Image
                      src={s.icon}
                      alt={`${t(`${s.id}.title` as const)} icon`}
                      width={64}
                      height={64}
                      className="h-16 w-16 object-contain"
                      priority={i === 0}
                    />
                  </div>
                  <h3 className="mb-3 text-base font-semibold text-white">
                    {t(`${s.id}.title` as const)}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-white/90">
                    {t(`${s.id}.description` as const)}
                  </p>
                  <Link
                    href={s.href}
                    className="rounded-lg bg-primary px-5 py-2 text-white hover:bg-primary transition"
                  >
                    {t('seeDetails')}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <button
            aria-label="Previous service"
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 text-white/80 hover:text-white text-3xl"
          >
            ‹
          </button>
          <button
            aria-label="Next service"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 text-white/80 hover:text-white text-3xl"
          >
            ›
          </button>
        </div>
      </div>

      {/* DESKTOP GRID */}
      <div className="hidden md:block w-full px-4 sm:px-8 lg:px-16 mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
          {services.map((s, i) => (
            <article
              key={s.id}
              className="flex flex-col items-center text-center p-6 h-full"
            >
              <div className="mb-5 h-20 w-20 flex items-center justify-center">
                <Image
                  src={s.icon}
                  alt={`${t(`${s.id}.title` as const)} icon`}
                  width={96}
                  height={96}
                  className="h-20 w-20 object-contain"
                  priority={i < 3}
                />
              </div>

              <h3 className="mb-3 text-2xl font-base text-white">
                {t(`${s.id}.title` as const)}
              </h3>

              <p className="mb-6 max-w-md leading-relaxed text-white/90 grow">
                {t(`${s.id}.description` as const)}
              </p>

              <Link
                href={s.href}
                className="relative inline-flex items-center justify-center overflow-hidden
              rounded-lg bg-primary px-5 py-2 text-white
              border-2 border-transparent
              transition-colors duration-300 ease-out
              hover:border-transparent group"
              >
                <span
                  className="absolute inset-0 flex items-center justify-center w-full h-full
                text-white bg-primary
                transform -translate-x-full
                transition-transform duration-300 ease-out
                group-hover:translate-x-0"
                >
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

                <span
                  className="absolute flex items-center justify-center w-full h-full
                text-white transition-transform duration-300 ease-out
                transform group-hover:translate-x-full"
                >
                  {t('seeDetails')}
                </span>

                <span className="relative invisible">{t('seeDetails')}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
