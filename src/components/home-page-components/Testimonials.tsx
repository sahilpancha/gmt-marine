"use client";
import { useState, useEffect } from 'react';

const testimonials = [
    {
        name: 'Captain James Wilson',
        company: 'Atlantic Shipping Co.',
        country: 'United Kingdom',
        rating: 5,
        text: 'GMT Marine has been our go-to supplier for over 5 years. Their quality parts and prompt delivery have never let us down, even in the most critical situations.',
        initials: 'JW'
    },
    {
        name: 'Michael Chen',
        company: 'Pacific Maritime Services',
        country: 'Singapore',
        rating: 5,
        text: 'Outstanding service and genuine parts at competitive prices. Their technical team is always available to help with any queries. Highly recommended!',
        initials: 'MC'
    },
    {
        name: 'Ahmed Al-Rahman',
        company: 'Gulf Marine Solutions',
        country: 'UAE',
        rating: 5,
        text: 'We have been working with GMT Marine for years. Their extensive inventory and same-day dispatch service has helped us minimize vessel downtime significantly.',
        initials: 'AA'
    },
    {
        name: 'Carlos Rodriguez',
        company: 'Mediterranean Fleet Management',
        country: 'Spain',
        rating: 5,
        text: 'Excellent quality control and certification process. Every part comes with proper documentation. A truly professional and reliable partner.',
        initials: 'CR'
    },
    {
        name: 'Hiroshi Tanaka',
        company: 'Tokyo Marine Engineering',
        country: 'Japan',
        rating: 5,
        text: 'Fast response times and expert technical support. GMT Marine understands our urgent requirements and always delivers on time.',
        initials: 'HT'
    }
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const currentTestimonial = testimonials[currentIndex];

    return (
        <section className="py-20 bg-gradient-to-br from-secondary via-secondary-700 to-secondary-800 text-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">
                        What Our Clients Say
                    </h2>
                    <p className="text-xl text-gray-200">
                        Trusted by leading shipping companies worldwide
                    </p>
                </div>

                {/* Testimonial Card */}
                <div className="max-w-4xl mx-auto mb-12">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border border-white/20">
                        {/* Rating Stars */}
                        <div className="flex justify-center mb-6">
                            {[...Array(currentTestimonial.rating)].map((_, i) => (
                                <svg
                                    key={i}
                                    className="w-8 h-8 text-yellow-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>

                        {/* Quote Icon */}
                        <div className="text-6xl text-primary-200 text-center mb-6">"</div>

                        {/* Testimonial Text */}
                        <p className="text-xl md:text-2xl text-center mb-8 leading-relaxed italic">
                            {currentTestimonial.text}
                        </p>

                        {/* Client Info */}
                        <div className="flex items-center justify-center gap-4">
                            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold">
                                {currentTestimonial.initials}
                            </div>
                            <div className="text-left">
                                <h4 className="text-xl font-bold">{currentTestimonial.name}</h4>
                                <p className="text-gray-300">{currentTestimonial.company}</p>
                                <p className="text-primary-200 text-sm">{currentTestimonial.country}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-center gap-4 mb-12">
                    <button
                        onClick={prevTestimonial}
                        className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300"
                        aria-label="Previous testimonial"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={nextTestimonial}
                        className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300"
                        aria-label="Next testimonial"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                {/* Trust Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                        <div className="text-4xl font-bold text-primary-100 mb-2">500+</div>
                        <div className="text-lg">Satisfied Clients Worldwide</div>
                    </div>
                    <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                        <div className="text-4xl font-bold text-primary-100 mb-2">95%</div>
                        <div className="text-lg">Repeat Business Rate</div>
                    </div>
                    <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                        <div className="text-4xl font-bold text-primary-100 mb-2">4.9/5</div>
                        <div className="text-lg">Customer Satisfaction</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
