import Image from 'next/image';

export default function MissionSection() {
  return (
    <section className="w-full bg-white flex flex-col items-center py-20">
      {/* Centering Wrapper: Max-Width, Centering, Padding */}
      <div className="w-full max-w-6xl mx-auto px-10">
        {/* Two-Column Grid: Images on LEFT, Text/Button on RIGHT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* 1. Images (Left Column on Desktop) - Stacked and Left-Aligned */}
          {/* items-start forces alignment to the left edge of the column */}
          <div className="flex flex-col gap-4 items-start">
            {/* Image Boxes Stacked Here - Use w-full to make them stretch horizontally */}
            <Image
              src="/mission/mission.png"
              width={857}
              height={949}
              alt="Mission image"
            />
          </div>

          {/* 2. Text Content (Right Column on Desktop) */}
          <div className="flex flex-col items-start ">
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

            {/* Learn More Button - self-start aligns it to the left */}
            <button className="self-center py-2 px-4 text-white bg-primary rounded-lg hover:bg-[#265f7c] transition cursor-pointer">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
