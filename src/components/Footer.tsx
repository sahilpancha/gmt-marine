import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import React from 'react'

export default async function Footer({ locale }: { locale: string }) {
    const t = await getTranslations({ locale });

    // Current year
    const year = new Date().getFullYear();
    
    return (
        <>
        {/* <footer className="bg-white mt-8 pt-10">
            <div className="container grid grid-cols-[2fr_1fr_1fr_1fr] gap-[18px]">
                <div>
                    <div className='font-poppins'>
                        <h2>dima handle</h2>
                        <p className='text-text-secondary text-[8px]'>THE ART OF STAINLESS & PVD FINISHES</p>
                    </div>
                    <p className="text-[17px] text-text-secondary mt-3">{t('foot_desc')}</p>
                </div>
                <div>
                    <h4 className='mb-2 text-[20px] font-bold'>{t('foot_company')}</h4>
                    <div className="text-[15px] text-black flex flex-col">
                        <Link href="#about" className='hover:text-primary'>{t('nav_about')}</Link>
                        <Link href="#technology" className='hover:text-primary mt-1'>{t('nav_technology')}</Link>
                        <Link href="#partner" className='hover:text-primary mt-1'>{t('cta_partner')}</Link>
                    </div>
                </div>
                <div>
                    <h4 className="mb-2 text-[20px] font-bold">{t('foot_pro')}</h4>
                    <div className="text-[15px] text-black flex flex-col">
                        <Link href="#pro" className='hover:text-primary'>{t('cta_pro')}</Link>
                        <Link href="#warranty" className='hover:text-primary mt-1'>{t('nav_warranty')}</Link>
                    </div>
                </div>
                <div>
                    <h4 className="mb-2 text-[20px] font-bold ">{t('foot_contact')}</h4>
                    <div className="text-[15px] text-black">
                        partners@dimahandle.eco<br />
                        <span>{t('foot_whatsapp')}</span><br />
                        EN / FR / TR
                    </div>
                    <div className="text-[12px] text-text-secondary mt-2">{t('moq_footer')}</div>
                </div>
            </div>
            <p className="container text-text-secondary text-center !mt-5">
                © {year} dima handle — B2B only • dimahandle.eco
            </p>
        </footer> */}
 
<footer className="bg-[#fff] pt-10 text-white">
  <div className="container mx-auto px-6 md:px-12 border-b border-gray-300 pb-3.5">
    {/* Main footer */}
    <div className="flex flex-wrap -mx-4">
      
      {/* Footer Column 1 */}
      <div className="w-[160px] sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
        <a href="#">
          <img src="./logo-removebg-preview.png" alt="logo" className="mb-4 w-[160px] " />
        </a>
        <p className="text-[16px] mb-5 text-black ">
          B2B only — stainless pulls in 48 PVD finishes.
        </p>
      </div>

      {/* Footer Column 2 */}
      <div className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
        <h4 className="text-[18px] font-bold capitalize mb-[35px] text-black relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-pink-600 after:h-[2px] after:w-[50px]">
          Company
        </h4>
        <ul className="list-none">
          <li className="mb-2.5">
            <a href="#demos" className="text-black font-light text-[16px] capitalize hover:pl-2 transition-all">
              About
            </a>
          </li>
          <li className="mb-2.5">
            <a href="#features" className="text-black font-light text-[16px] capitalize hover:pl-2 transition-all">
              One Perfect Design
            </a>
          </li>
          <li className="mb-2.5">
            <a href="#elements" className="text-black font-light text-[16px] capitalize hover:pl-2 transition-all">
              Finishes
            </a>
          </li>
           <li className="mb-2.5">
            <a href="#elements" className="text-black font-light text-[16px] capitalize hover:pl-2 transition-all">
              Warranty & Certifications 
            </a>
          </li>
        </ul>
      </div>

      {/* Footer Column 3 */}
      <div className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
        <h4 className=" text-black  text-[18px] font-bold capitalize mb-[35px] relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-pink-600 after:h-[2px] after:w-[50px]">
          Get Help
        </h4>
        <ul className="list-none">
          <li className="mb-2.5">
            <a href="#" className="text-black font-light text-[16px] capitalize hover:pl-2 transition-all">
              FAQ
            </a>
          </li>
          <li className="mb-2.5">
            <a href="#support" className="text-black font-light text-[16px] capitalize hover:pl-2 transition-all">
              Support
            </a>
          </li>
          <li className="mb-2.5">
            <a href="#reviews" className="text-black font-light text-[16px] capitalize hover:pl-2 transition-all">
              Reviews
            </a>
          </li>
        </ul>
      </div>

      {/* Footer Column 4 */}
      <div className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
        <h4 className=" text-black text-[18px] font-bold capitalize mb-[35px] relative after:content-[''] after:absolute after:left-0 after:bottom-[-10px] after:bg-pink-600 after:h-[2px] after:w-[50px]">
          Follow Us
        </h4>
        <div className="flex flex-wrap">
             <h4 className="mb-2 text-[20px] font-bold ">{t('foot_contact')}</h4>
                    <div className="text-[15px] text-black">
                        partners@dimahandle.eco<br />
                        <span>{t('foot_whatsapp')}</span><br />
                        EN / FR / TR
                    </div>
          <a href="#" target="_blank" className="inline-block h-10 w-10 bg-white/20 text-white rounded-full text-center leading-10 mr-2.5 mb-2.5 hover:bg-white hover:text-[#24262b] transition-all">
          <img src="./instagram-svgrepo-com.svg" />
          </a>
          <a href="#" target="_blank" className="inline-block h-10 w-10 bg-white/20 text-white rounded-full text-center leading-10 mr-2.5 mb-2.5 hover:bg-white hover:text-[#24262b] transition-all">
           <img src="./instagram-svgrepo-com.svg" />
          </a>
        </div>
      </div>

    </div>
  </div>

  {/* Copy-right */}
  <div className="bg-white mt-4 py-2.5">
    <h6 className="text-center text-gray-700 text-[15px] font-light">
      © {year} dima handle — B2B only • dimahandle.eco
    </h6>
  </div>
</footer>

       
            </>
    )
}