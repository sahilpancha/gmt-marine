"use client"
import React from 'react';
import { Button } from '@heroui/react';
import { useTranslations } from 'next-intl';

const InspirationSection = () => {
    const t = useTranslations()

    const moodBoards = [
        {
            title: t('inspiration_card_1_title'),
            description: t('inspiration_card_1_desc'),
            images: [
                "/generate_product2.png",
                // "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=400&fit=crop"
            ],
            colors: ["#2F5D4E", "#6B8E9E", "#C8A2A5", "#D4B896", "#F4C430"]
        },
        {
            title: t('inspiration_card_2_title'),
            description: t('inspiration_card_2_desc'),
            images: [
                "/generate_product.jpeg",
                // "https://images.unsplash.com/photo-1615875221248-e7c88f8e2569?w=400&h=400&fit=crop"
            ],
            colors: ["#E67E22", "#27AE60", "#3498DB", "#9B59B6"]
        },
        {
            title: t('inspiration_card_3_title'),
            description: t('inspiration_card_3_desc'),
            images: [
                "/handal-banner.webp",
                // "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&h=300&fit=crop"
            ],
            colors: ["#8B4513", "#D2691E", "#F5DEB3", "#704214"]
        },
        {
            title: t('inspiration_card_4_title'),
            description: t('inspiration_card_4_desc'),
            images: [
                "/image_9.jpg"
            ],
            colors: ["#2F5D4E", "#FF6B35", "#F7DC6F", "#95A5A6", "#E8DAEF"]
        }
    ];

    return (
        <section className="relative w-full min-h-screen bg-gray-100 py-16 px-4 md:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Side - Mood Boards Collage */}
                {/* <div className="relative h-[700px] grid grid-cols-1 sm:grid-cols-2 gap-4 p-5">
                    {moodBoards.map((board, idx) => (
                        <div
                            key={idx}
                            className="relative bg-white rounded-lg shadow-lg p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group overflow-hidden"
                            style={{
                                gridRow: idx === 0 ? 'span 1' : idx === 2 ? 'span 1' : 'auto'
                            }}
                        >

                            
                            <div className={`grid gap-2 mb-4 ${board.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                                {board.images.map((img, imgIdx) => (
                                    <div
                                        key={imgIdx}
                                        className="relative overflow-hidden rounded-md group-hover:scale-105 transition-transform duration-500"
                                        style={{
                                            height: board.images.length === 1 ? '200px' : imgIdx === 0 ? '120px' : '180px'
                                        }}
                                    >
                                        <img
                                            src={img}
                                            alt={`${board.title} ${imgIdx + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>

                            <h5 className="text-gray-900 font-semibold text-xl md:text-2xl lg:text-2xl mt-2">{board.title}</h5>
                        </div>
                    ))}
                </div> */}

                <div className="relative min-h-[500px] sm:min-h-[600px] lg:h-[700px] grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 sm:p-5">
                    {moodBoards.map((board, idx) => (
                        <div
                            key={idx}
                            className={`relative bg-white rounded-lg shadow-lg p-2 sm:p-4 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group overflow-hidden ${idx === 0 ? 'sm:row-span-1' : idx === 2 ? 'sm:row-span-1' : ''
                                }`}
                        >
                            {/* Images Grid */}
                            <div className={`grid gap-2 mb-4 ${board.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                                {board.images.map((img, imgIdx) => (
                                    <div
                                        key={imgIdx}
                                        className={`relative overflow-hidden rounded-md group-hover:scale-105 transition-transform duration-500 ${board.images.length === 1
                                                ? 'h-[200px] sm:h-[250px]'
                                                : imgIdx === 0
                                                    ? 'h-[100px] sm:h-[120px]'
                                                    : 'h-[140px] sm:h-[180px]'
                                            }`}
                                    >
                                        <img
                                            src={img}
                                            alt={`${board.title} ${imgIdx + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>

                            <h5 className="text-gray-900 font-semibold text-base sm:text-sm md:text-xl lg:text-sm mb-2 line-clamp-2">
                                {board.title}
                            </h5>
                        </div>
                    ))}
                </div>

                {/* Right Side - Content */}
                {/* <div className="text-center lg:text-left space-y-6 opacity-0 translate-y-8 animate-[slideUp_0.8s_ease-out_0.3s_forwards]">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                        Inspiration Starts Here
                    </h1>

                    <p className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0">
                        Discover our specially curated mood boards and let us inspire your journey of creativity
                    </p>

                    <Button
                        size="lg"
                        className="bg-black text-white font-semibold px-8 py-6 text-base hover:bg-gray-800 transition-all duration-300 hover:scale-105"
                        radius="sm"
                    >
                        EXPLORE NOW
                    </Button>

                </div> */}
                <div className="text-center lg:text-left space-y-6 opacity-0 translate-y-8 animate-[slideUp_0.8s_ease-out_0.3s_forwards] self-start p-4 sm:p-0 md:p-0 lg:p-0">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                        {t('inspiration_title')}
                    </h1>

                    <p className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0">
                        {t('inspiration_desc')} <br /><br />

                        {t('inspiration_additional_desc')}
                    </p>
                </div>

            </div>

            <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(32px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </section>
    );
};

export default InspirationSection;