"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useSelector } from 'react-redux';

type NavItem = { href: string; label: string; role?: string[] };

export default function AdminNav({ locale }: { locale: string }) {
    const pathname = usePathname() || '/';
    const t = useTranslations();
    const userData = useSelector((state: any) => state?.UserData);
    const segs = pathname.split('/').filter(Boolean);
    const pathAfterLocale = segs.length > 1 && segs[0].length === 2 ? `/${segs.slice(1).join('/')}` : `/${segs.join('/')}`;
    const userRole = userData?.role; 
    const items: NavItem[] = [
        { href: `/${locale}/admin/dashboard`, label: 'sidebar_dashboard', role: ['admin'] },
        { href: `/${locale}/admin/product`, label: 'sidebar_product', role: ['admin'] },
        { href: `/${locale}/admin/delivery-management`, label: 'delivery_management', role: ['admin', 'delivery_manager'] },
        { href: `/${locale}/admin/production-management`, label: 'production_management', role: ['admin', 'production_manager'] },
        { href: `/${locale}/admin/customer-orders`, label: 'sidebar_orders', role: ['admin'] },
        { href: `/${locale}/admin/resellers`, label: 'sidebar_resellers', role: ['admin'] },
        { href: `/${locale}/admin/agents`, label: 'sidebar_agents', role: ['admin'] },
        { href: `/${locale}/admin/user-management`, label: 'sidebar_user_management', role: ['admin'] },
    ];

    const newItems = items.filter(item => item.role?.includes(userRole));

    return (
        <nav className="flex flex-col gap-2">
            {newItems.map(item => {
                const isActive = pathname === item.href || pathAfterLocale === item.href.replace(`/${locale}`, '') || pathname.startsWith(item.href + '/');
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-1 py-2 rounded ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50 text-gray-700'}`}
                        aria-current={isActive ? 'page' : undefined}
                    >
                        <span className="ml-2">{t(item.label)}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
