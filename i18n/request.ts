import { getRequestConfig } from 'next-intl/server';
import { LOCALES, DEFAULT_LOCALE } from '@/i18n/locales';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = (await requestLocale) || DEFAULT_LOCALE;

 
  if (!LOCALES.includes(locale as (typeof LOCALES)[number])) {
    locale = DEFAULT_LOCALE;
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
