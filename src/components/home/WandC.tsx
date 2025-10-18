"use client"
import React, { useState, useEffect, useRef } from 'react'
import { EnhancedWarrantyCard } from './ExpandableWarrantyCard'
import { useTranslations } from 'next-intl'
import { AnimatedCounter } from './AnimatedCounter'



const WandC = () => {
    const t = useTranslations()
     
    return (
        <>
            <section id="warranty" className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        {/* <div className="inline-flex items-center px-4 py-2 bg-[#8dc84b]/10 text-[#8dc84b] rounded-full text-sm font-semibold mb-4">
                            🛡️ QUALITY GUARANTEE
                        </div> */}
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
                                title: t('w_blockTitle'),
                                description: "",
                                items: [
                                    t('w_struct1'),
                                    t('w_struct2'),
                                    t('w_struct3'),
                                    t('w_struct4'),
                                    
                                ],
                                badge: t('w_and_d_1'),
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
                                badge: t('w_and_d_1'),
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./iso-stack.svg",
                                title: t('w_isoTitle'),
                                description: "",
                                items: [
                                    t('w_iso1'),
                                    t('w_iso2'),
                                    t('w_iso3'),
                                    t('w_iso4'),
                                    
                                ],
                                badge: t('w_and_d_2'),
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./chemical-lab.svg",
                                title: t('w_acetTitle'),
                                description: "",
                                items: [
                                    t('w_acet1'),
                                    t('w_acet2'),
                                    t('w_acet3'),
                                    t('w_acet4'),
                                   
                                ],
                                badge: t('w_and_d_2'),
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./wheel-alloy-wheel-svgrepo-com.svg",
                                title: t('w_screwTitle'),
                                description: "  ",
                                items: [
                                    t('w_screw1'),
                                    t('w_screw2'),
                                    t('w_screw3'),
                                    t('w_screw4'),
                                    
                                ],
                                badge: t('w_and_d_3'),
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            },
                            {
                                icon: "./ecological-person-svgrepo-com.svg",
                                title: t('w_pvdTitle'),
                                description: "",
                                items: [
                                    t('w_pvd1'),
                                    t('w_pvd2'),
                                    t('w_pvd3'),
                                    t('w_pvd4'),
                                    
                                ],
                                badge: t('w_and_d_3'),
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            }
                        ].map((card, index) => (
                            <EnhancedWarrantyCard key={index} card={card} index={index} />
                        ))}
                    </div>


                </div>
            </section>
        </>
    )
}

export default WandC


