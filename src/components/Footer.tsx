import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import ClientButton from './ClientButton';

export default async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });

  // Current year
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#709547] pt-10 text-white">
      <div className="container mx-auto px-6 md:px-12 border-b border-gray-300 pb-3.5">
        {/* Main footer */}
        <div className="flex flex-wrap -mx-4 pb-10">

          {/* Footer Column 1 */}
          <div className="w-[160px] sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
            <a href="#">
              <img src="/logo-removebg-preview-white.png" alt="logo" className="mb-4 w-[160px] " />
            </a>
            <p className="text-[16px] mb-5 text-white ">
              {t('foot_desc')}
            </p>
            <ClientButton
              as={Link}
              href={`/${locale}/became-a-partner/login`}
              variant="solid"
              className="bg-white text-[#709547] "
              // className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white"
            >
              {t('foot_as_agent')}
            </ClientButton>

            {/* <Link className="text-[16px] mb-5 text-white " href={'/en/auth-agent/login'}>{t('foot_as_agent')}</Link> */}
          </div>

          {/* Footer Column 2 */}
          <div className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
            <h4 className="text-[18px] font-bold capitalize mb-[35px] text-white relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-white after:h-[2px] after:w-[50px]">
              {t('foot_company')}
            </h4>
            <ul className="list-none">
              <li className="mb-2.5">
                <a href="#demos" className="text-white font-light text-[16px] capitalize hover:pl-2 transition-all">
                  {t('nav_about')}
                </a>
              </li>
              <li className="mb-2.5">
                <a href="#features" className="text-white font-light text-[16px] capitalize hover:pl-2 transition-all">
                  {t('nav_design')}
                </a>
              </li>
              <li className="mb-2.5">
                <a href="#elements" className="text-white font-light text-[16px] capitalize hover:pl-2 transition-all">
                  {t('nav_finishes')}
                </a>
              </li>
              <li className="mb-2.5">
                <a href="#elements" className="text-white font-light text-[16px] capitalize hover:pl-2 transition-all">
                  {t('nav_warranty')}
                </a>
              </li>
            </ul>
          </div>

          {/* Footer Column 3 */}
          <div className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
            <h4 className=" text-white  text-[18px] font-bold capitalize mb-[35px] relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-white after:h-[2px] after:w-[50px]">
              Get Help
            </h4>
            <ul className="list-none">
              <li className="mb-2.5">
                <a href="#" className="text-white font-light text-[16px] capitalize hover:pl-2 transition-all">
                  FAQ
                </a>
              </li>
              <li className="mb-2.5">
                <a href="#support" className="text-white font-light text-[16px] capitalize hover:pl-2 transition-all">
                  Support
                </a>
              </li>
              <li className="mb-2.5">
                <a href="#reviews" className="text-white font-light text-[16px] capitalize hover:pl-2 transition-all">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Footer Column 4 */}
          <div className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
            <h4 className=" text-white text-[18px] font-bold capitalize mb-[35px] relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-white after:h-[2px] after:w-[50px]">
              Follow Us
            </h4>
            <div className="text-[15px] text-white pb-2 space-y-2">
              <h4 className="flex items-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} />
                partners@dimahandle.eco
              </h4>

              <h4 className="flex items-center gap-2">
                <FontAwesomeIcon icon={faPhone} />
                {t('foot_whatsapp')}
              </h4>

              <h4 className="flex items-center gap-2">
                <FontAwesomeIcon icon={faGlobe} />
                EN / FR / TR
              </h4>
            </div>

            <div className="flex flex-wrap">
              <a
                href="#"
                target="_blank"
                className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-7 md:w-7 items-center justify-center bg-white text-[#709547] rounded-full mr-2.5 mb-2.5"
              >
                <FontAwesomeIcon icon={faFacebookF} className="text-[14px] sm:text-[15px] md:text-[12px]" />
              </a>

              <a
                href="#"
                target="_blank"
                className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-7 md:w-7 items-center justify-center bg-white c rounded-full mr-2.5 mb-2.5"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-[14px] sm:text-[15px] md:text-[12px] text-[#709547]" />
              </a>

              <a
                href="#"
                target="_blank"
                className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-7 md:w-7 items-center justify-center bg-white text-[#709547] rounded-full mr-2.5 mb-2.5"
              >
                <FontAwesomeIcon icon={faXTwitter} className="text-[14px] sm:text-[15px] md:text-[12px]" />
              </a>

            </div>
          </div>

        </div>
      </div>

      {/* Copy-right */}
      <div className="bg-white py-2.5">
        <h6 className="text-center text-gray-700 text-[15px] font-light">
          © {year} dima handle — B2B only • dimahandle.eco
        </h6>
        {/* <h6 className="text-center text-gray-700 text-[15px] font-light">
          © {year} dima handle — B2B only • dimahandle.eco
        </h6> */}
      </div>
    </footer>
  )
}