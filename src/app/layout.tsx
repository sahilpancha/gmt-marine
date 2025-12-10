import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { Providers } from './providers';
import './globals.css';
import { Metadata } from "next";
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import TrustBar from '@/components/TrustBar';
import Header from '@/components/Header';
import RouteAware from '@/components/RouteAware';
import Footer from '@/components/Footer';
import { Poppins } from 'next/font/google';
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;


const poppins = Poppins({ 
    weight: ['300', '400', '500', '600', '700'], 
    subsets: ['latin'], 
    display: 'swap' 
});

export const metadata: Metadata = {
    title: "GMT Marine - Machinery Parts",
    description: "Premium Marine Machinery Parts & Equipment",
};

export default async function LocaleLayout({ children }: {
    children: React.ReactNode;

}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={poppins.className} suppressHydrationWarning>
                <NextIntlClientProvider >
                    <Providers>
                        <main>
                            {/* <RouteAware hideOn={['became-a-spartner', 'reseller']}>
                                <TrustBar locale={locale} />
                            </RouteAware> */}
                            <RouteAware hideOn={['reseller', 'admin', 'agent', 'after-signup']}>
                                <Header  />
                            </RouteAware>
                            {children}
                            <RouteAware hideOn={['became-a-partner', 'reseller', 'admin', 'agent', 'after-signup']}>
                                <Footer  />
                            </RouteAware>
                        </main>
                    </Providers>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
