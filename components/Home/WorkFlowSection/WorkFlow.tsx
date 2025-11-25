import Image from 'next/image';

export default function WorkflowSection() {
  return (
    <section className="w-full bg-gray-800 flex flex-col items-center text-white">
      <div className="w-full h-full">
        {/* Mobile Image */}
        <div className="block md:hidden">
          <Image
            src="/path/path-mobile.jpg" // mobile version
            alt="Path Mobile"
            width={768}
            height={430}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Desktop Image */}
        <div className="hidden md:block">
          <Image
            src="/path/path.jpg" // desktop version
            alt="Path"
            width={1920}
            height={430}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
