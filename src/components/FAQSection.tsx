'use client'; // ✅ client-side for interactivity

import { useState } from 'react';

export default function FAQSection() {
    const faqs = [
        {
            question: 'What types of handles does Dima Handle offer?',
            answer:
                'We offer a wide range of premium furniture handles, including aluminum, stainless steel, brass, and zinc alloy options designed for both aesthetics and durability.',
        },
        {
            question: 'Can I get customized designs?',
            answer:
                'Yes! We provide custom design solutions for bulk and B2B clients to perfectly match your brand or project needs.',
        },
        {
            question: 'Do you ship internationally?',
            answer:
                'Absolutely. Dima Handle serves clients worldwide with reliable shipping and export-grade packaging.',
        },
        {
            question: 'How can I become a reseller?',
            answer:
                'Simply contact us via our reseller page or email us at info@dimahandle.com. Our team will reach out with partnership details and pricing plans.',
        },
    ];

    return (
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 border border-[#e5eee9]">
            <h2 className="text-3xl font-bold mb-6 text-emerald-800 text-center">
                Frequently Asked Questions
            </h2>

            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <Accordion key={index} question={faq.question} answer={faq.answer} />
                ))}
            </div>
        </div>
    );
}

/* ---------------- Accordion ---------------- */
function Accordion({
    question,
    answer,
}: {
    question: string;
    answer: string;
}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="container my-8 max-w-3xl mx-auto px-6 md:px-8">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex justify-between items-center p-4 text-left text-lg font-medium text-emerald-800 hover:bg-gray-50 transition"
            >
                {question}
                <span className="text-xl">{open ? '−' : '+'}</span>
            </button>

            <div
                className={`px-4 pb-4 text-gray-700 transition-all duration-300 ${open ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                    }`}
            >
                {answer}
            </div>
        </div>
    );
}
