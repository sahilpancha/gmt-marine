'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

type Props = {
    children: React.ReactNode;
    hideOn?: string[]; // paths (after locale) to hide on, e.g. ['became-a-partner']
};

export default function RouteAware({ children, hideOn = ['became-a-partner', 'reseller'] }: Props) {
    const pathname = usePathname() ?? '/';
    const segs = pathname.split('/').filter(Boolean); // ['en','became-a-partner', ...]
    // remove locale segment when present
    const pathAfterLocale = segs.length > 1 && segs[0].length === 2 ? segs.slice(1).join('/') : segs.join('/');
    const shouldHide = hideOn.some(h => {
        // match exact segment or prefix (so 'became-a-partner' and 'became-a-partner/foo' both match)
        return pathAfterLocale === h || pathAfterLocale.startsWith(`${h}/`);
    });

    if (shouldHide) return null;
    return <>{children}</>;
}