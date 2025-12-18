'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

const logoClass = 'h-7 sm:h-10 md:h-14 lg:h-20 xl:h-24 w-auto object-contain';

export default function PartnersSection() {
  const t = useTranslations('Partners');

  return (
    <section className="w-full py-8 bg-white">
      {/* TITLE */}
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center">
        <h3 className="text-sm md:text-lg text-grey tracking-wider font-medium text-center mb-2 uppercase">
          {t('title')}
        </h3>
        <p className="text-xs md:text-base text-grey tracking-wider font-medium text-center mb-10">
          {t('subtitle')}
        </p>
      </div>

      {/* LOGOS ROW */}
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <div className="flex w-full items-center justify-between gap-4 sm:gap-8">
          <Image
            src="/partners/winner.svg"
            alt="Winner logotype"
            width={200}
            height={100}
            className={logoClass}
          />

          <Image
            src="/partners/finland.svg"
            alt="Business Finland"
            width={200}
            height={100}
            className={logoClass}
          />

          <Image
            src="/partners/estonia.svg"
            alt="Estonia e-Residency"
            width={200}
            height={100}
            className={logoClass}
          />

          <Image
            src="/partners/drupal.svg"
            alt="Drupal Association"
            width={200}
            height={100}
            className={logoClass}
          />

          <Image
            src="/partners/sortlist.svg"
            alt="Sortlist Best in Class"
            width={200}
            height={100}
            className={logoClass}
          />
        </div>
      </div>
    </section>
  );
}
