import Link from 'next/link';

export default function AboutSection() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Company Intro */}
                    <div>
                        <h2 className="text-4xl font-bold text-secondary mb-6">
                            Leading Marine Engine Parts Supplier Since 1993
                        </h2>
                        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                            GMT Marine has been at the forefront of marine engine parts supply for over three decades. 
                            We specialize in providing high-quality components for 2-stroke and 4-stroke engines, 
                            complete D.G. sets, and comprehensive ship machinery solutions to clients worldwide.
                        </p>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            Our commitment to quality, reliability, and customer service has made us the preferred 
                            partner for ship owners, operators, and maintenance companies across the globe.
                        </p>
                        <Link 
                            href="/about"
                            className="inline-block px-8 py-3 bg-primary hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300"
                        >
                            Learn More About Us
                        </Link>
                    </div>

                    {/* Right Column - Key Differentiators */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Card 1 */}
                        <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                            <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-2">5000+ Parts in Stock</h3>
                            <p className="text-gray-600">Extensive inventory ensuring immediate availability for urgent requirements</p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                            <div className="w-14 h-14 bg-secondary rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-2">Same Day Dispatch</h3>
                            <p className="text-gray-600">Fast worldwide delivery with express shipping options available</p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                            <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-2">Class Certified Testing</h3>
                            <p className="text-gray-600">All parts undergo rigorous quality control and certification processes</p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                            <div className="w-14 h-14 bg-secondary rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-2">30+ Years Experience</h3>
                            <p className="text-gray-600">Trusted globally by leading shipping companies and operators</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
