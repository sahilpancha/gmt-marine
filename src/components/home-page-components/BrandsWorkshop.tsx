"use client";
import { useEffect, useRef } from 'react';
import { FaMicroscope, FaWrench, FaCertificate, FaHeadset } from 'react-icons/fa';

const brands = [
    'MAN B&W', 'Wartsila', 'Sulzer', 'Daihatsu', 'Yanmar', 
    'Mitsubishi', 'MAK', 'Bergen', 'Pielstick', 'Caterpillar',
    'Cummins', 'Volvo Penta', 'MWM', 'Ruston'
];

const workshopServices = [
    {
        icon: FaMicroscope,
        title: 'NDT Testing & Class Inspection',
        description: 'Comprehensive non-destructive testing and class certification services'
    },
    {
        icon: FaWrench,
        title: 'Reconditioning & Repair Services',
        description: 'Expert reconditioning and repair of marine engine components'
    },
    {
        icon: FaCertificate,
        title: 'Quality Control & Certification',
        description: 'Rigorous quality control processes meeting international standards'
    },
    {
        icon: FaHeadset,
        title: 'Technical Support & Consultation',
        description: '24/7 technical support and expert consultation services'
    }
];

export default function BrandsWorkshop() {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let scrollAmount = 0;
        const scrollStep = 1;
        const scrollInterval = 30;

        const autoScroll = setInterval(() => {
            scrollAmount += scrollStep;
            if (scrollContainer) {
                scrollContainer.scrollLeft = scrollAmount;
                
                // Reset scroll when reaching the end
                if (scrollAmount >= scrollContainer.scrollWidth / 2) {
                    scrollAmount = 0;
                }
            }
        }, scrollInterval);

        return () => clearInterval(autoScroll);
    }, []);

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="container mx-auto px-6">
                {/* Brands Section */}
                <div className="mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-bold text-secondary mb-4">
                            Authorized Suppliers For Leading Brands
                        </h2>
                        <p className="text-xl text-gray-600">
                            We supply genuine and OEM parts for all major marine engine manufacturers
                        </p>
                    </div>

                    {/* Brands Carousel */}
                    <div className="relative overflow-hidden bg-white rounded-xl shadow-lg py-8">
                        <div 
                            ref={scrollRef}
                            className="flex gap-12 overflow-x-hidden"
                            style={{ scrollBehavior: 'smooth' }}
                        >
                            {/* Duplicate brands for seamless loop */}
                            {[...brands, ...brands].map((brand, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 px-8 py-4 bg-gradient-to-br from-secondary/5 to-primary/5 rounded-lg min-w-[200px] flex items-center justify-center"
                                >
                                    <span className="text-xl font-bold text-secondary whitespace-nowrap">
                                        {brand}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Workshop Capabilities */}
                <div>
                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-bold text-secondary mb-4">
                            Workshop Capabilities & Services
                        </h2>
                        <p className="text-xl text-gray-600">
                            Complete range of workshop services backed by certified professionals
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {workshopServices.map((service, index) => {
                            const IconComponent = service.icon;
                            return (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-primary"
                            >
                                <div className="flex justify-center mb-4">
                                    <IconComponent className="text-5xl text-primary" />
                                </div>
                                <h3 className="text-lg font-bold text-secondary mb-3 text-center">
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 text-center text-sm">
                                    {service.description}
                                </p>
                            </div>
                        )})}
                    </div>
                </div>
            </div>
        </section>
    );
}
