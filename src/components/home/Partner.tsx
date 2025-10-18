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
        }
    ]

    return (
        <>
            <section id="partner" className='bg-[#202020] py-16'>
                {/* <div className="h-30 mb-10 sm:mb-4 md:mb-2 flex flex-col justify-center">
                    <h2 className='text-[40px] font-bold text-white'>{t('partner_title')}</h2>
                    <p className="text-white text-lg opacity-90">{t('partner_sub')}</p>
                </div> */}
                <div className="h-30 mb-20 sm:mb-4 md:mb-2 flex flex-col justify-center items-center text-center">
                    <h2 className="text-[40px] font-bold text-white">{t('partner_title')}</h2>
                    <p className="text-white text-lg opacity-90">{t('partner_sub')}</p>
                </div>
                <div className="container flex flex-col lg:flex-row gap-10 lg:gap-16">
                    {/* Left Content */}
                    <div className='lg:flex-1'>
                        <Card className="w-full h-[600px] col-span-12 sm:col-span-7 group overflow-hidden">
                            <Image
                                removeWrapper
                                alt="Relaxing app background"
                                className="z-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                src="/handle_banner.jpg"
                            />
                            {/* <CardFooter className="absolute z-10 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 via-black/60 to-transparent backdrop-blur-sm flex-col items-start w-full p-4">
                                <p className="text-tiny text-white/80 uppercase font-bold">{t('partner_title')}</p>
                                <h4 className="text-white font-medium text-2xl">{t('partner_sub')}</h4>
                            </CardFooter> */}
                        </Card>
                    </div>

                    {/* Right Content - Cards Grid */}
                    <div className="lg:flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Partner Cards */}
                        {cards.map((partner, i) => (
                            <div
                                className="partner-card px-6 py-8 rounded-[10px] shadow-[0_4px_15px_rgba(0,0,0,0.3)] border border-[#333] bg-[#2a2a2a] hover:bg-[#333] transition-all duration-500 cursor-pointer group relative overflow-hidden"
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

                                    {/* Learn More Link */}
                                    {/* <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                        <span className="text-[#8dc84b] text-sm font-medium flex items-center gap-1">
                                            Learn more
                                            <span className="text-xs transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                                        </span>
                                    </div> */}
                                </div>
                            </div>
                        ))}

                        {/* MOQ Card - Special Styling */}
                        <div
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
                            {/* Special Icon/Emoji */}
                            <div className="text-3xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                📦
                            </div>

                            <div>
                                <b className='text-[#8dc84b] text-lg block mb-2 group-hover:translate-x-1 transition-transform duration-300'>
                                    {t('moq_title')}
                                </b>
                                <p className="text-gray-300 text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                                    {/* Orders below 240 pcs are available via local resellers. */}
                                    {t('moq_note')}
                                </p>
                            </div>

                            {/* Special Badge */}
                            <div className="absolute top-4 right-4 bg-[#8dc84b] text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                Special Offer
                            </div>
                        </div>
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



