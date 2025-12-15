'use client';

import Link from 'next/link';

export default function GlobalError({
  error,
}: {
  error?: Error & { digest?: string };
}) {
  if (error) console.error(error);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0A1A27]">
      <div className="max-w-xl text-center">
        <h2 className="text-6xl font-extrabold text-gray-200 mb-4">Oh no!</h2>
        <h3 className="text-4xl font-semibold text-gray-200 mb-6">
          Application Failed
        </h3>

        <p className="text-gray-200 mb-10 text-xl">
          Oops! An unexpected issue occurred. Try refreshing the page, or return
          home to continue.{' '}
        </p>

        <div className="mb-6 flex justify-center space-x-4">
          <Link
            href="/"
            className="px-10 py-4 bg-blue-600 font-semibold rounded-2xl text-gray-200"
          >
            Back to Home
          </Link>
        </div>

        <p className="text-sm text-gray-200">
          Still having issues?
          <Link href="/contact" className="text-blue-400 ml-1">
            Contact us
          </Link>
        </p>
      </div>
    </div>
  );
}
