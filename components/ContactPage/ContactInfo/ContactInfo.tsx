export default function ContactInfo() {
  return (
    <div>
      <section>
        <img
          src="/icon.svg"
          alt="random icon for if we use icons here"
          width={24}
          height={24}
        />
        <h2>Email Address</h2>
        <p>info@unelmaplatforms.com</p>
      </section> 

      <section>
        <img
          src="/icon.svg"
          alt="random icon for if we use icons here"
          width={24}
          height={24}
        />
        <h2>Phone</h2>
        <ul>
          <li>+358(0)449889771 (EU)</li>
          <li>+1 (302) 703-7343 (US)</li>
          <li>+977 56-562130 (NP)</li>
        </ul>
      </section>

      <section>
        <img
          src="/icon.svg"
          alt="random icon for if we use icons here"
          width={24}
          height={24}
        />
        <h2>Open Hours</h2> icon here
        <p>
          Mon - Fri
          <br />
          10AM - 5PM
        </p>
      </section>
      <section>
        <img
          src="/icon.svg"
          alt="random icon for if we use icons here"
          width={24}
          height={24}
        />
        <h2>Location</h2> icon here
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
