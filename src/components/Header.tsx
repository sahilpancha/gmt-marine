"use client";
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import ClientButton from './ClientButton';
import LanguageDropdown from './LanguageDropdown';
import { MdMenu } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { useSelector } from 'react-redux';
import ResellerHeaderUser from './ResellerHeaderUser';

export default function Header({ locale }: { locale: string }) {
    const t = useTranslations();
    const pathname = usePathname();
    const [navGap, setNavGap] = useState("lg:gap-24");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const userData = useSelector((state: any) => state?.UserData);
    console.log("🚀 ~ Header ~ userData:", userData)
    const isActive = (href: string) => pathname === `/${locale}${href}`;

    // Check if current path is a landing page
    const isLandingPage = pathname?.includes('/landing-page/') || pathname?.endsWith('/landing-page');

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    useEffect(() => {
        if (userData?.id) {
            setNavGap("lg:gap-36");
        }
    }, [userData]);

    // Compute the appropriate home href.
    // If the current pathname includes a landing-page segment (with or without locale prefix),
    // return the landing-page root for that country: `/landing-page/{country}`.
    // Otherwise return the regular localized home `/${locale}`.
    const getHomeHref = () => {
        if (!pathname) return `/${locale}`;
        const idx = pathname.indexOf('/landing-page/');
        if (idx !== -1) {
            const remainder = pathname.slice(idx); // starts with /landing-page/...
            const parts = remainder.split('/').filter(Boolean); // ['landing-page','turkey',...]
            if (parts.length >= 2) {
                return `/${locale}/${parts[0]}/${parts[1]}`;
            }
            return `/${parts[0]}`;
        }
        return `/${locale}`;
    };
    return (
        <>
            <header className="sticky w-full top-0 z-30 bg-[#E2F9CB] backdrop-blur-sm border-b border-[#e5eee9]">
                <div className="container">
                    <div className="flex items-center justify-between px-6 py-3">

                        <div className="flex items-center font-extrabold mx-2">
                            {/* <Link href={`/${locale}`} className="flex items-center  gap-2">
                                <span className="w-5 h-5 bg-green-500 rounded-full inline-block"></span>
                                <span className='text-xl'>dima handle</span>
                                <span className="text-green-500 text-xl">.eco</span>
                            </Link> */}
                            <Link href={getHomeHref()}>
                                <img src="/logo-single-line.png" alt="dima handle" className="h-8" />
                            </Link>

                        </div>

                        {/* Right: Language */}
                        <div className='flex justify-between items-center'>
                            <div className="hidden md:flex items-center gap-2 mx-2">
                                <span>Verified .eco Brand</span>
                                <span className="w-1.5 h-1.5 bg-black rounded-full inline-block"></span>
                                <span>Sustainable Decorative Hardware</span>
                                <span className="w-1.5 h-1.5 bg-black rounded-full inline-block"></span>
                                <span>B2B Only</span>
                            </div>

                            <div>
                                <LanguageDropdown />
                            </div>
                        </div>

                    </div>
                </div>
            </header>

            {!isLandingPage && (
                <header className={`sticky w-full top-0 z-30 bg-white backdrop-blur-sm border-b-black border-b-1 border-[#e5eee9]`}>
                    <div className="container">

                        {/* <div className=""> */}
                        <div className="flex items-center  px-6 py-2 justify-between gap-10">
                            {/* Logo */}
                            {/* <div className="flex items-center font-extrabold mx-2">
                            <Link href={`/${locale}`}>
                                <img src="/logo-removebg-preview.png" alt="dima handle" className="h-16" />
                            </Link>
                        </div> */}

                            {/* Desktop Navigation */}
                            {/* <nav className='hidden lg:flex flex-wrap gap-12 lg:gap-25 !py-3 ml-auto'> */}
                            {/* <nav className={`hidden lg:flex flex-wrap gap-12 ${userData && userData.id ? "lg:gap-36" : "lg:gap-25"} !py-3 ml-auto`}> */}
                            <nav className={`hidden lg:flex flex-wrap gap-12 ${navGap} !py-3 ml-auto`}>
                                <Link
                                    href={`/${locale}/new-about`}
                                    className={`text-[#000000] hover:text-primary transition-colors ${isActive('/new-about') ? 'font-bold text-primary' : ''
                                        }`}

                                >
                                    {t('nav_about')}
                                </Link>
                                <Link
                                    href={`/${locale}/one-perfect-design`}
                                    className={`text-[#000000] hover:text-primary transition-colors ${isActive('/one-perfect-design') ? 'font-bold text-primary' : ''
                                        }`}

                                >
                                    {t('nav_design')}
                                </Link>
                                <Link
                                    href={`/${locale}/finishes`}
                                    className={`text-[#000000] hover:text-primary transition-colors ${isActive('/finishes') ? 'font-bold text-primary' : ''
                                        }`}
                                >
                                    {t('nav_finishes')}
                                </Link>
                                <Link
                                    href={`/${locale}/warranty-certification`}
                                    className={`text-[#000000] hover:text-primary transition-colors ${isActive('/warranty-certification') ? 'font-bold text-primary' : ''
                                        }`}
                                >
                                    {t('nav_warranty')}
                                </Link>
                                <Link
                                    href={`/${locale}/price-list`}
                                    className={`text-[#000000] hover:text-primary transition-colors ${isActive('/price-list') ? 'font-bold text-primary' : ''
                                        }`}
                                >
                                    {t('nav_product_standard_price')}
                                </Link>

                                {/* <Link
                                href={`/${locale}/reseller-page`}
                                className={`text-[#000000] mr-6 hover:text-primary transition-colors ${isActive('/reseller-page') ? 'font-bold text-primary' : ''
                                    }`}
                            >
                                {t('nav_reseller')}
                            </Link> */}
                            </nav>

                            {/* Desktop Actions */}
                            <div className='hidden lg:flex gap-2 flex-wrap items-center'>

                                {userData && userData.id ?
                                    <>
                                        <ResellerHeaderUser />
                                    </>
                                    :
                                    <>
                                        <ClientButton
                                            as={Link}
                                            href={`/${locale}/became-a-partner/signup`}
                                            variant="solid"
                                            className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white"
                                        >
                                            {t('cta_partner')}
                                        </ClientButton>
                                        <ClientButton
                                            as={Link}
                                            href={`/${locale}/became-a-partner/login`}
                                            variant="bordered"
                                            className="bg-white font-medium  rounded-1 text-[14px] p-5 text-black"
                                        >
                                            {t('cta_pro')}
                                        </ClientButton>
                                    </>
                                }



                            </div>

                            <div className="lg:hidden flex items-center ml-auto">
                                <button
                                    onClick={toggleMobileMenu}
                                    className="p-2 text-black hover:bg-[#8dc84b]/20 rounded-lg transition-colors"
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
                        {/* </div> */}

                        {/* Mobile Menu with Smooth Animation - Absolute Positioned */}
                        <div
                            className={`lg:hidden absolute left-0 right-0 bg-[#E2F9CB] border-b border-[#e5eee9] shadow-lg overflow-hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                                }`}
                        >
                            <div className="container pt-4 pb-4 border-t border-[#8dc84b]/20">
                                <nav className='flex flex-col gap-4'>
                                    <Link
                                        href={`/${locale}/new-about`}
                                        className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                        onClick={closeMobileMenu}
                                    >
                                        {t('nav_about')}
                                    </Link>
                                    <Link
                                        href={`/${locale}/one-perfect-design`}
                                        className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                        onClick={closeMobileMenu}
                                    >
                                        {t('nav_design')}
                                    </Link>
                                    <Link
                                        href={`/${locale}/finishes`}
                                        className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                        onClick={closeMobileMenu}
                                    >
                                        {t('nav_finishes')}
                                    </Link>
                                    <Link
                                        href={`/${locale}/warranty-certification`}
                                        className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                        onClick={closeMobileMenu}
                                    >
                                        {t('nav_warranty')}
                                    </Link>
                                    <Link
                                        href={`/${locale}/price-list`}
                                        className="text-[#000000] hover:text-primary hover:bg-[#8dc84b]/10 p-3 rounded-lg transition-all"
                                        onClick={closeMobileMenu}
                                    >
                                        {t('nav_product_standard_price')}
                                        {/* {t('nav_contact')} */}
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

                                    <ClientButton
                                        as={Link}
                                        href={`/${locale}/became-a-partner/login`}
                                        variant="bordered"
                                        // className="bg-white font-medium  rounded-1 text-[14px] p-5 text-black"
                                        className="bg-white font-medium rounded-1 text-[14px] p-5 text-black w-full"
                                    >
                                        {t('cta_pro')}
                                    </ClientButton>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
            )}
        </>
    );
}