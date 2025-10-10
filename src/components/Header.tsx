"use client";

import Link from 'next/link';
import React from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import ClientButton from './ClientButton';
import LanguageDropdown from './LanguageDropdown';

export default function Header({ locale }: { locale: string }) {
    const t = useTranslations();
    const pathname = usePathname();

    const positionClass = pathname?.includes('/became-a-partner') ? 'flex' : 'sticky';

    return (
        <header className={`${positionClass} w-full top-0 z-30 p-3 bg-[#E2F9CB] backdrop-blur-sm border-b border-[#e5eee9]`}>
            <div className="container">
                <div className="flex items-center justify-between">
                    <div className="flex items-center font-extrabold">
                        <Link href={`/${locale}`}>
                            <img src="./logo-removebg-preview.png" alt="dima handle" className="h-16" />
                        </Link>
                    </div>
                    <nav className='flex flex-wrap gap-3 lg:gap-6 !py-3'>
                        <Link href={`/${locale}/about`} className="text-[#000000] hover:text-primary">{t('nav_about')}</Link>
                        <Link href={`/${locale}/perfect`} className="text-[#000000] hover:text-primary">{t('nav_design')}</Link>
                        <Link href={`/${locale}/finishes`} className="text-[#000000] hover:text-primary">{t('nav_finishes')}</Link>
                        <Link href={`/${locale}/warranty`} className="text-[#000000] hover:text-primary">{t('nav_warranty')}</Link>
                        <Link href={`/${locale}/contact`} className="text-[#000000] hover:text-primary">{t('nav_contact')}</Link>
                    </nav>
                    <div className='flex gap-2 flex-wrap items-center'>
                        <ClientButton
                            as={Link}
                            href={`/${locale}/became-a-partner/login`}
                            variant="solid"
                            className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white"
                        >
                            {t('cta_partner')}
                        </ClientButton>
                        {/* <ClientButton
                            as={Link}
                            href="#pro"
                            variant="bordered"
                            color="primary"
                            className="font-bold"
                        >
                            {t('cta_pro')}
                        </ClientButton> */}
                        <LanguageDropdown />
                    </div>
                </div>
            </div>
        </header>
    );
}