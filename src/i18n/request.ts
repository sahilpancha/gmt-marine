import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ requestLocale }) => {
    const locale = await requestLocale;
    // fallback if missing locale
    const validLocale = locale === 'fr' ? 'fr' : locale === 'tr' ? 'tr' :'en';

    const messages = (await import(`../messages/${validLocale}.json`)).default;

    return {
        locale: validLocale,
        messages
    };
});