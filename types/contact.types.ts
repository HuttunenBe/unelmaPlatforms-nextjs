export type ContactFormValues = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export interface CountryNumbers {
  countryCode: string;
  countryName: string;
  phoneCode: string;
}

// Newsletter
// Type or interface

export type NewsletterFormValues = {
  name: string;
  email: string;
  source?: string;
};

export interface Subscribers {
  status: string;
  list_uid: string;
}

export interface UserResponse {
  subscribers?: Subscribers[];
}

export interface ResponseMessage {
  error?: string;
  message?: string;
}
