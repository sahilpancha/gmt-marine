"use client";

import { usePathname, useRouter, useParams } from 'next/navigation';
import React from 'react';
import { FaAngleLeft } from 'react-icons/fa6';


export default function AuthLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
    const router = useRouter();
    const isLogin = pathname.includes('login');

    return (
        <div className="flex items-center justify-center w-full h-[calc(100vh-65px)] bg-[linear-gradient(135deg,#8DC84B,#ffffff)]">
            <div className={`flex flex-1 ${isLogin ? "max-w-4xl" : "max-w-6xl"} shadow-lg rounded-[20px] ${isLogin ? "h-[450px]" : "h-[550px]"} bg-white`}>
                {/* left image area (fixed) */}
                <div>
                    <img
                        src="/hero-img.jpeg"
                        alt="Dima Handle"
                        className="w-full h-full object-cover rounded-ss-[20px] rounded-es-[20px]"
                    />
                </div>

                {/* right content area (children = page form) */}
                <div className={`flex flex-col max-w-full ${isLogin ? "w-[450px]" : "w-[650px]"} h-auto items-center justify-center p-6 relative`}>
                    {/* <div className='absolute top-6 left-6 cursor-pointer text-2xl text-gray-600' onClick={() => router.push(`/${locale}`)}>
                        <FaAngleLeft />
                    </div> */}
                    <div className='font-poppins mb-5'>
                        <h2>dima handle</h2>
                        <p className='text-text-secondary text-[8px]'>THE ART OF STAINLESS & PVD FINISHES</p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}