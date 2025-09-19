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
        <header className={`${positionClass} w-full top-0 z-30 bg-[#e3facc] backdrop-blur-sm border-b border-[#e5eee9]`}>
            <div className="container">
                <div className="flex items-center justify-between">
                    <div className="flex items-center font-extrabold">
                        {/* <div className="w-7 h-7 rounded-[8px] bg-[linear-gradient(135deg,#1b5e20,#d4af37)]"></div>
                        <span>
                            dima handle <span className='text-primary'>.eco</span>
                        </span> */}
                        <div>
                            <img src="/logo.jpeg" alt="dima handle" className="h-16" />
                        </div>
                    </div>
                    <nav className='flex flex-wrap gap-3 lg:gap-6 !py-3'>
                        <Link href="#about" className="text-[#3a4b45] hover:text-primary">{t('nav_about')}</Link>
                        <Link href="#perfect-design" className="text-[#3a4b45] hover:text-primary">{t('nav_design')}</Link>
                        <Link href="#finishes" className="text-[#3a4b45] hover:text-primary">{t('nav_finishes')}</Link>
                        <Link href="#warranty" className="text-[#3a4b45] hover:text-primary">{t('nav_warranty')}</Link>
                        <Link href="#contact" className="text-[#3a4b45] hover:text-primary">{t('nav_contact')}</Link>
                    </nav>
                    <div className='flex gap-2 flex-wrap items-center !py-3'>
                        <ClientButton
                            as={Link}
                            href={`/${locale}/became-a-partner`}
                            variant="solid"
                            className="bg-gradient-primary font-bold"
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