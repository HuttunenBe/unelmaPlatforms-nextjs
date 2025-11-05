'use client';

export default function Unsubscribe() {
  return (
    <div className="max-w-md mx-auto m-40">
      <h2 className="text-center text-2xl m-3">We’re sorry to see you go.</h2>
      <p className="text-gray-600 text-center mb-4">
        But we get it inboxes get full!<br></br>
        Enter your email below to unsubscribe from our mailing list.
      </p>

      <form className="flex flex-col gap-4">
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          className="border border-gray-300 p-3 rounded-md"
        />

        <button
          type="submit"
          className="bg-blue-600 p-3 text-white rounded-md "
        >
          Submit
        </button>

        {/* alerts: Are you sure? Unsubscribed + subscribe again in window or site after unsubscribe*/}
      </form>
    </div>
  );
}
