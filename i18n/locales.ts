export const LOCALES = ['en', 'fi'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, { label: string }> = {
  en: { label: 'EN' },
  fi: { label: 'FI' },
  // ru: { label: 'RU' },
  // se: { label: 'SE' },
};
