import CardExamples from '@/components/CardExamples';
import { AnimatedCounter } from '@/components/home/AnimatedCounter';
import BannerSlider from '@/components/home/banner';
import Partner from '@/components/home/Partner';
import TrustMetrics from '@/components/home/TrustMetrics';
import WandC from '@/components/home/WandC';
import InspirationSection from '@/components/InspirationSection';
import Whychooseus from '@/components/Whychooseus';
import { getTranslations } from 'next-intl/server';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale });


    // WhatsApp number and URL
    const WA_NUMBER = '905XXXXXXXXX';
    const WA_URL = `https://wa.me/${WA_NUMBER}?text=Hello%20Dima%20Handle%20—%20I%20want%20B2B%20pricing`;

    const bannerData = {
        data: [
            {
                id: 1,
                banner: "/main-bg-new.png",
                mobileBanner: "/img/banner1-mobile.jpg",
                title: "Discover the New Collection",
                description: "Trendy styles for every season.",
                textColor: "#FFFFFF",
            },
            {
                id: 2,
                banner: "/hander.png",
                mobileBanner: "/img/banner2-mobile.jpg",
                title: "Upgrade Your Look",
                description: "Get 30% off on accessories today!",
                textColor: "#FFD700",
            },
            {
                id: 3,
                banner: "/dima-handle-solution-main.jpg",
                mobileBanner: "/img/banner3-mobile.jpg",
                title: "Exclusive Deals Await You",
                description: "Shop now and enjoy free shipping.",
                textColor: "#FFFFFF",
            },
        ],
    };


    return (
        <>
            {/* <section
                id="home"
                className="relative group w-full h-[490px] bg-contain bg-center bg-no-repeat flex items-center justify-center"
                style={{ backgroundImage: "url('/main-bg-new.png')" }}
            >
                
            </section> */}
            {/* <div
                className="relative my-10 z-10 flex flex-col justify-center items-center text-center text-white"
            >
                <h2 className="text-lg text-black md:text-xl  mb-6">
                    {t('hero_sub')}
                </h2>
            </div> */}

            <BannerSlider banners={bannerData} />

            <section id="warranty" className="pt-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container">
                    {/* Header Section */}
                    <div className="text-center ">
                        {/* <div className="inline-flex items-center px-4 py-2 bg-[#8dc84b]/10 text-[#8dc84b] rounded-full text-sm font-semibold mb-4">
                                        🛡️ QUALITY GUARANTEE
                                    </div> */}
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            {t('w_header')}
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            {t('w_sub_header')}
                        </p>
                    </div>
                </div>
            </section>

            {/* New one why */}
            <Whychooseus />


            {/* Warranty / Certifications */}
            <WandC />


            {/* Card section */}
            {/* <section
                //  className="relative bg-[#f8f9fa] w-full h-[565px] lg:h-[780px] bg-cover bg-center  flex items-center" 
                className="relative mt-0.5 bg-[#f8f9fa] w-full min-h-screen lg:h-[780px] bg-cover bg-center flex flex-col items-center justify-center py gap-1.5 md:gap-0"
            >
                <div className="text-center mt-4 mb-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">
                        {t("card_haeding")}
                    </h1>
                    <p className="text-gray-600 text-lg">
                        {t("card_desc")}
                    </p>
                </div>
                <CardExamples />
            </section> */}

            {/* Inspiration */}
            {/* <section className=''> */}
            {/* <InspirationSection /> */}
            {/* </section> */}

            {/* <section> */}
            {/* <HeroSection /> */}
            {/* </section> */}

            {/* Why */}
            {/* <section id="about" className='mt-2 bg-[#f8f9fa]'>
                <div className="container">
                    <h2 className="text-center text-[40px] font-bold">
                        {t('why_title')}</h2>

                    <p className="text-text-secondary pb-[30px] text-center ">{t('why_sub')}</p>
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {[1, 2, 3, 4].map(i => (
                            <div className="rounded-md bg-[#fff] pt-12 pb-12  p-4 border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300" key={i}>
                                <div className=''>
                                    <div className='w-[50px] pb-5 '> <img src="./design-keyboard-svgrepo-com.svg"></img> </div>
                                    <div>
                                        <h3>{t(`why_feature${i}_title`)}</h3>
                                        <p className="text-text-secondary mt-2">{t(`why_feature${i}_desc`)}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}





            {/* Partner + MOQ */}
            {/* <section id="partner" className='bg-[#202020]'>
                <div className="container flex gap-10">
                    <div className=''>
                        <h2 className='text-[40px] font-bold text-white ' >  {t('partner_title')}</h2>
                        <p className="text-white my-4">{t('partner_sub')}</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        {[1, 2, 3].map(i => (
                            <div className="px-5 rounded-[10px] shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9]   p-14 " key={i}>
                                <h3 className='text-white'>{t(`partner_card${i}_title`)}</h3>
                                <p className="text-white mt-2">{t(`partner_card${i}_desc`)}</p>
                            </div>
                        ))}
                        <div className="px-5 rounded-[10px] shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9] p-14">
                            <div>
                                <b className='text-primary'>{t('moq_title')}</b>
                                <p className="text-white text-base">{t('moq_note')}</p>
                            </div>
                        </div>
                    </div>

                </div>
            </section> */}

            {/* Partner */}
            <Partner />

            {/* Warranty / Certifications */}
            {/* <section id="warranty">
                <div className="container">
                    <h2 className="text-[40px] font-bold text-center text-black">  {t('w_header')}</h2>
                    <p className='text-center text-[18px] my-2 mb-[35px] text-text-secondary' >{t('w_sub_header')}</p>
                    <h3 className='mt-5'>{t('w_blockTitle')}</h3>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-3">
                        <div className=" rounded-[20px] p-[30px] bg-[#fff]   border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300">

                            <div className='flex items-center '> <img className='w-[35px] pb-[15px] pr-2.5 ' src="./structure-svgrepo-com.svg"></img>
                                <h4 className='text-[22px] border-b border-[#eee] pb-[15px] font-bold' >{t('w_structTitle')}</h4>
                            </div>
                            <ul className='ml-6 mt-2 '>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_struct1')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_struct2')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_struct3')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_struct4')}</li>
                            </ul>
                        </div>
                        <div className="rounded-[20px] p-[30px]  bg-[#fff]  border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300">

                            <div className='flex items-center'> <img className='w-[35px] pb-[15px] pr-2.5 ' src="./finish-flag.svg"></img>
                                <h4 className='text-[22px] border-b border-[#eee] pb-[15px] font-bold' >{t('w_finishTitle')}</h4>
                            </div>
                            <ul className='ml-6 mt-2'>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_finish1')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_finish2')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_finish3')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_finish4')}</li>
                            </ul>
                        </div>
                    </div>
                    <h3 className='mt-6'>{t('w_certsTitle')}</h3>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-3">
                        <div className="  bg-[#fff]   rounded-[20px] p-[30px] border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300">

                            <div className='flex items-center'> <img className='w-[35px] pb-[15px] pr-2.5 ' src="./iso-stack.svg"></img>
                                <h4 className='text-[22px] border-b border-[#eee] pb-[15px] font-bold' >{t('w_isoTitle')}</h4>
                            </div>
                            <ul className='ml-6 mt-2'>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_iso1')}</li>
                                <li className="flex items-center gap-x-2 pb-2 "><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_iso2')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_iso3')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_iso4')}</li>
                            </ul>
                        </div>
                        <div className="  bg-[#fff]  rounded-[20px] p-[30px] border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300">

                            <div className='flex items-center'> <img className='w-[35px] pb-[15px] pr-2.5 ' src="./chemical-lab.svg"></img>
                                <h4 className='text-[22px] border-b border-[#eee] pb-[15px] font-bold' >{t('w_acetTitle')}</h4>
                            </div>
                            <ul className='ml-6 mt-2'>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_acet1')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_acet2')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_acet3')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_acet4')}</li>
                            </ul>
                        </div>
                    </div>
                    <h3 className='mt-6'>{t('w_ecoTitle')}</h3>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-3">
                        <div className="  bg-[#fff]   rounded-[20px] p-[30px] border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300">

                            <div className='flex items-center'> <img className='w-[35px] pb-[15px] pr-2.5 ' src="./wheel-alloy-wheel-svgrepo-com.svg"></img>
                                <h4 className='text-[22px] border-b border-[#eee] pb-[15px] font-bold' >{t('w_screwTitle')}</h4>
                            </div>
                            <ul className='ml-6 mt-2'>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_screw1')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_screw2')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_screw3')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_screw4')}</li>
                            </ul>
                        </div>
                        <div className="bg-[#fff] rounded-[20px] p-[30px] border border-[#ccc] shadow-[0_3px_0_0_#8dc84b] hover:-translate-y-2 transition-all duration-300">

                            <div className='flex items-center'> <img className='w-[35px] pb-[15px] pr-2.5 ' src="./ecological-person-svgrepo-com.svg"></img>

                                <h4 className='text-[22px] border-b border-[#eee] pb-[15px] font-bold' >{t('w_pvdTitle')}</h4>
                            </div>
                            <ul className='ml-6 mt-2'>
                                <li className='flex items-center gap-x-2 pb-2'><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_pvd1')}</li>
                                <li className='flex items-center gap-x-2 pb-2'><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_pvd2')}</li>
                                <li className='flex items-center gap-x-2 pb-2'><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_pvd3')}</li>
                                <li className='flex items-center gap-x-2 pb-2'><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_pvd4')}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section> */}




            {/* Contact */}
            {/* <section id="contact">
                <div className="container">
                    <h2>{t('contact_title')}</h2>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 mt-3">
                        <Link className="border border-[#e5eee9] rounded-[20px] p-4 bg-white" href="#partner">{t('contact_cta1')}</Link>
                        <Link className="border border-[#e5eee9] rounded-[20px] p-4 bg-white" href={WA_URL} target="_blank" rel="noopener noreferrer">{t('contact_cta2')}</Link>
                        <Link className="border border-[#e5eee9] rounded-[20px] p-4 bg-white" href="mailto:partners@dimahandle.eco">{t('contact_cta3')}</Link>
                    </div>
                </div>
            </section> */}


            {/* Trust Metrics with Animated Counters */}
            {/* <section id="warranty" className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container">

                    <div className=" bg-white rounded-3xl p-8 border border-gray-200 shadow-lg">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { number: "10+", label: t('years_warranty'), icon: "🛡️" },
                                { number: "50+", label: t('countries_served'), icon: "🌍" },
                                { number: "100K+", label: t('products_installed'), icon: "⚡" },
                                { number: "99.8%", label: t('customer_satisfaction'), icon: "⭐" }
                            ].map((stat, index) => (
                                <div key={index} className="text-center group">
                                    <div className="text-2xl mb-2 opacity-70 group-hover:scale-110 transition-transform duration-300">
                                        {stat.icon}
                                    </div>
                                    <div className="text-3xl font-bold text-[#8dc84b] mb-1">
                                        <AnimatedCounter value={stat.number} duration={2000} />
                                    </div>
                                    <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section> */}
            {/* Trust Metrics Section - Modern Design */}
            <TrustMetrics translations={{
                years_warranty: t("years_warranty"),
                countries_served: t("countries_served"),
                products_installed: t("products_installed"),
                customer_satisfaction: t("customer_satisfaction")
            }} />



        </>
    );
}