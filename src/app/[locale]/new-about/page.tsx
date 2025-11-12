// /app/[locale]/about/page.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Card, CardBody, CardHeader, Button } from "@heroui/react";
import { MdCheckCircle } from "react-icons/md";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { useParams } from "next/navigation";

const sectionFade = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
    viewport: { once: true, amount: 0.2 },
});

export default function AboutPage() {
    const t = useTranslations();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');

    return (
        <main className="bg-white text-gray-800">
            {/* HERO */}
            <section
                className="relative overflow-hidden"
                style={{ backgroundColor: "#FFFFFF" }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

                        {/* Image Section */}
                        <motion.div {...sectionFade(0.2)} className="order-1 md:order-1">
                            <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl w-full max-w-lg mx-auto md:max-w-none">
                                <Image
                                    // src="/about_us_vision.jpg"
                                    src="/about/true-sustainability.jpg"
                                    alt="Dima Handle - sustainable hardware"
                                    width={1200}
                                    height={800}
                                    // className="w-full h-100 object-cover"
                                    className="object-cover w-full h-150"
                                />
                            </div>
                        </motion.div>

                        {/* Text Section */}
                        <motion.div {...sectionFade(0.05)} className="space-y-6 text-center md:text-left order-2">
                            {/* <h1 className="text-xl sm:text-xl md:text-xl lg:text-xl  text-emerald-900 leading-tight">
                                {t("about_page_title")}
                            </h1> */}

                            {/* <div className="text-base sm:text-lg md:text-xl text-gray-700  border-l-4  pl-4 md:pl-6 mx-auto md:mx-0 max-w-xl">
                                {t("about_quote")}
                            </div> */}
                            <h1 className="mt-2 text-gray-600 text-xl sm:text-xl">
                                "{t("about_quote", { default: "TRUE SUSTAINABILITY IS IN THE DETAILS" })}"
                            </h1>

                            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                                In a world where the decorative hardware industry has been stuck for decades in the mire of model
                                replication and planned obsolescence, a silent change has begun. It's led by Mr. Driss Massanou,
                                a surface coating expert with over 25 years of experience.
                                He observed the industry's dysfunctions and realized that the smallest, most overlooked components
                                held the key to a truly sustainable product. This awareness, born from an obsession with detail,
                                became the foundation for a new approach.
                                It was this deep conviction that pushed him to master eco-friendly coating technology and
                                establish the complete production chain for his first sustainable product: dima handle, the world's
                                first decorative hardware brand built on the principle that true sustainability is in the details.
                            </p>



                            {/* <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto md:mx-0">
                                {t("about_intro_story_p1")}
                            </p> */}

                            <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start gap-4">
                                <Button
                                    as={Link}
                                    href={`/${locale}/one-perfect-design`}
                                    className="w-full sm:w-auto px-6 py-3 bg-[#A4D36F] text-white font-semibold rounded-xl shadow-2xs transition-transform transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#9ED265] focus:ring-offset-2"
                                >
                                    {/* {t("explore_products")} */}
                                    Become A Partner
                                </Button>

                                <Button
                                    as={Link}
                                    href={`/${locale}/contact`}
                                    className="w-full sm:w-auto px-6 py-3 bg-transparent border-2 border-[#A4D36F] text-[#A4D36F] font-semibold rounded-xl transition-transform transform hover:scale-105 hover:bg-[#A4D36F] hover:text-white hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#9ED265] focus:ring-offset-2"
                                >
                                    {/* {t("contact_us")} */}
                                    Learn More
                                </Button>
                            </div>
                        </motion.div>


                    </div>
                </div>
            </section>

            {/* Born from Obsession with Detail */}
            {/* <section className="py-16 sm:py-20" style={{ backgroundColor: "#437066" }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/born-of-obsession.png"
                                    alt="dima handle vision"
                                    width={700}
                                    height={480}
                                    className="rounded-2xl shadow-xl object-cover w-full h-120"
                                />
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.25)} className="space-y-6 text-gray-700 leading-relaxed sm:text-lg order-2">
                            <motion.div {...sectionFade(0.15)} className="text-center mb-10">
                                <h2 className="text-2xl max-w-3xl mx-auto leading-relaxed text-white text-left">
                                    Born from Obsession with Detail
                                </h2>
                                <p className="text-xl max-w-3xl mx-auto leading-relaxed text-left text-white">
                                    It was this deep conviction that pushed him to master
                                    eco-friendly coating technology and establish the complete
                                    production chain for his first sustainable product: Dima Handle,
                                    the world's first decorative hardware brand built on the
                                    principle that true sustainability is in the details.
                                </p>
                            </motion.div>
                        </motion.div>

                    </div>

                </div>
            </section> */}

            {/* bg-chain-image */}
            <section
                className="py-24 bg-white bg-[url('/about/bg-chain.png')] h-45 bg-cover bg-center bg-no-repeat"
            >
            </section>
            {/* A BROKEN SYSTEM */}
            <section className="py-24 bg-[#A4D36F]">
                <div className="max-w-7xl mx-auto px-6 md:px-10">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/broken-system-2.jpg"
                                    alt="Fragmented production process"
                                    width={200}
                                    height={200}
                                    className="rounded-2xl shadow-xl object-cover w-full h-140"
                                />
                            </div>
                        </motion.div>

                        <motion.div className="my-10">
                            <motion.div className="py-5">
                                <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                                    {t("broken_title")}
                                </h2>
                            </motion.div>

                            <p className="text-xl leading-relaxed my-4">
                                Today, the decorative hardware industry is built on a flawed premise: more is better.
                                Manufacturers' catalogs overflow with hundreds of models, creating an illusion of choice.
                                This overwhelming variety is then pushed down the supply chain to resellers and showrooms,
                                who are forced to manage complex, constantly changing collections.
                            </p>

                            <p className="text-xl leading-relaxed">
                                <b>But this system is fundamentally broken.</b> To offer such a wide range of products, most manufacturers
                                rely on a chaotic and fragmented network of subcontractors for every stage of production.
                                This fragmentation, driven by the obsession with quantity over quality, has disastrous consequences
                                for everyone, including our reseller partners:
                            </p>
                        </motion.div>
                    </div>

                    <div className="mt-10">
                        <ul className="text-xl leading-relaxed space-y-4">
                            <li className="flex items-start gap-3">
                                <IoMdCheckmarkCircleOutline className="text-green-700 text-2xl flex-shrink-0" />
                                <span><b>Inconsistent Quality:</b> With multiple subcontractors, achieving a standard quality for details like color and finish is impossible.</span>
                            </li>

                            <li className="flex items-start gap-3">
                                <IoMdCheckmarkCircleOutline className="text-green-700 text-2xl flex-shrink-0" />
                                <span><b>Constant Delays:</b> Each extra step in the chain adds risk and extends delivery times.</span>
                            </li>

                            <li className="flex items-start gap-3">
                                <IoMdCheckmarkCircleOutline className="text-green-700 text-2xl flex-shrink-0" />
                                <span><b>High Costs:</b> Inefficiency and a lack of automation drive up production costs.</span>
                            </li>

                            <li className="flex items-start gap-3">
                                <IoMdCheckmarkCircleOutline className="text-green-700 text-2xl flex-shrink-0" />
                                <span><b>Zero Innovation:</b> The focus remains on replicating models, not on genuine improvement.</span>
                            </li>
                        </ul>

                        <p className="text-xl leading-relaxed mt-6">
                            The result is an industry that prioritizes superficial variety over true excellence.
                            This can only be fixed by a radical transformation at the source:
                            <b> the production itself.</b>
                        </p>
                    </div>

                </div>
            </section>

            {/* TOXIC REALITIES NEW SECTION */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    <motion.div {...sectionFade(0.08)}>

                        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">

                            {/* Image on the left */}
                            <motion.div {...sectionFade(0.05)} className="order-1">
                                <div>
                                    <Image
                                        src="/about/toxic-realities-2.jpg"
                                        alt="dima handle toxic realities"
                                        width={700}
                                        height={700}
                                        className="rounded-2xl shadow-xl object-cover w-full h-auto"
                                    />
                                </div>
                            </motion.div>

                            {/* Text & Cards on the right */}
                            <motion.div className="order-2 space-y-8">

                                <div>
                                    <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                                        THE TOXIC REALITIES
                                    </h2>
                                    <p className="text-xl leading-relaxed mt-4 text-gray-700">
                                        The greatest tragedy of this system lies in the devastating effects of its neglected details on human health and the environment.
                                    </p>
                                </div>

                                {/* Card List */}
                                <div className="space-y-6">

                                    <motion.div {...sectionFade(0.12)} className="bg-[#E2F9CB] p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
                                        <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                                            Toxic Polishing Processes
                                        </h3>
                                        <p className="text-lg text-gray-700 leading-relaxed">
                                            Impossible to automate, exposing workers to metallic nanoparticles.
                                        </p>
                                    </motion.div>

                                    <motion.div {...sectionFade(0.16)} className="bg-[#E2F9CB] p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
                                        <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                                            The Toxic Cocktail of Electrolytic Plating
                                        </h3>
                                        <p className="text-lg text-gray-700 leading-relaxed">
                                            This outdated process involves submerging hardware in a chemical bath of heavy metals, including allergenic Nickel and carcinogenic Chrome (a Class 1 carcinogen, WHO). This method produces a product coated in toxins and creates highly contaminated industrial sludge.
                                        </p>
                                    </motion.div>

                                </div>

                            </motion.div>

                        </div>
                    </motion.div>
                </div>
            </section>



            {/* THE POISONOUS SCREW */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-10">


                    {/* Top Title */}
                    <h2 className="text-3xl md:text-4xl font-bold text-[#437066] mb-12 leading-tight">
                        {t("poision_screw_title")}
                    </h2>

                    {/* ROW 1: Image + First Two Cards */}
                    <motion.div {...sectionFade(0.08)} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                        {/* Left Image */}
                        <motion.div {...sectionFade(0.05)}>
                            <Image
                                src="/about/poisonous-screw.png"
                                alt="Poisonous Screw"
                                width={600}
                                height={600}
                                className="rounded-2xl shadow-xl w-full h-auto object-cover"
                            />
                        </motion.div>

                        {/* First Two Cards */}
                        <div className="space-y-6">


                            {/* Card 1 */}

                            <div className="bg-[#E2F9CB] rounded-2xl p-6 shadow-sm border border-gray-200 flex gap-4 items-start">

                                <div className="w-14 h-14 bg-[#437066] rounded-full flex items-center justify-center p-3 flex-shrink-0">
                                    <img
                                        src="/about/screw-svg.svg"
                                        alt="screw-svg"
                                        className="w-7 h-7 invert"
                                    />
                                </div>
                                <p className="text-gray-800 text-xl leading-relaxed">
                                    The clearest proof that true sustainability is in the details lies in a component engineered to fail: the screw.
                                </p>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-[#E2F9CB] rounded-2xl p-6 shadow-sm border border-gray-200 flex gap-4 items-start">
                                <div className="w-14 h-14 bg-[#437066] rounded-full flex items-center justify-center p-3 flex-shrink-0">
                                    <img
                                        src="/about/water.svg"
                                        alt="screw-svg"
                                        className="w-7 h-7 invert"
                                    />
                                </div>

                                <p className="text-gray-800 text-xl leading-relaxed">
                                    The market is flooded with cheap steel screws, hastily plated with Nickel, Chrome, or Zinc. This is not an accident; it's a strategy.
                                    Each screw becomes a poisonous hive installed directly into our homes. A single kitchen can contain over a hundred.
                                </p>
                            </div>

                        </div>
                    </motion.div>

                    {/* ROW 2: Two Cards Side-by-Side */}
                    <motion.div {...sectionFade(0.1)} className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">

                        {/* Card 3 */}
                        <div className="bg-[#E2F9CB] rounded-2xl p-6 shadow-sm border border-gray-200 flex gap-4 items-start">
                            {/* <div className="w-14 h-14 bg-[#437066] rounded-full flex items-center justify-center">
                                <img src="/about/leaf.svg" alt="" className="w-6 h-6 invert" />
                            </div> */}
                            <div className="w-14 h-14 bg-[#437066] rounded-full flex items-center justify-center p-3 flex-shrink-0">
                                <img
                                    src="/about/leaf.svg"
                                    alt="screw-svg"
                                    className="w-7 h-7 invert"
                                />
                            </div>
                            <p className="text-gray-800 text-xl leading-relaxed">
                                <b>The consequences are inevitable:</b> The cheap plating wears off, the steel rusts,
                                and a toxic dust containing flakes of allergenic Nickel and carcinogenic Chrome contaminates your clothes, food, and air.
                                This corrosion also produces foul metallic odors and can leach chemicals onto your belongings.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-[#E2F9CB] rounded-2xl p-6 shadow-sm border border-gray-200 flex gap-4 items-start">
                            <div className="w-14 h-14 bg-[#437066] rounded-full flex items-center justify-center p-3 flex-shrink-0">
                                <img
                                    src="/about/dustbin.svg"
                                    alt="screw-svg"
                                    className="w-7 h-7 invert"
                                />
                            </div>
                            <p className="text-gray-800 text-xl leading-relaxed">
                                Once rusted, these screws cannot be recycled. They become permanent hazardous waste.
                                <b> The industry has turned a simple screw into a weapon of planned obsolescence.</b>
                                This is the real cost of ignoring the details.
                            </p>
                        </div>

                    </motion.div>

                </div>
            </section>



            {/* DIMA HANDLE SOLUTION */}
            <section className="py-24" style={{ backgroundColor: "#A4D36F" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6 items-start">
                                {t("solution_title")}
                            </h2>

                            <p className="my-5 text-gray-700 text-xl max-w-3xl mx-auto leading-relaxed text-left">
                                Faced with this bleak picture, we chose a different path. Instead of multiplying flawed models, we focused on perfecting every single detail of one timeless design: the stainless steel bar pull.


                            </p>

                            <p className="text-gray-700 text-xl max-w-3xl mx-auto leading-relaxed text-left">
                                Our solution is built on a new philosophy for the industry, inspired by the <b>Slow Fashion </b>
                                movement. We call it the Slow Accessory Philosophy. This is a commitment to quality and durability
                                over cheap, disposable products. While other brands chase new models, we focus on perfecting the
                                core product, offering trends only in coatings and colors. Our production process has no melting, 
                                no molds, and no high emissions. Unlike the fragmented traditional industry, our integrated, fully 
                                automated production guarantees consistent quality and efficiency, making us a fast and reliable partner.

                            </p>


                        </motion.div>

                        {/* Image (now on left) */}
                        <motion.div {...sectionFade(0.05)} className="order-2">
                            <div className="p-10">
                                <Image
                                    src="/about/dima-handle-solution-2.jpg"
                                    alt="dima handle vision"
                                    width={700}
                                    height={300}
                                    className="rounded-2xl shadow-xl object-cover w-full h-auto"
                                />
                            </div>
                        </motion.div>
                    </div>
                    {/* <h3 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6 items-start">
                        dima handle vision
                    </h3> */}
                    <p className="text-gray-700 my-5 text-xl leading-relaxed text-left">
                        This philosophy is also a Revolution of Values. We believe new generations of consumers
                        deserve authenticity and real value. Dima Handle meets this expectation by offering the highest
                        quality, born from an obsession with detail, at the fairest price.
                    </p>

                    <p className="text-gray-700 text-xl leading-relaxed text-left">
                        This approach is brought to life through tangible innovations, starting from the inside out.
                    </p>
                </div>
            </section>

            {/* A Revolution of Values */}
            {/* <section className="py-24" style={{ backgroundColor: "#FFFFF" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6 items-start">
                                A Revolution of Values
                            </h2>

                            <p className="my-5 text-gray-700 text-2xl max-w-3xl mx-auto leading-relaxed text-left">
                                This philosophy is also a Revolution of Values.
                                We believe new generations of consumers deserve authenticity and real value.
                                Dima Handle meets this expectation by offering the highest quality, born from an obsession with detail,
                                at the fairest price.
                            </p>

                            <div className="flex my-5 rounded-xl shadow-md border border-[#8DC84B] overflow-hidden bg-white">
                                <div className="w-1/5 bg-[#8DC84B]  flex items-center justify-center">
                                    <img
                                        src="/about/authenticity.svg"
                                        alt="Screw Icon"
                                        className="w-8 h-8 invert "
                                    />
                                </div>

                                <div className="w-4/5 p-6">
                                    <p className="text-gray-700  text-xl max-w-3xl mx-auto leading-relaxed text-left">
                                        <b>Authenticity</b>
                                    </p>
                                </div>
                            </div>

                            <div className="flex my-5 rounded-xl shadow-md border border-[#8DC84B] overflow-hidden bg-white">
                                <div className="w-1/5 bg-[#8DC84B] flex items-center justify-center">
                                    <img
                                        src="/about/real-value.svg"
                                        alt="Screw Icon"
                                        className="w-8 h-8 invert"
                                    />
                                </div>

                                <div className="w-4/5 p-6">
                                    <p className="text-gray-700 text-xl max-w-3xl mx-auto leading-relaxed text-left">
                                        <b>Real Value</b>
                                    </p>
                                </div>
                            </div>



                            <p className="text-gray-700 text-xl max-w-3xl mx-auto leading-relaxed text-left">
                                This approach is brought to life through tangible innovations, starting from the inside out.
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.05)} className="order-2">
                            <div className="p-10">
                                <Image
                                    src="/about/revolution-values.png"
                                    alt="dima handle vision"
                                    width={700}
                                    height={300}
                                    className="rounded-2xl shadow-xl object-contain w-115 h-155"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section> */}

            <section className="py-20 bg-white">
                {/* A 1. The Internal Assembly Screw */}
                <div className="max-w-7xl mx-auto px-6 md:px-10">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
                        {/* Image Section */}
                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-1">
                            <div className="md:sticky md:top-28 p-5">
                                <Image
                                    src="/about/internal-screw-3.jpg"
                                    alt="Fragmented production process"
                                    width={500}
                                    height={500}
                                    className="rounded-2xl shadow-xl object-contain w-110 h-118"
                                />
                            </div>
                        </motion.div>

                        {/* Content Section */}
                        <motion.div {...sectionFade(0.1)} className="order-2 p-10 space-y-6 ">
                            {/* Heading */}
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="mb-6"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-14 h-1.5 rounded-full bg-[#8DC84C]"></div>
                                    <span className="text-lg font-semibold text-[#437066] uppercase tracking-wider">
                                        Innovation 1
                                    </span>
                                </div>

                                <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-black leading-tight">
                                    The Internal Assembly Screw
                                </h2>
                            </motion.div>

                            {/* Description */}
                            <p className="text-gray-700 text-lg sm:text-lg leading-relaxed">
                                Our revolution begins with a detail most manufacturers
                                ignore because it's hidden: the internal screw that holds the handle together.
                                While others use a cheap steel screw prone to corrosion, we developed and patented a specialized,
                                aerospace-grade aluminum assembly screw. Its unique treatment ensures it will never loosen or corrode.
                            </p>

                            {/* Highlight Box */}
                            <div className="flex rounded-xl shadow-md border border-[#8DC84B] overflow-hidden bg-white">
                                {/* Icon Section */}
                                <div className="w-10 sm:w-24 bg-[#8DC84C] flex items-center justify-center flex-shrink-0">
                                    <img
                                        src="/about/authenticity.svg"
                                        alt="Screw Icon"
                                        className="w-8 h-8 sm:w-10 sm:h-10 invert"
                                    />
                                </div>

                                {/* Text Section */}
                                <div className="flex-1 p-4 sm:p-6">
                                    <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
                                        <strong>We perfected this invisible component because, for us, true sustainability leaves no detail behind.</strong>
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

            </section>
            <section className="py-20 bg-[#A4D36F]">

                {/* A 2.  The Mounting Screw System: A World-First in Convenience and Durability */}
                <div className="max-w-7xl mx-auto px-6 md:px-10 ">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-2 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/mounting-screw-3.png"
                                    alt="Fragmented production process"
                                    width={400}
                                    height={400}
                                    className="rounded-2xl shadow-xl object-contain w-full h-auto"
                                />
                            </div>
                        </motion.div>

                        <motion.div className="my-10 order-1">
                            <motion.div className="py-5 items-start">

                                <motion.div
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    viewport={{ once: true }}
                                    className="mb-6"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-14 h-1.5 rounded-full bg-white"></div>
                                        <span className="text-lg font-semibold text-[#437066] uppercase tracking-wider">
                                            Innovation 2
                                        </span>
                                    </div>

                                    <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-black leading-tight">
                                        The Mounting Screw System: A World-First in Convenience and Durability
                                    </h2>
                                </motion.div>

                            </motion.div>
                            <p className="text-gray-700 text-xl max-w-3xl mx-auto leading-relaxed text-left my-5">
                                Next, we tackled the screws you can see.
                                We are the first and only manufacturer in the world to provide 100% aluminum
                                mounting screws, guaranteed against corrosion for the life of the product.
                                But we didn't stop there. With every handle, we provide four screws, not two: a pair
                                of 25mm and a pair of 45mm screws. This ensures our handles can be installed perfectly
                                on any cabinet or drawer,
                            </p>

                            <p className="text-gray-700 text-xl max-w-3xl mx-auto leading-relaxed text-left my-5 font-bold">
                                regardless of thickness, without the end-user needing to search for another screw.
                            </p>

                        </motion.div>

                    </div>
                </div>
            </section>

            {/* 3. The PVDuv Revolution – When Innovation Meets Ecology */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-10">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/PVDuv-2.png"
                                    alt="Fragmented production process"
                                    width={200}
                                    height={200}
                                    className="rounded-2xl shadow-xl object-cover w-full h-140"
                                />
                            </div>
                        </motion.div>

                        <motion.div className="my-10">

                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="mb-6"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-14 h-1.5 rounded-full bg-[#8DC84C]"></div>
                                    <span className="text-lg font-semibold text-[#437066] uppercase tracking-wider">
                                        Innovation 3
                                    </span>
                                </div>

                                <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-black leading-tight">
                                    The PVDuv Revolution – When Innovation Meets Ecology
                                </h2>
                            </motion.div>

                            <p className="text-xl leading-relaxed my-4">
                                The technological heart of this revolutionary transformation is called
                                PVDuv (Magnetron Sputtering + UV Varnish Protection). The product of years of R&D,
                                this technology provides a single solution to the chronic problems of the traditional industry.
                            </p>

                            <p className="text-xl leading-relaxed">
                                The PVDuv process works on a completely different principle from electrolytic plating.
                                Instead of toxic chemical baths, atoms extracted from noble metal targets using the magnetron
                                sputtering method in a vacuum environment are deposited as an ultra-thin film layer onto the
                                stainless steel surface. Then, this precious layer is protected with a special UV varnish.
                            </p>


                        </motion.div>
                    </div>

                    <div className="mt-10">
                        <p className="text-xl leading-relaxed mt-6">
                            This advanced technology is a complex process that requires serious investment and deep expertise.
                            Fully automated production systems ensure consistent quality and repeatability.
                            The dima handle team, with its years of R&D experience, has achieved perfect mastery of this technology and guarantees the same high standard in every product.
                        </p>
                    </div>

                </div>
            </section>


            {/* 4. The Proof */}
            <section className="py-24" style={{ backgroundColor: "#A4D36F" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/the-proof.png"
                                    alt="Fragmented production process"
                                    width={1000}
                                    height={1000}
                                    className="rounded-2xl shadow-xl object-cover w-full h-150"
                                />
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.05)} className="order-2">


                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="mb-6"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-14 h-1.5 rounded-full bg-white"></div>
                                    <span className="text-lg font-semibold text-[#0B3D2E] uppercase tracking-wider">
                                        Innovation 4
                                    </span>
                                    {/* <span className="text-lg font-semibold text-[#0B3D2E] uppercase tracking-[0.15em]">
                                        Innovation 4
                                    </span> */}
                                </div>

                                <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-black leading-tight">
                                    The Proof
                                </h2>
                            </motion.div>
                            <p className="text-black text-xl max-w-3xl leading-relaxed text-left my-5">

                                Our commitment is not just a story;
                                it's backed by a <b>lifetime structural guarantee</b> and proven by rigorous,
                                independent laboratory tests.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Industry Leading Certifications */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-10">

                    {/* Title */}
                    <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                        Measurable and Certified Details
                    </h2>
                    <p className="text-black text-xl leading-relaxed max-w-3xl mb-12">
                        We certify our quality with leading industry standards, including:
                    </p>

                    {/* Certifications Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                        {/* Certificate 1 */}
                        <div className="relative rounded-2xl border-[#A4D36F] border-3 shadow-md hover:shadow-xl transition-all duration-300">

                            {/* Floating Icon (Will now show fully) */}
                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#A4D36F] w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-20">
                                <img src="/about/shield-check.svg" alt="ISO Icon" className="w-7 h-7" />
                            </div>

                            {/* Inner body — NO overflow-hidden here */}
                            <div className="pt-14 pb-8 px-6">

                                {/* Only apply overflow-hidden to the image container */}
                                <div className="w-full h-56 flex items-center justify-center px-6 overflow-hidden rounded-xl">
                                    <Image
                                        src="/about/iso.png"
                                        alt="ISO 9227 Certificate"
                                        width={400}
                                        height={400}
                                        className="object-contain w-full h-full"
                                    />
                                </div>

                                <h3 className="text-xl font-semibold text-black text-center mt-6">ISO 9227</h3>
                                <p className="text-black mt-3 leading-relaxed text-center">
                                    Extreme corrosion resistance certification.
                                </p>

                            </div>
                        </div>



                        {/* Certificate 2 */}
                        <div className="relative bg-white border-3 border-[#A4D36F] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 pt-14 pb-8">

                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#A4D36F] w-14 h-14 rounded-full flex items-center justify-center shadow-md">
                                <img src="/about/flask.svg" alt="Solvent Test Icon" className="w-7 h-7" />
                            </div>

                            <div className="w-full h-56 flex items-center justify-center px-6">
                                <Image
                                    src="/about/solvent-rub-test.png"
                                    alt="Solvent Rub Test Certificate"
                                    width={400}
                                    height={400}
                                    className="object-contain w-full h-full rounded-xl"
                                />
                            </div>

                            <div className="px-6 mt-4">
                                <h3 className="text-xl font-semibold flex justify-center text-black whitespace-nowrap">Solvent Rub Tests</h3>
                                <p className="text-black flex justify-center  mt-3 leading-relaxed">
                                    Chemical durability verification.
                                </p>
                            </div>
                        </div>

                        {/* Certificate 3 */}
                        <div className="relative bg-white border-3 border-[#A4D36F] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 pt-14 pb-8">
                            {/* <div className="absolute top-0 left-0 w-full h-2 bg-[#A4D36F]" /> */}
                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#A4D36F] w-14 h-14 rounded-full flex items-center justify-center shadow-md">
                                <img src="/about/leaf-2.svg" alt="SGS Icon" className="w-7 h-7" />
                            </div>

                            <div className="w-full h-56 flex items-center justify-center px-6">
                                <Image
                                    src="/about/sgs-certification.png"
                                    alt="SGS Certification"
                                    width={400}
                                    height={400}
                                    className="object-contain w-full h-full rounded-xl"
                                />
                            </div>

                            <div className="px-6 mt-4">
                                <h3 className="text-xl font-semibold flex justify-center text-black">SGS Certifications</h3>
                                <p className="text-black mt-3 leading-relaxed">
                                    100% Heavy Metal-Free, including Nickel and carcinogenic Chrome VI.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Transparency Bar */}
                    <div className="flex items-center mt-14 rounded-xl p-4 bg-[#A4D36F]">
                        <img src="/about/authenticity.svg" alt="" className="w-8 h-8 mr-4" />
                        <p className="text-black text-lg">
                            The full details of our testing and certifications are available for review.
                            This is what we mean by total transparency.
                        </p>
                    </div>

                </div>
            </section>




            {/* 5. The Result */}
            <section className="py-24" style={{ backgroundColor: "#A4D36F" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/the-result.png"
                                    alt="Fragmented production process"
                                    width={500}
                                    height={500}
                                    className="rounded-2xl shadow-xl object-cover w-full h-150"
                                />
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.05)} className="order-1">


                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="mb-6"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-14 h-1.5 rounded-full bg-white"></div>
                                    <span className="text-lg font-semibold text-[#437066] uppercase tracking-wider">
                                        Innovation 5
                                    </span>
                                </div>

                                <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-black leading-tight">
                                    The Result: An Economic and Environmental Advantage
                                </h2>
                            </motion.div>
                            <div className="grid grid-cols-2 gap-4 my-13">

                                <motion.div {...sectionFade(0.12)} className="bg-[#E2F9CB] p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
                                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                                        Long-Term Savings
                                    </h3>
                                    <p className="text-lg text-gray-700 leading-relaxed">
                                        A quality product built to last for 15+ years means significant long-term savings
                                        for consumers and businesses alike.
                                    </p>
                                </motion.div>

                                <motion.div {...sectionFade(0.12)} className="bg-[#E2F9CB] p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
                                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                                        Minimal Impact
                                    </h3>
                                    <p className="text-lg text-gray-700 leading-relaxed">
                                        Durability translates directly to minimal environmental impact, reducing waste and the need for replacement.
                                    </p>
                                </motion.div>
                            </div>
                            {/* Bottom Transparency Bar */}
                            <div className="flex items-center  rounded-xl p-4 bg-[#A4D36F]">
                                {/* <img src="/about/authenticity.svg" alt="" className="w-8 h-8 mr-4" /> */}
                                <p className="text-black text-lg">
                                    This obsession with detail transforms the consumer's economy.

                                </p>
                            </div>


                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Mission */}
            <section className="py-24" style={{ backgroundColor: "#FFFFFF" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-1">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/our-mission-2.jpg"
                                    alt="Fragmented production process"
                                    width={200}
                                    height={200}
                                    className="rounded-2xl shadow-xl object-cover w-full h-165"
                                />
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.05)} className="order-2">


                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="mb-6"
                            >

                                <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-black leading-tight">
                                    Our Mission
                                </h2>
                            </motion.div>

                            <blockquote className="text-base my-5 sm:text-lg md:text-xl text-gray-700 italic border-l-4 border-green-700 pl-4 md:pl-6 mx-auto md:mx-0 max-w-xl">
                                Our Mission is to help all our clients complete their production with guaranteed sustainable and eco-friendly articles.
                            </blockquote>

                            <p className="text-lg text-gray-700 leading-relaxed">
                                We position ourselves as the partner brand for 'green, safe, sustainable, circular' hardware, offering a single product that meets all tastes and ensures our partners can complete their production with a healthy and reliable accessory.

                            </p>

                            {/* Highlight Box */}
                            <div className="flex rounded-xl my-5 shadow-md border border-[#8DC84B] overflow-hidden bg-white">
                                {/* Icon Section */}
                                <div className="w-10 sm:w-24 bg-[#8DC84C] flex items-center justify-center flex-shrink-0">
                                    <img
                                        src="/about/leaf-3.png"
                                        alt="Screw Icon"
                                        className="w-8 h-8 sm:w-10 sm:h-10 invert "
                                    />
                                </div>

                                {/* Text Section */}
                                <div className="flex-1 p-4 sm:p-6">
                                    <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
                                        Green & Sustainable
                                    </h3>

                                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                        Eco-friendly production with zero toxic chemicals
                                    </p>
                                </div>
                            </div>

                            {/* Highlight Box */}
                            <div className="flex rounded-xl my-5 shadow-md border border-[#8DC84B] overflow-hidden bg-white">
                                {/* Icon Section */}
                                <div className="w-10 sm:w-24 bg-[#8DC84C] flex items-center justify-center flex-shrink-0">
                                    <img
                                        src="/about/shield-check-2.png"
                                        alt="Screw Icon"
                                        className="w-8 h-8 sm:w-10 sm:h-10 invert"
                                    />
                                </div>

                                {/* Text Section */}
                                <div className="flex-1 p-4 sm:p-6">
                                    <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
                                        Safe & Certified
                                    </h3>

                                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                        100% heavy metal-free, independently tested
                                    </p>
                                </div>
                            </div>

                            {/* Highlight Box */}
                            <div className="flex rounded-xl my-5 shadow-md border border-[#8DC84B] overflow-hidden bg-white">
                                {/* Icon Section */}
                                <div className="w-10 sm:w-24 bg-[#8DC84C] flex items-center justify-center flex-shrink-0">
                                    <img
                                        src="/about/economy.png"
                                        alt="Screw Icon"
                                        className="w-8 h-8 sm:w-10 sm:h-10 invert"
                                    />
                                </div>

                                {/* Text Section */}
                                <div className="flex-1 p-4 sm:p-6">
                                    <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
                                        Circular Economy
                                    </h3>

                                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                        Built to last 15+ years, fully recyclable
                                    </p>
                                </div>
                            </div>


                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 5. Redefining Industry Standards */}
            <section className="py-24" style={{ backgroundColor: "#A4D36F" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-2 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/redefining-industry.png"
                                    alt="Fragmented production process"
                                    width={200}
                                    height={200}
                                    className="rounded-2xl shadow-xl object-cover w-full h-190"
                                />
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.05)} className="order-1">


                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="mb-6"
                            >

                                <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-black leading-tight">
                                    Redefining Industry Standards
                                </h2>
                                <p className="text-lg my-5 text-gray-700 leading-relaxed">
                                    We do this by redefining industry standards. Every Dima Handle pull carries this promise to our partners: technical excellence, environmental respect, and guaranteed profitability. While competitors compromise on the details, we elevate them.
                                </p>
                            </motion.div>

                            <div className="grid grid-cols-2 gap-4 my-5">

                                <motion.div {...sectionFade(0.12)} className="bg-[#E2F9CB] p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
                                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                                        Technical Excellence
                                    </h3>
                                    <p className="text-lg text-gray-700 leading-relaxed">
                                        Patented aerospace-grade components and PVDuv coating technology
                                    </p>
                                </motion.div>

                                <motion.div {...sectionFade(0.12)} className="bg-[#E2F9CB] p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
                                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                                        Environmental Respect
                                    </h3>
                                    <p className="text-lg text-gray-700 leading-relaxed">
                                        Zero toxic chemicals, minimal waste, maximum durability
                                    </p>
                                </motion.div>
                            </div>
                            {/* Bottom Transparency Bar */}
                            <motion.div {...sectionFade(0.12)} className="bg-[#E2F9CB] p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                                    Guaranteed Profitability
                                </h3>
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    Lifetime warranty, consistent quality, decisive competitive advantage
                                </p>
                            </motion.div>

                            <p className="text-lg my-5 text-gray-700 leading-relaxed">
                                Driss Massanou and his team have developed this technology to offer
                                you a decisive competitive advantage.
                                Our partners don't just sell handles – they sell the future of the industry.
                            </p>


                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Join Us */}
            <section className="py-24" style={{ backgroundColor: "#FFFFFF" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-1">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/join-us.png"
                                    alt="Fragmented production process"
                                    width={200}
                                    height={200}
                                    className="rounded-2xl shadow-xl object-cover w-full h-170"
                                />
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.05)} className="order-2">


                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="mb-6"
                            >

                                <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-black leading-tight">
                                    Join Us
                                </h2>
                            </motion.div>



                            <p className="text-lg text-gray-700 leading-relaxed">
                                We position ourselves as the partner brand for 'green, safe, sustainable, circular' hardware, offering a single product that meets all tastes and ensures our partners can complete their production with a healthy and reliable accessory.

                            </p>
                            {/* cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                                {/* Certificate 1 */}
                                <div className="relative my-10 rounded-2xl border-[#A4D36F] border-3 shadow-md hover:shadow-xl transition-all duration-300">

                                    {/* Floating Icon (Will now show fully) */}
                                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#A4D36F] w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-20">
                                        <img src="/about/partner.png" alt="partner" className="w-7 h-7 invert" />
                                    </div>

                                    {/* Inner body — NO overflow-hidden here */}
                                    <div className="pt-4 pb-8 px-6">


                                        <h3 className="text-xl font-semibold text-black text-left mt-6 whitespace-nowrap">Partner with Innovation</h3>
                                        <p className="text-black mt-3 leading-relaxed text-left">
                                            Join a brand that's revolutionizing the hardware industry from the inside out
                                        </p>

                                    </div>
                                </div>

                                {/* Certificate 2 */}
                                <div className="relative my-10 rounded-2xl border-[#A4D36F] border-3 shadow-md hover:shadow-xl transition-all duration-300">

                                    {/* Floating Icon (Will now show fully) */}
                                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#A4D36F] w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-20">
                                        <img src="/about/competitive-edge.png" alt="partner" className="w-7 h-7 invert" />
                                    </div>

                                    {/* Inner body — NO overflow-hidden here */}
                                    <div className="pt-4 pb-8 px-6">


                                        <h3 className="text-xl font-semibold text-black text-left mt-6 whitespace-nowrap">Gain Competitive Edge</h3>
                                        <p className="text-black mt-3 leading-relaxed text-left">
                                            Offer your customers the only truly sustainable, certified hardware solution
                                        </p>

                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
                                {/* Certificate 1 */}
                                <div className="relative my-5 rounded-2xl border-[#A4D36F] border-3 shadow-md hover:shadow-xl transition-all duration-300">

                                    {/* Floating Icon (Will now show fully) */}
                                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#A4D36F] w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-20">
                                        <img src="/about/build-future.png" alt="partner" className="w-7 h-7 invert" />
                                    </div>

                                    {/* Inner body — NO overflow-hidden here */}
                                    <div className="pt-4 pb-8 px-6">


                                        <h3 className="text-xl font-semibold text-black text-left mt-6 whitespace-nowrap">Build the Future</h3>
                                        <p className="text-black mt-3 leading-relaxed text-left">
                                            Be part of the movement that proves true sustainability is in the details
                                        </p>

                                    </div>
                                </div>
                            </div>
                            {/* .... */}
                            <blockquote className="text-base my-5 sm:text-lg md:text-xl text-gray-700 italic border-l-4 border-green-700 pl-4 md:pl-6 mx-auto md:mx-0 max-w-xl">
                                True sustainability is in the details. And the details are what set Dima Handle apart.
                            </blockquote>


                        </motion.div>
                    </div>
                </div>
            </section>

            {/* <section className="py-12 sm:py-16 bg-[#E2F9CB]/60 rounded-3xl mt-10">
                <div className="container mx-auto px-4 sm:px-6 md:px-12">

                    <h2 className="text-3xl sm:text-4xl font-bold text-black text-center">
                        Join us. Become a Dima Handle partner.
                    </h2>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                        <Button
                            as={Link}
                            href={`/${locale}/one-perfect-design`}
                            className="w-full sm:w-auto px-6 py-3 bg-[#A4D36F] text-white font-semibold rounded-xl shadow-2xs transition-transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#9ED265]"
                        >
                            Contact Us Today
                        </Button>

                        <Button
                            as={Link}
                            href={`/${locale}/contact`}
                            className="w-full sm:w-auto px-6 py-3 bg-transparent border-2 border-[#A4D36F] text-[#A4D36F] font-semibold rounded-xl transition-transform hover:scale-105 hover:bg-[#A4D36F] hover:text-white hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#9ED265]"
                        >
                            View Product Catalog
                        </Button>
                    </div>

                </div>
            </section> */}


            {/* <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-10">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <motion.div {...sectionFade(0.05)} className="order-2 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/about/join-the-movement.png"
                                    alt="Fragmented production process"
                                    width={200}
                                    height={200}
                                    className="rounded-2xl shadow-xl object-cover w-full h-auto"
                                />
                            </div>
                        </motion.div>

                        <motion.div className="my-10 order-1">
                            <motion.div className="py-5 items-start">
                                <h2 className="text-3xl sm:text-3xl  text-black ">
                                    JOIN THE MOVEMENT
                                </h2>

                            </motion.div>
                            <p className="text-black text-xl max-w-3xl leading-relaxed text-left my-5">
                                <b>Our Mission</b> is to help all our clients complete their
                                production with guaranteed sustainable and eco-friendly articles.
                                We position ourselves as the partner brand for 'green, safe, sustainable, circular' hardware,
                                offering a single product that meets all tastes and ensures our partners can complete their
                                production with a healthy and reliable accessory.
                            </p>

                            <p className="text-black text-xl max-w-3xl leading-relaxed text-left my-5">
                                We do this by redefining industry standards.
                                Every Dima Handle pull carries this promise to our partners:
                                technical excellence, environmental respect, and guaranteed profitability.
                                While competitors compromise on the details, we elevate them.
                            </p>

                            <blockquote className="text-base my-5 sm:text-lg md:text-xl text-gray-700 italic border-l-4 border-emerald-300 pl-4 md:pl-6 mx-auto md:mx-0 max-w-xl">
                                Driss Massanou and his team have developed this technology to offer you a decisive competitive advantage.
                                Our partners don't just sell handles – they sell the future of the industry.
                            </blockquote>

                            <h1 className="text-green-700">Join us. Become a Dima Handle partner.</h1>

                            <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start gap-4 my-5">
                                <Button
                                    as={Link}
                                    href={`/${locale}/one-perfect-design`}
                                    className="w-full sm:w-auto px-6 py-3 bg-[#A4D36F] text-white font-semibold rounded-xl shadow-2xs transition-transform transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#9ED265] focus:ring-offset-2"
                                >
                                    Contact Us Today
                                </Button>

                                <Button
                                    as={Link}
                                    href={`/${locale}/contact`}
                                    className="w-full sm:w-auto px-6 py-3 bg-transparent border-2 border-[#A4D36F] text-[#A4D36F] font-semibold rounded-xl transition-transform transform hover:scale-105 hover:bg-[#A4D36F] hover:text-white hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#9ED265] focus:ring-offset-2"
                                >
                                    View Product Catelog
                                </Button>
                            </div>
                        </motion.div>

                    </div>
                </div>

            </section> */}



        </main>
    );
}
