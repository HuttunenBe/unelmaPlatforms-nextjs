'use client';

import HeroSlider from '@/components/HeroSlider/HeroSlider';
import { useTranslations } from 'next-intl';

export default function UserSliderSection() {
  const t = useTranslations('UserSlider');

  return (
    // Uses a simple white background for visual separation
    <section className="w-full bg-white flex flex-col items-center py-10 md:py-20">
      {/* Centering Wrapper: Max-Width, Centering, Padding */}
      <div className="w-full max-w-6xl mx-auto px-10 flex flex-col items-center text-center">
        <h2 className="text-xl md:text-4xl font-semibold text-gray-900 mb-10 md:mb-20">
          {t('title')}
        </h2>

        <HeroSlider />
      </div>
    </section>
  );
}
