'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ServerError() {
  const router = useRouter(); 
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0A1A27]">
      <div className="max-w-xl text-center">
        <h2 className="text-6xl font-extrabold text-gray-200 mb-4">500</h2>

        <h3 className="text-4xl font-semibold text-gray-200 mb-6">
          Internal Server Error
        </h3>

        <p className="text-gray-200 mb-10 text-xl">
          Oops! Something went wrong on our side. Please try again.
        </p>

        <div className="mb-6 flex gap-4 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="px-10 py-4 bg-blue-600 font-semibold rounded-2xl text-gray-200"
          >
            Refresh Page
          </button>
          <Link
            href="/"
            className="px-10 py-4 bg-gray-600 font-semibold rounded-2xl text-gray-200"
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
