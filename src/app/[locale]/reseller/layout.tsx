import React from 'react'
import Link from 'next/link'
import ResellerNav from '@/components/ResellerNav'
import ResellerHeaderUser from '@/components/ResellerHeaderUser'

type Props = {
    children: React.ReactNode
    params: { locale: string }
}

export default function Layout({ children, params }: Props) {
    const locale = params?.locale || 'en'

    return (
        <div className="h-screen flex flex-col bg-gray-50">
            {/* Top header */}
            <header className="w-full bg-primary-50 shadow-sm overflow-hidden">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-3">
                            <Link href={`/${locale}`}>
                                <img src="/logo.jpeg" alt="dima handle" className="h-16" />
                            </Link>
                        </div>

                        <div className="flex items-center gap-4">
                            <ResellerHeaderUser />
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <aside className="w-80 bg-white shadow-md p-6 border-r">
                    <div className="flex flex-col h-full justify-between">
                        <div>
                            <ResellerNav locale={locale} />
                        </div>
                    </div>
                </aside>

                {/* Main content area */}
                <main className="flex-1 p-4 overflow-auto bg-background">
                    {children}
                </main>
            </div>
        </div>
    )
}