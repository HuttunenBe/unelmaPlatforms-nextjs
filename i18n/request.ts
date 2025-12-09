import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({requestLocale}) => {
  
  let locale = (await requestLocale) || 'en';

  
  const supportedLocales = ['en', 'fi', 'ru'] as const;
  if (!supportedLocales.includes(locale as (typeof supportedLocales)[number])) {
    locale = 'en';
  }

  return {
    locale,
    // Load messages for this locale
    messages: (await import(`../messages/${locale}.json`)).default
  };
});