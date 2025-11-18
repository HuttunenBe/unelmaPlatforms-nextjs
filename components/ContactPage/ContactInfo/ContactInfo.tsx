export default function ContactInfo() {
  return (
    <div className="grid gap-4 md:grid-cols-4 p-4">
      <section className="bg-gray-200 p-9 rounded-md flex flex-col">
        <img src="/icon.svg" alt="" width={24} height={24} />
        <h2 className="font-bold text-gray-700">Email</h2>{' '}
        <p>info@unelmaplatforms.com</p>
      </section>

      <section className="bg-gray-200 p-9 rounded-md flex flex-col">
        <img src="/icon.svg" alt="" width={24} height={24} />
        <h2 className="font-bold text-gray-700">Phone</h2>{' '}
        <ul>
          <li>+358(0)449889771 (EU)</li>
          <li>+1 (302) 703-7343 (US)</li>
          <li>+977 56-562130 (NP)</li>
        </ul>
      </section>

      <section className="bg-gray-200 p-9 rounded-md flex flex-col">
        <img src="/icon.svg" alt="" width={24} height={24} />
        <h2 className="font-bold text-gray-700">Hours</h2>{' '}
        <p>
          Mon - Fri
          <br />
          10AM - 5PM
        </p>
      </section>

      <section className="bg-gray-200 p-9 rounded-md flex flex-col">
        <img src="/icon.svg" alt="" width={24} height={24} />
        <h2 className="font-bold text-gray-700">Locations</h2>
        <ul>
          <li>Tallinn, EE</li>
          <li>Espoo, FI</li>
          <li>CO, US</li>
          <li>Chitwan, NP</li>
        </ul>
      </section>
    </div>
  );
}
