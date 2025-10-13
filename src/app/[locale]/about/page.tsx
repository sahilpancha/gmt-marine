// /app/[locale]/about/page.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Card, CardBody, CardHeader, Button } from "@heroui/react";
import { MdCancel, MdCheckCircle } from "react-icons/md";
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
                style={{ backgroundColor: "#F7F3EE" }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

                        {/* Text Section */}
                        <motion.div {...sectionFade(0.05)} className="space-y-6 text-center md:text-left">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-emerald-900 leading-tight">
                                {t("about_page_title")}
                            </h1>

                            <blockquote className="text-base sm:text-lg md:text-xl text-gray-700 italic border-l-4 border-emerald-300 pl-4 md:pl-6 mx-auto md:mx-0 max-w-xl">
                                {t("about_quote")}
                            </blockquote>

                            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto md:mx-0">
                                {t("about_intro_story")}
                            </p>

                            <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start gap-4">
                                <Button
                                    as={Link}
                                    href={`/${locale}/one-perfect-design`}
                                    className="w-full sm:w-auto px-6 py-3 bg-[#E2F9CB] text-[#1F3A13] font-semibold rounded-xl shadow-2xs transition-transform transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#9ED265] focus:ring-offset-2"
                                >
                                    {t("explore_products")}
                                </Button>

                                <Button
                                    as={Link}
                                    href={`/${locale}/contact`}
                                    className="w-full sm:w-auto px-6 py-3 bg-transparent border-2 border-[#9ED265] text-[#1F3A13] font-semibold rounded-xl transition-transform transform hover:scale-105 hover:bg-[#9ED265] hover:text-white hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#9ED265] focus:ring-offset-2"
                                >
                                    {t("contact_us")}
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
                        {t("madness_title")}
                    </motion.h2>

                    {/* Grid Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                        {/* Left Column: Text */}
                        <motion.div {...sectionFade(0.05)} className="space-y-6">
                            <p className="text-gray-700 leading-relaxed">
                                {t("madness_text")}
                            </p>

                            <p className="text-gray-700 leading-relaxed">
                                {t("madness_text_2")}
                            </p>
                        </motion.div>

                        {/* Right Column: Card */}
                        <motion.div {...sectionFade(0.15)}>
                            <Card className="rounded-2xl shadow-md bg-white">
                                <CardHeader>
                                    <h3 className="text-xl font-semibold text-emerald-800">{t("quick_problems")}</h3>
                                </CardHeader>
                                <CardBody>
                                    <ul className="list-inside list-disc space-y-3 text-gray-700">
                                        <li>{t("madness_bullet_1")}</li>
                                        <li>{t("madness_bullet_2")}</li>
                                        <li>{t("madness_bullet_3")}</li>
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
                                {t("chaos_title")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {t("chaos_text")}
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
                                            {t(key)}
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
                                {t("toxic_title")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {t("toxic_text")}
                            </p>

                            <div className="mt-6 text-gray-700 leading-relaxed">
                                <strong className="block text-gray-900 mb-2">Common toxic process:</strong>
                                <ol className="list-decimal list-inside space-y-2">
                                    <li>{t("toxic_step_1")}</li>
                                    <li>{t("toxic_step_2")}</li>
                                    <li>{t("toxic_step_3")}</li>
                                    <li>{t("toxic_step_4")}</li>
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
                                        {t("toxic_consequence")}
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
                        {t("hidden_danger_title")}
                    </motion.h3>

                    <motion.p {...sectionFade(0.16)} className="text-gray-700 leading-relaxed">
                        {t("hidden_danger_text")}
                    </motion.p>

                    {/* <motion.div {...sectionFade(0.24)} className="mt-8">
                        <Button as="a" href="/sustainability" className="px-6 py-3">
                            {t("learn_more_sustainability")}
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
                                {t("vision_title")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {t("vision_text")}
                            </p>

                            <p className="mt-4 text-gray-700 leading-relaxed">
                                {t("vision_text_2")}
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
                            {t("slow_philosophy_title")}
                        </h3>
                        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed mt-4">
                            {t("slow_philosophy_text")}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <motion.div {...sectionFade(0.14)} className="bg-white rounded-2xl shadow-sm p-6">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {t("slow_benefit_1_title")}
                            </h4>
                            <p className="text-gray-700 leading-relaxed text-sm">
                                {t("slow_benefit_1_text")}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.18)} className="bg-white rounded-2xl shadow-sm p-6">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {t("slow_benefit_2_title")}
                            </h4>
                            <p className="text-gray-700 leading-relaxed text-sm">
                                {t("slow_benefit_2_text")}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.22)} className="bg-white rounded-2xl shadow-sm p-6">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {t("slow_benefit_3_title")}
                            </h4>
                            <p className="text-gray-700 leading-relaxed text-sm">
                                {t("slow_benefit_3_text")}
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
                                {t("pvd_title")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {t("pvd_text")}
                            </p>

                            <ul className="mt-6 space-y-3 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {t("pvd_benefit_1")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {t("pvd_benefit_2")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {t("pvd_benefit_3")}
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
                                {t("screw_title")}
                            </h2>

                            <p className="text-gray-700 leading-relaxed">
                                {t("screw_text")}
                            </p>

                            <ul className="mt-6 space-y-3 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {t("screw_b1")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {t("screw_b2")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {t("screw_b3")}
                                </li>
                                <li className="flex items-start gap-2">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                    {t("screw_b4")}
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
                            {t("authenticity_title")}
                        </h2>
                        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed mt-4">
                            {t("authenticity_text")}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <motion.div {...sectionFade(0.12)} className="bg-white rounded-2xl shadow-sm p-6 text-center">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {t("auth_iso_title")}
                            </h4>
                            <p className="text-gray-600 text-sm">
                                {t("auth_iso_text")}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.16)} className="bg-white rounded-2xl shadow-sm p-6 text-center">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {t("auth_warranty_title")}
                            </h4>
                            <p className="text-gray-600 text-sm">
                                {t("auth_warranty_text")}
                            </p>
                        </motion.div>

                        <motion.div {...sectionFade(0.2)} className="bg-white rounded-2xl shadow-sm p-6 text-center">
                            <h4 className="font-semibold text-emerald-800 mb-2">
                                {t("auth_transparency_title")}
                            </h4>
                            <p className="text-gray-600 text-sm">
                                {t("auth_transparency_text")}
                            </p>
                        </motion.div>
                    </div>

                </div>
            </section>

            {/* SUSTAINABILITY ECONOMIC PARAGRAPH */}
            <section className="py-20 " style={{ backgroundColor: "#E2F9CB" }}>
                <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
                    <motion.h3 {...sectionFade(0.08)} className="text-2xl md:text-3xl font-semibold text-emerald-800 mb-4">
                        {t("economic_title")}
                    </motion.h3>

                    <motion.p {...sectionFade(0.16)} className="text-gray-700 leading-relaxed">
                        {t("economic_text")}
                    </motion.p>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-amber-50 text-black">
                <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
                    <motion.h2 {...sectionFade(0.08)} className="text-3xl md:text-5xl font-bold mb-4">
                        {t("cta_title")}
                    </motion.h2>

                    <motion.p {...sectionFade(0.16)} className="text-black max-w-3xl mx-auto leading-relaxed mb-8">
                        {t("cta_text")}
                    </motion.p>

                    <motion.div {...sectionFade(0.24)} className="flex justify-center gap-4">
                        <Button as={Link} href={`/${locale}/contact`} className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white">
                            {t("cta_button")}
                        </Button>
                        {/* <Button as="a" href="/partners" variant="ghost" className="bg-gradient-primary font-medium rounded-1 text-[14px] p-5 text-white">
                            {t("become_partner")}
                        </Button> */}
                    </motion.div>

                </div>
            </section>
        </main>
    );
}
