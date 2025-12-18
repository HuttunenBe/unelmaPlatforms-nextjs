'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

type StatId = 'stat1' | 'stat2' | 'stat3' | 'stat4' | 'stat5';

const stats: { id: StatId }[] = [
  { id: 'stat1' },
  { id: 'stat2' },
  { id: 'stat3' },
  { id: 'stat4' },
  { id: 'stat5' },
];

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = useTranslations('Testimonials');

  useEffect(() => {
    const interval = setInterval(
      () => setActiveIndex(prev => (prev + 1) % stats.length),
      2500,
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="w-full flex flex-col items-center py-10 md:py-20 text-white min-h-[33vh] bg-cover bg-center"
      style={{ backgroundImage: "url('/info/info.avif')" }}
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <h2 className="text-xl md:text-4xl font-semibold mb-5 md:mb-10">
          {t('title')}
        </h2>

        <p className="text-base md:text-xl font-light mb-3 md:mb-6 max-w-3xl">
          {t('subtitle')}
        </p>

        <div className="flex items-center mb-10">
          {Array.from({ length: 7 }).map((_, i) => (
            <Image
              key={i}
              src={`/info/${i + 1}.jpg`}
              alt={`Client ${i + 1}`}
              width={48}
              height={48}
              className="rounded-full border-[3px] border-white -mr-4 last:mr-0 object-cover"
            />
          ))}
        </div>
      </div>

      <div className="w-full mt-4 px-4 sm:px-8">
        {/* DESKTOP */}
        <div className="hidden md:flex w-full justify-between gap-10">
          {stats.map(stat => (
            <div
              key={stat.id}
              className="flex-1 flex flex-col text-left md:text-center"
            >
              <h3 className="text-2xl font-semibold opacity-80">
                {t(`${stat.id}.title` as const)}
              </h3>
              <p className="text-md opacity-80">
                {t(`${stat.id}.desc` as const)}
              </p>
            </div>
          ))}
        </div>

        {/* MOBILE */}
        <div className="relative flex md:hidden h-24 items-center justify-center overflow-hidden">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`
                absolute flex flex-col items-center text-center transition-all
                duration-500
                ${
                  index === activeIndex
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6'
                }
              `}
            >
              <h3 className="text-xl font-semibold opacity-90">
                {t(`${stat.id}.title` as const)}
              </h3>
              <p className="text-sm opacity-80">
                {t(`${stat.id}.desc` as const)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
