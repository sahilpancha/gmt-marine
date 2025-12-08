'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import Image from 'next/image';
import CheckoutForm from './CheckoutForm';
import { useTranslations } from 'next-intl';

export default function CartDrawer() {
    const t = useTranslations();
    const { cartItems, isCartOpen, closeCart, removeFromCart, updateQuantity, getTotalPrice } = useCart();
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    const subtotal = getTotalPrice();
    const deliveryThreshold = 420;
    const deliveryMessage = subtotal >= deliveryThreshold
        ? `Ajoutez ${deliveryThreshold} DH TTC pour la livraison GRATUITE !`
        : '';

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-white shadow-2xl z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{t('homepage_drawer_title')}</h2>
                            </div>
                            <button
                                onClick={closeCart}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                aria-label="Close cart"
                            >
                                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Cart Items or Empty State */}
                        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                            {cartItems.length === 0 ? (
                                // Empty State
                                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                                        <svg className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">{t('homepage_drawer_empty_title')}</h3>
                                    <p className="text-sm sm:text-base text-gray-600 mb-6">{t('homepage_drawer_empty_title2')}</p>
                                    <button
                                        onClick={closeCart}
                                        className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                                    >
                                        {t('homepage_drawer_button3')}
                                    </button>
                                </div>
                            ) : (
                                // Cart Items List
                                <div className="space-y-4">
                                    {cartItems.map((item) => (
                                        <motion.div
                                            key={`${item.product.id}-${item.selectedColor.id}`}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: 100 }}
                                            className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200"
                                        >
                                            {/* Product Image */}
                                            <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-white rounded-lg overflow-hidden border border-gray-200">
                                                <Image
                                                    src={item.product.image}
                                                    alt={item.product.name}
                                                    fill
                                                    className="object-contain p-2"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2 mb-2">
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                                                            {item.product.name}
                                                        </h3>
                                                        <p className="text-xs sm:text-sm text-gray-600">{item.product.dimensions}</p>
                                                        <p className="text-xs sm:text-sm text-gray-600">
                                                            Finition: <span className="font-medium">{item.selectedColor.label}</span>
                                                        </p>
                                                    </div>

                                                    {/* Remove Button */}
                                                    <button
                                                        onClick={() => removeFromCart(item.product.id, item.selectedColor.id)}
                                                        className="p-1 hover:bg-red-100 rounded-full transition-colors flex-shrink-0"
                                                        aria-label="Remove item"
                                                    >
                                                        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>

                                                {/* Quantity and Price */}
                                                <div className="flex items-center justify-between gap-2">
                                                    {/* Quantity Controls */}
                                                    <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg">
                                                        <button
                                                            onClick={() => updateQuantity(item.product.id, item.selectedColor.id, item.quantity - 1)}
                                                            disabled={item.quantity <= 1}
                                                            className="p-1 sm:p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded-l-lg"
                                                        >
                                                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                            </svg>
                                                        </button>
                                                        <span className="text-sm sm:text-base font-semibold text-gray-900 min-w-[2rem] text-center">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.product.id, item.selectedColor.id, item.quantity + 1)}
                                                            className="p-1 sm:p-2 hover:bg-gray-100 transition-colors rounded-r-lg"
                                                        >
                                                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                            </svg>
                                                        </button>
                                                    </div>

                                                    {/* Price */}
                                                    <div className="text-right">
                                                        <p className="text-sm sm:text-base font-bold text-emerald-600">
                                                            {(item.product.price * item.quantity).toFixed(2)} DH TTC
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            {item.product.price} DH × {item.quantity}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer - Summary and Checkout */}
                        {cartItems.length > 0 && (
                            <div className="border-t border-gray-200 p-4 sm:p-6 bg-gray-50">
                                {/* Delivery Message */}
                                {deliveryMessage && (
                                    <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-start gap-2">
                                        <svg className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                        </svg>
                                        <p className="text-xs sm:text-sm text-emerald-800 font-medium">{deliveryMessage}</p>
                                    </div>
                                )}

                                {/* Totals */}
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between text-sm sm:text-base text-gray-600">
                                        <span>{t('homepage_drawer_sub_title')} ({cartItems.length} {cartItems.length === 1 ? `${t('item')}` : `${t('items')}`})</span>
                                        <span className="font-semibold">{subtotal.toFixed(2)} DH TTC</span>
                                    </div>
                                    <div className="flex justify-between text-sm sm:text-base text-gray-600">
                                        <span>{t('homepage_drawer_sub_title2')}</span>
                                        <span className="font-semibold">{subtotal >= deliveryThreshold ? 'GRATUITE' : '20 DH TTC'}</span>
                                    </div>
                                    <div className="pt-2 border-t border-gray-300">
                                        <div className="flex justify-between text-lg sm:text-xl font-bold text-gray-900">
                                            <span>{t('homepage_drawer_total')}</span>
                                            <span className="text-emerald-600">
                                                {(subtotal + (subtotal >= deliveryThreshold ? 0 : 20)).toFixed(2)} DH TTC
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Checkout Button */}
                                <button
                                    onClick={() => setIsCheckoutOpen(true)}
                                    className="w-full py-3 sm:py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold text-sm sm:text-base hover:shadow-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    {t('homepage_drawer_button')}
                                </button>

                                {/* Payment Info */}
                                <p className="text-xs sm:text-sm text-center text-gray-500 mt-3">
                                    <svg className="w-4 h-4 inline mr-1" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                    </svg>
                                    {t('homepage_drawer_button2')}
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}

            {/* Checkout Form Modal */}
            <CheckoutForm isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
        </AnimatePresence>
    );
}
