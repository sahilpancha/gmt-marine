import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { Providers } from '../providers';
import '../globals.css';
import { Metadata } from "next";
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import TrustBar from '@/components/TrustBar';
import Header from '@/components/Header';
import RouteAware from '@/components/RouteAware';
import Footer from '@/components/Footer';
import { Quando } from 'next/font/google';
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;


const quando = Quando({ weight: '400', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
    title: "Dima Handle",
    description: "Dima Handle",
};

export default async function LocaleLayout({ children, params }: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    setRequestLocale(locale);

    const messages = (await import(`../../messages/${locale}.json`)).default;

    return (
        <html lang={locale}>
            <body 
            // className={quando.className}
            >
                <NextIntlClientProvider messages={messages} locale={locale}>
                    <Providers>
                        <main>
                            {/* <RouteAware hideOn={['became-a-partner', 'reseller']}>
                                <TrustBar locale={locale} />
                            </RouteAware> */}
                            <RouteAware hideOn={['reseller', 'admin', 'agent', 'after-signup']}>
                                <Header locale={locale} />
                            </RouteAware>
                            {children}
                            <RouteAware hideOn={['became-a-partner', 'reseller', 'admin', 'agent', 'after-signup']}>
                                <Footer locale={locale} />
                            </RouteAware>
                        </main>
                    </Providers>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
