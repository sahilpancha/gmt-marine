"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useSelector } from 'react-redux';

type NavItem = {
    href: string;
    label: string;
    role?: string[],
    isDropdown?: boolean,
    children?: NavItem[]
};

export default function AdminNav({ locale }: { locale: string }) {
    const pathname = usePathname() || '/';
    const t = useTranslations();
    const userData = useSelector((state: any) => state?.UserData);
    const segs = pathname.split('/').filter(Boolean);
    const pathAfterLocale = segs.length > 1 && segs[0].length === 2 ? `/${segs.slice(1).join('/')}` : `/${segs.join('/')}`;
    const userRole = userData?.role;
    const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);

    const items: NavItem[] = [
        { href: `/${locale}/admin/dashboard`, label: 'sidebar_dashboard', role: ['admin'] },
        { href: `/${locale}/admin/product`, label: 'sidebar_product', role: ['admin'] },

        // ✅ Dropdown parent (no href)
        {
            href: '#', label: 'price_list', role: ['admin'], isDropdown: true, children: [
                { href: `/${locale}/admin/price-list/add-price-list`, label: 'add_price_list', role: ['admin'] },
                { href: `/${locale}/admin/price-list/manage-price-list`, label: 'manage_price_list', role: ['admin'] },
            ]
        },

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
                // Handle Dropdown Menus
                if ((item as any).isDropdown) {
                    const children = (item as any).children.filter((child: any) =>
                        child.role?.includes(userRole)
                    );

                    const isDropdownActive = children.some((child: any) =>
                        pathname.startsWith(child.href)
                    );
                    const isOpen = openDropdown === item.label || isDropdownActive;

                    return (
                        <div key={item.label}>
                            {/* Parent dropdown button */}
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={`submenu-${item.label}`}
                                onClick={() => setOpenDropdown(prev => prev === item.label ? null : item.label)}
                                className={`w-full flex items-center justify-between px-1 py-2 rounded hover:bg-gray-50 text-gray-700
                                `}
                            >
                                <span className={`ml-2 ${isOpen ? 'whitespace-nowrap mx-2' : ''}`}>{t(item.label)}</span>
                                <span className={`mr-2 transition-transform ${isOpen ? 'rotate-90' : ''}`}>
                                    ▶
                                </span>
                            </button>

                            {/* Children links */}
                            {isOpen && (
                                <div id={`submenu-${item.label}`} className="ml-6 flex flex-col gap-1 mt-1">
                                    {children.map((child: any) => {
                                        const isActive = pathname === child.href || pathname.startsWith(child.href + '/');

                                        return (
                                            // <Link
                                            //     key={child.href}
                                            //     href={child.href}
                                            //     className={`px-1 py-2 rounded text-sm 
                                            //         ${isActive ? 'bg-primary/10 text-primary font-semibold p-4' : 'hover:bg-gray-50 text-gray-700'}`}
                                            // >
                                            //     {t(child.label)}
                                            // </Link>
                                            <Link
                                                key={child.href}
                                                href={child.href}
                                                className={`
        rounded text-sm
        ${isActive
                                                        ? 'p-4 bg-primary/10 text-primary font-semibold'
                                                        : 'p-2 hover:bg-gray-50 text-gray-700'
                                                    }
    `}
                                            >
                                                {t(child.label)}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                }

                // Normal items
                const isActive =
                    pathname === item.href ||
                    pathname.startsWith(item.href + '/');

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-1 py-2 rounded 
                        ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50 text-gray-700'}`}
                    >
                        <span className="ml-2">{t(item.label)}</span>
                    </Link>
                );
            })}
        </nav>
    );

}
