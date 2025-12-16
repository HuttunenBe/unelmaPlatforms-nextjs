import { ContactFormValues } from '@/types/contact.types';

export function validateContact(
  formData: ContactFormValues,
): Partial<ContactFormValues> | null {
  const email = (formData.email || '').trim().toLocaleLowerCase();
  const name = (formData.name || '').trim();
  const message = (formData.message || '').trim();
  const phone = (formData.phone || '').trim();
  const captchaToken = formData.captchaToken;
  const errors: Partial<ContactFormValues> = {};

  if (!name) errors.name = 'Name is required.';
  else if (name.length < 2) errors.name = 'Name must be over 2 characters.';
  else if (name.length > 100)
    errors.name = 'Name must be under 100 characters.';

  if (!email) errors.email = 'Email is required.';
  else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email))
    errors.email = 'Not a valid email address';
  else if (email.length < 5)
    errors.email = 'Email must be at least 5 characters.';
  else if (email.length > 254)
    errors.email = 'Email cannot exceed 254 characters.';

  if (!message) errors.message = 'Message is required.';
  else if (message.length < 5)
    errors.message = 'Message must be at least 5 characters.';
  else if (message.length > 2000)
    errors.message = 'Message cannot exceed 2000 characters.';

  if (phone) {
    if (phone.length < 3) {
      errors.phone = 'Phone number must be at least 3 characters.';
    } else if (phone.length > 30) {
      errors.phone = 'Phone number cannot exceed 30 characters.';
    } else if (!/^\+?[0-9\s\-]+$/.test(phone)) {
      errors.phone = 'Please enter a valid phone number.';
    }
  }

  if (!captchaToken) errors.captchaToken = 'Please complete the CAPTCHA.';

  return Object.keys(errors).length ? errors : null;
}
