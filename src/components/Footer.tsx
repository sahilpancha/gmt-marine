import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import React from 'react'

export default async function Footer({ locale }: { locale: string }) {
    const t = await getTranslations({ locale });

    // Current year
    const year = new Date().getFullYear();
    
    return (
        <footer>
            <div className="container grid grid-cols-[2fr_1fr_1fr_1fr] gap-[18px]">
                <div>
                    <div className='font-poppins'>
                        <h2>dima handle</h2>
                        <p className='text-text-secondary text-[8px]'>THE ART OF STAINLESS & PVD FINISHES</p>
                    </div>
                    <p className="text-[12px] text-text-secondary mt-3">{t('foot_desc')}</p>
                </div>
                <div>
                    <h4 className='mb-2'>{t('foot_company')}</h4>
                    <div className="text-[12px] text-text-secondary flex flex-col">
                        <Link href="#about" className='hover:text-primary'>{t('nav_about')}</Link>
                        <Link href="#technology" className='hover:text-primary mt-1'>{t('nav_technology')}</Link>
                        <Link href="#partner" className='hover:text-primary mt-1'>{t('cta_partner')}</Link>
                    </div>
                </div>
                <div>
                    <h4 className="mb-2">{t('foot_pro')}</h4>
                    <div className="text-[12px] text-text-secondary flex flex-col">
                        <Link href="#pro" className='hover:text-primary'>{t('cta_pro')}</Link>
                        <Link href="#warranty" className='hover:text-primary mt-1'>{t('nav_warranty')}</Link>
                    </div>
                </div>
                <div>
                    <h4 className="mb-2">{t('foot_contact')}</h4>
                    <div className="text-[12px] text-text-secondary">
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
        </footer>
    )
}