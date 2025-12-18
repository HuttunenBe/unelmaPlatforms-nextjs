'use client';

import Link from 'next/link';

export default function GlobalError({
  error,
}: {
  error?: Error & { digest?: string };
}) {
  if (error) console.error(error);

  return (
    <section className="w-full min-h-screen bg-[#0A1A27] flex items-center justify-center py-28">
      <div className="max-w-xl mx-auto px-4">
        <div className="flex flex-col gap-8 bg-[#0F1D2B] rounded-3xl shadow-[0_18px_45px_rgba(0,0,0,0.08)] border border-gray-700 p-10 sm:p-12">
          <div className="flex flex-col text-center gap-4">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-200">
              Oh no!
            </h2>
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-200">
              Application Failed
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              Oops! An unexpected issue occurred. Try refreshing the page, or
              return home to continue.
            </p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Link
              href="/"
              className="px-8 py-4 rounded-xl bg-primary text-white font-semibold text-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97]"
            >
              Back to Home
            </Link>

            <p className="text-gray-300 text-sm">
              Still having issues?{' '}
              <Link href="/contact" className="text-blue-400">
                Contact us
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
