import Image from 'next/image';

export default function MissionSection() {
  return (
    <section className="w-full bg-white flex flex-col items-center">
      <div className="w-full mx-auto max-w-screen-2xl px-4 md:px-8 lg:px-12 py-16">
        <h2 className="mb-12 text-center text-black text-3xl sm:text-4xl font-semibold">
          Our Mission
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-16 items-center">
          <div className="flex flex-col gap-4 items-start">
            <Image
              src="/mission/mission.png"
              width={857}
              height={949}
              alt="Mission image"
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-col items-center md:items-start md:pl-6 lg:pl-8">
            <h2 className="text-3xl text-gray-900 mb-6">
              With a bland of creativity, innovation and strategy
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Unelma Platforms is a private limited company in multiple
              jurisdictions (Asia, EU and North America). We are a software
              platform development agency specialising in state-of-the-art
              software intended to develop business-specific software and offer
              IT consulting services.
            </p>
            <button
              className="relative inline-flex items-center justify-center overflow-hidden
             py-2 px-4 rounded-lg
             bg-primary text-white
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
               text-white
               transition-transform duration-300 ease-out
               transform group-hover:translate-x-full"
              >
                Learn More
              </span>
              <span className="relative invisible">Learn More</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
