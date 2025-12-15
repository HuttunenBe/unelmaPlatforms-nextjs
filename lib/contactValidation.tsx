import { ContactFormValues } from '@/types/contact.types';

export function validateContact(formData: ContactFormValues): Partial<ContactFormValues> | null {
  const email = (formData.email || '').trim().toLocaleLowerCase();
  const name = (formData.name || '').trim();
  const message = (formData.message || '').trim();
  const phone = (formData.phone || '').trim();
  const captchaToken = formData.captchaToken;
  const errors: Partial<ContactFormValues> = {};


  if (!name) errors.name = 'Name is required.';
  else if (name.length < 2) errors.name = 'Name must be over 2 characters.';
  else if (name.length > 60) errors.name = 'Name must be under 60 characters.';


  if (!email) errors.email = 'Email is required.';
  else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email))
    errors.email = 'Not a valid email address';
  else if (email.length < 5) errors.email = 'Email must be at least 5 characters.';
  else if (email.length > 70) errors.email = 'Email cannot exceed 70 characters.';


  if (!message) errors.message = 'Message is required.';
  else if (message.length < 5) errors.message = 'Message must be at least 5 characters.';
  else if (message.length > 20000) errors.message = 'Message cannot exceed 20000 characters.';


  if (
    phone &&
    (!/^\+?[0-9\s\-]{7,15}$/.test(phone) || phone.length < 7 || phone.length > 15)
  ) {
    errors.phone = 'Please enter a valid phone number. Only numbers and + are allowed.';
  }

  if (!captchaToken) errors.captchaToken = 'Please complete the CAPTCHA.';


  return Object.keys(errors).length ? errors : null;
}