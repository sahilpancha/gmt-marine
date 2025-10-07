import ClientButton from '@/components/ClientButton';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale });

    // WhatsApp number and URL
    const WA_NUMBER = '905XXXXXXXXX';
    const WA_URL = `https://wa.me/${WA_NUMBER}?text=Hello%20Dima%20Handle%20—%20I%20want%20B2B%20pricing`;

    return (
        <>
            {/* Hero */}
            <section id="home" className="w-full h-[565px] bg-cover bg-center  flex items-center"
  style={{ backgroundImage: "url('/hander.jpg')" }}
>
                <div className="container grid ">
                    <div>
                        <span className="inline-flex items-center gap-2 py-2 px-3 rounded-full bg-white text-primary border border-[#cfe9d8] font-bold">
                            <span className='bg-primary inline-block'></span>
                            <span>{t('hero_badge')}</span>
                        </span>
                        <h1 className="font-bold text-[2.6em] mb-[15px] leading-[1.20] uppercase my-4">
                        The First<br /> Sustainable  Decorative<br /> Hardware Brand
                         </h1>


                        <p className="text-text-secondary">{t('hero_sub')}</p>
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
                        <div className='flex gap-2 mt-4 flex-wrap'>
                            <span className="inline-flex items-center border border-[#e5eee9] rounded-full px-4 py-2 text-[15px] bg-[#8dc84b] text-white">{t('hero_badge1')}</span>
                            <span className="inline-flex items-center border border-[#e5eee9] rounded-full px-4 py-2 text-[15px] bg-[#8dc84b] text-white">{t('hero_badge2')}</span>
                            <span className="inline-flex items-center border border-[#e5eee9] rounded-full px-4 py-2 text-[15px] bg-[#8dc84b] text-white ">{t('hero_badge3')}</span>
                            <span className="inline-flex items-center border border-[#e5eee9] rounded-full px-4 py-2 text-[15px] bg-[#8dc84b] text-white ">{t('hero_badge4')}</span>
                        </div>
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

            {/* Why */}
            <section id="about" className='bg-white'>
                <div className="container">
                    <h2 className="uppercase text-[40px] font-bold">
                {t('why_title')}</h2>

                    <p className="text-text-secondary pb-[30px]">{t('why_sub')}</p>
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {[1, 2, 3, 4].map(i => (
                            <div className=" bg-[#f7f3ee] rounded-[30px] border border-[#e5eee9] p-4" key={i}>
                                <div className='flex gap-2 items-start justify-between'>
                                    <div className='min-w-[14px] min-h-[14px] w-[14px] h-[14px] rounded-full bg-primary mt-1'></div>
                                    <div>
                                        <h3>{t(`why_feature${i}_title`)}</h3>
                                        <p className="text-text-secondary mt-2">{t(`why_feature${i}_desc`)}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partner + MOQ */}
            <section id="partner">
                <div className="container">
                    <h2 className='uppercase text-[40px] font-bold' >  {t('partner_title')}</h2>
                    <p className="text-text-secondary my-4">{t('partner_sub')}</p>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                        {[1, 2, 3].map(i => (
                            <div className=" shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9] bg-white rounded-[16px] p-4" key={i}>
                                <b>{t(`partner_card${i}_title`)}</b>
                                <p className="text-text-secondary mt-2">{t(`partner_card${i}_desc`)}</p>
                            </div>
                        ))}
                    </div>
                    <div className="bg-primary-50 border border-white rounded-xl p-4 flex gap-3 items-start mt-4">
                        <div className='text-3xl'>📦</div>
                        <div>
                            <b className='text-primary'>{t('moq_title')}</b>
                            <p className="text-text-secondary text-base">{t('moq_note')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Warranty / Certifications */}
            <section id="warranty">
                <div className="container">
                    <h2>{t('w_header')}</h2>
                    <p className='text-[18px] my-2 mb-[35px] text-text-secondary' >We create hardware that’s not only stylish but also kind to the planet. Each piece is thoughtfully designed to combine elegance with eco-conscious craftsmanship, helping you elevate your space responsibly.</p>
                    {/* <h3 className='mt-5'>{t('w_blockTitle')}</h3> */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-3">
                        <div className=" shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9] bg-white rounded-[16px] p-4">
                            <h4 className='font-bold' >{t('w_structTitle')}</h4>
                            <ul className='ml-6 mt-2 '>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_struct1')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_struct2')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_struct3')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_struct4')}</li>
                            </ul>
                        </div>
                        <div className=" shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9] bg-white rounded-[16px] p-4">
                            <h4 className='font-bold' >{t('w_finishTitle')}</h4>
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
                        <div className=" shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9] bg-white rounded-[16px] p-4">
                            <h4 className='font-bold' >{t('w_isoTitle')}</h4>
                            {/* <p className="text-text-secondary ml-7">{t('w_isoLead')}</p> */}
                            <ul className='ml-6 mt-2'>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_iso1')}</li>
                                <li className="flex items-center gap-x-2 pb-2 "><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_iso2')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_iso3')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_iso4')}</li>
                            </ul>
                        </div>
                        <div className=" shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9] bg-white rounded-[16px] p-4">
                            <h4 className='font-bold' >{t('w_acetTitle')}</h4>
                            {/* <p className="text-text-secondary ml-7">{t('w_acetLead')}</p> */}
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
                        <div className=" shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9] bg-white rounded-[16px] p-4">
                            <h4 className='font-bold' >{t('w_screwTitle')}</h4>
                            {/* <p className="text-text-secondary ml-7">{t('w_screwLead')}</p> */}
                            <ul className='ml-6 mt-2'>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_screw1')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_screw2')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_screw3')}</li>
                                <li className="flex items-center gap-x-2 pb-2"><div className='w-[8px] h-[8px] rounded-full bg-primary'></div>{t('w_screw4')}</li>
                            </ul>
                        </div>
                        <div className=" shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-[#e5eee9] bg-white rounded-[16px] p-4">
                            <h4 className='font-bold' >{t('w_pvdTitle')}</h4>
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

            {/* Contact */}
            <section id="contact">
                <div className="container">
                    <h2>{t('contact_title')}</h2>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 mt-3">
                        <Link className="border border-[#e5eee9] rounded-[20px] p-4 bg-white" href="#partner">{t('contact_cta1')}</Link>
                        <Link className="border border-[#e5eee9] rounded-[20px] p-4 bg-white" href={WA_URL} target="_blank" rel="noopener noreferrer">{t('contact_cta2')}</Link>
                        <Link className="border border-[#e5eee9] rounded-[20px] p-4 bg-white" href="mailto:partners@dimahandle.eco">{t('contact_cta3')}</Link>
                    </div>
                </div>
            </section>
        </>
    );
}