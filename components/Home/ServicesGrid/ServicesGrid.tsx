'use client'
import { useState } from "react";
import Link from "next/link";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Image from "next/image";

const services = [
    { 
      title: 'Cyber Security', 
      description: 'Cyber security is fundamental in todays day and age. We provide you with cyber security tools and services with a wide range of Open Web Application Security Project®toolbox that can help you and your company in security-related tasks efficiently and conveniently',
      icon: '/icons/security.svg', 
      href:'/services/cyber-security'
    },
    { 
      title: 'Data Management', 
      description: "Data management is collecting, organizing, protecting, and storing an organization's data so it can be analyzed for business decisions. As organizations create and consume data at unprecedented rates, data management solutions become essential for making sense of the vast data. ",
      icon: '/icons/data.svg',
      href: '/services/data-management'
    },
    { 
      title: 'Data Science', 
      description: 'Our core expertise is in data science and artificial intelligence-using scientific methods and algorithms to extract insights from complex data and apply them across diverse domains.',
      icon: '/icons/science.svg',
      href: '/services/data-science'
    },
    { 
      title: 'Cloud Services', 
      description: 'We are masters of cloud services as we have developed one of the platforms called "Unelma Cloud". Cloud service as the term may refer to a wide range of services delivered on demand to companies and customers over the internet.',
      icon: '/icons/cloud.svg',
       href: '/services/cloud-services'
    },
    { 
      title: 'AI & Machine Learning', 
      description: 'We deliver AI-driven solutions to our clients by providing world-class AI expertise and tooling for computer vision, natural language processing and machine learning. We have previously developed Unelma.',
      icon: '/icons/ai.svg',
       href: '/services/ai-machine-learning'
    },
    { 
      title: 'Web & Mobile Development', 
      description: 'We started our company in 2015 with web and mobile development for small local clients which we believe are critical application areas for computer science. ',
      icon: '/icons/dev.svg',
       href: '/services/web-mobile-development'
    },
  ];
  
  export default function ServicesGrid() {
    // --- 3. Slider State (only used for slider) ---
    const [activeIndex, setActiveIndex] = useState(0);
    const totalSlides = services.length;
  
    const goToPrev = () => {
      setActiveIndex(prevIndex =>
        prevIndex === 0 ? totalSlides - 1 : prevIndex - 1,
      );
    };
  
    const goToNext = () => {
      setActiveIndex(prevIndex =>
        prevIndex === totalSlides - 1 ? 0 : prevIndex + 1,
      );
    };
    
    // --- 4. Check if we are on mobile ---
    // We check for (max-width: 767px)
    // This will be TRUE on mobile, FALSE on desktop
    const isMobile = useMediaQuery('(max-width: 767px)');
  
    return (
      <section 
        className="w-full flex flex-col items-center py-20"
        style={{ backgroundColor: '#dbeafe' }}
      >
        <div className="w-full max-w-6xl mx-auto md:px-10 flex flex-col items-center">
          
          <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
            Discover Our Services
          </h2>
  
          {/* --- 5. Conditional Rendering --- */}
          
          {isMobile ? (
            // --- RENDER SLIDER (if isMobile is true) ---
            <div className="slider-container w-full"> 
              <div
                className="slider-track"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {services.map((service) => (
                  <div key={service.title} className="slide-item">
                    {/* Re-using the card component markup */}
                    <div className="flex flex-col items-center text-center p-6 border border-gray-200 rounded-lg shadow-lg bg-white h-full">
                      <Image src={service.icon} alt={`${service.title} icon`} width={64} height={64} className="mb-4" />
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                      <p className="text-gray-600 mb-6 grow">{service.description}</p>
                      <Link href={service.href} className="text-blue-600 font-medium py-2 px-4 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300">
                        See Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div> 
              {/* Slider Controls */}
              <button onClick={goToPrev} className="slider-control prev">&#10094;</button>
              <button onClick={goToNext} className="slider-control next">&#10095;</button>
              <div className="slider-indicators">
                {services.map((_, index) => (
                  <span key={index} className={`indicator ${index === activeIndex ? 'active' : ''}`} onClick={() => setActiveIndex(index)}></span>
                ))}
              </div>
            </div>
  
          ) : (
  
            // --- RENDER GRID (if isMobile is false) ---
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div 
                  key={service.title} 
                  className="flex flex-col items-center text-center p-6 border border-gray-200 rounded-lg shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 bg-white h-full"
                >
                  <Image src={service.icon} alt={`${service.title} icon`} width={64} height={64} className="mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 grow">{service.description}</p>
                  <Link href={service.href} className="text-blue-600 font-medium py-2 px-4 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300">
                    See Details
                  </Link>
                </div>
              ))}
            </div>
          )}
          
        </div>
      </section>
    );
  }