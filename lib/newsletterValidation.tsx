import { NewsletterFormValues } from '@/types/contact.types';

export function validateNewsletter(
  formData: NewsletterFormValues,
): Partial<NewsletterFormValues> | null {
  const email = (formData.email || '').trim().toLowerCase();
  const name = (formData.name || '').trim();

  const errors: Partial<NewsletterFormValues> = {};

  if (!email) {
    errors.email = 'validation.emailRequired';
  } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    errors.email = 'validation.emailInvalid';
  } else if (email.length < 5) {
    errors.email = 'validation.emailTooShort';
  } else if (email.length > 254) {
    errors.email = 'validation.emailTooLong';
  }

  if (name) {
    if (name.length < 2) {
      errors.name = 'validation.nameTooShort';
    } else if (name.length > 100) {
      errors.name = 'validation.nameTooLong';
    }
  }

  return Object.keys(errors).length ? errors : null;
}
