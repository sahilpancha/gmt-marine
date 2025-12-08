"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useSelector } from 'react-redux';

type NavItem = {
    href: string;
    label: string;
    role?: string[];
    isDropdown?: boolean;
    children?: NavItem[];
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
        {
            href: '#', label: 'landing_page', role: ['admin'], isDropdown: true, children: [
                {
                    href: '#', label: 'turkey', role: ['admin'], isDropdown: true, children: [
                        { href: `/${locale}/admin/landing-page/turkey/product`, label: 'add_price_list', role: ['admin'] },
                    ]
                },
                {
                    href: '#', label: 'dubai', role: ['admin'], isDropdown: true, children: [
                        { href: `/${locale}/admin/landing-page/dubai/product`, label: 'add_price_list', role: ['admin'] },
                    ]
                },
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

    type NavItemComponentProps = {
        item: NavItem;
        depth?: number;
    };

    // Recursively render nav items (supports nested dropdowns)
    function NavItemComponent({ item, depth = 0 }: NavItemComponentProps) {
        // If item has a role and current user doesn't have it, hide
        if (item.role && !item.role.includes(userRole)) return null;

        // Helper: determine if any descendant's href matches current pathname
        const isDescendantActive = (node?: NavItem): boolean => {
            if (!node) return false;
            if (pathname === node.href || pathname.startsWith(node.href + '/')) return true;
            if (node.children) {
                return node.children.some(child => isDescendantActive(child));
            }
            return false;
        };

        if (item.isDropdown && item.children && item.children.length > 0) {
            const visibleChildren = item.children.filter(c => !c.role || c.role.includes(userRole));
            if (visibleChildren.length === 0) return null;

            const initiallyOpen = visibleChildren.some(child => isDescendantActive(child));
            const [open, setOpen] = React.useState<boolean>(initiallyOpen);

            return (
                <div key={item.label + item.href} className="">
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`submenu-${item.label}-${depth}`}
                        onClick={() => setOpen(prev => !prev)}
                        className={`w-full flex items-center justify-between px-1 py-2 rounded  hover:bg-gray-50 text-gray-700`}
                    >
                        <span className={`ml-2 ${open ? 'whitespace-nowrap mx-2' : ''}`}>{t(item.label)}</span>
                        <span className={`mr-2 transition-transform ${open ? 'rotate-90' : ''}`}>▶</span>
                    </button>

                    {open && (
                        <div id={`submenu-${item.label}-${depth}`} className={`ml-${Math.min(8, depth * 2)} pl-4 flex flex-col gap-1 mt-1`}>
                            {visibleChildren.map(child => (
                                <NavItemComponent key={child.href + child.label} item={child} depth={depth + 1} />
                            ))}
                        </div>
                    )}
                </div>
            );
        }

        // Normal single link
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

        return (
            <Link
                key={item.href + item.label}
                href={item.href}
                className={`flex items-center gap-3 px-1 py-2 rounded ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50 text-gray-700'}`}
            >
                <span className="ml-2">{t(item.label)}</span>
            </Link>
        );
    }

    return (
        <nav className="flex flex-col gap-2">
            {newItems.map(item => (
                <NavItemComponent key={item.href + item.label} item={item} depth={0} />
            ))}
        </nav>
    );

}
