import Image from 'next/image';

const logoClass = 'h-8 sm:h-10 md:h-14 lg:h-20 xl:h-24 w-auto object-contain';

export default function PartnersSection() {
  return (
    <section className="w-full py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center">
        <h3 className="text-base sm:text-lg text-grey tracking-wider font-medium text-center mb-2 uppercase">
          You are in a good company
        </h3>
        <p className="text-xs sm:text-sm text-grey tracking-wider font-medium text-center mb-10">
          Trusted by leaders of the world’s most inspired organizations
        </p>
      </div>

      <div className="w-full px-4 sm:px-8 lg:px-16">
        <div className="flex w-full items-center justify-between">
          <div className="basis-[18%] grow-0 flex justify-center">
            <Image
              src="/partners/winner.svg"
              alt="Winner logotype"
              width={200}
              height={100}
              className={logoClass}
            />
          </div>

          <div className="basis-[18%] grow-0 flex justify-center">
            <Image
              src="/partners/estonia.svg"
              alt="Estonia e-Residency"
              width={200}
              height={100}
              className={logoClass}
            />
          </div>

          <div className="basis-[18%] grow-0 flex justify-center">
            <Image
              src="/partners/drupal.svg"
              alt="Drupal Association"
              width={200}
              height={100}
              className={logoClass}
            />
          </div>

          <div className="basis-[18%] grow-0 flex justify-center">
            <Image
              src="/partners/finland.svg"
              alt="Business Finland"
              width={200}
              height={100}
              className={logoClass}
            />
          </div>

          <div className="basis-[18%] grow-0 flex justify-center">
            <Image
              src="/partners/sortlist.svg"
              alt="Sortlist Best in Class"
              width={200}
              height={100}
              className={logoClass}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
