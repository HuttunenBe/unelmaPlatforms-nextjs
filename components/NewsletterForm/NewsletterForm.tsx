'use client';
import { showSuccessMessage, showErrorMessage } from '../SweetAlert/SweetAlert';
import Image from 'next/image';

export default function NewsletterForm() {
  return (
    <div>
      <h2>Subscribe to our Newsletter</h2>
      <Image
        src="/spacefrog.png"
        alt="Unelma Platforms Logo"
        width={50}
        height={50}
      />
      <p>This is text paragraph</p>
      <form>
        <label>Namer</label>
        <input type="name" placeholder="Name" required></input>
        <label>Email</label>
        <input type="email" placeholder="Email" required></input>
        <label>How did you find us?</label>
        <input type="text" placeholder="Choose from dropdown"></input>
        <button type="submit">Subscribe</button>
      </form>
      <p>Success message placeholder</p>{' '}
      {/**Just placeholder for success or fail message here */}
    </div>
  );
}
