// "use client";

// import Link from 'next/link';
// import React from 'react';
// import { useTranslations } from 'next-intl';
// import { usePathname } from 'next/navigation';
// import ClientButton from './ClientButton';
// import LanguageDropdown from './LanguageDropdown';

// export default function Header({ locale }: { locale: string }) {
//     const t = useTranslations();
//     const pathname = usePathname();

//     const positionClass = pathname?.includes('/became-a-partner') ? 'flex' : 'sticky';

//     return (
//         <header className={`${positionClass} w-full top-0 z-30 p-3 bg-[#E2F9CB] backdrop-blur-sm border-b border-[#e5eee9]`}>
//             <div className="container">
//                 <div className="flex items-center justify-between">
//                     <div className="flex items-center font-extrabold">
//                         <Link href={`/${locale}`}>
//                             <img src="./logo-removebg-preview.png" alt="dima handle" className="h-16" />
//                         </Link>
//                     </div>
//                     <nav className='flex flex-wrap gap-3 lg:gap-6 !py-3'>
//                         <Link href="#about" className="text-[#000000] hover:text-primary">{t('nav_about')}</Link>
//                         <Link href="#perfect-design" className="text-[#000000] hover:text-primary">{t('nav_design')}</Link>
//                         <Link href="#finishes" className="text-[#000000] hover:text-primary">{t('nav_finishes')}</Link>
//                         <Link href="#warranty" className="text-[#000000] hover:text-primary">{t('nav_warranty')}</Link>
//                         <Link href="#contact" className="text-[#000000] hover:text-primary">{t('nav_contact')}</Link>
//                     </nav>
//                     <div className='flex gap-2 flex-wrap items-center'>
//                         <ClientButton
//                             as={Link}
//                             href={`/${locale}/became-a-partner/login`}
//                             variant="solid"
//                             className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white"
//                         >
//                             {t('cta_partner')}
//                         </ClientButton>
//                         {/* <ClientButton
//                             as={Link}
//                             href="#pro"
//                             variant="bordered"
//                             color="primary"
//                             className="font-bold"
//                         >
//                             {t('cta_pro')}
//                         </ClientButton> */}
//                         <LanguageDropdown />
//                     </div>
//                 </div>
//             </div>
//         </header>
//     );
// }
"use client";

import Link from 'next/link';
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import ClientButton from './ClientButton';
import LanguageDropdown from './LanguageDropdown';
import { MdMenu } from "react-icons/md";
import { IoClose } from "react-icons/io5";

export default function Header({ locale }: { locale: string }) {
    const t = useTranslations();
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const positionClass = pathname?.includes('/became-a-partner') ? 'flex' : 'sticky';

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <header className={`${positionClass} w-full top-0 z-30 bg-[#E2F9CB] backdrop-blur-sm border-b border-[#e5eee9]`}>
            <div className="p-3">
                <div className="container">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <div className="flex items-center font-extrabold">
                            <Link href={`/${locale}`}>
                                <img src="./logo-removebg-preview.png" alt="dima handle" className="h-16" />
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className='hidden lg:flex flex-wrap gap-3 lg:gap-6 !py-3'>
                            <Link href="#about" className="text-[#000000] hover:text-primary transition-colors">{t('nav_about')}</Link>
                            <Link href="#perfect-design" className="text-[#000000] hover:text-primary transition-colors">{t('nav_design')}</Link>
                            <Link href="#finishes" className="text-[#000000] hover:text-primary transition-colors">{t('nav_finishes')}</Link>
                            <Link href="#warranty" className="text-[#000000] hover:text-primary transition-colors">{t('nav_warranty')}</Link>
                            <Link href="#contact" className="text-[#000000] hover:text-primary transition-colors">{t('nav_contact')}</Link>
                        </nav>

                        {/* Desktop Actions */}
                        <div className='hidden lg:flex gap-2 flex-wrap items-center'>
                            <ClientButton
                                as={Link}
                                href={`/${locale}/became-a-partner/login`}
                                variant="solid"
                                className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white"
                            >
                                {t('cta_partner')}
                            </ClientButton>
                            <LanguageDropdown />
                        </div>

                        {/* Mobile Menu Button & Language Dropdown */}
                        <div className="lg:hidden flex items-center gap-2">
                            <div className="flex justify-center">
                                <LanguageDropdown />
                            </div>
                            <button
                                onClick={toggleMobileMenu}
                                className="p-2 text-[#000000] hover:bg-[#8dc84b]/20 rounded-lg transition-colors"
                                aria-label="Toggle menu"
                            >
                                {isMobileMenuOpen ? (
                                    <IoClose className="w-6 h-6" />
                                ) : (
                                    <MdMenu className="w-6 h-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu with Smooth Animation - Absolute Positioned */}
                <div
                    className={`lg:hidden absolute left-0 right-0 bg-[#E2F9CB] border-b border-[#e5eee9] shadow-lg overflow-hidden transition-all duration-500 ease-in-out ${
                        isMobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div className="container pt-4 pb-4 border-t border-[#8dc84b]/20">
                        <nav className='flex flex-col gap-4'>
                            <Link
                                href="#about"
                                className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                onClick={closeMobileMenu}
                            >
                                {t('nav_about')}
                            </Link>
                            <Link
                                href="#perfect-design"
                                className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                onClick={closeMobileMenu}
                            >
                                {t('nav_design')}
                            </Link>
                            <Link
                                href="#finishes"
                                className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                onClick={closeMobileMenu}
                            >
                                {t('nav_finishes')}
                            </Link>
                            <Link
                                href="#warranty"
                                className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                onClick={closeMobileMenu}
                            >
                                {t('nav_warranty')}
                            </Link>
                            <Link
                                href="#contact"
                                className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                onClick={closeMobileMenu}
                            >
                                {t('nav_contact')}
                            </Link>
                        </nav>

                        {/* Mobile Actions */}
                        <div className='flex flex-col gap-3 mt-6 mb-4'>
                            <ClientButton
                                as={Link}
                                href={`/${locale}/became-a-partner/login`}
                                variant="solid"
                                className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white w-full"
                                onClick={closeMobileMenu}
                            >
                                {t('cta_partner')}
                            </ClientButton>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}