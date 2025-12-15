export type ContactFormValues = {
  name: string;
  email: string;
  phone?: string | null;
  message: string;
  date?: string;
   captchaToken?: string | null;
};

export type ContactFormValuesWithHoneypot = ContactFormValues & {
  url?: string;
};

export interface CountryNumbers {
  countryCode: string;
  countryName: string;
  phoneCode: string;
}

// Newsletter
// Type or interface

export type NewsletterFormValues = {
  name?: string;
  email: string;
  source?: string | null;
  preferences?: string[];
  unelma?: string | null;
};



export type ErrorMessage = string | null;

export type Subscribers = {
  id: string;
  list_uid: string;
  status: 'subscribed' | 'unsubscribed';
};

export interface UserResponse {
  subscribers?: Subscribers[];
}

export interface ResponseMessage {
  error?: string;
  message?: string;
}

export type Subscriber = {
  id: string;
  email: string;
  list_uid: string;
  [key: string]: unknown; 
};



