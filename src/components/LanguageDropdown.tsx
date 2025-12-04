'use client';

import React from "react";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button, Selection } from "@heroui/react";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next13-progressbar";
import { FaGlobe } from "react-icons/fa6";
import { turkeyLangOpt } from "@/utils/constant";


const locales = [
    { key: "en", label: "EN" },
    { key: "fr", label: "FR" },
    { key: "tr", label: "TR" },
];

function getLocaleFromPath(pathname: string | null | undefined) {
    if (!pathname) return "en";
    const segs = pathname.split('/').filter(Boolean);
    const first = segs[0];
    return locales.some(l => l.key === first) ? first : "en";
}

export default function LanguageDropdown() {
    const router = useRouter();
    const pathname = usePathname() ?? '/';
    const searchParams = useSearchParams();
    let dropDownOptions;

    const [selectedKeys, setSelectedKeys] = React.useState<Selection>(() => new Set([getLocaleFromPath(pathname)]));
    // keep selectedKeys in sync with url
    React.useEffect(() => {
        const key = getLocaleFromPath(pathname);
        setSelectedKeys(new Set([key]));
    }, [pathname]);

    const value = locales.find(locale => locale.key === Array.from(selectedKeys)[0])?.label || "English";

    const navigateToLocale = (localeKey: string) => {
        // preserve query string
        const query = searchParams?.toString();
        const segs = pathname.split('/').filter(Boolean); // ['en','home',...]
        if (segs.length && locales.some(l => l.key === segs[0])) {
            segs[0] = localeKey;
        } else {
            segs.unshift(localeKey);
        }
        const newPath = '/' + segs.join('/');
        router.push(query ? `${newPath}?${query}` : newPath);
    };

    const handleSelectionChange = (keys: Selection) => {
        setSelectedKeys(keys);
        const key = Array.from(keys)[0] as string | undefined;
        if (key) navigateToLocale(key);
    };
    
    switch (true) {
        case pathname.includes('turkey'):
            dropDownOptions = turkeyLangOpt;
            break;

        // case pathname.includes('india'):
        //     dropDownOptions = indiaLangOpt;
        //     break;

        default:
            dropDownOptions = locales;
    }

    return (
        <Dropdown>
            <DropdownTrigger className="min-w-[10px] bg-white">
                <Button className="capitalize" variant="bordered">
                    <FaGlobe className="text-blue-600" />
                    {value}
                </Button>
            </DropdownTrigger>
            <DropdownMenu
                disallowEmptySelection
                aria-label="Single selection example"
                selectedKeys={selectedKeys}
                selectionMode="single"
                variant="flat"
                onSelectionChange={handleSelectionChange}
            >
                {dropDownOptions.map((locale) => (
                    <DropdownItem key={locale.key}>{locale.label}</DropdownItem>
                ))}
            </DropdownMenu>
        </Dropdown>
    );
}