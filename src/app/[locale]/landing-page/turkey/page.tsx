'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import HandlesInDailyLife from '@/components/landing-page/HandlesInDailyLife';
import ProductCatalog from '@/components/landing-page/ProductCatalog';
import FloatingCartButton from '@/components/landing-page/FloatingCartButton';
import CartDrawer from '@/components/landing-page/CartDrawer';
import { CartProvider } from '@/contexts/CartContext';
import { FiShoppingCart } from "react-icons/fi";
import { FiMessageCircle } from "react-icons/fi";
import { GrDeliver } from "react-icons/gr";
import { FaWhatsapp } from "react-icons/fa6";
import { Toaster } from 'react-hot-toast';
import { useTranslations } from 'next-intl';
import productService from '@/services/product-service';
import { DateTimeToDate_String } from '@/utils/dateFormat';
import { Digits, HttpStatusCode } from '@/utils/enums';
import { Pagination } from '@/models/base-type';
import { PAGINATION } from '@/utils/constant';
import finishService from '@/services/finish-service';



interface IFilter {
    search: string;
    country?: string;
}

const initialState: IFilter = {
    search: '',
};

export default function TurkeyLandingPage() {
    const t = useTranslations();
    // State for delivery banner
    const [showDeliveryBanner, setShowDeliveryBanner] = React.useState(true);
    const [products, setProducts] = useState<Array<any>>([])
    const totalCountRef = React.useRef(Digits.One);
    const pageRef = React.useRef<Pagination>(PAGINATION);
    const formRef = React.useRef<any>(null);
    const [finishes, setFinishes] = React.useState<any[]>([]);


    React.useEffect(() => {
        (async function fetchAllResellerOrders() {
            fetchAllProducts(formRef.current?.values || initialState);
            await fetchFinishes();
        })();
        return () => {
            setProducts([]);
        };
    }, []);

    const fetchFinishes = async () => {
        try {
            const response: any = await finishService.getAllFinishes();
            if (response?.data?.statusCode === HttpStatusCode.Success) {
                setFinishes(response?.data?.data || []);
            }
        } catch (error) {
            console.error('Error fetching finishes:', error);
        }
    };
    const fetchAllProducts = async (filter: IFilter) => {
        await productService
            .getAllProducts(
                filter?.search ? filter?.search : '',
                pageRef.current,
                'turkey',
            )
            .then((response: any) => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    totalCountRef.current = response?.data?.data?.total;
                    const responseData = response?.data?.data?.rows;
                    console.log("🚀 ~ fetchAllProducts ~ responseData:", responseData)

                    const mapResponseToColumns = (res: any, index: number) => {
                        return {
                            id: Number(res.id),
                            index: index + 1,
                            name: res?.name ?? '',
                            description: res?.description ?? '',
                            price: res?.price ?? '',
                            primary_image: res?.primary_image ?? '',
                            secondary_image: res?.secondary_image ?? '',
                            color_id: res?.color_id ?? '',
                            createdAt: res?.createdAt ? DateTimeToDate_String(res?.createdAt) : ``,
                        };
                    };

                    const customResponse = responseData.map(mapResponseToColumns);
                    setProducts(customResponse);
                }
            });
    };
    // Section 2 
    const offers = [
        {
            discount: '10%',
            range: `100 - 499 ${t('pieces')}`,
            color: 'from-orange-400 to-orange-500',
            bgColor: 'bg-orange-50',
            borderColor: 'border-orange-200',
            iconColor: 'text-orange-500',
            popular: false
        },
        {
            discount: '20%',
            range: `500 - 999 ${t('pieces')}`,
            color: 'from-orange-500 to-orange-600',
            bgColor: 'bg-orange-100',
            borderColor: 'border-orange-300',
            iconColor: 'text-orange-600',
            popular: true
        },
        {
            discount: '30%',
            range: `1000+ ${t('pieces')}`,
            color: 'from-orange-600 to-orange-700',
            bgColor: 'bg-orange-50',
            borderColor: 'border-orange-200',
            iconColor: 'text-orange-600',
            popular: false
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeInOut" as const
            }
        }
    };

    // Section 3
    const features = [
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            ),
            title: `${t('turkey_landing_page_s3_card1_title')}`,
            items: [
                `${t('turkey_landing_page_s3_card1_point1')}`,
                `${t('turkey_landing_page_s3_card1_point2')}`,
                `${t('turkey_landing_page_s3_card1_point3')}`,
            ],
            description: `${t('turkey_landing_page_s3_card1_des')}`,
            bgColor: "bg-emerald-50",
            iconColor: "text-emerald-600"
        },
        {
            icon: (
                <GrDeliver size={27} />
            ),
            title: `${t('turkey_landing_page_s3_card2_title')}`,
            items: [
                `${t('turkey_landing_page_s3_card2_point1')}`,
                `${t('turkey_landing_page_s3_card2_point2')}`,
                `${t('turkey_landing_page_s3_card2_point3')}`,
            ],
            description: "",
            bgColor: "bg-emerald-50",
            iconColor: "text-emerald-600"
        },
        {
            icon: (
                <FaWhatsapp size={30} />
                // <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                //     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                // </svg>
            ),
            title: `${t('turkey_landing_page_s3_card3_title')}`,
            items: [
                `${t('turkey_landing_page_s3_card3_point1')}`,
                `${t('turkey_landing_page_s3_card3_point2')}`,
                `${t('turkey_landing_page_s3_card3_point3')}`,
            ],
            description: "",
            bgColor: "bg-emerald-50",
            iconColor: "text-emerald-600"
        }
    ];

    // Section 4
    const sectionFourFeatures = [
        {
            text: `${t('turkey_landing_page_s4_point1')}`,
            icon: "✦"
        },
        {
            text: `${t('turkey_landing_page_s4_point2')}`,
            icon: "●"
        },
        {
            text: `${t('turkey_landing_page_s4_point3')}`,
            icon: "●"
        },
        {
            text: `${t('turkey_landing_page_s4_point4')}`,
            icon: "●"
        }
    ];
    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5
            }
        }
    };

    // Section 5
    const cards = [
        {
            image: "/landing-page/living_room.avif",
            title: `${t('turkey_landing_page_s5_card1_title')}`,
            subtitle: `${t('turkey_landing_page_s5_card1_des')}`
        },
        {
            image: "/landing-page/office.avif",
            title: `${t('turkey_landing_page_s5_card2_title')}`,
            subtitle: `${t('turkey_landing_page_s5_card2_des')}`
        },
        {
            image: "/landing-page/wardrobe.avif",
            title: "Wardrobe",
            subtitle: "Cabinets & Wardrobes"
        },
        {
            image: "/landing-page/bedroom.avif",
            title: "Bedroom",
            subtitle: "Dressers & Nightstands"
        },
        {
            image: "/landing-page/storage_room.avif",
            title: "Storage Room",
            subtitle: "Vanities & Storage"
        },
        {
            image: "/landing-page/living_room.avif",
            title: "Living Room",
            subtitle: "Furniture & Cabinets"
        }
    ]

    console.log("Products : ", products);
    

    return (
        <CartProvider>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
                {/* Free & Fast Delivery Banner */}
                {showDeliveryBanner && (
                    <motion.div
                        initial={{ opacity: 0, y: -50, x: 50 }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            x: 0,
                            scale: [1, 1.02, 1]
                        }}
                        exit={{ opacity: 0, y: -50, x: 50 }}
                        transition={{
                            duration: 0.5,
                            ease: "easeOut",
                            scale: {
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }
                        }}
                        className="fixed top-5 right-4 z-50 mt-14"
                    >
                        {/* Animated ring effect */}
                        <motion.div
                            className="absolute inset-0 rounded-2xl"
                            animate={{
                                boxShadow: [
                                    "0 0 0 0px rgba(16, 185, 129, 0.4)",
                                    "0 0 0 8px rgba(16, 185, 129, 0)",
                                    "0 0 0 0px rgba(16, 185, 129, 0)"
                                ]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />

                        <div className="relative bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 border-2 border-emerald-300 rounded-2xl shadow-2xl overflow-hidden max-w-sm">
                            {/* Decorative background pattern */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400 rounded-full blur-3xl"></div>
                                <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-400 rounded-full blur-2xl"></div>
                            </div>

                            {/* Content */}
                            <div className="relative px-6 py-4 flex items-start gap-4">
                                {/* Icon */}
                                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                                        <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                                    </svg>
                                </div>

                                {/* Text Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-lg font-bold text-emerald-900">
                                            {t('turkey_landing_page_floating_badge_title')}
                                        </h3>
                                        {/* <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        >
                                            <span className="text-xl">🚚</span>
                                        </motion.div> */}
                                    </div>
                                    <p className="text-sm text-emerald-700 leading-relaxed">
                                        {t('turkey_landing_page_floating_badge_des')} <span className="font-bold text-emerald-900">{t('turkey_landing_page_floating_badge_des2')}</span>
                                    </p>
                                    <div className="mt-2 flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                                        <p className="text-xs text-emerald-600 font-medium">
                                            {t('turkey_landing_page_floating_badge_point')}
                                        </p>
                                    </div>
                                </div>

                                {/* Close Button */}
                                <motion.button
                                    whileHover={{ scale: 1.1, rotate: 90 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setShowDeliveryBanner(false)}
                                    className="flex-shrink-0 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200 group"
                                    aria-label="Close banner"
                                >
                                    <svg className="w-4 h-4 text-emerald-700 group-hover:text-emerald-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </motion.button>
                            </div>

                            {/* Bottom accent line */}
                            <div className="h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400"></div>
                        </div>
                    </motion.div>
                )}

                {/* Hero Section */}
                <section className="relative overflow-hidden">
                    {/* Decorative Background Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute -top-20 sm:-top-40 -right-20 sm:-right-40 w-48 h-48 sm:w-96 sm:h-96 bg-emerald-200/30 rounded-full blur-3xl"></div>
                        <div className="absolute top-1/2 -left-16 sm:-left-32 w-40 h-40 sm:w-80 sm:h-80 bg-amber-200/20 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative container px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
                        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">

                            {/* Left Content */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="space-y-6 sm:space-y-8 order-1 lg:order-1"
                            >
                                {/* Tagline */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full"
                                >
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    <span className="text-xs sm:text-sm font-medium text-emerald-800">
                                        {t('turkey_landing_page_s1_title1')}
                                    </span>
                                </motion.div>

                                {/* Main Heading */}
                                <div className="space-y-3 sm:space-y-4">
                                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                                        <span className="text-slate-900">{t('turkey_landing_page_s1_title2')}</span>
                                        <br />
                                        <span className="text-emerald-600 relative inline-block">
                                            {t('turkey_landing_page_s1_title2_2')}
                                            {/* <svg className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-2 sm:h-3 text-emerald-300" viewBox="0 0 200 12" preserveAspectRatio="none">
                                                <path d="M0,7 Q50,0 100,7 T200,7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                                            </svg> */}
                                        </span>
                                    </h1>

                                    <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-xl">
                                        {t('turkey_landing_page_s1_title3')}
                                        <span className="font-semibold text-slate-800"> {t('turkey_landing_page_s1_title3_2')}</span>
                                    </p>
                                </div>

                                {/* CTA Buttons */}
                                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                                    <motion.button
                                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(5, 150, 105, 0.3)" }}
                                        whileTap={{ scale: 0.95 }}
                                        className="group px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                                    >
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        {t('turkey_landing_page_s1_button1')}
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </motion.button>

                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-6 sm:px-8 py-3 sm:py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:border-emerald-500 hover:text-emerald-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-sm text-sm sm:text-base"
                                    >
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {t('turkey_landing_page_s1_button2')}
                                    </motion.button>
                                </div>

                                {/* Trust Badges */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-slate-200">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900 text-sm sm:text-base">{t('turkey_landing_page_s1_badge1_title')}</p>
                                            <p className="text-xs sm:text-sm text-slate-600">{t('turkey_landing_page_s1_badge1_des')}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                                                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900 text-sm sm:text-base">{t('turkey_landing_page_s1_badge2_title')}</p>
                                            <p className="text-xs sm:text-sm text-slate-600">{t('turkey_landing_page_s1_badge2_des')}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900 text-sm sm:text-base">{t('turkey_landing_page_s1_badge3_title')}</p>
                                            <p className="text-xs sm:text-sm text-slate-600">{t('turkey_landing_page_s1_badge3_title')}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Right Content - Product Showcase */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative order-2 lg:order-2 "
                            >
                                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group">
                                    {/* Product Image */}
                                    <div className="aspect-[4/3] relative overflow-hidden">
                                        <Image
                                            src="/dima-handle-solution-main.jpg"
                                            alt="Poignées & Quincaillerie de Luxe"
                                            fill
                                            // className="object-cover"
                                            priority
                                        />

                                        {/* Decorative overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                    </div>

                                    {/* Decorative corner accent */}
                                    <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-20 h-20 sm:w-32 sm:h-32 bg-emerald-500/20 rounded-full blur-2xl"></div>
                                </div>

                                {/* Floating badge */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                    className="hidden sm:block absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 backdrop-blur-sm"
                                >
                                    <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                                        <span className="text-xl sm:text-3xl font-bold text-slate-900">{t('turkey_landing_page_s1_image_badge_title')}</span>
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <svg key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-[10px] sm:text-xs text-slate-600 leading-tight">Over 500 satisfied<br className="sm:hidden" /> {t('turkey_landing_page_s1_badge3_des')}</p>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <section className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-amber-50/50 via-white to-orange-50/30 overflow-hidden">
                    {/* Decorative Background Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-20 right-10 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-20 left-10 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Header */}
                        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full shadow-lg mb-4 sm:mb-6"
                            >
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">
                                    {t('turkey_landing_page_s2_badge')}
                                </span>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 sm:mb-4"
                            >
                                {t('turkey_landing_page_s2_title')}
                                <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-700">
                                    {t('turkey_landing_page_s2_title2')}
                                </span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto"
                            >
                                {t('turkey_landing_page_s2_des')}
                            </motion.p>
                        </div>

                        {/* Offers Grid */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto mb-8 sm:mb-12"
                        >
                            {offers.map((offer, index) => (
                                <motion.div
                                    key={index}
                                    variants={cardVariants}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    className="relative"
                                >
                                    {/* Card */}
                                    <div className={`relative bg-white rounded-2xl sm:rounded-3xl border-2 ${offer.borderColor} p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl overflow-hidden ${offer.popular ? 'shadow-xl scale-105 md:scale-110' : 'shadow-lg'}`}>
                                        {/* Popular Badge */}
                                        {offer.popular && (
                                            <div className="absolute top-0 right-0 z-20">
                                                <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-bl-3xl text-xs sm:text-sm font-bold shadow-sm uppercase tracking-wider">
                                                    {t('turkey_landing_page_s2_popular')}
                                                </div>
                                            </div>
                                        )}
                                        {/* Decorative corner */}
                                        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${offer.color} opacity-10 rounded-bl-[100px] rounded-tr-2xl sm:rounded-tr-3xl`}></div>

                                        {/* Discount */}
                                        <div className="text-center mb-3 sm:mb-4">
                                            <div className={`text-5xl sm:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br ${offer.color} leading-none mb-2`}>
                                                {offer.discount}
                                            </div>
                                            <div className="text-sm sm:text-base text-slate-500 font-medium">
                                                {t('discount')}
                                            </div>
                                        </div>

                                        {/* Divider */}
                                        <div className="w-16 h-1 bg-gradient-to-r from-transparent via-orange-300 to-transparent mx-auto my-4 sm:my-6 rounded-full"></div>

                                        {/* Range */}
                                        <div className="text-center">
                                            <div className="text-lg sm:text-xl font-bold text-slate-900">
                                                {offer.range}
                                            </div>
                                        </div>

                                        {/* Hover effect border */}
                                        <div className={`absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${offer.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}></div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Bottom Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="text-center max-w-3xl mx-auto"
                        >
                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg border border-orange-100">
                                <div className="flex items-start sm:items-center justify-center gap-3 text-sm sm:text-base text-slate-700">
                                    <div className="flex-shrink-0 mt-0.5 sm:mt-0">
                                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" />
                                        </svg>
                                    </div>
                                    <p className="leading-relaxed text-left sm:text-center">
                                        <span className="font-semibold text-slate-900">{t('turkey_landing_page_s2_des2')}</span> {t('turkey_landing_page_s2_des2_2')}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 overflow-hidden">
                    {/* Decorative Background Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-20 right-10 w-64 h-64 bg-emerald-200/20 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-20 left-10 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Features Grid */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto"
                        >
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    variants={cardVariants}
                                    whileHover={{ y: -8 }}
                                    className="group"
                                >
                                    <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col border border-slate-100">
                                        {/* Icon */}
                                        <div className={`w-16 h-16 sm:w-20 sm:h-20 ${feature.bgColor} rounded-2xl flex items-center justify-center ${feature.iconColor} mb-6 sm:mb-8 group-hover:scale-110 transition-transform duration-300`}>
                                            {feature.icon}
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 sm:mb-6">
                                            {feature.title}
                                        </h3>

                                        {/* Items */}
                                        <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 flex-grow">
                                            {feature.items.map((item, idx) => (
                                                <p key={idx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                                    {idx === 0 && feature.items.length > 1 && item.includes('•') ? (
                                                        <span className="font-medium">• {item.replace('•', '').trim()}</span>
                                                    ) : idx === 0 && feature.items.length > 1 ? (
                                                        <span className="font-medium">• {item}</span>
                                                    ) : idx > 0 && feature.items.length > 2 && !item.includes('within') && !item.includes('WhatsApp') ? (
                                                        <span>• {item}</span>
                                                    ) : (
                                                        item
                                                    )}
                                                </p>
                                            ))}
                                        </div>

                                        {/* Description */}
                                        {feature.description && (
                                            <p className="text-xs sm:text-sm text-slate-500 mt-auto pt-4 border-t border-slate-100">
                                                {feature.description}
                                            </p>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Section 4 */}
                <section className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-gray-50 overflow-hidden">
                    {/* Decorative Background Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-200/10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-20 right-10 w-80 h-80 bg-slate-200/20 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center max-w-7xl mx-auto">

                            {/* Left Content - Image */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="relative order-2 lg:order-1"
                            >
                                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group">
                                    {/* Main Image */}
                                    <div className="aspect-[4/3] relative overflow-hidden">
                                        <Image
                                            src="/handal-banner.webp"
                                            alt="Modern Turkey Kitchen Interior"
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700 z-10"
                                        />

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                                    </div>

                                    {/* Decorative corner accent */}
                                    <div className="absolute -bottom-4 -left-4 w-24 h-24 sm:w-32 sm:h-32 bg-emerald-500/20 rounded-full blur-2xl"></div>
                                    <div className="absolute -top-4 -right-4 w-20 h-20 sm:w-28 sm:h-28 bg-slate-500/10 rounded-full blur-2xl"></div>
                                </div>
                            </motion.div>

                            {/* Right Content - Text */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="space-y-6 sm:space-y-8 order-1 lg:order-2"
                            >
                                {/* Tagline */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full"
                                >
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    <span className="text-xs sm:text-sm font-medium text-emerald-800">
                                        {t('turkey_landing_page_s4_badge')}
                                    </span>
                                </motion.div>

                                {/* Main Heading */}
                                <div className="space-y-4">
                                    <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                                        <span className="text-slate-900">{t('turkey_landing_page_s4_title')} </span>
                                        <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-800">
                                            {t('turkey_landing_page_s4_title2')}
                                        </span>
                                    </h2>

                                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                                        {t('turkey_landing_page_s4_des')}
                                    </p>
                                </div>

                                {/* Features List */}
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="space-y-4"
                                >
                                    {sectionFourFeatures.map((feature, index) => (
                                        <motion.div
                                            key={index}
                                            variants={itemVariants}
                                            className="flex items-start gap-3 group"
                                        >
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                                                {feature.icon}
                                            </div>
                                            <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-0.5">
                                                {feature.text}
                                            </p>
                                        </motion.div>
                                    ))}
                                </motion.div>

                                {/* CTA Button */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 }}
                                    className="pt-4"
                                >
                                    <motion.button
                                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(5, 150, 105, 0.3)" }}
                                        whileTap={{ scale: 0.95 }}
                                        className="group px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
                                    >
                                        <span>{t('turkey_landing_page_s4_button')}</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </motion.button>
                                </motion.div>
                            </motion.div>

                        </div>
                    </div>
                </section>

                {/* Section 5 */}
                {/* Our Handles in Your Daily Life */}
                <HandlesInDailyLife
                    tagline={`${t('turkey_landing_page_s5_badge')}`}
                    title={`${t('turkey_landing_page_s5_title')}`}
                    description={`${t('turkey_landing_page_s5_des')}`}
                    applications={cards}
                    buttonName={`${t('turkey_landing_page_s5_button')}`}
                />

                {/* Section 6 */}
                <section className="w-full py-8 md:py-12 lg:py-16 bg-white">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Top area */}
                        <div className="text-center mb-10 md:mb-12 lg:mb-16">
                            <div className="inline-block px-3 py-1 mb-4 md:mb-6 rounded-full bg-gray-100">
                                <span className="text-xs md:text-sm font-medium text-gray-600 tracking-wider">
                                    {t('turkey_landing_page_s6_badge')}
                                </span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-light text-gray-900 mb-4 md:mb-6">
                                {t('turkey_landing_page_s6_title')}
                            </h1>

                            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                                {t('turkey_landing_page_s6_des')}
                            </p>
                        </div>

                        {/* Rounded container with image */}
                        <div className="max-w-4xl mx-auto">
                            <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-lg">
                                <div className="mb-6 md:mb-8 lg:mb-10 text-center">
                                    <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-2 md:mb-3">
                                        {t('turkey_landing_page_s6_title2')}
                                    </h2>

                                    <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl mx-auto">
                                        {t('turkey_landing_page_s6_des2')}
                                    </p>
                                </div>

                                {/* Main image */}
                                <div className="relative overflow-hidden rounded-xl md:rounded-2xl bg-gray-100 mb-6 md:mb-8">
                                    {/* <div className="aspect-[16/9] sm:aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9]">
                                    <img
                                        src="/landing-page/collections.jpg"
                                        alt="48 finitions PVDuv premium disponibles"
                                        className="w-full h-full object-contain p-4 md:p-6"
                                        loading="lazy"
                                    />
                                </div> */}
                                    <div className="w-full bg-gray-100 rounded-xl overflow-hidden p-4 md:p-6">
                                        <img
                                            src="/landing-page/collections.jpg"
                                            alt="48 finitions"
                                            className="w-full h-auto object-contain rounded-md"
                                        />
                                    </div>
                                    {/* Optional loading state */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin opacity-0"></div>
                                    </div>
                                </div>

                                {/* Note below image */}
                                <div className="text-center">
                                    <p className="text-sm sm:text-base text-gray-700 italic px-4">
                                        <span className="inline-block mr-2">🌸</span>
                                        {t('turkey_landing_page_s6_des3')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 7 */}
                {/* Product Catalog Section Product Cards*/}
                <ProductCatalog />

                {/* Floating Cart Button */}
                <FloatingCartButton />

                {/* Cart Drawer */}
                <CartDrawer />

                {/* Final CTA Section */}
                <section className="relative w-full py-12 md:py-16 lg:py-20">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src="/hander.png"
                            alt="Background"
                            className="w-full h-full object-cover opacity-40"
                        />
                        <div className="absolute inset-0 bg-emerald-800/70"></div>
                    </div>

                    {/* Content */}
                    <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                            {t('turkey_landing_page_s8_title')}
                        </h2>

                        <p className="text-white/90 text-base sm:text-lg md:text-xl mb-8">
                            {t('turkey_landing_page_s8_des')}
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href="#catalog"
                                className="inline-flex items-center gap-2 bg-white text-emerald-700 px-6 py-3 rounded-lg font-semibold shadow hover:shadow-lg transition transform hover:-translate-y-1"
                            >
                                <span className="text-lg"><FiShoppingCart /></span> {t('turkey_landing_page_s8_button')}
                            </a>

                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-emerald-700 transition transform hover:-translate-y-1"
                            >
                                <span className="text-lg"><FiMessageCircle /></span> {t('turkey_landing_page_s8_button2')}
                            </a>
                        </div>
                    </div>
                </section>
            </div>

            {/* Toast Notifications */}
            <Toaster
                position="bottom-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: '#fff',
                        color: '#1f2937',
                        padding: '16px',
                        borderRadius: '12px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                        border: '1px solid #e5e7eb',
                    },
                    success: {
                        iconTheme: {
                            primary: '#10b981',
                            secondary: '#fff',
                        },
                    },
                }}
            />
        </CartProvider>
    );
}
