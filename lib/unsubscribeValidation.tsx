import { NewsletterFormValues } from '@/types/contact.types';

export function validateUnSubscribe(
  formData: NewsletterFormValues,
): string | null {
  const email = (formData.email || '').trim().toLowerCase();

  if (!email) return 'Email is required.';

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    return 'Not valid email address.';
  }

  if (email.length < 5) return 'Email must be at least 5 characters.';
  if (email.length > 254) return 'Email cannot exceed 254 characters.';

  return null;
}
