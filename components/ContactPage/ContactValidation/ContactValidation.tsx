'use client';
import { showErrorMessage } from '@/components/Common/SweetAlert/SweetAlert';
import { ContactFormValues } from '@/types/contact.types';

export function ContactValidation(formValues: ContactFormValues): boolean {
  const email = (formValues.email || '').trim();
  const name = (formValues.name || '').trim();
  const message = (formValues.message || '').trim();
  const phone = (formValues.phone || '').trim();

  if (!name || !email || !message) {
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

  if (name.length < 2 || name.length > 60) {
    if (name.length < 2) {
      showErrorMessage('Name must be at least 2 characters long');
    } else {
      showErrorMessage('Message can not be over 2000 characters long.');
    }
    return false;
  }

  if (message.length < 5 || message.length > 20000) {
    if (message.length < 5) {
      showErrorMessage('Message must be at least 5 characters long');
    } else {
      showErrorMessage('Message can not be over 2000 characters long.');
    }
    return false;
  }

  if (
    phone &&
    (!/^\+?\d+$/.test(phone) || phone.length < 5 || phone.length > 15)
  ) {
    showErrorMessage(
      'Please enter a valid phone number. Only numbers and + are allowed.',
    );
    return false;
  }

  return true; // passes all checks
}
