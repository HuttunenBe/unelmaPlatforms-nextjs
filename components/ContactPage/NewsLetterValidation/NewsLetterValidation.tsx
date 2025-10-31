'use client';
import { showErrorMessage } from '@/components/Common/SweetAlert/SweetAlert';
import { NewsletterFormValues } from '@/types/contact.types';

export function NewsLetterValidation(
  formValues: NewsletterFormValues,
): boolean {
  const email = (formValues.email || '').trim();
  const name = (formValues.name || '').trim();
  const source = (formValues.source || '').trim();

  if (!name || !email) {
    showErrorMessage('Missing Information. Please fill in required fields.');
    return false;
  }

  if (
    !email.includes('@') ||
    email.indexOf('.') < email.indexOf('@') ||
    email.length < 5 ||
    email.length > 50
  ) {
    showErrorMessage('Please enter a valid email address.');
    return false;
  }

  return true; // passes all checks
}
