// /app/[locale]/about/page.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Card, CardBody, CardHeader, Button } from "@heroui/react";
import {  MdCheckCircle } from "react-icons/md";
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

                            {/* <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto md:mx-0">
                                {t("about_intro_story_p1")}
                            </p> */}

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
                                    // src="/about_us_vision.jpg"
                                    src="/handle_banner.jpg"
                                    alt="Dima Handle - sustainable hardware"
                                    width={1200}
                                    height={800}
                                    // className="w-full h-100 object-cover"
                                    className="object-cover w-full h-150"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FOUNDER STORY */}
            <section className="py-16 sm:py-20" style={{ backgroundColor: "#FFFFFF" }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...sectionFade(0.15)} className="text-center mb-10">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-900">
                            {t("about_founder_story_title", { default: "The Founder’s Vision" })}
                        </h2>
                        <p className="mt-2 text-gray-600 text-base sm:text-lg">
                            {t("about_founder_story_sub", { default: "A journey of innovation, sustainability, and conviction." })}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        {/* Image (now on left) */}
                        <motion.div {...sectionFade(0.05)} className="order-1">
                            <div className="sticky top-28">
                                <Image
                                    src="/dima-handle-vision-story.png"
                                    alt="dima handle vision"
                                    width={700}
                                    height={480}
                                    className="rounded-2xl shadow-xl object-cover w-full h-120"
                                />
                            </div>
                        </motion.div>

                        {/* Text (now on right) */}
                        <motion.div {...sectionFade(0.25)} className="space-y-6 text-gray-700 leading-relaxed sm:text-lg order-2">
                            <p>{t("about_intro_story_p2")}</p>
                            <p>{t("about_intro_story_p3")}</p>
                            <p>{t("about_intro_story_p4")}</p>
                        </motion.div>

                    </div>

                </div>
            </section>




            {/* THE MADNESS OF MODELS */}
            {/* <section className="py-20">
                <div className="max-w-7xl mx-auto px-6 md:px-8">


                    <motion.h2
                        {...sectionFade(0.05)}
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-800 mb-10 text-left"
                    >
                        {t("madness_title")}
                    </motion.h2>


                    <motion.div {...sectionFade(0.1)} className="space-y-8">

                        <div className="space-y-6">
                            <p className="text-gray-700 leading-relaxed sm:text-lg">{t("madness_text")}</p>
                            <p className="text-gray-700 leading-relaxed sm:text-lg">{t("madness_text_2")}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                            <motion.div {...sectionFade(0.05)} className="order-2">
                                <div className="sticky top-28">
                                    <Image
                                        src="/the-madness-of-a-thousund-model.png"
                                        alt="dima handle vision"
                                        width={700}
                                        height={480}
                                        className="rounded-2xl shadow-xl object-cover w-full h-auto"
                                    />
                                </div>
                            </motion.div>

                            <motion.div {...sectionFade(0.25)} className="space-y-6 text-gray-700 leading-relaxed sm:text-lg order-1">
                                <p className="text-gray-700 leading-relaxed sm:text-lg my-2">{t("madness_text_3")}</p>
                                <Card className="rounded-2xl shadow-md bg-white">
                                    <CardHeader>
                                        <h3 className="text-xl mt-1 font-semibold text-emerald-800">
                                            {t("quick_problems")}
                                        </h3>
                                    </CardHeader>

                                    <CardBody>

                                        <ul className="grid grid-cols-1 sm:grid-cols-1 gap-4 text-gray-700 list-disc list-inside">
                                            <li className="sm:text-lg">{t("madness_bullet_1")}</li>
                                            <li className="sm:text-lg">{t("madness_bullet_2")}</li>
                                            <li className="sm:text-lg">{t("madness_bullet_3")}</li>
                                        </ul>
                                    </CardBody>

                                </Card>
                            </motion.div>

                        </div>


                    </motion.div>
                </div>
            </section> */}



            {/* FRAGMENTED PRODUCTION */}
            {/* <section className="py-24 bg-[#E2F9CB]">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <motion.div className="py-5 text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold text-emerald-800 leading-tight">
                            {t("chaos_title")}
                        </h2>

                    </motion.div>

                    <motion.div className="py-4">
                        <p className="leading-relaxed mb-5 sm:text-lg">
                            {t("chaos_intro")}
                        </p>

                        <p className="leading-relaxed sm:text-lg">
                            {t("chaos_detail_1")}
                        </p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">


                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/production_fragmented.png"
                                    alt="Fragmented production process"
                                    width={700}
                                    height={480}
                                    className="rounded-2xl shadow-xl object-cover w-full h-auto"
                                />
                            </div>
                        </motion.div>


                        <motion.div {...sectionFade(0.12)} className="order-2 md:order-1">
                            <div className="space-y-5 text-gray-700">
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_mold")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_casting")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_cutting")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_polishing")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_coating")}</span>
                                    </li>
                                </ul>

                                <p className="sm:text-lg leading-relaxed">
                                    {t("chaos_detail_2")}
                                </p>

                                <p className="sm:text-lg leading-relaxed">
                                    {t("chaos_detail_3")}
                                </p>
                            </div>
                        </motion.div>


                    </div>
                    <motion.div className="my-10">
                        <div className="pt-6">
                            <h3 className="text-xl sm:text-lg font-semibold text-emerald-900 mb-3">
                                {t("chaos_problems_title")}
                            </h3>

                            <ul className="space-y-3">
                                {[
                                    "chaos_problem_1",
                                    "chaos_problem_2",
                                    "chaos_problem_3",
                                    "chaos_problem_4",
                                ].map((key) => (
                                    <li key={key} className="flex items-start gap-3">
                                        <MdCancel className="text-red-600 mt-1 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                                        <span className="text-sm sm:text-lg leading-relaxed">{t(key)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </section> */}

            {/* A BROKEN SYSTEM */}
            <section className="py-24 bg-[#E2F9CB]">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <motion.div className="py-5 text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold text-emerald-800 leading-tight">
                            {t("broken_title")}
                        </h2>

                    </motion.div>

                    <motion.div className="py-4">
                        <p className="leading-relaxed mb-5 sm:text-lg">
                            {t("broken_para_1")}
                        </p>

                        <p className="leading-relaxed sm:text-lg">
                            {t("broken_para_2")}
                        </p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">


                        <motion.div {...sectionFade(0.05)} className="order-1 md:order-2">
                            <div className="sticky top-28">
                                <Image
                                    src="/broken_system_2.jpg"
                                    alt="Fragmented production process"
                                    width={700}
                                    height={480}
                                    className="rounded-2xl shadow-xl object-cover w-full h-auto"
                                />
                            </div>
                        </motion.div>


                        {/* <motion.div {...sectionFade(0.12)} className="order-2 md:order-1">
                            <div className="space-y-5 text-gray-700">
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_mold")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_casting")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_cutting")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_polishing")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 font-bold leading-relaxed sm:text-lg">{t("chaos_point_coating")}</span>
                                    </li>
                                </ul>

                                <p className="sm:text-lg leading-relaxed">
                                    {t("chaos_detail_2")}
                                </p>

                                <p className="sm:text-lg leading-relaxed">
                                    {t("chaos_detail_3")}
                                </p>
                            </div>
                        </motion.div> */}


                        <motion.div className="my-10">
                            <div className="pt-6">

                                <ul className="space-y-3">
                                    {[
                                        "broken_problem_1",
                                        "broken_problem_2",
                                        "broken_problem_3",
                                        "broken_problem_4",
                                    ].map((key) => (
                                        <li key={key} className="flex items-start gap-3">
                                            {/* <MdCancel className="text-red-600 mt-1 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" /> */}
                                            {/* <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" /> */}
                                            <IoMdCheckmarkCircleOutline 
                                                className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0"
                                            />
                                            <span className="text-sm sm:text-lg leading-relaxed">{t(key)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p className="leading-relaxed my-5 sm:text-lg">
                                {t("broken_result")}
                            </p>
                        </motion.div>
                    </div>
                    <motion.div className="py-4">

                    </motion.div>
                </div>
            </section>

            {/* TOXIC REALITIES */}
            {/* <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    <motion.div {...sectionFade(0.08)}>
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                            {t("toxic_title")}
                        </h2>
                        <p className="text-gray-700 mb-6 sm:text-lg">{t("toxic_intro")}</p>

                        <ul className="grid md:grid-cols-2 gap-8 text-gray-700 mt-6">
                            <li className="flex items-start gap-3">
                                <MdCancel className="text-red-600 mt-1 w-6 h-6 flex-shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 mb-1 sm:text-lg">
                                        {t("toxic_issue_1_title")}
                                    </strong>
                                    <p className="leading-relaxed sm:text-lg">{t("toxic_issue_1_text")}</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <MdCancel className="text-red-600 mt-1 w-6 h-6 flex-shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 mb-1 sm:text-lg">
                                        {t("toxic_issue_2_title")}
                                    </strong>
                                    <p className="sm:text-lg leading-relaxed">{t("toxic_issue_2_text")}</p>
                                </div>
                            </li>
                        </ul>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                            <motion.div {...sectionFade(0.05)} className="order-2">
                                <div className="p-20">
                                    <Image
                                        src="/toxic-reality.png"
                                        alt="dima handle vision"
                                        width={700}
                                        height={300}
                                        className="rounded-2xl shadow-xl object-contain w-77 h-65"
                                    />
                                </div>
                            </motion.div>

                            <motion.div {...sectionFade(0.25)} className="space-y-6 text-gray-700 leading-relaxed sm:text-lg order-1">

                                <div className="mt-8 text-gray-700 leading-relaxed">
                                    <strong className="block text-gray-900 mb-2 sm:text-lg"> {t("toxic_common_process_title")}</strong>
                                    <ol className="list-decimal list-inside space-y-2">
                                        <li className="sm:text-lg">{t("toxic_step_1")}</li>
                                        <li className="sm:text-lg">{t("toxic_step_2")}</li>
                                        <li className="sm:text-lg">{t("toxic_step_3")}</li>
                                        <li className="sm:text-lg">{t("toxic_step_4")}</li>
                                    </ol>
                                </div>
                            </motion.div>

                        </div>


                        <div className="mt-8">
                            <strong className="block text-gray-900 mb-2 sm:text-lg"> {t("toxic_common_tragedy_title")}</strong>
                            <p className="text-gray-700 sm:text-lg">{t("toxic_common_tragedy_text")}</p>
                        </div>

                        <p className="sm:text-lg mt-6 text-gray-700">{t("toxic_consequence")}</p>
                        <p className="sm:text-lg mt-4 text-gray-700 font-semibold">{t("toxic_result")}</p>
                    </motion.div>
                </div>
            </section> */}

            {/* TOXIC REALITIES NEW SECTION */}
            <section className="py-24 bg-[#F7F3EE]">
                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    <motion.div {...sectionFade(0.08)}>
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                            {t("toxic_title")}
                        </h2>
                        <p className="text-gray-700  sm:text-lg ">{t("toxic_intro")}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2  items-center">

                            {/* Image (now on left) */}
                            <motion.div {...sectionFade(0.05)} className="order-1">
                                <div className="p-15">
                                    <Image
                                        src="/toxic_realities.jpg"
                                        alt="dima handle vision"
                                        width={700}
                                        height={300}
                                        className="rounded-2xl shadow-xl object-contain w-full h-auto"
                                    />
                                </div>
                            </motion.div>

                            <motion.div className="order-2">
                                {/* <ul className="grid md:grid-cols-2 gap-8 text-gray-700 mt-6"> */}
                                <ul className="">
                                    {/* Toxic Issue 1 */}
                                    <li className="flex items-start  ">
                                        {/* <MdCancel className="text-red-600 mt-1 w-6 h-6 flex-shrink-0" /> */}
                                        {/* <MdCheckCircle
                                            className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0"
                                        /> */}

                                        <div className="bg-white my-8 rounded-2xl shadow-md p-6 border-t-4 border-emerald-600">
                                            <div className="mb-4 border-b border-emerald-200">
                                                <p className="text-emerald-700 font-semibold mb-2 sm:text-lg">
                                                    {t("toxic_issue_1_title")}
                                                </p>
                                            </div>
                                            <div >
                                                <p className="text-emerald-600 text-sm leading-relaxed sm:text-lg">
                                                    {t("toxic_issue_1_text")}
                                                </p>
                                            </div>
                                        </div>
                                        {/* <div>
                                            <strong className="block text-gray-900 mb-1 sm:text-lg">
                                                {t("toxic_issue_1_title")}
                                            </strong>
                                            <p className="leading-relaxed sm:text-lg">{t("toxic_issue_1_text")}</p>
                                        </div> */}
                                    </li>

                                    {/* Toxic Issue 2 */}
                                    <li className="flex items-start ">
                                        {/* <MdCancel className="text-red-600 mt-1 w-6 h-6 flex-shrink-0" /> */}
                                        {/* <MdCheckCircle
                                            className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0"
                                        /> */}
                                        {/* <div>
                                            <strong className="block text-gray-900 mb-1 sm:text-lg">
                                                {t("toxic_issue_2_title")}
                                            </strong>
                                            <p className="sm:text-lg leading-relaxed">{t("toxic_issue_2_text")}</p>
                                        </div> */}
                                        <div className="bg-white my-8 rounded-2xl shadow-md p-6 border-t-4 border-emerald-600">
                                            <div className="mb-4 border-b border-emerald-200">
                                                <p className="text-emerald-700 font-semibold mb-2 sm:text-lg">
                                                    {t("toxic_issue_2_title")}
                                                </p>
                                            </div>
                                            <div >
                                                <p className="text-emerald-600 text-sm leading-relaxed sm:text-lg">
                                                    {t("toxic_issue_2_text")}
                                                </p>
                                            </div>
                                        </div>
                                    </li>
                                </ul>

                            </motion.div>

                        </div>
                    </motion.div>
                </div>
            </section>

            {/* HIDDEN DANGER IN OUR HOMES */}
            {/* <section className="py-24 bg-[#E2F9CB]">
                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    <motion.div {...sectionFade(0.08)}>
                        
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                            {t("hidden_danger_title")}
                        </h2>

                        <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                            {t("hidden_danger_intro")}
                        </p>

                        <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                            {t("hidden_danger_para1")}
                        </p>

                        <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                            {t("hidden_danger_para2")}
                        </p>

                        <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                            {t("hidden_danger_para3")}
                        </p>

                        <div className="mb-6">
                            <p className="text-gray-700 mb-3 leading-relaxed sm:text-lg">
                                <strong>{t("hidden_danger_para4_header")}</strong>
                            </p>
                            <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                                {t("hidden_danger_para4_content")}
                            </p>
                        </div>

                        <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                            {t("hidden_danger_para5")}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                            <motion.div {...sectionFade(0.05)} className="order-2">
                                <div className="">
                                    <Image
                                        src="/hidden-danger.png"
                                        alt="dima handle vision"
                                        width={700}
                                        height={300}
                                        className="rounded-2xl shadow-xl object-contain w-110 h-93"
                                    />
                                </div>
                            </motion.div>

                            <motion.div {...sectionFade(0.25)} className="space-y-6 text-gray-700 leading-relaxed sm:text-lg order-1">
                                <h3 className="text-2xl md:text-3xl font-bold text-emerald-800 mb-6 mt-10 sm:text-lg">
                                    {t("hidden_danger_section_trap_title")}
                                </h3>


                                <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                                    {t("hidden_danger_para6")}
                                </p>

                                <p className="text-gray-700 mb-6 leading-relaxed font-semibold italic sm:text-lg">
                                    {t("hidden_danger_para7")}
                                </p>

                                <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                                    {t("hidden_danger_para8")}
                                </p>
                            </motion.div>

                        </div>



                        <div className="mt-12 p-6 bg-red-50 border-2 border-red-300 rounded-lg">
                            <p className="text-center text-red-900 font-bold text-lg sm:text-lg">
                                {t("hidden_danger_final_question")}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section> */}

            {/* THE POISSIONESS SCREW */}
            <section className="py-24 bg-[#E2F9CB]">
                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    <motion.div {...sectionFade(0.08)}>
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                            {t("poision_screw_title")}
                        </h2>

                        {/* SECTION DIVIDER - Economic and Environmental Trap */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                            {/* Image (now on left) */}
                            <motion.div {...sectionFade(0.05)} className="order-2">
                                <div className="">
                                    <Image
                                        src="/poisonous_screw.jpg"
                                        alt="dima handle vision"
                                        width={700}
                                        height={300}
                                        className="rounded-2xl shadow-xl object-contain w-full h-auto"
                                    />
                                </div>
                            </motion.div>

                            {/* Text (now on right) */}
                            <motion.div {...sectionFade(0.05)} className="order-1 mt-10">

                                {/* Intro Paragraph */}
                                <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                                    {t("poision_screw_para_1")}
                                </p>

                                {/* Paragraph 1 - Iron Screws Issue */}
                                <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                                    {t("poision_screw_para_2")}
                                </p>

                                {/* Paragraph 2 - Health Risk Recognition */}
                                <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                                    {t("poision_screw_para_3")}
                                </p>

                                {/* Paragraph 3 - Rust Contamination Details */}
                                <p className="text-gray-700 mb-6 leading-relaxed sm:text-lg">
                                    {t("poision_screw_para_4")}
                                </p>

                            </motion.div>
                        </div>



                        {/* Call to Action / Closing Box */}
                        {/* <div className="mt-12 p-6 bg-red-50 border-2 border-red-300 rounded-lg">
                            <p className="text-center text-red-900 font-bold text-lg sm:text-lg">
                                {t("hidden_danger_final_question")}
                            </p>
                        </div> */}
                    </motion.div>
                </div>
            </section>


            {/* SLOW ACCESSORY PHILOSOPHY */}
            {/* <section className="py-24" style={{ backgroundColor: "#FFFBEB" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    
                    <motion.div {...sectionFade(0.08)} className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6 text-center">
                            {t("slow_philosophy_title")}
                        </h2>


                        <div className="max-w-7xl mb-8">
                            <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                {t("slow_philosophy_fashion_intro")}
                            </p>

                            <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                {t("slow_philosophy_same_applies")}
                            </p>

                            <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                {t("slow_philosophy_why_not")}
                            </p>

                            <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                {t("slow_philosophy_sector_ready")}
                            </p>

                            <p className="text-gray-700 leading-relaxed mb-6 sm:text-lg">
                                {t("slow_philosophy_approach")}
                            </p>
                        </div>
                    </motion.div>


                    <motion.div {...sectionFade(0.14)} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        <div className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-emerald-600">
                            <div className="mb-4">
                                <p className="text-gray-700 font-semibold mb-2 sm:text-lg">
                                    {t("slow_philosophy_compare_1_traditional")}
                                </p>
                                <p className="text-gray-600 text-sm leading-relaxed sm:text-lg">
                                    {t("slow_philosophy_compare_1_trad_text")}
                                </p>
                            </div>
                            <div className="pt-4 border-t border-emerald-200">
                                <p className="text-emerald-700 font-semibold mb-2 sm:text-lg">
                                    {t("slow_philosophy_compare_1_dima")}
                                </p>
                                <p className="text-emerald-600 text-sm leading-relaxed sm:text-lg">
                                    {t("slow_philosophy_compare_1_dima_text")}
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-emerald-600">
                            <div className="mb-4">
                                <p className="text-gray-700 font-semibold mb-2 sm:text-lg">
                                    {t("slow_philosophy_compare_2_traditional")}
                                </p>
                                <p className="text-gray-600 text-sm leading-relaxed sm:text-lg">
                                    {t("slow_philosophy_compare_2_trad_text")}
                                </p>
                            </div>
                            <div className="pt-4 border-t border-emerald-200">
                                <p className="text-emerald-700 font-semibold mb-2 sm:text-lg">
                                    {t("slow_philosophy_compare_2_dima")}
                                </p>
                                <p className="text-emerald-600 text-sm leading-relaxed sm:text-lg">
                                    {t("slow_philosophy_compare_2_dima_text")}
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-emerald-600">
                            <div className="mb-4">
                                <p className="text-gray-700 font-semibold mb-2 sm:text-lg">
                                    {t("slow_philosophy_compare_3_traditional")}
                                </p>
                                <p className="text-gray-600 text-sm leading-relaxed sm:text-lg">
                                    {t("slow_philosophy_compare_3_trad_text")}
                                </p>
                            </div>
                            <div className="pt-4 border-t border-emerald-200">
                                <p className="text-emerald-700 font-semibold mb-2 sm:text-lg">
                                    {t("slow_philosophy_compare_3_dima")}
                                </p>
                                <p className="text-emerald-600 text-sm leading-relaxed sm:text-lg">
                                    {t("slow_philosophy_compare_3_dima_text")}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="flex items-start gap-3">

                        <motion.div {...sectionFade(0.18)} className="max-w-4xl mx-auto mb-12">
                            <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
                                <h3 className="text-2xl font-bold text-emerald-800 mb-6">
                                    {t("slow_philosophy_production_title")}
                                </h3>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("slow_philosophy_search_models")}
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("slow_philosophy_dima_path")}
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-6 sm:text-lg">
                                    {t("slow_philosophy_traditional_relies")}
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4 font-semibold text-emerald-800 sm:text-lg">
                                    {t("slow_philosophy_dima_no")}
                                </p>

                                <p className="text-gray-700 leading-relaxed sm:text-lg">
                                    {t("slow_philosophy_lightest")}
                                </p>
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.22)} className="max-w-3xl mx-auto mb-12">
                            <div className="bg-emerald-50 rounded-2xl shadow-md p-8 border-2 border-emerald-200">
                                <h3 className="text-xl font-bold text-emerald-800 mb-6 text-center">
                                    {t("slow_philosophy_benefits_title")}
                                </h3>

                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 leading-relaxed sm:text-lg">{t("slow_philosophy_benefit_1")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 leading-relaxed sm:text-lg">{t("slow_philosophy_benefit_2")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 leading-relaxed sm:text-lg">{t("slow_philosophy_benefit_3")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 leading-relaxed sm:text-lg">{t("slow_philosophy_benefit_4")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">
                                            <MdCheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                        </span>
                                        <span className="text-gray-700 leading-relaxed sm:text-lg">{t("slow_philosophy_benefit_5")}</span>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>
                    </div>


                    <motion.div {...sectionFade(0.26)} className="max-w-4xl mx-auto">
                        <div className="bg-gradient-to-r from-emerald-100 to-green-100 rounded-2xl shadow-md p-8 border-l-4 border-emerald-700">
                            <p className="text-center text-gray-800 leading-relaxed mb-4 sm:text-lg">
                                {t("slow_philosophy_closing")}
                            </p>
                            <p className="text-center text-emerald-700 font-semibold italic sm:text-lg">
                                {t("slow_philosophy_eco_domain")}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section> */}

            {/* DIMA HANDLE SOLUTION */}
            <section className="py-24" style={{ backgroundColor: "#FFFBEB" }}>
                <div className="max-w-7xl mx-auto px-6 md:px-8">

                    <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6 text-center">
                        {t("solution_title")}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        {/* Image (now on left) */}
                        <motion.div {...sectionFade(0.05)} className="order-2">
                            <div className="p-10">
                                <Image
                                    src="/dima-handle-solution-main.jpg"
                                    alt="dima handle vision"
                                    width={700}
                                    height={300}
                                    className="rounded-2xl shadow-xl object-contain w-full h-auto"
                                />
                            </div>
                        </motion.div>

                        {/* Text (now on right) */}
                        <motion.div {...sectionFade(0.08)} >

                            <div className="max-w-7xl mb-8">
                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_para_1")}
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_para_2")}
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_para_3")}
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_para_4")}
                                </p>

                                {/* <p className="text-gray-700 leading-relaxed mb-6 sm:text-lg">
                                {t("slow_philosophy_approach")}
                            </p> */}
                            </div>
                        </motion.div>


                    </div>




                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        {/* Image (now on left) */}
                        <motion.div {...sectionFade(0.05)} className="order-1">
                            <div className="p-10">
                                <Image
                                    src="/screw_2.jpg"
                                    alt="dima handle vision"
                                    width={700}
                                    height={300}
                                    className="rounded-2xl shadow-xl object-contain w-full h-auto"
                                />
                            </div>
                        </motion.div>

                        {/* Text (now on right) */}
                        <motion.div {...sectionFade(0.05)} className="order-2 mt-10">

                            {/* Intro Paragraph */}
                            <div className="bg-white rounded-2xl shadow-md p-10 mb-6">
                                <h3 className="text-2xl font-bold text-emerald-800 mb-6">
                                    {t("solution_first_section_title")}
                                </h3>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_first_section_description")}
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
                                <h3 className="text-2xl font-bold text-emerald-800 mb-6">
                                    {t("solution_second_section_title")}
                                </h3>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_second_section_description")}
                                </p>
                            </div>

                        </motion.div>


                    </div>

                    <div className="grid grid-cols-1">

                        <motion.div {...sectionFade(0.18)} className="max-w-12xl mb-4">
                            <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
                                <h3 className="text-2xl font-bold text-emerald-800 mb-6">
                                    {t("solution_third_section_title")}
                                </h3>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_third_section_description")}
                                </p>

                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.18)} className="max-w-12xl mb-4">
                            <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
                                <h3 className="text-2xl font-bold text-emerald-800 mb-6">
                                    {t("solution_fourth_section_title")}
                                </h3>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_fourth_section_description")}
                                </p>

                            </div>
                        </motion.div>


                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        {/* Image (now on left) */}
                        <motion.div {...sectionFade(0.05)} className="order-2">
                            <div className="p-10">
                                <Image
                                    src="/proof-of-certified-details.jpg"
                                    alt="dima handle vision"
                                    width={700}
                                    height={300}
                                    className="rounded-2xl shadow-xl object-contain w-full h-auto"
                                />
                            </div>
                        </motion.div>

                        {/* Text (now on right) */}
                        <motion.div {...sectionFade(0.05)} className="order-1 ">

                            <div className="bg-white rounded-2xl shadow-md p-6 my-8 border-t-4 border-emerald-600">
                                <div className="mb-4 border-b border-emerald-200">
                                    <p className="text-emerald-700 font-semibold mb-2 sm:text-lg">
                                        {t("solution_certification_card_1_title")}
                                    </p>
                                </div>
                                <div >
                                    <p className="text-emerald-600 text-sm leading-relaxed sm:text-lg">
                                        {t("solution_certification_card_1_description")}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white my-8 rounded-2xl shadow-md p-6 border-t-4 border-emerald-600">
                                <div className="mb-4 border-b border-emerald-200">
                                    <p className="text-emerald-700 font-semibold mb-2 sm:text-lg">
                                        {t("solution_certification_card_2_title")}
                                    </p>
                                </div>
                                <div >
                                    <p className="text-emerald-600 text-sm leading-relaxed sm:text-lg">
                                        {t("solution_certification_card_2_description")}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white my-8 rounded-2xl shadow-md p-6 border-t-4 border-emerald-600">
                                <div className="mb-4 border-b border-emerald-200">
                                    <p className="text-emerald-700 font-semibold mb-2 sm:text-lg">
                                        {t("solution_certification_card_3_title")}
                                    </p>
                                </div>
                                <div >
                                    <p className="text-emerald-600 text-sm leading-relaxed sm:text-lg">
                                        {t("solution_certification_card_3_description")}
                                    </p>
                                </div>
                            </div>

                        </motion.div>


                    </div>



                    <motion.div {...sectionFade(0.14)} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

                    </motion.div>

                    <div className="grid grid-cols-1">

                        <motion.div {...sectionFade(0.18)} className="max-w-12xl mb-4">
                            <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
                                <h3 className="text-2xl font-bold text-emerald-800 mb-6">
                                    {t("solution_fifth_section_title")}
                                </h3>

                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("solution_fifth_section_description")}
                                </p>

                            </div>
                        </motion.div>
                    </div>

                </div>
            </section>

            {/* REVOLUTION OF VALUES */}
            {/* <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    <motion.div {...sectionFade(0.08)}>
                        
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-8 text-center">
                            {t("values_revolution_title")}
                        </h2>

                        <div className="max-w-7xl mx-auto">
                            <p className="text-gray-700 leading-relaxed mb-6 sm:text-lg">
                                {t("values_revolution_awareness")}
                            </p>

                            <p className="text-gray-700 leading-relaxed mb-6 sm:text-lg">
                                {t("values_revolution_generations")}
                            </p>

                            <p className="text-gray-700 leading-relaxed mb-8 sm:text-lg">
                                {t("values_revolution_gen_z")}
                            </p>

                            <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border-2 border-emerald-300 rounded-2xl p-8 mb-8">
                                <p className="text-gray-800 leading-relaxed mb-4 sm:text-lg">
                                    {t("values_revolution_expectation_intro")}
                                </p>
                                <p className="text-emerald-700 font-semibold text-lg sm:text-lg">
                                    {t("values_revolution_expectation_highlight")}
                                </p>
                            </div>

                            <p className="text-gray-700 leading-relaxed text-center sm:text-lg">
                                {t("values_revolution_final")}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section> */}
            {/* <section className="py-24 bg-[#FFFBEB]">
                <div className="">
                    <motion.div {...sectionFade(0.08)} className="mb-12 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-2">
                            {t("pvduv_main_title")}
                        </h2>
                        <h3 className="text-2xl md:text-3xl font-semibold text-emerald-700 mb-6">
                            {t("pvduv_subtitle")}
                        </h3>
                    </motion.div>

                    <motion.div {...sectionFade(0.12)} className="max-w-4xl mx-auto mb-12">
                        <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                            {t("pvduv_intro")}
                        </p>
                    </motion.div>
                </div>
            </section> */}
            {/* <section className="py-15">

                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-start">
                        
                        <motion.div {...sectionFade(0.14)} className="order-2 md:order-1">
                            
                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-emerald-800 mb-4">
                                    {t("pvduv_process_title")}
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("pvduv_process_intro")}
                                </p>
                                <p className="text-gray-700 leading-relaxed sm:text-lg">
                                    {t("pvduv_process_details")}
                                </p>
                            </div>


                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-emerald-800 mb-4">
                                    {t("pvduv_technical_title")}
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                    {t("pvduv_technical_1")}
                                </p>
                                <p className="text-gray-700 leading-relaxed sm:text-lg">
                                    {t("pvduv_technical_2")}
                                </p>
                            </div>

                            <div className="bg-emerald-50 rounded-2xl p-6 border-2 border-emerald-200">
                                <h4 className="font-bold text-emerald-800 mb-4">
                                    {t("pvduv_benefits_title")}
                                </h4>
                                <ul className="space-y-3 text-gray-700">
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">✓</span>
                                        <span className="sm:text-lg">{t("pvduv_benefit_1")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">✓</span>
                                        <span className="sm:text-lg">{t("pvduv_benefit_2")}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-emerald-600 font-bold text-xl">✓</span>
                                        <span className="sm:text-lg">{t("pvduv_benefit_3")}</span>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>

                        <motion.div {...sectionFade(0.16)} className="order-1 md:order-2">
                            <Image
                                src="/pvd_tech.png"
                                alt="PVDuv technology - Magnetron Sputtering"
                                width={640}
                                height={420}
                                className="rounded-2xl shadow-lg object-cover w-full h-auto"
                            />
                        </motion.div>
                    </div>
                </div>
            </section> */}

            {/* <section className="py-24 bg-[#E2F9CB]">
                <div className="max-w-7xl mx-auto px-6 md:px-8">

                    <motion.div {...sectionFade(0.08)} className="mb-12 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-2">
                            {t("screw_title")}
                        </h2>
                        <h3 className="text-2xl md:text-3xl font-semibold text-emerald-700 mb-6">
                            {t("screw_title_2")}
                        </h3>
                    </motion.div>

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
                            <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                                {t("screw_intro")}
                            </p>

                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {t("screw_detail_title")}
                            </h3>
                            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                                <li className="sm:text-lg">
                                    <strong>{t("screw_detail_1_title")}</strong> {t("screw_detail_1_text")}
                                </li>
                                <li className="sm:text-lg">
                                    <strong>{t("screw_detail_2_title")}</strong> {t("screw_detail_2_text")}
                                </li>
                            </ul>

                            <p className="text-gray-700 leading-relaxed mb-6 sm:text-lg">
                                {t("screw_innovation_text")}
                            </p>

                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                {t("screw_advantages_title")}
                            </h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-gray-700">
                                <li className="flex items-start gap-2 sm:text-lg">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                                    {t("screw_b1")}
                                </li>
                                <li className="flex items-start gap-2 sm:text-lg">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                                    {t("screw_b2")}
                                </li>
                                <li className="flex items-start gap-2 sm:text-lg">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                                    {t("screw_b3")}
                                </li>
                                <li className="flex items-start gap-2 sm:text-lg">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                                    {t("screw_b4")}
                                </li>
                                <li className="flex items-start gap-2 sm:text-lg">
                                    <MdCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                                    {t("screw_b5")}
                                </li>
                            </ul>

                            <p className="mt-6 text-gray-700 leading-relaxed sm:text-lg">
                                {t("screw_conclusion")}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section> */}

            {/* <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-8">

                    <motion.div {...sectionFade(0.08)} className="mb-12 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-2">
                            {t("authenticity_title")}
                        </h2>
                        <h3 className="text-2xl md:text-3xl font-semibold text-emerald-700 mb-6">
                            {t("authenticity_title_2")}
                        </h3>
                    </motion.div>

                    <motion.div {...sectionFade(0.08)} className="text-center mb-8">
                        
                        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed mt-4 sm:text-lg">
                            {t("authenticity_intro")}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-8">
                        {[
                            { title: "Real Certifications", text: t("auth_b1") },
                            { title: "Full Transparency", text: t("auth_b2") },
                            { title: "Measurable Performance", text: t("auth_b3") },
                            { title: "Real Innovation", text: t("auth_b4") }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                {...sectionFade(0.1 + idx * 0.05)}
                                className="bg-white rounded-2xl shadow-md p-6 text-center flex flex-col items-center"
                            >
                                <h4 className="font-semibold text-emerald-800 text-lg mb-2">{feature.title}</h4>
                                <p className="text-gray-600 text-sm sm:text-lg">{feature.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section> */}
            {/* Sustainaibility */}
            {/* <section className="py-24 bg-[#E2F9CB]">
                <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">

                    <motion.h3
                        {...sectionFade(0.08)}
                        className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6"
                    >
                        {t("economic_title")}
                    </motion.h3>

                    <motion.p
                        {...sectionFade(0.12)}
                        className="text-gray-700 text-lg leading-relaxed mb-12 max-w-3xl mx-auto"
                    >
                        {t("economic_intro")}
                    </motion.p>

                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div
                            {...sectionFade(0.16)}
                            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center"
                        >
                            <h4 className="text-xl font-semibold text-red-600 mb-3">Traditional Equation</h4>
                            <p className="text-gray-700 text-center sm:text-lg">{t("economic_traditional")}</p>
                        </motion.div>

                        <motion.div
                            {...sectionFade(0.2)}
                            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center"
                        >
                            <h4 className="text-xl font-semibold text-emerald-800 mb-3">Dima Handle Equation</h4>
                            <p className="text-gray-700 text-center sm:text-lg">{t("economic_dima")}</p>
                        </motion.div>
                    </div>

                    <motion.p
                        {...sectionFade(0.24)}
                        className="text-gray-700 sm:text-lg text-lg leading-relaxed mt-12 max-w-3xl mx-auto"
                    >
                        {t("economic_conclusion")}
                    </motion.p>
                </div>
            </section> */}

            {/* CTA SECTION */}
            <section className="py-28 bg-[#E2F9CB] text-black">
                <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">

                    <motion.h2
                        {...sectionFade(0.08)}
                        className="text-3xl md:text-5xl font-bold mb-6 leading-snug"
                    >
                        {t("cta_title")}
                    </motion.h2>

                    <motion.p
                        {...sectionFade(0.12)}
                        className="sm:text-lg text-black text-lg max-w-12xl  leading-relaxed mb-8"
                    >
                        <b>{t("cta_mission_word")}</b> {t("cta_intro")}
                    </motion.p>

                    <motion.p
                        {...sectionFade(0.12)}
                        className="sm:text-lg text-black text-lg max-w-12xl mx-auto leading-relaxed mb-8"
                    >
                        {t("cta_para_1")}
                    </motion.p>

                    <motion.p
                        {...sectionFade(0.12)}
                        className="sm:text-lg text-black text-lg max-w-12xl mx-auto leading-relaxed mb-8"
                    >
                        {t("cta_para_2")}
                    </motion.p>

                    {/* <motion.ul
                        {...sectionFade(0.14)}
                        className="max-w-3xl mx-auto text-left grid grid-cols-1 md:grid-cols-2 gap-4 mb-10"
                    >
                        <li className="flex items-start gap-3 sm:text-lg">
                            <MdCheckCircle className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                            <span>{t("cta_b1")}</span>
                        </li>
                        <li className="flex items-start gap-3 sm:text-lg">
                            <MdCheckCircle className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                            <span>{t("cta_b2")}</span>
                        </li>
                        <li className="flex items-start gap-3 sm:text-lg">
                            <MdCheckCircle className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                            <span>{t("cta_b3")}</span>
                        </li>
                        <li className="flex items-start gap-3 sm:text-lg">
                            <MdCheckCircle className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                            <span>{t("cta_b4")}</span>
                        </li>
                        <li className="flex items-start gap-3 sm:text-lg">
                            <MdCheckCircle className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                            <span>{t("cta_b5")}</span>
                        </li>
                    </motion.ul> */}

                    <motion.div {...sectionFade(0.16)} className="flex justify-center gap-6 flex-wrap">
                        <Button
                            as={Link}
                            href={`/${locale}/contact`}
                            className="bg-[#9ED265] text-white font-semibold rounded-2xl px-8 py-4 text-lg hover:scale-105 transition-transform duration-200"
                        >
                            {t("cta_button")}
                        </Button>
                    </motion.div>

                </div>
            </section>



        </main>
    );
}
