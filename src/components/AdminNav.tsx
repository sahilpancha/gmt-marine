"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavItem = { href: string; label: string };

export default function AdminNav({ locale }: { locale: string }) {
    const pathname = usePathname() || '/';
    const segs = pathname.split('/').filter(Boolean);
    // compute path after locale if present
    const pathAfterLocale = segs.length > 1 && segs[0].length === 2 ? `/${segs.slice(1).join('/')}` : `/${segs.join('/')}`;

    const items: NavItem[] = [
        { href: `/${locale}/admin/dashboard`, label: 'Dashboard' },
        { href: `/${locale}/admin/product`, label: 'Product' },
        { href: `/${locale}/admin/orders`, label: 'Orders' },
        { href: `/${locale}/admin/resellers`, label: 'Resellers' },
        { href: `/${locale}/admin/agents`, label: 'Agents' },
    ];

    return (
        <nav className="flex flex-col gap-2">
            {items.map(item => {
                const isActive = pathname === item.href || pathAfterLocale === item.href.replace(`/${locale}`, '') || pathname.startsWith(item.href + '/');
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50 text-gray-700'}`}
                        aria-current={isActive ? 'page' : undefined}
                    >
                        {/* <span className={`inline-block px-3 py-1 rounded-full text-sm ${isActive ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}>
                            {item.label.charAt(0)}
                        </span> */}
                        <span className="ml-2">{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
