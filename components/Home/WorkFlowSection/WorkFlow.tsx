import Image from 'next/image';

export default function WorkflowSection() {
  return (
    <section className="w-full bg-black text-white flex flex-col items-center overflow-x-hidden">
      <div className="w-full bg-[url('/path/bg-path.png')] bg-cover bg-center py-10 md:py-16">
        {/* Title */}
        <h2 className="text-xl md:text-3xl font-semibold mb-6 text-center">
          The way we work
        </h2>

        {/* Desktop / tablet timeline */}
        <div className="hidden md:flex items-center justify-center max-w-5xl mx-auto px-2">
          {/* Sign In */}
          <div className="flex flex-col items-center text-center translate-y-4">
            <Image
              src="/path/sign.svg"
              alt="Sign In"
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">Sign In</span>
          </div>

          {/* Line 1 */}
          <Image
            src="/path/line1.svg"
            alt=""
            width={120}
            height={40}
            className="w-24 lg:w-28 h-auto translate-y-[-30px]"
          />

          {/* Select product */}
          <div className="flex flex-col items-center text-center -translate-y-20">
            <Image
              src="/path/sel.svg"
              alt="Select a product"
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">Select a product</span>
          </div>

          {/* Line 2 */}
          <Image
            src="/path/line2.svg"
            alt=""
            width={120}
            height={40}
            className="w-24 lg:w-28 h-auto -translate-y-3"
          />

          {/* Submit */}
          <div className="flex flex-col items-center text-center translate-y-3">
            <Image
              src="/path/sub.svg"
              alt="Submit your order"
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">Submit your order</span>
          </div>

          {/* Line 3 */}
          <Image
            src="/path/line3.svg"
            alt=""
            width={120}
            height={40}
            className="w-24 lg:w-28 h-auto translate-y-[-50px]"
          />

          {/* Provide contents */}
          <div className="flex flex-col items-center text-center -translate-y-20">
            <Image
              src="/path/cont.svg"
              alt="Provide contents"
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">Provide contents</span>
          </div>

          {/* Line 4 */}
          <Image
            src="/path/line4.svg"
            alt=""
            width={120}
            height={40}
            className="w-24 lg:w-28 h-auto translate-y-[-20px]"
          />

          {/* Delivery */}
          <div className="flex flex-col items-center text-center translate-y-4">
            <Image
              src="/path/del.svg"
              alt="Payment & Delivery"
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">Payment &amp; Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
