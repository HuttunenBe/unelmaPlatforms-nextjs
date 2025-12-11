'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <body>
        <div
          className="flex items-center justify-center p-40 bg-[#0A1A27]"
          style={{ minHeight: '100vh' }}
        >
          <div className="max-w-xl text-center">
            <h2 className="text-6xl font-extrabold text-gray-200 mb-4">
              Error
            </h2>

            <h3 className="text-4xl font-semibold text-gray-200 mb-6">
              Application Failure
            </h3>

            <p className="text-gray-200 mb-10 text-xl">
              An unexpected issue occurred. Please try to refresh the content.
            </p>

            <div className="mb-6 flex justify-center space-x-4">
              <button
                onClick={() => reset()}
                className="px-10 py-4 bg-red-600 font-semibold rounded-2xl text-gray-200"
              >
                Try Again
              </button>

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
      </body>
    </html>
  );
}
