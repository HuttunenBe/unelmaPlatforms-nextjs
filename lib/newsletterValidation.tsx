import { NewsletterFormValues } from '@/types/contact.types';

export function validateNewsletter(
  formData: NewsletterFormValues,
): Partial<NewsletterFormValues> | null {
  const email = (formData.email || '').trim().toLowerCase();
  const name = (formData.name || '').trim();
  const errors: Partial<NewsletterFormValues> = {};

  if (!email) errors.email = 'Email is required.';
  else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email))
    errors.email = 'Not a valid email address';
  else if (email.length < 5)
    errors.email = 'Email must be at least 5 characters.';
  else if (email.length > 254)
    errors.email = 'Email cannot exceed 254 characters.';

  if (name) {
    if (name.length < 2) errors.name = 'Name must be over 2 characters.';
    else if (name.length > 100)
      errors.name = 'Name must be under 100 characters.';
  }

  return Object.keys(errors).length ? errors : null; 
}
