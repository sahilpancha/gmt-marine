import React from 'react'
import Link from 'next/link'
import ResellerNav from '@/components/ResellerNav'
import ResellerHeaderUser from '@/components/ResellerHeaderUser'
import SidebarUser from '@/components/SidebarUser'

type Props = {
    children: React.ReactNode
    params: { locale: string }
}

export default function Layout({ children, params }: Props) {
    const locale = params?.locale || 'en'

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Top header */}
            <header className="w-full bg-white shadow-sm">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-3">
                            <Link href={`/${locale}`} className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">DH</div>
                                <span className="font-semibold text-lg text-gray-800">dima handle</span>
                            </Link>
                        </div>

                        <div className="flex items-center gap-4">
                            <ResellerHeaderUser />
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex flex-1">
                {/* Sidebar */}
                <aside className="w-80 bg-white shadow-md p-6 border-r">
                    <div className="flex flex-col h-full justify-between">
                        <div>
                            {/* Sidebar user */}
                            {/* @ts-ignore */}
                            <SidebarUser />

                            {/* Reseller navigation (client) */}
                            <div>
                                {/* Client component renders active link state based on pathname */}
                                {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
                                {/* @ts-ignore */}
                                <ResellerNav locale={locale} />
                            </div>
                        </div>

                        <div className="mt-6 text-sm text-gray-600">
                            <div className="mb-3">Membership expires on 24 May, 2025</div>
                            <div className="mb-4">Membership ID: 21423</div>
                            <Link href={`/${locale}`} className="text-red-600">Logout</Link>
                        </div>
                    </div>
                </aside>

                {/* Main content area */}
                <main className="flex-1 p-8 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    )
}