// /app/[locale]/reseller-page/page.tsx
"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

const sectionFade = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
    viewport: { once: true, amount: 0.2 },
});

export default function ResellerPage() {
    const t = useTranslations();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');

    return (
        <main className="bg-white text-gray-800">
            Reseller Page
        </main>
    )
}