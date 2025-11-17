import { NewsletterFormValues } from '@/types/contact.types';

export function validateNewsletter(
  formData: NewsletterFormValues
): string | null {
  const email = (formData.email || '').trim().toLocaleLowerCase();
  const name = (formData.name || '').trim();
  // const source = (formData.source || '').trim();


  if (!email) return 'Email is required.';

/*  if (name.length < 2) return 'Name must be over 2 characters.';
  if (name.length > 60) return 'Name must be under 60 characters.';*/

  if (name) {
    if (name.length < 2) return 'Name must be over 2 characters.';
    if (name.length > 60) return 'Name must be under 60 characters.';
  } 

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    return 'Not valid email address';
  }

  if (email.length < 5) return 'Email must be at least 5 characters.';
  if (email.length > 70) return 'Email cannot exceed 70 characters.';

  return null; // Valid
}
