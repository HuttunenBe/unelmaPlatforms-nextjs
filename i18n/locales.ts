export const LOCALES = ['en', 'fi', 'ru', 'se'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, { flag: string; label: string }> = {
  en: { flag: '🇬🇧', label: 'EN' },
  fi: { flag: '🇫🇮', label: 'FI' },
  ru: { flag: '🇷🇺', label: 'RU' },
  se: { flag: '🇸🇪', label: 'SE' }
};
