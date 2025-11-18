import Image from 'next/image';

export default function PartnersSection() {
  return (
    <section className="w-full py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center">
        <h3 className="text-md text-[#8a8a8a] tracking-wider font-medium text-center mb-6 uppercase">
          You are in a good company
        </h3>
        <p className="text-sm text-[#8a8a8a] tracking-wider font-medium text-center mb-6">
          Trusted by leaders of the world’s most inspired organizations
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14 lg:gap-20 xl:gap-24">
          <Image
            src="/partners/winner.png"
            alt="Winner logotype"
            width={100}
            height={40}
            className="h-8 sm:h-10 md:h-12 lg:h-16 xl:h-18 w-auto object-contain"
            priority
          />
          <Image
            src="/partners/estonia.png"
            alt="Estonia e-Residency"
            width={100}
            height={40}
            className="h-8 sm:h-10 md:h-12 lg:h-14 xl:h-16 w-auto object-contain"
          />
          <Image
            src="/partners/drupal.png"
            alt="Drupal Association"
            width={100}
            height={40}
            className="h-8 sm:h-10 md:h-12 lg:h-14 xl:h-16 w-auto object-contain"
          />
          <Image
            src="/partners/finland.png"
            alt="Business Finland"
            width={100}
            height={40}
            className="h-8 sm:h-10 md:h-8 lg:h-10 xl:h-13 w-auto object-contain"
          />
          <Image
            src="/partners/sortlist.png"
            alt="Sortlist Best in Class"
            width={100}
            height={40}
            className="h-8 sm:h-10 md:h-12 lg:h-14 xl:h-16 w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
