import { NewsletterFormValues } from '@/types/contact.types';

export function validateUnSubscribe(formData: NewsletterFormValues): string | null {
  const email = (formData.email || '').trim().toLowerCase();

  if (!email) return 'validation.emailRequired';

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) return 'validation.emailInvalid';

  if (email.length < 5) return 'validation.emailTooShort';
  if (email.length > 254) return 'validation.emailTooLong';

  return null;
}
