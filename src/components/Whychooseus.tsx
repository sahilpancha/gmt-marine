"use client";

import { useTranslations } from "next-intl";

export default function Whychooseus() {
    const t = useTranslations()

    const cards = [
        {
            // title: "One Perfect Design",
            title: t("why_feature1_title"),
            description: t("why_feature1_desc"),
            // icon: "./design-keyboard-svgrepo-com.svg"
            icon: "./one-perfect-design-new.png"
        },
        {
            title: t("why_feature2_title"),
            description: t("why_feature2_desc"),
            // icon: "./design-keyboard-svgrepo-com.svg"
            icon: "./pdvu-removed-bg.png"
        },
        {
            title: t("why_feature3_title"),
            description: t("why_feature3_desc"),
            // icon: "./design-keyboard-svgrepo-com.svg"
            icon: "./vertical-integration-new.png"
        },
        {
            title: t("why_feature4_title"),
            description: t("why_feature4_desc"),
            // icon: "./design-keyboard-svgrepo-com.svg"
            icon: "./bg-remove-b2b.png"
            // icon: "./b2b_exclusive-removebg.png"
        }
    ]

    // const sections = [
    //     {
    //         icon: <Leaf className="w-10 h-10 text-green-600 drop-shadow-md" />,
    //         title: "HEAVY-METAL-FREE TECHNOLOGY",
    //         text: "No nickel. No chrome. No cobalt. Our eco-PVDuv process is 100% solvent-free and heavy-metal-free, protecting both people and the planet. The new standard of sustainable decorative hardware.",
    //         color: "from-green-100 to-green-50",
    //     },
    //     {
    //         icon: <Layers className="w-10 h-10 text-gray-700 drop-shadow-md" />,
    //         title: "ONE PERFECT DESIGN",
    //         text: "Timeless. Durable. Eco-friendly. Each Dima Handle blends modern elegance with mechanical strength — designed to last for generations.",
    //         color: "from-gray-100 to-gray-50",
    //     },
    //     {
    //         icon: <Sparkles className="w-10 h-10 text-amber-500 drop-shadow-md" />,
    //         title: "EXCLUSIVE PVDuv FINISH",
    //         text: "Our proprietary PVDuv coating delivers unmatched brilliance, resistance, and longevity — available only from Dima Handle.",
    //         color: "from-amber-50 to-yellow-50",
    //     },
    //     {
    //         icon: <Factory className="w-10 h-10 text-gray-800 drop-shadow-md" />,
    //         title: "VERTICAL INTEGRATION",
    //         text: "From stainless steel to final assembly, every step happens in-house. That means total quality control and flawless finishing — every time.",
    //         color: "from-blue-50 to-cyan-50",
    //     },
    //     {
    //         icon: <Handshake className="w-10 h-10 text-blue-600 drop-shadow-md" />,
    //         title: "B2B EXCLUSIVE",
    //         text: "We work directly with distributors and professionals. No middlemen. Better margins. Exclusive access to our limited-edition finishes — available only from Dima Handle.",
    //         color: "from-indigo-50 to-sky-50",
    //     },
    //     {
    //         icon: <Shield className="w-10 h-10 text-slate-700 drop-shadow-md" />,
    //         title: "EXCEPTIONAL WARRANTIES — UNIQUE WORLDWIDE",
    //         text: "Pull & mechanism: lifetime mechanical resistance (when properly installed). Stainless-steel material: premium certified grade. Aluminium screws: 100% recyclable — a world first. PVDuv finish warranty: 3 years for interior use.",
    //         color: "from-slate-50 to-gray-50",
    //     },
    //     {
    //         icon: <Recycle className="w-10 h-10 text-green-700 drop-shadow-md" />,
    //         title: "ECO INNOVATION",
    //         text: "100% recyclable aluminium screws → zero rust, zero waste. Ecological PVDuv process → solvent-free, clean, and durable (25+ years lifespan). Fewer replacements = less waste.",
    //         color: "from-lime-50 to-emerald-50",
    //     },
    // ];

    return (
        <section id="about" className=' bg-[#f8f9fa]'>
            <div className="container">
                <h2 className="text-center text-[40px] font-bold">
                    {t('why_title')}
                </h2>

                <p className="text-text-secondary pb-[30px] text-center">{t('why_sub')}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:grid-cols-4">
                    {cards.map((feature, i) => (
                        <div
                            // className="rounded-md bg-[#fff] pt-12 pb-12 p-4 border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300 cursor-pointer group relative overflow-hidden hover:shadow-[0_8px_25px_rgba(141,200,75,0.3)] hover:border-[#bfde9cfc]"
                            className="rounded-md bg-[#fff] pt-12 pb-12 p-4 border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300 cursor-pointer group relative overflow-hidden hover:shadow-[0_8px_20px_rgba(141,200,75,0.2)] hover:border-[#bfde9cfc]"
                            key={i}
                            onClick={() => console.log(`Feature ${i + 1} clicked`)}
                        >
                            {/* Shine effect */}
                            <div className="absolute inset-0 overflow-hidden">
                                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
                            </div>

                            {/* Gradient background effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#8dc84b]/0 to-[#8dc84b]/5 group-hover:from-[#8dc84b]/10 group-hover:to-[#8dc84b]/20 transition-all duration-500"></div>

                            <div className='relative z-10'>

                                <div className='w-[90px] pb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3'>
                                    <img
                                        src={feature.icon}
                                        alt={feature.title}
                                        className="w-full h-auto transition-all duration-300 group-hover:brightness-110"
                                    />
                                </div>
                                <div>
                                    <h3 className="transition-colors duration-300 group-hover:text-[#8dc84b] font-semibold">
                                        {feature.title}
                                    </h3>
                                    <p className="text-text-secondary mt-2 transition-all duration-500 group-hover:text-gray-700">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
