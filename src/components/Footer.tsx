import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import React from 'react'

export default async function Footer({ locale }: { locale: string }) {
    const t = await getTranslations({ locale });

    // Current year
    const year = new Date().getFullYear();
    
    return (
        <footer className="border-t border-t-[#e5eee9] py-9 bg-white">
            <div className="container grid grid-cols-[2fr_1fr_1fr_1fr] gap-[18px]">
                <div>
                    <div className="flex items-center gap-2 font-extrabold">
                        <div className="w-7 h-7 rounded-[8px] bg-[linear-gradient(135deg,#1b5e20,#d4af37)]"></div>
                        <span>
                            dima handle <span className='text-primary'>.eco</span>
                        </span>
                    </div>
                    <p className="text-[12px] text-[#5b6a67]">{t('foot_desc')}</p>
                </div>
                <div>
                    <h4 className='mb-2'>{t('foot_company')}</h4>
                    <div className="text-[12px] text-[#5b6a67]">
                        <Link href="#about">{t('nav_about')}</Link><br />
                        <Link href="#technology">{t('nav_technology')}</Link><br />
                        <Link href="#partner">{t('cta_partner')}</Link>
                    </div>
                </div>
                <div>
                    <h4 className="mb-2">{t('foot_pro')}</h4>
                    <div className="text-[12px] text-[#5b6a67]">
                        <Link href="#pro">{t('cta_pro')}</Link><br />
                        <Link href="#warranty">{t('nav_warranty')}</Link>
                    </div>
                </div>
                <div>
                    <h4 className="mb-2">{t('foot_contact')}</h4>
                    <div className="text-[12px] text-[#5b6a67]">
                        partners@dimahandle.eco<br />
                        <span>{t('foot_whatsapp')}</span><br />
                        EN / FR / TR
                    </div>
                    <div className="text-[12px] text-[#5b6a67] mt-2">{t('moq_footer')}</div>
                </div>
            </div>
            <div className="container text-[12px] text-[#5b6a67] text-center !mt-3">
                © {year} dima handle — B2B only • dimahandle.eco
            </div>
        </footer>
    )
}