export default function ContactInfo() {
  const card =
    'p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col transition hover:shadow-md hover:border-gray-300 hover:bg-blue-50/40 bg-gray-50';

  return (
    <div className="grid gap-6 md:grid-cols-4 p-6 text-[#0E2839] ">
      <section className={card}>
        <img src="/iconMail.png" alt="" className="w-6 h-6 " />
        <h2 className="font-bold text-lg mt-2 mb-2 text-gray-800">Email us</h2>
        <p className="text-sm text-gray-600">info@unelmaplatforms.com</p>
      </section>

      <section className={card}>
        <img src="/iconMail.png" alt="" className="w-6 h-6 " />
        <h2 className="font-bold text-lg mt-2 mb-2 text-gray-800">Phone us</h2>
        <ul className="text-sm text-gray-600">
          <li>+358(0)449889771 (EU)</li>
          <li>+1 (302) 703-7343 (US)</li>
          <li>+977 56-562130 (NP)</li>
        </ul>
      </section>

      <section className={card}>
        <img src="/iconMail.png" alt="" className="w-6 h-6 " />
        <h2 className="font-bold text-lg mt-2 mb-2 text-gray-800">Hours</h2>
        <p className="text-sm text-gray-600">
          Mon – Fri
          <br />
          10AM – 5PM
        </p>
      </section>

      <section className={card}>
        <img src="/iconMail.png" alt="" className="w-6 h-6 " />
        <h2 className="font-bold text-lg mt-2 mb-2 text-gray-800">Locations</h2>
        <ul className="text-sm text-gray-600">
          <li>Tallinn, EE</li>
          <li>Espoo, FI</li>
          <li>CO, US</li>
          <li>Chitwan, NP</li>
        </ul>
      </section>
    </div>
  );
}
