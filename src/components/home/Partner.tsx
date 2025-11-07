"use client";
import { Card, CardFooter, Image } from "@heroui/react";
import { useTranslations } from "next-intl";

const Partner = () => {
    const t = useTranslations()

    const cards = [
        {
            title: t('partner_card1_title'),
            description: t('partner_card1_desc')
        },
        {
            title: t('partner_card2_title'),
            description: t('partner_card2_desc')
        },
        {
            title: t('partner_card3_title'),
            description: t('partner_card3_desc')
        },
        {
            title: '72H Fast Delivery',
            description: 'All orders under 5 cartons per color & size are shipped within 72 hours after confirmation — ensuring fast dispatch and reliable B2B logistics.'
        },
        {
            title: 'Smart Logistics, Smarter Business',
            description: 'Forget container stock. With Dima Handle, you order only what you need — when you need it. Our compact packaging is optimized for air shipping, giving you fast 72h delivery, low transport costs, and zero stock pressure. Your capital stays free — your business stays agile.'
        }
    ]

    return (
        <>
            <section id="partner" className='bg-[#202020] py-16'>

                <div className="container flex flex-col lg:flex-row gap-10 lg:gap-16">

                    <div className="lg:flex-1">
                        <Card className="w-full h-full mx-auto overflow-hidden rounded-3xl">
                            <Image
                                removeWrapper
                                alt="Relaxing app background"
                                className="w-full h-full object-cover object-center"
                                src="/your-success.jpg"
                            />
                        </Card>
                    </div>



                    <div className="lg:flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 ">

                        {cards.map((partner, i) => (
                            <div
                                className={`partner-card px-6 py-8 rounded-[10px] shadow-[0_4px_15px_rgba(0,0,0,0.3)] border border-[#333] bg-[#2a2a2a] hover:bg-[#333] transition-all duration-500 cursor-pointer group relative overflow-hidden
                                    ${i === cards.length - 1 ? "md:col-span-2" : ""}`}
                                key={i}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-8px)';
                                    e.currentTarget.style.borderColor = '#8dc84b';
                                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(141, 200, 75, 0.15)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.borderColor = '#333';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
                                }}
                                onClick={() => {
                                    console.log(`Partner card ${i + 1} clicked`);
                                }}
                            >
                                {/* Hover Effect Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#8dc84b]/0 to-[#8dc84b]/0 group-hover:from-[#8dc84b]/5 group-hover:to-[#8dc84b]/10 transition-all duration-500"></div>

                                {/* Animated Border */}
                                <div className="absolute inset-0 rounded-[10px] border-2 border-transparent group-hover:border-[#8dc84b]/30 transition-all duration-500"></div>

                                <div className="relative z-10">
                                    {/* Card Number Indicator */}
                                    <div className="w-8 h-8 bg-[#8dc84b] rounded-full flex items-center justify-center text-white font-bold text-sm mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                        {i + 1}
                                    </div>

                                    <h3 className='text-white text-xl font-semibold mb-3 group-hover:text-[#8dc84b] transition-colors duration-300'>
                                        {partner.title}
                                    </h3>
                                    <p className="text-gray-300 mt-2 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                                        {partner.description}
                                    </p>

                                </div>
                            </div>
                        ))}

                        {/* <div
                            className="moq-card px-6 py-8 rounded-[10px] shadow-[0_4px_15px_rgba(0,0,0,0.3)] border border-[#333] bg-gradient-to-br from-[#2a2a2a] to-[#1f1f1f] hover:from-[#8dc84b]/10 hover:to-[#1f1f1f] transition-all duration-500 cursor-pointer group relative overflow-hidden"
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                                e.currentTarget.style.boxShadow = '0 15px 35px rgba(141, 200, 75, 0.2)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
                            }}
                        >
                            <div className="text-3xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                📦
                            </div>

                            <div>
                                <b className='text-[#8dc84b] text-lg block mb-2 group-hover:translate-x-1 transition-transform duration-300'>
                                    {t('moq_title')}
                                </b>
                                <p className="text-gray-300 text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                                    {t('moq_note')}
                                </p>
                            </div>

                            <div className="absolute top-4 right-4 bg-[#8dc84b] text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                Special Offer
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>


            < style jsx > {`
    .partner-card, .moq-card {
        position: relative;
        transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    
    .partner-card::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: linear-gradient(90deg, #8dc84b, transparent);
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.4s ease;
    }
    
    .partner-card:hover::after {
        transform: scaleX(1);
    }
    
    .moq-card {
        border-left: 4px solid transparent;
    }
    
    .moq-card:hover {
        border-left-color: #8dc84b;
    }
`}</ style>
        </>
    )
}

export default Partner



