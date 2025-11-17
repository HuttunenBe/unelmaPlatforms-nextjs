'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const stats = [
  { title: '30 days', desc: 'Average time for a project flow' },
  { title: '15 years', desc: 'We are on the market' },
  { title: '90 PB', desc: 'Data served annually' },
  { title: '400 people', desc: 'Number of employees ready to create' },
  { title: '3 million', desc: 'Total downloads' },
];

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setActiveIndex(prev => (prev + 1) % stats.length),
      2500,
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="w-full flex flex-col items-center py-16 text-white min-h-[33vh] bg-cover bg-center"
      style={{ backgroundImage: "url('/info/info.png')" }}
    >
      <div className="w-full max-w-6xl mx-auto px-10 flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-4">1+ million happy users</h2>

        <p className="text-xl font-light mb-8 max-w-3xl">
          Discover mindfulness with millions around the world — with Unelma.
        </p>

        {/* Client images */}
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

        {/* Stats */}
        <div className="w-full">
          {/* Desktop */}
          <div className="hidden md:flex justify-center gap-12 w-full">
            {stats.map(stat => (
              <div key={stat.title} className="flex flex-col">
                <h3 className="text-2xl font-bold opacity-80">{stat.title}</h3>
                <p className="text-md opacity-80">{stat.desc}</p>
              </div>
            ))}
          </div>

          {/* Mobile, animated */}
          <div className="relative flex md:hidden h-24 items-center justify-center overflow-hidden">
            {stats.map((stat, index) => (
              <div
                key={stat.title}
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
                <h3 className="text-2xl font-bold opacity-90">{stat.title}</h3>
                <p className="text-sm opacity-80">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
