// i18n/request.ts
import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({requestLocale}) => {
  // Determine the locale (from URL / cookies etc.)
  let locale = (await requestLocale) || 'en';

  // Only allow the locales you support
  const supportedLocales = ['en', 'fi'] as const;
  if (!supportedLocales.includes(locale as (typeof supportedLocales)[number])) {
    locale = 'en';
  }

  return {
    locale,
    // Load messages for this locale
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
