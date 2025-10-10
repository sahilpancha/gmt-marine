"use client"
import React, { useState, useEffect, useRef } from 'react'
import { EnhancedWarrantyCard } from './ExpandableWarrantyCard'
import { useTranslations } from 'next-intl'

const AnimatedCounter = ({ value, duration = 2000 }: any) => {
    const [count, setCount] = useState(0)
    const [isVisible, setIsVisible] = useState(false)
    const counterRef = useRef(null)

    // Parse the number from string (handles "10+", "50+", "100K+", "99.8%")
    const parseValue = (val: any) => {
        const numStr = val.replace(/[^0-9.]/g, '')
        return parseFloat(numStr)
    }

    // Format the number back to original style
    const formatValue = (num: any) => {
        if (value.includes('K')) {
            return `${Math.floor(num)}K+`
        } else if (value.includes('%')) {
            return `${num.toFixed(1)}%`
        } else if (value.includes('+')) {
            return `${Math.floor(num)}+`
        }
        return Math.floor(num).toString()
    }

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                }
            },
            { threshold: 0.1 }
        )

        if (counterRef.current) {
            observer.observe(counterRef.current)
        }

        return () => {
            if (counterRef.current) {
                observer.unobserve(counterRef.current)
            }
        }
    }, [])

    useEffect(() => {
        if (!isVisible) return

        const targetValue = parseValue(value)
        const startTime = Date.now()
        const startValue = 0

        const animate = () => {
            const now = Date.now()
            const progress = Math.min((now - startTime) / duration, 1)
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4)
            const currentValue = startValue + (targetValue - startValue) * easeOutQuart

            setCount(currentValue)

            if (progress < 1) {
                requestAnimationFrame(animate)
            }
        }

        animate()
    }, [isVisible, value, duration])

    return (
        <span ref={counterRef}>
            {formatValue(count)}
        </span>
    )
}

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
                                badge: "EXCEPTIONAL WARRANTIES ",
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
                                badge: "TECHNICAL CERTIFICATIONS",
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
                                badge: "TECHNICAL CERTIFICATIONS",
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
                                badge: "ECO INNOVATION",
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
                                badge: "ECO INNOVATION",
                                gradient: "from-green-500/10 to-green-600/5",
                                hoverColor: "green"
                            }
                        ].map((card, index) => (
                            <EnhancedWarrantyCard key={index} card={card} index={index} />
                        ))}
                    </div>

                    {/* Trust Metrics with Animated Counters */}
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
                                    <div className="text-3xl font-bold text-[#8dc84b] mb-1">
                                        <AnimatedCounter value={stat.number} duration={2000} />
                                    </div>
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


