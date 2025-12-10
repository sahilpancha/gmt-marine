import Link from 'next/link';
import { FaCog, FaWrench, FaIndustry, FaFan, FaWind, FaAnchor, FaTools, FaBoxes } from 'react-icons/fa';

const categories = [
    {
        name: '2-Stroke Engine Parts',
        icon: FaCog,
        description: 'Complete range of 2-stroke engine components',
        link: '/products/2-stroke'
    },
    {
        name: '4-Stroke Engine Parts',
        icon: FaWrench,
        description: 'Premium 4-stroke engine spare parts',
        link: '/products/4-stroke'
    },
    {
        name: 'Complete Engines & D.G. Sets',
        icon: FaIndustry,
        description: 'Full engines and generator sets',
        link: '/products/engines'
    },
    {
        name: 'Turbochargers',
        icon: FaFan,
        description: 'High-performance turbocharger units',
        link: '/products/turbochargers'
    },
    {
        name: 'Compressors & Pumps',
        icon: FaWind,
        description: 'Marine compressors and pump systems',
        link: '/products/compressors-pumps'
    },
    {
        name: 'Ship Machinery',
        icon: FaAnchor,
        description: 'Complete ship machinery solutions',
        link: '/products/ship-machinery'
    },
    {
        name: 'Hydraulic Equipment',
        icon: FaTools,
        description: 'Hydraulic systems and components',
        link: '/products/hydraulic'
    },
    {
        name: 'Spare Parts & Components',
        icon: FaBoxes,
        description: 'Extensive spare parts inventory',
        link: '/products/spare-parts'
    }
];

export default function ProductCategories() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-secondary mb-4">
                        Our Product Categories
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Explore our comprehensive range of marine engine parts and machinery components
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((category, index) => {
                        const IconComponent = category.icon;
                        return (
                        <Link
                            key={index}
                            href={category.link}
                            className="group bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-primary"
                        >
                            <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                <IconComponent className="text-5xl text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                                {category.name}
                            </h3>
                            <p className="text-gray-600 mb-4">
                                {category.description}
                            </p>
                            <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                                View More
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </Link>
                    )})}
                </div>
            </div>
        </section>
    );
}
