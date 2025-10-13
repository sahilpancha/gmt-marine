import React from 'react';


export default function AuthLayout({ children }: { children: React.ReactNode }) {

    return (
        <div className="flex items-center justify-center w-full h-[calc(100vh-65px)] bg-[linear-gradient(135deg,#8DC84B,#ffffff)]">
            <div className={`flex flex-1 max-w-4xl shadow-lg rounded-[20px] h-[450px] bg-background`}>
                {/* left image area (fixed) */}
                <div>
                    <img
                        src="/hero-img.jpeg"
                        alt="Dima Handle"
                        className="w-full h-full object-cover rounded-ss-[20px] rounded-es-[20px]"
                    />
                </div>

                {/* right content area (children = page form) */}
                <div className={`flex flex-col max-w-full w-[450px] h-auto items-center justify-center p-6 relative`}>
                    <div className='font-poppins text-center mb-5'>
                        <h2 className='leading-normal'>dima handle</h2>
                        <p className='text-text-secondary text-[10px]'>THE ART OF STAINLESS & PVD FINISHES</p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}