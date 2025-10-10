import CardExamples from '@/components/CardExamples';
import ClientButton from '@/components/ClientButton';
import Patner from '@/components/home/Partner';
import WandC from '@/components/home/WandC';
import InspirationSection from '@/components/InspirationSection';
import InteractiveFeatures from '@/components/InteractiveFeatures';
import { getTranslations } from 'next-intl/server';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale });

    console.log("🚀 ~ Page ~ locale:", locale)

    // WhatsApp number and URL
    const WA_NUMBER = '905XXXXXXXXX';
    const WA_URL = `https://wa.me/${WA_NUMBER}?text=Hello%20Dima%20Handle%20—%20I%20want%20B2B%20pricing`;

    return (
        <>
            {/* Hero */}
            <section id="home" className="relative w-full h-[565px] bg-cover bg-center  flex items-center"
                style={{ backgroundImage: "url('/main_background.png')" }}>
                <div className="absolute inset-0" style={{ background: "rgb(0 0 0 / 29%)", zIndex: 1 }}></div>
                <div className="container grid justify-center ">
                    <div className="relative z-10 px-6">
                        {/* <span className="inline-flex items-center justify-center gap-2 py-2 px-3 rounded-full  text-primary border border-[#cfe9d8] font-bold">
                            <span className='bg-primary inline-block'></span>
                            <span>{t('hero_badge')}</span>
                        </span> */}
                        {/* <h1 className="text-white font-bold text-[2.6em] mb-[15px] leading-[1.20] uppercase my-4 text-center">
                            The First Sustainable  Decorative<br /> Hardware Brand
                        </h1>
                        <p className="text-white text-center ">{t('hero_sub')}</p> */}

                        <div className="flex flex-col justify-center items-center text-center lg:text-center space-y-6 opacity-0 translate-y-8 animate-[slideUp_0.8s_ease-out_0.3s_forwards] mb-15">
                            {/* <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                                The First Sustainable  Decorative Hardware Brand 
                            </h1> */}

                            {/* <p className="text-lg text-center md:text-xl text-white max-w-xl">
                                Discover our specially curated mood boards and let us inspire your journey of creativity
                            </p> */}

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                                {t('hero_title')}
                            </h1>

                            <p className="text-lg text-center md:text-xl text-white max-w-xl">
                                {t('hero_sub')}
                            </p>



                            {/* <Button
                                size="lg"
                                className="bg-black text-white font-semibold px-8 py-6 text-base hover:bg-gray-800 transition-all duration-300 hover:scale-105"
                                radius="sm"
                            >
                                EXPLORE NOW
                            </Button> */}
                            {/* <div className='flex gap-3 mt-4 flex-wrap justify-center'>
                                <span className="inline-flex items-center border border-[#e5eee9] rounded-md px-4 py-2 text-[15px] bg-[#fff] text-black">{t('hero_badge1')}</span>
                                <span className="inline-flex items-center border border-[#e5eee9] rounded-md px-4 py-2 text-[15px] bg-[#fff] text-black">{t('hero_badge2')}</span>
                                <span className="inline-flex items-center border border-[#e5eee9] rounded-md px-4 py-2 text-[15px] bg-[#fff] text-black ">{t('hero_badge3')}</span>
                                <span className="inline-flex items-center border border-[#e5eee9] rounded-md px-4 py-2 text-[15px] bg-[#fff] text-black ">{t('hero_badge4')}</span>
                            </div> */}
                        </div>
                        {/* <div className='flex gap-2 mt-3 flex-wrap'>
                            <ClientButton
                                as={Link}
                                href="#partner"
                                variant="solid"
                                className="bg-gradient-primary font-bold"
                            >
                                {t('cta_partner')}
                            </ClientButton>
                            <ClientButton
                                as={Link}
                                href="#pro"
                                variant="bordered"
                                color="primary"
                                className="font-bold"
                            >
                                {t('cta_pro')}
                            </ClientButton>
                        </div> */}
                    </div>
                    {/* <div className="border border-[#e5eee9] bg-white h-[400px] rounded-[20px]">
                        <Image
                            src="/8.jpg"
                            alt="Dima Handle Eco"
                            height={300}
                            width={800}
                            className='w-full h-full object-cover rounded-[20px]'
                        />
                    </div> */}
                </div>
            </section>

            {/* Card section */}
            <section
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
            </section>

            {/* Inspiration */}
            {/* <section className=''> */}
            <InspirationSection />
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


            {/* New one why */}
            <InteractiveFeatures />


            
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
            <Patner />

            {/* Warranty / Certifications */}
            <section id="warranty">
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
            </section>

            {/* Warranty / Certifications */}
            <WandC />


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
        </>
    );
}