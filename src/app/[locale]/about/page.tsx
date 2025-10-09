import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale });

    return (
        <>
            {/* About Header Section */}
            <section id="about-hero" className="bg-primary-50 border-b border-[#e5eee9] py-12">
                <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                        <h1 className="text-4xl font-bold mb-4">{t('about_title', { default: 'About Dima Handle' })}</h1>
                        <p className="text-text-secondary text-lg">
                            {t('about_intro', {
                                default:
                                    'At Dima Handle, we are committed to crafting high-quality, eco-conscious door handles and accessories designed for both durability and elegance. Our mission is to redefine modern hardware with sustainability and design excellence.',
                            })}
                        </p>
                    </div>
                    <div className="rounded-[20px] overflow-hidden border border-[#e5eee9] bg-white">
                        <Image
                            src="/dima_handle.jpg"
                            alt="Dima Handle Team"
                            width={800}
                            height={500}
                            className="w-full h-[300px] object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section id="mission" className="py-12">
                <div className="container grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-[#e5eee9] bg-white rounded-[16px] p-6">
                        <h2 className="text-2xl font-semibold mb-3 text-primary">{t('about_mission_title', { default: 'Our Mission' })}</h2>
                        <p className="text-text-secondary">
                            {t('about_mission', {
                                default:
                                    'To create sustainable and innovative door handle solutions that combine craftsmanship, aesthetics, and environmental responsibility.',
                            })}
                        </p>
                    </div>
                    <div className="border border-[#e5eee9] bg-white rounded-[16px] p-6">
                        <h2 className="text-2xl font-semibold mb-3 text-primary">{t('about_vision_title', { default: 'Our Vision' })}</h2>
                        <p className="text-text-secondary">
                            {t('about_vision', {
                                default:
                                    'To become the global leader in eco-friendly architectural hardware, setting new standards for quality and sustainability.',
                            })}
                        </p>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section id="values" className="bg-primary-50 border-t border-[#e5eee9] py-12">
                <div className="container">
                    <h2 className="text-3xl font-bold text-center mb-8">{t('about_values_title', { default: 'Our Core Values' })}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: 'Sustainability', desc: 'We use environmentally responsible materials and methods.' },
                            { title: 'Innovation', desc: 'We constantly improve our design and manufacturing processes.' },
                            { title: 'Quality', desc: 'Every handle is built to last, crafted with precision and care.' },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white border border-[#e5eee9] rounded-[16px] p-6 text-center">
                                <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                                <p className="text-text-secondary">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
