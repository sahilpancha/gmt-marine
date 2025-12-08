'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useCart } from '@/contexts/CartContext';
import { Product, ProductColor } from '@/types/cart';
import toast from 'react-hot-toast';
import { useTranslations } from 'next-intl';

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

const products: Product[] = [
    {
        id: 'bouton-hilbil',
        name: 'Bouton Hilbil',
        dimensions: '12x40mm',
        price: 20,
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
        image: '/image_8.webp',
        availableColors: availableColors,
        isPremium: true,
        inStock: true,
    },
];

// Product Card Component
function ProductCard({ product }: { product: Product }) {
    const t = useTranslations();
    const { addToCart } = useCart();
    const [selectedColor, setSelectedColor] = useState<ProductColor>(product.availableColors[0]);
    const [quantity, setQuantity] = useState(1);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleAddToCart = () => {
        addToCart(product, selectedColor, quantity);
        // Show success toast notification
        toast.success(
            `${product.name} ${product.dimensions} (${selectedColor.label}) ajouté au panier (x${quantity})`,
            {
                style: {
                    maxWidth: '500px',
                },
            }
        );
        // Reset quantity after adding to cart
        setQuantity(1);
    };

    const incrementQuantity = () => setQuantity((prev) => prev + 1);
    const decrementQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col"
        >
            {/* Product Image */}
            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 p-6 sm:p-8">
                {/* Badges */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-start justify-between z-10">
                    {product.isPremium && (
                        <div className="flex items-center gap-1 px-2 sm:px-3 py-1 bg-gray-900 text-white rounded-full text-xs font-semibold">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {t('Premium')}
                        </div>
                    )}
                    {product.inStock && (
                        <div className="px-2 sm:px-3 py-1 bg-emerald-500 text-white rounded-full text-xs font-semibold">
                            ✓ {t('inStock')}
                        </div>
                    )}
                </div>

                {/* Product Image */}
                <div className="relative w-full h-full">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain rounded-xl"
                    />
                </div>
            </div>

            {/* Product Details */}
            <div className="p-4 sm:p-6 flex flex-col flex-1">
                {/* Product Name and Dimensions */}
                <div className="mb-3 sm:mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm sm:text-base text-gray-600">{product.dimensions}</p>
                    <p className="text-xs text-gray-500 mt-1">Prix unitaire : 20 DH TTC</p>
                </div>

                {/* Color Selection Dropdown */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('turkey_landing_page_s7_dropdown_title')} :
                    </label>
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border-2 border-gray-300 rounded-lg text-left flex items-center justify-between hover:border-emerald-500 transition-colors text-sm sm:text-base"
                        >
                            <span className="truncate">{selectedColor.label}</span>
                            <svg
                                className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-2 ${isDropdownOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        {/* Dropdown Menu */}
                        {isDropdownOpen && (
                            <div className="absolute z-20 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto">
                                {product.availableColors.map((color) => (
                                    <button
                                        key={color.id}
                                        onClick={() => {
                                            setSelectedColor(color);
                                            setIsDropdownOpen(false);
                                        }}
                                        className={`w-full px-3 sm:px-4 py-2 sm:py-3 text-left hover:bg-emerald-50 transition-colors text-sm sm:text-base ${selectedColor.id === color.id ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-gray-700'
                                            }`}
                                    >
                                        {color.label}
                                        {selectedColor.id === color.id && (
                                            <svg className="w-5 h-5 inline ml-2 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-bold text-emerald-600">{product.price} DH</span>
                        <span className="text-sm sm:text-base text-gray-500">TTC</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">{t('per_piece')}</p>
                </div>

                {/* Quantity Controls */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('quantity')} :</label>
                    <div className="flex items-center gap-3 bg-gray-50 border-2 border-gray-300 rounded-lg p-1 w-fit">
                        <button
                            onClick={decrementQuantity}
                            disabled={quantity <= 1}
                            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                        </button>
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (val >= 1) setQuantity(val);
                            }}
                            className="w-12 sm:w-16 text-center font-semibold text-gray-900 bg-transparent border-none focus:outline-none text-base sm:text-lg"
                            min="1"
                        />
                        <button
                            onClick={incrementQuantity}
                            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                        >
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Add to Cart Button */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddToCart}
                    className="w-full py-3 sm:py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold hover:shadow-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base mt-auto"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {t('addToCart')}
                </motion.button>
            </div>
        </motion.div>
    );
}

// Main Product Catalog Section
export default function ProductCatalog() {
    const t = useTranslations();
    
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
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
