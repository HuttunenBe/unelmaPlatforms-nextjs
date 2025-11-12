export type ContactFormValues = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export type NewsletterFormValues = {
  name: string;
  email: string;
  source?: string;
};

export interface CountryNumbers {
  
  countryCode: string;
  countryName: string;
  phoneCode: string;
}