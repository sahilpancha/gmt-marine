'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import Image from 'next/image';

interface CheckoutFormProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CheckoutForm({ isOpen, onClose }: CheckoutFormProps) {
    const { cartItems, getTotalPrice } = useCart();

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        paymentMethod: 'cod'
    });

    const subtotal = getTotalPrice();
    const deliveryThreshold = 500;
    const deliveryCost = subtotal >= deliveryThreshold ? 0 : 50;
    const total = subtotal + deliveryCost;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Create WhatsApp message
        let message = `🛒 *Nouvelle Commande*\n\n`;
        message += `👤 *Informations Client:*\n`;
        message += `Nom: ${formData.fullName}\n`;
        message += `Téléphone: ${formData.phone}\n`;
        message += `Email: ${formData.email}\n`;
        message += `Adresse: ${formData.address}\n`;
        message += `Ville: ${formData.city}\n\n`;

        message += `📦 *Récapitulatif de la commande:*\n`;
        cartItems.forEach((item, index) => {
            message += `${index + 1}. ${item.product.name} (${item.product.dimensions})\n`;
            message += `   Finition: ${item.selectedColor.label}\n`;
            message += `   Quantité: ${item.quantity} × ${item.product.price} DH = ${(item.quantity * item.product.price).toFixed(2)} DH\n\n`;
        });

        message += `💰 *Montant:*\n`;
        message += `Sous-total: ${subtotal.toFixed(2)} DH TTC\n`;
        message += `Livraison: ${deliveryCost === 0 ? 'GRATUITE' : deliveryCost + ' DH TTC'}\n`;
        message += `*TOTAL FINAL: ${total.toFixed(2)} DH TTC*\n\n`;

        const paymentMethods: { [key: string]: string } = {
            'cod': 'Espèces à la livraison (COD)',
            'bank': 'Virement bancaire',
            'card': 'Carte bancaire'
        };
        message += `💳 Mode de règlement: ${paymentMethods[formData.paymentMethod]}\n`;

        // Encode message for WhatsApp
        const encodedMessage = encodeURIComponent(message);
        const whatsappNumber = '905456159697'; // Turkish WhatsApp number (without + in URL)
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-[70] flex items-center justify-center p-4 overflow-y-auto"
                    >
                        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8 max-h-[90vh] overflow-y-auto">
                            {/* Header */}
                            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl z-10">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Finaliser votre commande</h2>
                                        <p className="text-sm sm:text-base text-gray-600 mt-1">Vérifiez les détails et remplissez vos informations</p>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                        aria-label="Close"
                                    >
                                        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <form onSubmit={handleSubmit} className="p-6">
                                <div className="grid lg:grid-cols-2 gap-6">
                                    {/* Left Column - Customer Information */}
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                            <div className="flex items-center gap-2 mb-4">
                                                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                <h3 className="text-lg font-semibold text-gray-900">Vos informations</h3>
                                            </div>

                                            <div className="space-y-4">
                                                {/* Full Name */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Nom complet <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="fullName"
                                                        value={formData.fullName}
                                                        onChange={handleInputChange}
                                                        placeholder="Ex: Ahmed Benali"
                                                        required
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                                    />
                                                </div>

                                                {/* Phone */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Numéro de téléphone <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                        placeholder="Ex: 0612345678"
                                                        required
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                                    />
                                                </div>

                                                {/* Email */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Email <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        placeholder="Ex: ahmed@example.com"
                                                        required
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                                    />
                                                </div>

                                                {/* Address */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Adresse complète <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="address"
                                                        value={formData.address}
                                                        onChange={handleInputChange}
                                                        placeholder="Ex: 123 Rue Mohammed V, Apt 5"
                                                        required
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                                    />
                                                </div>

                                                {/* City */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Ville <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="city"
                                                        value={formData.city}
                                                        onChange={handleInputChange}
                                                        placeholder="Ex: Casablanca"
                                                        required
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                                    />
                                                </div>

                                                {/* Payment Method */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Mode de règlement <span className="text-red-500">*</span>
                                                    </label>
                                                    <select
                                                        name="paymentMethod"
                                                        value={formData.paymentMethod}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition appearance-none bg-white cursor-pointer"
                                                    >
                                                        <option value="cod">💵 Espèces à la livraison (COD)</option>
                                                        <option value="bank">🏦 Virement bancaire</option>
                                                        <option value="card">💳 Carte bancaire</option>
                                                    </select>
                                                    <p className="text-xs text-gray-500 mt-2">Sélectionnez votre mode de paiement préféré</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Delivery Info */}
                                        <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                                            <div className="flex items-start gap-3">
                                                <svg className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                                                </svg>
                                                <div>
                                                    <h4 className="font-semibold text-emerald-900 text-sm">Livraison à domicile</h4>
                                                    <p className="text-xs text-emerald-700 mt-1">
                                                        Livraison dans tout le Maroc. Paiement en espèces à la réception.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column - Order Summary */}
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                            <div className="flex items-center gap-2 mb-4">
                                                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                                </svg>
                                                <h3 className="text-lg font-semibold text-gray-900">Récapitulatif de la commande</h3>
                                            </div>

                                            {/* Cart Items */}
                                            <div className="space-y-3 mb-6">
                                                {cartItems.map((item, index) => (
                                                    <div key={`${item.product.id}-${item.selectedColor.id}`} className="flex gap-3 p-3 bg-white rounded-lg border border-gray-200">
                                                        <div className="relative w-16 h-16 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                                                            <Image
                                                                src={item.product.image}
                                                                alt={item.product.name}
                                                                fill
                                                                className="object-contain p-1"
                                                            />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h4 className="font-semibold text-gray-900 text-sm truncate">{item.product.name}</h4>
                                                            <p className="text-xs text-gray-600">{item.product.dimensions}</p>
                                                            <p className="text-xs text-gray-600">{item.selectedColor.label}</p>
                                                            <p className="text-sm text-gray-700 mt-1">
                                                                {item.quantity} × {item.product.price} DH TTC
                                                            </p>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="font-bold text-emerald-600">{(item.quantity * item.product.price).toFixed(2)} DH TTC</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Totals */}
                                            <div className="space-y-2 border-t border-gray-300 pt-4">
                                                <div className="flex justify-between text-sm text-gray-700">
                                                    <span>Sous-total ({cartItems.length} {cartItems.length === 1 ? 'pièce' : 'pièces'})</span>
                                                    <span className="font-semibold">{subtotal.toFixed(2)} DH TTC</span>
                                                </div>
                                                <div className="flex justify-between text-sm text-gray-700">
                                                    <span>Livraison</span>
                                                    <span className="font-semibold">{deliveryCost === 0 ? 'GRATUITE' : `${deliveryCost} DH TTC`}</span>
                                                </div>
                                                {subtotal >= deliveryThreshold && (
                                                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2 flex items-center gap-2">
                                                        <svg className="w-4 h-4 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                        </svg>
                                                        <p className="text-xs text-emerald-700 font-medium">Livraison gratuite dès {deliveryThreshold} DH TTC</p>
                                                    </div>
                                                )}
                                                <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-300">
                                                    <span>TOTAL FINAL</span>
                                                    <span className="text-emerald-600">{total.toFixed(2)} DH TTC</span>
                                                </div>
                                            </div>

                                            {/* Payment Info */}
                                            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3">
                                                <div className="flex items-start gap-2">
                                                    <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                                                    </svg>
                                                    <div>
                                                        <h4 className="font-semibold text-amber-900 text-sm">Paiement à la livraison</h4>
                                                        <p className="text-xs text-amber-700 mt-1">
                                                            Payez en espèces lors de la réception de votre commande
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold text-base hover:shadow-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 flex items-center justify-center gap-2"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                        Envoyer la commande via WhatsApp
                                    </button>
                                    <p className="text-xs text-center text-gray-500 mt-3">
                                        En cliquant sur ce bouton, vous serez redirigé vers WhatsApp pour confirmer votre commande avec notre équipe.
                                    </p>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
