/*'use client';
import { showErrorMessage } from '@/components/Common/SweetAlert/SweetAlert';
import { NewsletterFormValues } from '@/types/contact.types';

export function NewsLetterValidation(
  formValues: NewsletterFormValues,
): boolean {
  const email = (formValues.email || '').trim();
  const name = (formValues.name || '').trim();
  // const source = (formValues.source || '').trim(); // do I need trim here? Chekc if needed 

  if (!name) {
    showErrorMessage('Name is required');
    return false;
  }

  if (!email) {
    showErrorMessage('Email is required.');
    return false;
  }

  if (name.length < 2 || name.length > 60) {
    showErrorMessage('Name must be between 2 and 60 characters long.');
    return false;
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
     showErrorMessage('Please enter a valid email address.');
    return false;
  }

  if (email.length < 5 || email.length > 70) {
  if (email.length < 5) {
    showErrorMessage('Email must be at least 5 characters.');
  } else {
    showErrorMessage('Email cannot be over 70 characters.');
  }
  return false;
}

  return true; // passes all checks
}
*/
