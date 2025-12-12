// import HeroSlider from '@/components/HeroSlider/HeroSlider';
// import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';
import HeroSection from '@/components/Home/HeroSection/HeroSection';
import MissionSection from '@/components/Home/MissionSection/MissionSection';
import NewsletterSection from '@/components/Home/NewsLetterSection/NewsLetterSection';
import PartnersSection from '@/components/Home/PartnersSection/PartnersSection';
import ServicesGrid from '@/components/Home/ServicesGrid/ServicesGrid';
import TestimonialSection from '@/components/Home/TestimonialSection/Testimonials';
import UserSliderSection from '@/components/Home/UserSliderSection/UserSlider';
import WorkflowSection from '@/components/Home/WorkFlowSection/WorkFlow';
import { FC } from 'react';
// import Link from 'next/link';
import BackToTopButton from '@/components/Common/BackToTopButton/BackToTopButton';



const Home: FC = () => {
  return (
    <>
      <HeroSection/>
      <PartnersSection/>
      <ServicesGrid/>

      <MissionSection/>

      <TestimonialSection/>

      <UserSliderSection/>

      <WorkflowSection/>
      <NewsletterSection />
      <BackToTopButton />
    </>
  );
};

export default Home;
