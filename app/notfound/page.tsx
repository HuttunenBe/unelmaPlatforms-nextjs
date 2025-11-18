import Link from 'next/link';

export default function NotFound() {
  return (
    <div className=" flex items-center justify-center pt-30 px-6 min-h-screen bg-[#0A1A27]  ">
      <div className="max-w-xl text-center ">
        <h2 className="text-6xl font-extrabold text-gray-200 mb-4">404</h2>

        <h3 className="text-4xl font-semibold text-gray-200 mb-6">
          Page Not Found
        </h3>
        {/*
        <p className=" text-gray-200 mb-10 text-xl">
          Oops! We could not find the page you were looking for.
        </p>*/}

        <p className=" text-gray-200 mb-10 text-xl">
          Oops! We searched everywhere but couldn’t find that page.
        </p>

        <div className="mb-6">
          <Link
            href="/"
            className="px-10 py-4 bg-blue-600  font-semibold rounded-2xl  text-gray-200"
          >
            Back to Home
          </Link>
        </div>

        <p className=" text-sm text-gray-200">
          Or check out our{' '}
          <Link href="/blog" className="text-blue-400">
            blogs?
          </Link>
        </p>
      </div>
    </div>
  );
}
