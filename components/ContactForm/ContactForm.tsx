'use client';

export default function ContactForm() {
  return (
    <div>
      <h2>Keep In Touch</h2>
      <form>
        <label htmlFor="name">Your Name</label>
        <input type="text" name="name" required />
        <label htmlFor="email">Your Email</label>
        <input type="text" name="email" required />
        <label htmlFor="phone">Phone</label>
        <input type="number" name="phone" />
        <label htmlFor="message">Message</label>
        <input type="text" name="message" required />
        <button type="submit">Send message</button>
      </form>
      <p>Success message placeholder</p>
      {/**Just placeholder for success or fail message here */}
    </div>
  );
}
