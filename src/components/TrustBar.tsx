import { getTranslations } from 'next-intl/server';
import React from 'react'

export default async function TrustBar({ locale }: { locale: string }) {
    const t = await getTranslations({ locale });
    return (
        <div className="bg-primary text-black border-b border-b-primary-50 text-base" >
            <div className="container">
                <div className="flex items-center justify-between py-2">
                    <div><span className="inline-flex items-center gap-2 py-2 px-3 rounded-full bg-[#e9f6ee] text-black border border-[#cfe9d8] font-bold">{t('ecoBarLeft')}</span></div>
                    <div className="text-[12px] text-black">{t('ecoBarRight')}</div>
                </div>
            </div>
        </div>
    )
}