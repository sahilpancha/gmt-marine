"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function HeroSection() {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchType, setSearchType] = useState('part');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Searching for:', searchQuery, 'Type:', searchType);
        // Implement search logic here
    };

    return (
        <section className="relative bg-gradient-to-br from-secondary via-secondary-700 to-secondary-800 text-white overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto px-6 py-20 md:py-28 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Main Headline */}
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        Premium Marine Engine Parts
                        <span className="block text-primary-100 mt-2">Delivered Worldwide</span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
                        Your trusted supplier for 2-stroke & 4-stroke engine parts, complete engines, and ship machinery components
                    </p>

                    {/* Smart Search Bar */}
                    <div className="bg-white rounded-2xl shadow-2xl p-6 mb-10">
                        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                            <select
                                value={searchType}
                                onChange={(e) => setSearchType(e.target.value)}
                                className="px-4 py-3 bg-gray-100 text-secondary rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                <option value="part">Part Number</option>
                                <option value="engine">Engine Model</option>
                                <option value="machinery">Machinery Type</option>
                            </select>
                            
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={`Search by ${searchType === 'part' ? 'part number' : searchType === 'engine' ? 'engine model' : 'machinery type'}...`}
                                className="flex-1 px-6 py-3 text-secondary rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none"
                            />
                            
                            <button
                                type="submit"
                                className="px-8 py-3 bg-primary hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                            >
                                Search Parts
                            </button>
                        </form>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link
                            href="/products"
                            className="px-8 py-4 bg-white text-secondary hover:bg-gray-100 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            Browse Catalog
                        </Link>
                        <Link
                            href="/contact"
                            className="px-8 py-4 bg-primary hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-primary"
                        >
                            Request Quote
                        </Link>
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary-100 mb-1">ISO</div>
                            <div className="text-sm text-gray-300">Certified</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary-100 mb-1">30+</div>
                            <div className="text-sm text-gray-300">Years Experience</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary-100 mb-1">5000+</div>
                            <div className="text-sm text-gray-300">Parts in Stock</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary-100 mb-1">500+</div>
                            <div className="text-sm text-gray-300">Global Clients</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Wave */}
            {/* <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
                </svg>
            </div> */}
        </section>
    );
}
