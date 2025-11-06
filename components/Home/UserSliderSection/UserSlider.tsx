import HeroSlider from '@/components/HeroSlider/HeroSlider';

export default function UserSliderSection() {
  return (
    // Uses a simple white background for visual separation
    <section className="w-full bg-white flex flex-col items-center py-20">
      {/* Centering Wrapper: Max-Width, Centering, Padding */}
      <div className="w-full max-w-6xl mx-auto px-10 flex flex-col items-center text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
          Our happy clients
        </h2>

        {/* Placeholder for the Testimonial Slider
        <div className="w-full max-w-4xl bg-gray-100 p-12 border border-gray-300 rounded-lg shadow-inner">
          <p className="text-xl font-medium text-gray-600 mb-4">
            [SLIDER CONTAINER PLACEHOLDER]
          </p>
          <p className="text-lg text-gray-500">
            Data (User Testimonials) will appear here and slide horizontally.
          </p>
          <p className="mt-6 text-sm text-gray-400">
            * Functionality to be added later *
          </p>
        </div> */}
        <HeroSlider />
      </div>
    </section>
  );
}
