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

  if (!name) errors.name = 'validation.nameRequired';
  else if (name.length < 2) errors.name = 'validation.nameTooShort';
  else if (name.length > 100) errors.name = 'validation.nameTooLong';

  if (!email) errors.email = 'validation.emailRequired';
  else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email))
    errors.email = 'validation.emailInvalid';
  else if (email.length < 5) errors.email = 'validation.emailTooShort';
  else if (email.length > 254) errors.email = 'validation.emailTooLong';

  if (!message) errors.message = 'validation.messageRequired';
  else if (message.length < 5) errors.message = 'validation.messageTooShort';
  else if (message.length > 2000) errors.message = 'validation.messageTooLong';

  if (phone) {
    if (phone.length < 3) errors.phone = 'validation.phoneTooShort';
    else if (phone.length > 30) errors.phone = 'validation.phoneTooLong';
    else if (!/^\+?[0-9\s\-]+$/.test(phone)) errors.phone = 'validation.phoneInvalid';
  }

  if (!captchaToken) errors.captchaToken = 'validation.captchaRequired';

  return Object.keys(errors).length ? errors : null;
}
