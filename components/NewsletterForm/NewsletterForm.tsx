'use client';
import { showSuccessMessage, showErrorMessage } from '../SweetAlert/SweetAlert';

export default function NewsletterForm() {
  return (
    <div>
      <h2>Subscribe to our Newsletter</h2>
      <p>Stay updated with latest Unema news</p>
      <p>
        Based on the GDPR rule, we will only contact you if it is essential and
        all personal data collected is anonymized.
      </p>{' '}
      {/*This "Based.." is from Unelma website*/}
      <form>
        <label>Email</label>
        <input 
          type="email"
          placeholder="Please input your email"
          required
        ></input>
        <button type="submit">Subscribe</button>
      </form>
      <p>Success message placeholder</p>{' '}
      {/**Just placeholder for success or fail message here */}
    </div>
  );
}
