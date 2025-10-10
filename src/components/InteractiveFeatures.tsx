"use client";

import { useTranslations } from "next-intl";

export default function InteractiveFeatures() {
    const t = useTranslations()

    return (
        <section id="about" className=' bg-[#f8f9fa]'>
            <div className="container">
                <h2 className="text-center text-[40px] font-bold">
                    {t('why_title')}
                </h2>

                <p className="text-text-secondary pb-[30px] text-center">{t('why_sub')}</p>

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {[
                        {
                            // title: "One Perfect Design",
                            title: t("why_feature1_title"),
                            description: t("why_feature1_desc"),
                            icon: "./design-keyboard-svgrepo-com.svg"
                        },
                        {
                            title: t("why_feature2_title"),
                            description: t("why_feature2_desc"),
                            icon: "./design-keyboard-svgrepo-com.svg"
                        },
                        {
                            title: t("why_feature3_title"),
                            description: t("why_feature3_desc"),
                            icon: "./design-keyboard-svgrepo-com.svg"
                        },
                        {
                            title: t("why_feature4_title"),
                            description: t("why_feature4_desc"),
                            icon: "./design-keyboard-svgrepo-com.svg"
                        }
                    ].map((feature, i) => (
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
                                <div className='w-[50px] pb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3'>
                                    <img
                                        src={feature.icon}
                                        alt={feature.title}
                                        className="transition-all duration-300 group-hover:brightness-110"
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

                                {/* Learn more link that appears on hover */}
                                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                    <button className="text-[#8dc84b] font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all duration-300">
                                        Learn more
                                        <span className="text-xs">→</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action button */}
                <div className="text-center mt-8">
                    <button className="bg-[#8dc84b] text-white px-6 py-3 rounded-md font-medium hover:bg-[#7bb43a] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl">
                        {t("why_feature_button")}
                    </button>
                </div>
            </div>
        </section>
    );
}
