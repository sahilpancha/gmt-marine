"use client";
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import ClientButton from './ClientButton';
import Image from 'next/image';

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  // Check if current path is a landing page
  const isLandingPage = pathname?.includes('/landing-page/') || pathname?.endsWith('/landing-page');

  // Don't render footer on landing pages
  if (isLandingPage) return null;

  return (
    <footer className="bg-secondary pt-12 text-white">
      <div className="container mx-auto px-6 md:px-12 pb-10">
        {/* Main footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10">

          {/* Footer Column 1 - Company Info */}
          <div>
            {/* <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <div className="ml-3">
                <span className="text-white font-bold text-lg block leading-tight">GMT Marine</span>
                <span className="text-primary-100 text-xs font-semibold">Machinery Parts</span>
              </div>
            </div> */}
            {/* Logo */}
            <div className="flex items-center bg-amber-50 rounded-lg p-4 mb-4 shadow-lg w-max">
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
            <p className="text-[15px] mb-5 text-gray-300 leading-relaxed">
              Your trusted partner for premium marine machinery parts and equipment, delivering quality and reliability worldwide.
            </p>
            <ClientButton
              as={Link}
              href={`/contact`}
              variant="solid"
              className="bg-primary hover:bg-primary-600 text-white font-semibold rounded-lg px-6 py-2.5 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Get in Touch
            </ClientButton>
          </div>

          {/* Footer Column 2 - Quick Links */}
          <div>
            <h4 className="text-[18px] font-bold mb-6 text-white relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-primary after:h-[2px] after:w-[50px]">
              Quick Links
            </h4>
            <ul className="list-none space-y-3">
              <li>
                <Link href={`/`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/products`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  Products
                </Link>
              </li>
              <li>
                <Link href={`/workshop`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  Workshop
                </Link>
              </li>
              <li>
                <Link href={`/new-arrivals`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href={`/updates`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  Updates
                </Link>
              </li>
            </ul>
          </div>

          {/* Footer Column 3 - Support */}
          <div>
            <h4 className="text-[18px] font-bold mb-6 text-white relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-primary after:h-[2px] after:w-[50px]">
              Resources
            </h4>
            <ul className="list-none space-y-3">
              <li>
                <Link href={`/contact`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href={`/about`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href={`/faq`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href={`/privacy-policy`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href={`/terms`} className="text-gray-300 hover:text-primary font-light text-[15px] transition-all duration-300 flex items-center group">
                  <span className="mr-2 group-hover:mr-3 transition-all">›</span>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Footer Column 4 - Contact Info */}
          <div>
            <h4 className="text-[18px] font-bold mb-6 text-white relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-primary after:h-[2px] after:w-[50px]">
              Contact Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faEnvelope} className="text-primary mt-1" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Email</p>
                  <a href="mailto:info@gmtmarine.com" className="text-white hover:text-primary transition-colors text-[15px]">
                    info@gmtmarine.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faPhone} className="text-primary mt-1" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Phone</p>
                  <a href="tel:+1234567890" className="text-white hover:text-primary transition-colors text-[15px]">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <p className="text-gray-400 text-sm mb-3">Follow Us</p>
                <div className="flex gap-3">
                  <Link
                    href="#"
                    target="_blank"
                    className="flex h-10 w-10 items-center justify-center bg-primary hover:bg-primary-600 text-white rounded-lg transition-all duration-300 hover:scale-110"
                  >
                    <FontAwesomeIcon icon={faFacebookF} className="text-[16px]" />
                  </Link>
                  <Link
                    href="#"
                    target="_blank"
                    className="flex h-10 w-10 items-center justify-center bg-primary hover:bg-primary-600 text-white rounded-lg transition-all duration-300 hover:scale-110"
                  >
                    <FontAwesomeIcon icon={faInstagram} className="text-[16px]" />
                  </Link>
                  <Link
                    href="#"
                    target="_blank"
                    className="flex h-10 w-10 items-center justify-center bg-primary hover:bg-primary-600 text-white rounded-lg transition-all duration-300 hover:scale-110"
                  >
                    <FontAwesomeIcon icon={faXTwitter} className="text-[16px]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Copy-right */}
      <div className="border-t border-secondary-600 py-5 bg-secondary-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-[14px] text-center md:text-left">
              © {new Date().getFullYear()} GMT Marine Machinery Parts. All rights reserved.
            </p>
            <div className="flex gap-6 text-[14px]">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-primary transition-colors">
                Terms
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-primary transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}