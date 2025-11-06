import NewsletterForm from '@/components/Newsletter/NewsletterForm/NewsletterForm';

export default function NewsletterSection() {
  return (
    // // Uses a light gray background and minimal padding for a compact look
    // <section className="w-full bg-gray-100 flex flex-col items-center py-16">
    //   {/* Centering Wrapper: Max-Width, Centering, Padding */}
      
    //   <div className="w-full max-w-xl mx-auto px-10 flex flex-col items-center text-center">
    //     <h2 className="text-3xl font-bold text-gray-900 mb-6">
    //       Subscribe to Our Newsletter
    //     </h2>

    //     <p className="text-lg text-gray-600 mb-8">
    //       Get the latest industry insights and company updates delivered
    //       straight to your inbox.
    //     </p>

    //     Placeholder for the Newsletter Form
    //     <div className="w-full flex">
    //       <input
    //         type="email"
    //         placeholder="Enter your email address"
    //         // Input field takes up most of the space
    //         className="grow p-4 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
    //         readOnly // Placeholder, not functional yet
    //       />
    //       <button
    //         // Button attached to the input field
    //         className="p-4 bg-blue-600 text-white font-semibold rounded-r-lg hover:bg-blue-700 transition-colors"
    //       >
    //         Subscribe
    //       </button>
    //     </div>
    //     <div>
          <NewsletterForm />
    //     </div>
    //   </div>
    // </section>
  );
}
