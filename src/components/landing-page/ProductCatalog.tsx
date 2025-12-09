'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Product, ProductColor } from '@/types/cart';
import { useTranslations } from 'next-intl';
import { ProductCard } from './ProductCard';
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
// Sample product data based on the images
const availableColors: ProductColor[] = [
    { id: 'green-01', name: 'GREEN 01', label: 'GREEN 01 - Gold Brushed' },
    { id: 'green-02', name: 'GREEN 02', label: 'GREEN 02 - Rose Gold' },
    { id: 'green-03', name: 'GREEN 03', label: 'GREEN 03 - Champagne Gold' },
    { id: 'green-04', name: 'GREEN 04', label: 'GREEN 04 - Light Gold' },
    { id: 'green-05', name: 'GREEN 05', label: 'GREEN 05 - Chrome Polished' },
    { id: 'green-06', name: 'GREEN 06', label: 'GREEN 06 - Brushed Nickel' },
    { id: 'green-07', name: 'GREEN 07', label: 'GREEN 07 - Stainless Steel' },
    { id: 'green-08', name: 'GREEN 08', label: 'GREEN 08 - Black Matt' },
    { id: 'green-09', name: 'GREEN 09', label: 'GREEN 09 - Black Glossy' },
];

const Oldproducts: Product[] = [
    {
        id: 'bouton-hilbil',
        name: 'Bouton Hilbil',
        dimensions: '12x40mm',
        price: 20,
        finishes: '',
        image: '/generate_product2.png',
        availableColors: availableColors,
        isPremium: true,
        inStock: true,
    },
    {
        id: 'bouton-petit',
        name: 'Bouton Petit',
        dimensions: '12x50mm',
        price: 20,
        finishes: '',
        image: '/generate_product.jpeg',
        availableColors: availableColors,
        isPremium: true,
        inStock: true,
    },
    {
        id: 'poignee-elite',
        name: 'Poignée Elite',
        dimensions: '12x64x120mm',
        price: 22,
        finishes: '',
        image: '/image_8.webp',
        availableColors: availableColors,
        isPremium: true,
        inStock: true,
    },
];

// Product Card Component


// Main Product Catalog Section
export default function ProductCatalog() {
    const t = useTranslations();
    const [products, setProducts] = useState<Array<any>>([])
    const totalCountRef = React.useRef(Digits.One);
    const pageRef = React.useRef<Pagination>(PAGINATION);
    const formRef = React.useRef<any>(null);
    const [finishes, setFinishes] = React.useState<any[]>([]);
    let allProducts: any = []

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
                    debugger;
                    setProducts(customResponse);
                }
            });
    };
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    return (
        <section className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-emerald-200/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-10 w-80 h-80 sm:w-[500px] sm:h-[500px] bg-slate-200/20 rounded-full blur-3xl"></div>
            </div>

            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-10 sm:mb-14 lg:mb-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-emerald-50 border border-emerald-200 rounded-full mb-4 sm:mb-6"
                    >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-xs sm:text-sm font-medium text-emerald-800">
                            {(t('turkey_landing_page_s7_badge'))}
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 sm:mb-6"
                    >
                        {(t('turkey_landing_page_s7_title'))}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed"
                    >
                        {(t('turkey_landing_page_s7_des'))}
                    </motion.p>
                </div>

                {/* Products Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 max-w-7xl mx-auto"
                >
                    {/* {Oldproducts.map((product) => (
                        <ProductCard key={product.id} product={product} finishes={finishes}/>
                    ))} */}
                </motion.div>

                {/* New Data */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 max-w-7xl mx-auto mt-10"
                >
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} finishes={finishes}/>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
