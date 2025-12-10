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
import Image from 'next/image';

export default function Header() {
    const t = useTranslations();
    const pathname = usePathname();
    const [navGap, setNavGap] = useState("lg:gap-24");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const userData = useSelector((state: any) => state?.UserData);
    console.log("🚀 ~ Header ~ userData:", userData)
    const isActive = (href: string) => pathname === `/${href}`;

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
    // const getHomeHref = () => {
    //     if (!pathname) return `/`;
    //     const idx = pathname.indexOf('/landing-page/');
    //     if (idx !== -1) {
    //         const remainder = pathname.slice(idx); // starts with /landing-page/...
    //         const parts = remainder.split('/').filter(Boolean); // ['landing-page','turkey',...]
    //         if (parts.length >= 2) {
    //             return `/${parts[0]}/${parts[1]}`;
    //         }
    //         return `/${parts[0]}`;
    //     }
    //     return `/`;
    // };
    return (
        <>
            {!isLandingPage && (
                <header className="sticky w-full top-0 z-30 bg-white shadow-md">
                    <div className="container mx-auto">
                        <div className="flex items-center justify-between px-6 py-4">
                            {/* Logo */}
                            <div className="flex items-center">
                                <Link href={`/`} className="flex items-center gap-3">
                                    <div className="flex items-center">
                                        <div className="flex items-center justify-center ">
                                        <Image
                                            src="/img/gmt-logo.png"
                                            alt="GMT Marine Logo"
                                            height={100}
                                            width={100}
                                            />
                                        </div>
                                        <div className="ml-3">
                                            <span className="text-secondary font-bold text-xl block leading-tight">GMT Marine</span>
                                            <span className="text-primary text-xs font-semibold">Machinery Parts</span>
                                        </div>
                                    </div>
                                </Link>
                            </div>

                            {/* Desktop Navigation */}
                            <nav className="hidden lg:flex items-center gap-8">
                                <Link
                                    href={`/`}
                                    className={`text-secondary hover:text-primary transition-all duration-300 font-medium text-[16px] relative group ${pathname === '/' ? 'text-primary font-semibold' : ''
                                        }`}
                                >
                                    Home
                                    <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                                <Link
                                    href={`/products`}
                                    className={`text-secondary hover:text-primary transition-all duration-300 font-medium text-[16px] relative group ${isActive('/products') ? 'text-primary font-semibold' : ''
                                        }`}
                                >
                                    Products
                                    <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                                <Link
                                    href={`/workshop`}
                                    className={`text-secondary hover:text-primary transition-all duration-300 font-medium text-[16px] relative group ${isActive('/workshop') ? 'text-primary font-semibold' : ''
                                        }`}
                                >
                                    Workshop
                                    <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                                <Link
                                    href={`/new-arrivals`}
                                    className={`text-secondary hover:text-primary transition-all duration-300 font-medium text-[16px] relative group ${isActive('/new-arrivals') ? 'text-primary font-semibold' : ''
                                        }`}
                                >
                                    New Arrivals
                                    <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                                <Link
                                    href={`/updates`}
                                    className={`text-secondary hover:text-primary transition-all duration-300 font-medium text-[16px] relative group ${isActive('/updates') ? 'text-primary font-semibold' : ''
                                        }`}
                                >
                                    Updates
                                    <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                                <Link
                                    href={`/contact`}
                                    className={`text-secondary hover:text-primary transition-all duration-300 font-medium text-[16px] relative group ${isActive('/contact') ? 'text-primary font-semibold' : ''
                                        }`}
                                >
                                    Contact Us
                                    <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            </nav>

                            {/* Desktop Actions */}
                            <div className='hidden lg:flex gap-3 items-center'>
                                {userData && userData.id ? (
                                    <ResellerHeaderUser />
                                ) : (
                                    <ClientButton
                                        as={Link}
                                        href={`/became-a-partner/login`}
                                        variant="solid"
                                        className="bg-primary hover:bg-primary-600 font-semibold rounded-lg text-[14px] px-6 py-2.5 text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                                    >
                                        Get Started
                                    </ClientButton>
                                )}
                            </div>

                            {/* Mobile Menu Button */}
                            <div className="lg:hidden flex items-center ml-4">
                                <button
                                    onClick={toggleMobileMenu}
                                    className="p-2 text-secondary hover:bg-primary/10 rounded-lg transition-colors"
                                    aria-label="Toggle menu"
                                >
                                    {isMobileMenuOpen ? (
                                        <IoClose className="w-7 h-7" />
                                    ) : (
                                        <MdMenu className="w-7 h-7" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Mobile Menu */}
                        <div
                            className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                                }`}
                        >
                            <div className="px-6 pt-2 pb-6 bg-gray-50 border-t border-gray-200">
                                <nav className='flex flex-col gap-2'>
                                    <Link
                                        href={`/`}
                                        className="text-secondary hover:text-primary hover:bg-primary/5 p-3 rounded-lg transition-all font-medium"
                                        onClick={closeMobileMenu}
                                    >
                                        Home
                                    </Link>
                                    <Link
                                        href={`/products`}
                                        className="text-secondary hover:text-primary hover:bg-primary/5 p-3 rounded-lg transition-all font-medium"
                                        onClick={closeMobileMenu}
                                    >
                                        Products
                                    </Link>
                                    <Link
                                        href={`/workshop`}
                                        className="text-secondary hover:text-primary hover:bg-primary/5 p-3 rounded-lg transition-all font-medium"
                                        onClick={closeMobileMenu}
                                    >
                                        Workshop
                                    </Link>
                                    <Link
                                        href={`/new-arrivals`}
                                        className="text-secondary hover:text-primary hover:bg-primary/5 p-3 rounded-lg transition-all font-medium"
                                        onClick={closeMobileMenu}
                                    >
                                        New Arrivals
                                    </Link>
                                    <Link
                                        href={`/updates`}
                                        className="text-secondary hover:text-primary hover:bg-primary/5 p-3 rounded-lg transition-all font-medium"
                                        onClick={closeMobileMenu}
                                    >
                                        Updates
                                    </Link>
                                    <Link
                                        href={`/contact`}
                                        className="text-secondary hover:text-primary hover:bg-primary/5 p-3 rounded-lg transition-all font-medium"
                                        onClick={closeMobileMenu}
                                    >
                                        Contact Us
                                    </Link>
                                </nav>

                                {/* Mobile Actions */}
                                <div className='mt-6'>
                                    <ClientButton
                                        as={Link}
                                        href={`/became-a-partner/login`}
                                        variant="solid"
                                        className="bg-primary hover:bg-primary-600 font-semibold rounded-lg text-[14px] px-6 py-3 text-white w-full transition-colors"
                                        onClick={closeMobileMenu}
                                    >
                                        Get Started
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