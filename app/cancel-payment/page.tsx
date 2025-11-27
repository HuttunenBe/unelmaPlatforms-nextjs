export default function CancelPayment() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-28 pt-40 text-center">
      <h1 className="text-4xl font-bold text-primary-shade-70 mb-4">
        Payment Canceled.
      </h1>

      <p className="text-primary-shade-20 mb-8 text-lg max-w-md mx-auto">
        Something went wrong, and your payment couldn’t be completed.
        Don’t worry — you can try again anytime.
      </p>

      <a
        href="/cart"
        className="
          inline-block px-8 py-4 rounded-xl
          text-white font-semibold
          bg-primary hover:bg-primary-shade-20
          transition-transform duration-200
          hover:scale-[1.03]
        "
      >
        Try Again →
      </a>

      <p className="text-primary-shade-20 mt-6 text-sm">
        If the issue continues, feel free to reach out to us — we’re happy to help.
      </p>
    </div>
  );
}
