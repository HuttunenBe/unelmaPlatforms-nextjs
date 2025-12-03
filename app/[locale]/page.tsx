// app/[locale]/page.tsx
import type { FC } from 'react';

import HeroSection from '@/components/Home/HeroSection/HeroSection';
import MissionSection from '@/components/Home/MissionSection/MissionSection';
import NewsletterSection from '@/components/Home/NewsLetterSection/NewsLetterSection';
import PartnersSection from '@/components/Home/PartnersSection/PartnersSection';
import ServicesGrid from '@/components/Home/ServicesGrid/ServicesGrid';
import TestimonialSection from '@/components/Home/TestimonialSection/Testimonials';
import UserSliderSection from '@/components/Home/UserSliderSection/UserSlider';
import WorkflowSection from '@/components/Home/WorkFlowSection/WorkFlow';

// ⚠️ Don't import BackToTopButton here anymore – it's already in the locale layout

const HomePage: FC = () => {
  return (
    <>
      <HeroSection />
      <PartnersSection />
      <ServicesGrid />
      <MissionSection />
      <TestimonialSection />
      <UserSliderSection />
      <WorkflowSection />
      <NewsletterSection />
      {/* BackToTopButton is rendered in app/[locale]/layout.tsx */}
    </>
  );
};

export default HomePage;
