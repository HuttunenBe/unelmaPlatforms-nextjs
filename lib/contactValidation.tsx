import { ContactFormValues } from '@/types/contact.types';

export function validateContact(formData: ContactFormValues): string | null {
  const email = (formData.email || '').trim().toLocaleLowerCase();
  const name = (formData.name || '').trim();
  const message = (formData.message || '').trim();
  const phone = (formData.phone || '').trim();
  const captchaToken = formData.captchaToken;

  if (!name) return 'Name is required.';
  if (!email) return 'Email is required.';
  if (!message) return 'Message is required.';
  if (!captchaToken) return 'Please complete the CAPTCHA.';

  if (name.length < 2) return 'Name must be over 2 characters.';
  if (name.length > 60) return 'Name must be under 60 characters.';

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    return 'Not valid email address';
  }

  if (email.length < 5) return 'Email must be at least 5 characters.';
  if (email.length > 70) return 'Email cannot exceed 70 characters.';

  if (message.length < 5) return 'Message must be at least 5 characters.';
  if (message.length > 20000) return 'Message cannot exceed 20000 characters.';

  if (
    phone &&
    (!/^\+?[0-9\s\-]{7,15}$/.test(phone) ||
      phone.length < 7 ||
      phone.length > 15)
  ) {
    return 'Please enter a valid phone number. Only numbers and + are allowed.';
  }

  return null;
}
