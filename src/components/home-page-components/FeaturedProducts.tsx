"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { GiGearHammer } from 'react-icons/gi';
import { FaCog, FaFan } from 'react-icons/fa';
import { TbEngine } from 'react-icons/tb';
import { MdSettings } from 'react-icons/md';

const featuredProducts = [
    {
        name: 'MAN B&W Cylinder Liner',
        brand: 'MAN B&W',
        partNumber: 'CL-5105-A',
        inStock: true,
        icon: TbEngine
    },
    {
        name: 'Wartsila Piston Ring Set',
        brand: 'Wartsila',
        partNumber: 'PR-8462-B',
        inStock: true,
        icon: FaCog
    },
    {
        name: 'Sulzer Fuel Injection Pump',
        brand: 'Sulzer',
        partNumber: 'FIP-7823-C',
        inStock: true,
        icon: GiGearHammer
    },
    {
        name: 'Yanmar Turbocharger',
        brand: 'Yanmar',
        partNumber: 'TC-9234-D',
        inStock: true,
        icon: FaFan
    },
    {
        name: 'Daihatsu Connecting Rod',
        brand: 'Daihatsu',
        partNumber: 'CR-6145-E',
        inStock: true,
        icon: FaCog
    },
    {
        name: 'Mitsubishi Camshaft',
        brand: 'Mitsubishi',
        partNumber: 'CS-4567-F',
        inStock: true,
        icon: MdSettings
    }
];

export default function FeaturedProducts() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % featuredProducts.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % featuredProducts.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
    };

    const visibleProducts = [
        featuredProducts[currentIndex],
        featuredProducts[(currentIndex + 1) % featuredProducts.length],
        featuredProducts[(currentIndex + 2) % featuredProducts.length],
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-secondary mb-4">
                        Featured Products & New Arrivals
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Latest additions to our inventory - High-quality parts ready for immediate dispatch
                    </p>
                </div>

                <div className="relative">
                    {/* Products Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {visibleProducts.map((product, index) => {
                            const IconComponent = product.icon;
                            return (
                            <div
                                key={index}
                                className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-gray-100"
                            >
                                <div className="flex justify-center items-center mb-4">
                                    <IconComponent className="text-7xl text-primary" />
                                </div>
                                <div className="text-center">
                                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full mb-3">
                                        ✓ IN STOCK
                                    </span>
                                    <h3 className="text-xl font-bold text-secondary mb-2">
                                        {product.name}
                                    </h3>
                                    <p className="text-primary font-semibold mb-1">
                                        {product.brand}
                                    </p>
                                    <p className="text-gray-600 text-sm mb-4">
                                        Part #: {product.partNumber}
                                    </p>
                                    <Link
                                        href={`/products/${product.partNumber}`}
                                        className="inline-block px-6 py-2 bg-primary hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300"
                                    >
                                        Inquire Now
                                    </Link>
                                </div>
                            </div>
                        )})}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={prevSlide}
                            className="w-12 h-12 bg-secondary hover:bg-secondary-600 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
                            aria-label="Previous"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-12 h-12 bg-primary hover:bg-primary-600 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
                            aria-label="Next"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-2 mt-6">
                        {featuredProducts.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    index === currentIndex ? 'bg-primary w-8' : 'bg-gray-300'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
