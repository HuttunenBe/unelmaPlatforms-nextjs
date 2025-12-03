import Image from 'next/image';

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="bg-white">
        <div
          className="
            flex justify-center
            px-4 pt-6 pb-10     
            sm:px-6 sm:pt-8 sm:pb-12
            lg:px-[55px] lg:pt-[40px] lg:pb-[80px] 
          "
        >
          <div className="relative w-full max-w-[1810px] aspect-[1810/920] overflow-hidden">
            <Image
              src="/about/hero.jpg"
              alt="Tech desk with smart speaker and magazine"
              fill
              className="object-cover"
              priority
            />

            <div className="absolute inset-0 flex items-center justify-center px-4">
              <h1
                className="
                  text-center
                  text-3xl
                  sm:text-4xl
                  md:text-5xl
                  lg:text-6xl
                  xl:text-7xl
                  font-semibold
                  leading-tight
                  text-white
                  drop-shadow-lg
                "
              >
                <span className="block">Transforming Tomorrow with</span>
                <span className="block">Next-Generation Tech Solutions</span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="relative w-full min-h-screen flex items-center justify-center">
        <Image
          src="/about/us.jpg"
          alt="Abstract background"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="" />

        <div className="relative bg-white max-w-3xl w-full mx-4 py-26 px-16 rounded-sm shadow-md text-center">
          <h2 className="text-6xl font-semibold mb-14">About Us</h2>

          <div className="mx-auto max-w-xl text-center">
            <p className="text-black text-normal leading-loose">
              Arrange an appointment with our technology professionals
              <br className="hidden sm:block" />
              to fully leverage your digital capabilities.
            </p>

            <p className="text-black text-normal leading-loose mb-14">
              Our team is ready to deliver strategic, tailored recommendations
              <br className="hidden sm:block" />
              that support your organizational goals.
            </p>
          </div>

          <button className="px-6 py-3 text-normal bg-primary text-white rounded-md transition">
            Learn more
          </button>
        </div>
      </section>

      {/* ABOUT COMPANY */}
      <section className="bg-white py-24">
        <div
          className="
      flex justify-center
      px-4
      sm:px-6
      lg:px-[55px]
    "
        >
          <div className="w-full max-w-[1810px] grid grid-cols-1 lg:grid-cols-5 gap-24 items-center">
            <div className="w-full lg:col-span-2">
              <div className="relative w-full h-[850px] lg:h-[1000px] overflow-hidden shadow-md">
                <Image
                  src="/about/comp.jpg"
                  alt="Company image"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center items-center text-center lg:col-span-3">
              <h2 className="text-6xl font-semibold mb-10 text-black">
                About our Company
              </h2>

              <div className="space-y-6 text-black leading-relaxed max-w-xl">
                <p>
                  We lead with technological innovation, delivering advanced
                  solutions that enhance efficiency and elevate every part of
                  your business. Our expert team provides robust, dependable,
                  and customized technology services designed to meet each
                  client’s unique requirements.
                </p>

                <p>
                  Driven by technological innovation, we deliver cutting-edge
                  solutions that boost efficiency and performance across your
                  business. Our specialists ensure every service is strong,
                  reliable, and tailored to your specific needs.
                </p>

                <p>
                  As a leader in technological innovation, we are committed to
                  offering state-of-the-art solutions that promote efficiency
                  and excellence throughout your organization. Our experienced
                  professionals deliver reliable, resilient, and customized
                  technology services aligned with the distinct needs of our
                  clients.
                </p>
              </div>

              <button className="mt-10 px-6 py-3 text-normal bg-primary text-white rounded-md transition w-fit">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* IDENTITY */}
      <section className="bg-white py-24">
        <div
          className="
      flex justify-center
      px-4
      sm:px-6
      lg:px-[55px]
    "
        >
          <div className="w-full max-w-[1810px] grid grid-cols-1 lg:grid-cols-5 gap-24 items-center">
            <div className="flex flex-col justify-center items-center text-center lg:col-span-3">
              <h2 className="text-6xl font-semibold mb-10 text-black">
                Our Identity
              </h2>

              <div className="space-y-6 text-black leading-relaxed max-w-xl">
                <p>
                  Our identity is defined by innovation, integrity, and a
                  commitment to excellence. We are a team of dedicated
                  professionals who share a passion for advancing digital
                  transformation and helping organizations succeed in a rapidly
                  evolving technological world.
                </p>

                <p>
                  We believe progress comes from curiosity, collaboration, and a
                  willingness to challenge convention. This mindset drives us to
                  explore new possibilities, refine our craft, and deliver
                  solutions that are both forward-thinking and reliable. Every
                  project we undertake reflects our focus on quality, precision,
                  and long-term impact.
                </p>

                <p>
                  Above all, we see ourselves as partners in your
                  progress—committed to empowering your organization with
                  technology that enhances performance, strengthens resilience,
                  and opens pathways to new opportunities.
                </p>
              </div>

              <button className="mt-10 px-6 py-3 text-normal bg-primary text-white rounded-md transition w-fit">
                Learn more
              </button>
            </div>

            <div className="w-full lg:col-span-2">
              <div className="relative w-full h-[850px] lg:h-[1000px] overflow-hidden shadow-md">
                <Image
                  src="/about/iden.jpg"
                  alt="Identity image"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
