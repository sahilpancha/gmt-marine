// /app/[locale]/about/page.tsx
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Card, CardBody, CardHeader, Button } from "@heroui/react";
import { MdCancel, MdCheckCircle } from "react-icons/md";

const sectionFade = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
    viewport: { once: true, amount: 0.2 },
});

export default function AboutPage() {
    const t = useTranslations();

    // helper: use translation key if present; otherwise fallback to provided default text.
    const trans = (key: string, fallback: string) => {
        try {
            const val = t(key);
            // next-intl returns the key itself if missing -> use fallback in that case
            return val === key ? fallback : val;
        } catch (e) {
            return fallback;
        }
    };
    // #F7F3EE
    return (
        <main className="bg-white text-gray-800">
            {/* HERO */}
            <section
                className="relative overflow-hidden"
                style={{ backgroundColor: "#F7F3EE" }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-16 md:py-24 lg:py-28">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

                        {/* Text Section */}
                        <motion.div {...sectionFade(0.05)} className="space-y-6 text-center md:text-left">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-emerald-900 leading-tight">
                                {trans("about_page_title", "DIMA HANDLE")}
                            </h1>

                            <blockquote className="text-base sm:text-lg md:text-xl text-gray-700 italic border-l-4 border-emerald-300 pl-4 md:pl-6 mx-auto md:mx-0 max-w-xl">
                                {trans(
                                    "about_quote",
                                    "IT IS IMPOSSIBLE TO PRODUCE A SUSTAINABLE PRODUCT WITHOUT AN ECO-FRIENDLY COATING"
                                )}
                            </blockquote>

                            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto md:mx-0">
                                {trans(
                                    "about_intro_story",
                                    "In a world where the furniture accessory industry has been stuck for decades in the mire of model replication and planned obsolescence, a silent revolution has begun. This revolution has a face, a name, and an expertise: Mr. Driss Massanou, founder and expert in surface coating engineering."
                                )}
                            </p>

                            <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start gap-4">
                                <Button
                                    as="a"
                                    href="/products"
                                    className="
      w-full sm:w-auto px-6 py-3
      bg-[#E2F9CB] text-[#1F3A13] font-semibold
      rounded-xl shadow-2xs
      transition-transform transform hover:scale-105
      hover:shadow-lg
      focus:outline-none focus:ring-2 focus:ring-[#9ED265]
      focus:ring-offset-2
    "
                                >
                                    {trans("explore_products", "Explore Our Products")}
                                </Button>

                                <Button
                                    as="a"
                                    href="/contact"
                                    className="
      w-full sm:w-auto px-6 py-3
      bg-transparent border-2 border-[#9ED265] text-[#1F3A13] font-semibold
      rounded-xl
      transition-transform transform hover:scale-105
      hover:bg-[#9ED265] hover:text-white
      hover:shadow-md
      focus:outline-none focus:ring-2 focus:ring-[#9ED265]
      focus:ring-offset-2
    "
                                >
                                    {trans("contact_us", "Contact Us")}
                                </Button>
                            </div>

                        </motion.div>

                        {/* Image Section */}
                        <motion.div {...sectionFade(0.2)} className="order-first md:order-last">
                            <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl w-full max-w-lg mx-auto md:max-w-none">
                                <Image
                                    src="/dima_handle_about_us.jpg"
                                    alt="Dima Handle - sustainable hardware"
                                    width={1200}
                                    height={800}
                                    className="w-full h-auto object-cover max-h-[400px] sm:max-h-[500px] md:max-h-[600px]"
                                    priority
                                />
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>



            {/* THE MADNESS OF MODELS */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-6 md:px-8">

                    {/* Heading */}
                    <motion.h2
                        {...sectionFade(0.05)}
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-800 mb-10 text-left"
                    >
                        {trans("madness_title", "THE MADNESS OF A THOUSAND AND ONE MODELS")}
                    </motion.h2>

                    {/* Grid Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                        {/* Left Column: Text */}
                        <motion.div {...sectionFade(0.05)} className="space-y-6">
                            <p className="text-gray-700 leading-relaxed">
                                {trans(
                                    "madness_text",
                                    "Walk into any furniture accessory store today, and you are greeted by a dizzying crowd of models. Thousands of products are displayed on constantly renewed panels: from round, square, oval, flat, or curved handles to knobs made of brass, zamak, aluminum, and even the most environmentally problematic materials like iron and plastic."
                                )}
                            </p>

                            <p className="text-gray-700 leading-relaxed">
                                {trans(
                                    "madness_text_2",
                                    "Behind this apparent 'wealth of models and materials' lies a much more disturbing truth: the industry often values cost over quality and ignores the environmental impact. This abundance is not true innovation — it is a method to mask systemic dysfunction."
                                )}
                            </p>
                        </motion.div>

                        {/* Right Column: Card */}
                        <motion.div {...sectionFade(0.15)}>
                            <Card className="rounded-2xl shadow-md bg-white">
                                <CardHeader>
                                    <h3 className="text-xl font-semibold text-emerald-800">Quick problems</h3>
                                </CardHeader>
                                <CardBody>
                                    <ul className="list-inside list-disc space-y-3 text-gray-700">
                                        <li>{trans("madness_bullet_1", "Material choices driven by cost, not quality.")}</li>
                                        <li>{trans("madness_bullet_2", "Planned obsolescence disguised as variety.")}</li>
                                        <li>{trans("madness_bullet_3", "Hidden environmental and health costs.")}</li>
                                    </ul>
                                </CardBody>
                            </Card>
                        </motion.div>

                    </div>
                </div>
            </section>


            {/* FRAGMENTED PRODUCTION */}
            <section className="py-24" style={{ backgroundColor: "#E2F9CB" }}>
                <div className="max-w-6xl mx-auto px-6 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                        {/* Image */}
                        <motion.div {...sectionFade(0.05)}>
                            <Image
                                src="/production_fragmented.png"
                                alt="Fragmented production"
                                width={700}
                                height={480}
                                className="rounded-2xl shadow-lg object-cover w-full h-auto"
                            />
                        </motion.div>

                        {/* Text & List */}
                        <motion.div {...sectionFade(0.12)}>
                            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-800 mb-4">
                                {trans("chaos_title", "THE CHAOS OF FRAGMENTED PRODUCTION")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {trans(
                                    "chaos_text",
                                    "Most manufacturers offer hundreds of models that require incompatible production steps. Molds, casting, cutting, polishing and coating are often handled by different subcontractors. The coating stage especially is high-risk, highly regulated, and costly."
                                )}
                            </p>

                            <ul className="mt-6 space-y-4 text-gray-700">
                                {[
                                    "chaos_problem_1",
                                    "chaos_problem_2",
                                    "chaos_problem_3",
                                    "chaos_problem_4",
                                ].map((key) => (
                                    <li key={key} className="flex items-start gap-2">
                                        <MdCancel className="text-red-600 mt-1 w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0" />
                                        <span className="text-sm sm:text-base">
                                            {trans(
                                                key,
                                                "Default text for " + key
                                            )}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                    </div>
                </div>
            </section>


            {/* TOXIC REALITIES */}
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-6 md:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div {...sectionFade(0.08)}>
                            <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                                {trans("toxic_title", "THE TOXIC REALITIES OF THE CURRENT PRODUCTION CHAIN")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {trans(
                                    "toxic_text",
                                    "At the heart of this failing industry is traditional electrolytic plating: a chemical-intensive process that uses nickel and chromium — hazardous materials with severe health and environmental consequences."
                                )}
                            </p>

                            <div className="mt-6 text-gray-700 leading-relaxed">
                                <strong className="block text-gray-900 mb-2">Common toxic process:</strong>
                                <ol className="list-decimal list-inside space-y-2">
                                    <li>{trans("toxic_step_1", "Mandatory acid use for etching/cleaning.")}</li>
                                    <li>{trans("toxic_step_2", "Pre-coating (Cu/cyanide or alkaline) for many materials.")}</li>
                                    <li>{trans("toxic_step_3", "Nickel plating as an intermediate layer.")}</li>
                                    <li>{trans("toxic_step_4", "Chrome plating as final layer.")}</li>
                                </ol>
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.2)} className="space-y-4">
                            <Card className="rounded-2xl shadow-md overflow-hidden">
                                <Image
                                    src="/toxic_process.png"
                                    alt="Toxic plating"
                                    width={640}
                                    height={420}
                                    className="object-cover w-full"
                                />
                                <CardBody>
                                    <p className="text-gray-700">
                                        {trans(
                                            "toxic_consequence",
                                            "These operations release highly contaminated waste and toxic vapors, expose workers to carcinogenic substances and leave an unsustainable legacy for future generations."
                                        )}
                                    </p>
                                </CardBody>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* HIDDEN DANGER IN HOMES */}
            <section className="py-20" style={{ backgroundColor: "#E2F9CB" }}>
                <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
                    <motion.h3 {...sectionFade(0.08)} className="text-2xl md:text-3xl font-semibold text-emerald-800 mb-4">
                        {trans("hidden_danger_title", "THE HIDDEN DANGER IN OUR HOMES")}
                    </motion.h3>

                    <motion.p {...sectionFade(0.16)} className="text-gray-700 leading-relaxed">
                        {trans(
                            "hidden_danger_text",
                            "Many products still use iron screws that rust and release oxide particles. Over time these particles contaminate clothes, toys and surfaces. Children and pets are particularly vulnerable — research shows oxidized particles can cause dermatitis or oxidative stress."
                        )}
                    </motion.p>

                    {/* <motion.div {...sectionFade(0.24)} className="mt-8">
                        <Button as="a" href="/sustainability" className="px-6 py-3">
                            {trans("learn_more_sustainability", "Learn more about our sustainability")}
                        </Button>
                    </motion.div> */}
                </div>
            </section>

            {/* REVOLUTIONARY VISION */}
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-6 md:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div {...sectionFade(0.08)}>
                            <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                                {trans("vision_title", "THE BIRTH OF A REVOLUTIONARY VISION")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {trans(
                                    "vision_text",
                                    "Instead of multiplying models, we focus on perfecting a single timeless model: the stainless steel T-bar pull. Simple, practical, and durable — it adapts to any environment and never goes out of style."
                                )}
                            </p>

                            <p className="mt-4 text-gray-700 leading-relaxed">
                                {trans(
                                    "vision_text_2",
                                    "'Dima' — means always in Moroccan Darija. It reflects permanence, excellence and continuity. Combined with 'Handle', it gives this simple model a soul."
                                )}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.18)} className="flex justify-center">
                            <Image
                                src="/tbar_pull.png"
                                alt="Stainless T bar pull"
                                width={300}
                                height={300}
                                className="h-auto rounded-2xl w-auto max-w-full max-h-[600px] mx-auto"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* SLOW ACCESSORY PHILOSOPHY */}
            <section className="py-24 " style={{ backgroundColor: "#E2F9CB" }}>
                <div className="max-w-6xl mx-auto px-6 md:px-8">
                    <motion.div {...sectionFade(0.08)} className="text-center mb-10">
                        <h3 className="text-3xl md:text-4xl font-bold text-emerald-800">
                            {trans("slow_philosophy_title", "THE SLOW ACCESSORY PHILOSOPHY")}
                        </h3>
                        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed mt-4">
                            {trans(
                                "slow_philosophy_text",
                                "Inspired by Slow Fashion, Dima Handle pioneers 'Slow Accessory': produce fewer but better, long-lasting and eco-friendly products. Quality over churn; durability over planned obsolescence."
                            )}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <motion.div {...sectionFade(0.14)} className="bg-white rounded-2xl shadow-sm p-6">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {trans("slow_benefit_1_title", "100% recyclable")}
                            </h4>
                            <p className="text-gray-700 leading-relaxed text-sm">
                                {trans("slow_benefit_1_text", "All components are recyclable and designed for circularity.")}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.18)} className="bg-white rounded-2xl shadow-sm p-6">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {trans("slow_benefit_2_title", "Very low carbon emissions")}
                            </h4>
                            <p className="text-gray-700 leading-relaxed text-sm">
                                {trans("slow_benefit_2_text", "No heavy mining, no melting, no giant molds — a low-energy production chain.")}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.22)} className="bg-white rounded-2xl shadow-sm p-6">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {trans("slow_benefit_3_title", "No toxic coatings")}
                            </h4>
                            <p className="text-gray-700 leading-relaxed text-sm">
                                {trans("slow_benefit_3_text", "PVDuv replaces electrolytic plating — no nickel, no carcinogenic chromium.")}
                            </p>
                        </motion.div>
                    </div>

                </div>
            </section>

            {/* PVDuv TECHNOLOGY */}
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-6 md:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div {...sectionFade(0.08)} className="order-2 md:order-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                                {trans("pvd_title", "The PVDuv Revolution – When Innovation Meets Ecology")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {trans(
                                    "pvd_text",
                                    "PVDuv (Magnetron Sputtering + UV Varnish Protection) uses vacuum-based magnetron sputtering to deposit ultra-thin noble metal films on stainless steel, then protects them with a UV varnish. The result: uniform, non-toxic, repeatable finishes with excellent durability."
                                )}
                            </p>

                            <ul className="mt-6 space-y-3 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {trans("pvd_benefit_1", "Eco-friendly vacuum coating — no chemical baths.")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {trans("pvd_benefit_2", "Nickel & chrome-free finish.")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {trans("pvd_benefit_3", "Fully automated production for consistent quality.")}
                                </li>
                            </ul>
                        </motion.div>

                        <motion.div {...sectionFade(0.16)} className="order-1 md:order-2">
                            <Image
                                src="/pvd_tech.png"
                                alt="PVDuv technology"
                                width={640}
                                height={420}
                                className="rounded-2xl shadow-lg object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ALUMINUM SCREW INNOVATION */}
            <section className="py-24 " style={{ backgroundColor: "#E2F9CB" }}>
                <div className="max-w-6xl mx-auto px-6 md:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div {...sectionFade(0.08)}>
                            <Image
                                src="/screw_2.jpg"
                                alt="Aluminum screws"
                                width={640}
                                height={420}
                                className="rounded-2xl shadow-lg object-cover"
                            />
                        </motion.div>

                        <motion.div {...sectionFade(0.14)}>
                            <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                                {trans("screw_title", "The Aluminum Screw Innovation – A Revolution Down to the Smallest Detail")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {trans(
                                    "screw_text",
                                    "Dima Handle replaces rust-prone iron screws with aerospace-grade recyclable aluminum screws. They are corrosion resistant, mechanically robust, and fully recyclable — removing a major source of in-home contamination."
                                )}
                            </p>

                            <ul className="mt-6 space-y-3 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {trans("screw_b1", "Stainless & corrosion-resistant")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {trans("screw_b2", "Aerospace-grade strength")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {trans("screw_b3", "100% recyclable")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {trans("screw_b4", "Health-safe — no toxic oxidation")}
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* AUTHENTICITY & SUSTAINABILITY */}
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-6 md:px-8">
                    <motion.div {...sectionFade(0.08)} className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800">
                            {trans("authenticity_title", "The New Standard: Measurable Authenticity")}
                        </h2>
                        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed mt-4">
                            {trans(
                                "authenticity_text",
                                "Our claims are measurable: ISO 9227 96h+, 100 rubs acetone tests, 15+ year structural warranty, full transparency and documented processes from raw material to finished product."
                            )}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <motion.div {...sectionFade(0.12)} className="bg-white rounded-2xl shadow-sm p-6 text-center">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {trans("auth_iso_title", "ISO 9227 96h+")}
                            </h4>
                            <p className="text-gray-600 text-sm">
                                {trans("auth_iso_text", "Salt spray resistance certified for durability.")}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.16)} className="bg-white rounded-2xl shadow-sm p-6 text-center">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {trans("auth_warranty_title", "15+ year warranty")}
                            </h4>
                            <p className="text-gray-600 text-sm">
                                {trans("auth_warranty_text", "Structural warranty proving long-term reliability.")}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.2)} className="bg-white rounded-2xl shadow-sm p-6 text-center">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {trans("auth_transparency_title", "Full transparency")}
                            </h4>
                            <p className="text-gray-600 text-sm">
                                {trans("auth_transparency_text", "Documented processes and measurable performance.")}
                            </p>
                        </motion.div>
                    </div>

                </div>
            </section>

            {/* SUSTAINABILITY ECONOMIC PARAGRAPH */}
            <section className="py-20 " style={{ backgroundColor: "#E2F9CB" }}>
                <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
                    <motion.h3 {...sectionFade(0.08)} className="text-2xl md:text-3xl font-semibold text-emerald-800 mb-4">
                        {trans("economic_title", "Sustainability as an Economic Revolution")}
                    </motion.h3>

                    <motion.p {...sectionFade(0.16)} className="text-gray-700 leading-relaxed">
                        {trans(
                            "economic_text",
                            "Quality products with long lifetimes produce long-term savings and reduce environmental impact. Dima Handle turns sustainability into an economic advantage: Quality × 15+ years durability = long-term savings + minimal environmental footprint."
                        )}
                    </motion.p>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-amber-50 text-black">
                <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
                    <motion.h2 {...sectionFade(0.08)} className="text-3xl md:text-5xl font-bold mb-4">
                        {trans("cta_title", "Join the Revolution That is Transforming the Industry")}
                    </motion.h2>

                    <motion.p {...sectionFade(0.16)} className="text-black max-w-3xl mx-auto leading-relaxed mb-8">
                        {trans(
                            "cta_text",
                            "Our mission is just beginning. Every Dima Handle pull carries the promise of technical excellence, environmental respect, and profitable longevity. Join us and sell the future of the industry."
                        )}
                    </motion.p>

                    <motion.div {...sectionFade(0.24)} className="flex justify-center gap-4">
                        <Button as="a" href="/contact" className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white">
                            {trans("cta_button", "Join the Revolution")}
                        </Button>
                        {/* <Button as="a" href="/partners" variant="ghost" className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white">
                            {trans("become_partner", "Become a Partner")}
                        </Button> */}
                    </motion.div>

                </div>
            </section>
        </main>
    );
}
