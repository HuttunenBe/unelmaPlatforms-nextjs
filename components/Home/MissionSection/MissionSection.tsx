import Image from 'next/image';

export default function MissionSection() {
  return (
    <section className="w-full h-screen bg-white flex flex-col items center">
      <div className="w-full max-w-6xl mx-auto my-auto py-10 px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-4 items-start">
            <Image
              src="/mission/mission.png"
              width={857}
              height={949}
              alt="Mission image"
            />
          </div>
          <div className="flex flex-col items-center md:items-start">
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
