"use client"
import React from 'react'
import { EnhancedWarrantyCard } from './ExpandableWarrantyCard'
import { useTranslations } from 'next-intl'

const WandC = () => {
    const t = useTranslations()
     
    return (
        <>
            <section id="warranty" className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center px-4 py-2 bg-[#8dc84b]/10 text-[#8dc84b] rounded-full text-sm font-semibold mb-4">
                            🛡️ QUALITY GUARANTEE
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            {t('w_header')}
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                          {t('w_sub_header')}
                        </p>
                    </div>

                    {/* Main Grid - All Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "./structure-svgrepo-com.svg",
                                title: t('w_structTitle'),
                                description: "",
                                items: [
                                    t('w_struct1'),
                                    t('w_struct2'),
                                    t('w_struct3'),
                                    t('w_struct4'),
                                    
                                ],
                                // badge: "EXCEPTIONAL WARRANTIES — UNIQUE WORLDWIDE",
                                badge: "EXCEPTIONAL WARRANTIES",
                               gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./finish-flag.svg",
                                title: t('w_finishTitle'),
                                description: "",
                                items: [
                                    t('w_finish1'),
                                    t('w_finish2'),
                                    t('w_finish3'),
                                    t('w_finish4')
                                ],
                                // badge: "EXCEPTIONAL WARRANTIES — UNIQUE WORLDWIDE",
                                badge: "EXCEPTIONAL WARRANTIES ",
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./iso-stack.svg",
                                title: "ISO 9227 — CORROSION RESISTANCE",
                                description: "",
                                items: [
                                    "Official TSE certification",
                                    "2.5–5× stronger than market average",
                                    "Internationally recognized standard",
                                    "Scientifically validated performance"
                                ],
                                badge: "TECHNICAL CERTIFICATIONS",
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./chemical-lab.svg",
                                title: "CHEMICAL RESISTANCE — 100 ACETONE RUBS",
                                description: "",
                                items: [
                                    "100 acetone rubs without degradation",
                                    "Industry’s toughest surface test",
                                    "2–4× stronger than standard finishes",
                                    "Ideal for pro kitchens, labs, hospitals"
                                ],
                                badge: "TECHNICAL CERTIFICATIONS",
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./wheel-alloy-wheel-svgrepo-com.svg",
                                title: "100% RECYCLABLE ALUMINIUM SCREWS",
                                description: "  ",
                                items: [
                                    "Competitors typically use rust-prone steel screws",
                                    "Aluminium screws remain non-oxidizing for life",
                                    "100% recyclable at end-of-life",
                                    "Minimal environmental impact"
                                ],
                                badge: "ECO INNOVATION",
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./ecological-person-svgrepo-com.svg",
                                title: "ECOLOGICAL PVDuv PROCESS",
                                description: "",
                                items: [
                                    "Solvent-free, clean technology",
                                    "25+ years lifespan vs 5–10 years market",
                                    "Fewer replacements = less waste",
                                    "Environmental compliance"
                                ],
                                badge: "ECO INNOVATION",
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            }
                        ].map((card, index) => (
                            <EnhancedWarrantyCard key={index} card={card} index={index} />
                        ))}
                    </div>

                    {/* Trust Metrics */}
                    <div className="mt-20 bg-white rounded-3xl p-8 border border-gray-200 shadow-lg">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { number: "10+", label: "Years Warranty", icon: "🛡️" },
                                { number: "50+", label: "Countries Served", icon: "🌍" },
                                { number: "100K+", label: "Products Installed", icon: "⚡" },
                                { number: "99.8%", label: "Customer Satisfaction", icon: "⭐" }
                            ].map((stat, index) => (
                                <div key={index} className="text-center group">
                                    <div className="text-2xl mb-2 opacity-70 group-hover:scale-110 transition-transform duration-300">
                                        {stat.icon}
                                    </div>
                                    <div className="text-3xl font-bold text-[#8dc84b] mb-1">{stat.number}</div>
                                    <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default WandC



