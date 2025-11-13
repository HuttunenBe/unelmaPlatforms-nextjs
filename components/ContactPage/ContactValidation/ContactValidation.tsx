/*'use client';
import { showErrorMessage } from '@/components/Common/SweetAlert/SweetAlert';
import { ContactFormValues } from '@/types/contact.types';

export function ContactValidation(formValues: ContactFormValues): null | string {
  const email = (formValues.email || '').trim();
  const name = (formValues.name || '').trim();
  const message = (formValues.message || '').trim();
  const phone = (formValues.phone || '').trim();

  if (!name) {
    showErrorMessage'Name is required.'
    return false;
  }

  if (!email) {
    showErrorMessage('Email is required');
    return false;
  }

  if (!message) {
    showErrorMessage('Message is required.');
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
    (!/^\+?[0-9\s\-]{5,15}$/.test(phone) ||
      phone.length < 5 ||
      phone.length > 15)
  ) {
    showErrorMessage(
      'Please enter a valid phone number. Only numbers and + are allowed.'
    );
    return false;
  }

  return true; // passes all checks
}
*/
