'use client';
import Link from 'next/link';

export default function ServerError() {
  return (
    <section className="w-full min-h-screen bg-[#0A1A27] flex items-center justify-center py-28">
      <div className="max-w-xl mx-auto px-4">
        <div className="flex flex-col gap-8 bg-[#0F1D2B] rounded-3xl shadow-[0_18px_45px_rgba(0,0,0,0.08)] border border-gray-700 p-10 sm:p-12">
          <div className="flex flex-col text-center gap-4">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-200">
              500
            </h2>
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-200">
              Internal Server Error
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              Oops! Something went wrong on our side. Please try again.
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-4 rounded-xl bg-primary text-white font-semibold text-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97]"
            >
              Refresh Page
            </button>
            <Link
              href="/"
              className="px-8 py-4 rounded-xl bg-gray-600 text-white font-semibold text-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97]"
            >
              Back to Home
            </Link>
          </div>

          <p className="text-gray-300 text-sm text-center -mt-3">
            Still having issues? <Link href="/contact">Contact us</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
