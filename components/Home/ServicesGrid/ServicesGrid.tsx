// components/home/ServicesGrid.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const services = [
  {
    title: 'Cyber security',
    description:
      "Cyber security is fundamental in today's day and age. We provide you with cyber security tools and services with a wide range of Open Web Application Security Project® toolbox that can help you and your company in security-related tasks efficiently and conveniently.",
    icon: '/services-section/cyber.svg',
    href: '/services/cyber-security',
  },
  {
    title: 'Data management',
    description:
      "Data management is collecting, organizing, protecting, and storing an organization's data so it can be analyzed for business decisions. As organizations create and consume data at unprecedented rates, data management solutions become essential for making sense of the vast data.",
    icon: '/services-section/datam.svg',
    href: '/services/data-management',
  },
  {
    title: 'Data science',
    description:
      'Our core expertise is in data science and artificial intelligence—using scientific methods and algorithms to extract insights from complex data and apply them across diverse domains.',
    icon: '/services-section/datas.svg',
    href: '/services/data-science',
  },
  {
    title: 'Cloud service',
    description:
      'We are masters of cloud services as we have developed one of the platforms called "Unelma Cloud". Cloud service may refer to a wide range of services delivered on demand to companies and customers over the internet.',
    icon: '/services-section/cloud.svg',
    href: '/services/cloud-services',
  },
  {
    title: 'AI and machine learning',
    description:
      'We deliver AI-driven solutions to our clients by providing world-class AI expertise and tooling for computer vision, natural language processing, and machine learning. We have previously developed Unelma.',
    icon: '/services-section/ai.svg',
    href: '/services/ai-machine-learning',
  },
  {
    title: 'Web and mobile development',
    description:
      'We started our company in 2015 with web and mobile development for small local clients, which we believe are critical application areas for computer science.',
    icon: '/services-section/web.svg',
    href: '/services/web-mobile-development',
  },
];

export default function ServicesGrid() {
  const [index, setIndex] = useState(0);
  const n = services.length;

  const viewportRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(0);

  useEffect(() => {
    const measure = () => setVw(viewportRef.current?.clientWidth ?? 0);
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
      className="relative w-full py-16 md:py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/services-section/background-services.png')",
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
        <h2 className="mb-10 text-center text-white text-3xl sm:text-4xl">
          Discover our services
        </h2>

        {/* Mobile carousel */}
        <div
          ref={viewportRef}
          className="relative md:hidden overflow-hidden select-none"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Track – move by exact pixels */}
          <div
            className="flex will-change-transform"
            style={{
              transform: `translateX(-${index * vw}px)`,
              transition: 'transform 300ms ease',
            }}
          >
            {services.map((s, i) => (
              <article
                key={s.title}
                className="flex-none"
                style={{ width: vw || '100%' }}
              >
                <div className="mx-auto max-w-sm px-4 py-6 text-center flex flex-col items-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center">
                    <Image
                      src={s.icon}
                      alt={`${s.title} icon`}
                      width={64}
                      height={64}
                      className="h-16 w-16 object-contain"
                      priority={i === 0}
                    />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-white/90">
                    {s.description}
                  </p>
                  <Link
                    href={s.href}
                    className="rounded-lg bg-[#2e6f92] px-5 py-2 text-white hover:bg-[#265f7c] transition"
                  >
                    See details
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Scroll buttons */}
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

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-10">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="flex flex-col items-center text-center p-6 h-full"
            >
              <div className="mb-5 h-20 w-20 flex items-center justify-center">
                <Image
                  src={s.icon}
                  alt={`${s.title} icon`}
                  width={96}
                  height={96}
                  className="h-20 w-20 object-contain"
                  priority={i < 3}
                />
              </div>

              <h3 className="mb-3 text-2xl font-semibold text-white">
                {s.title}
              </h3>

              <p className="mb-6 max-w-md leading-relaxed text-white/90 grow">
                {s.description}
              </p>

              <Link
                href={s.href}
                className="relative inline-flex items-center justify-center overflow-hidden
             rounded-lg bg-primary px-5 py-2 text-white
             border-2 border-transparent
             transition-colors duration-300 ease-out
             hover:border-transparent group"
              >
                {/* Sliding SVG layer */}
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

                {/* Text sliding out */}
                <span
                  className="absolute flex items-center justify-center w-full h-full
               text-white transition-transform duration-300 ease-out
               transform group-hover:translate-x-full"
                >
                  See details
                </span>

                {/* Spacer to maintain size */}
                <span className="relative invisible">See details</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
