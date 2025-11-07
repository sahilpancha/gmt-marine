'use client'
import { Card, CardBody } from "@heroui/react";
import { motion } from "framer-motion";
import { DollarSign, Package, Clock, Truck } from "lucide-react";

export default function B2BAdvantages() {
    const sections = [
        {
            icon: <DollarSign className="w-10 h-10 text-green-600 drop-shadow-md" />,
            title: "Profitability",
            text: "Protected margins. Premium positioning. Scalable discounts. Partner with Dima Handle to benefit from exclusive B2B pricing and sustainable long-term profit.",
            color: "from-green-100 to-green-50",
        },
        {
            icon: <Package className="w-10 h-10 text-gray-700 drop-shadow-md" />,
            title: "Sales Tools Included",
            text: "Receive ready-to-use patented 380° rotating display stands for your showroom, along with a real color card featuring authentic PVDuv 48 finish samples. Complete technical training and detailed product guides are also provided — everything your sales team needs to sell faster and more confidently.",
            color: "from-gray-100 to-gray-50",
        },
        {
            icon: <Truck className="w-10 h-10 text-blue-600 drop-shadow-md" />,
            title: "Flexible Ordering",
            text: "MOQ starts at just 1 carton (240 pcs) per dimension and finish. Mix different finishes in one shipment and enjoy fast restocking from our central hub.",
            color: "from-blue-50 to-cyan-50",
        },
        {
            icon: <Clock className="w-10 h-10 text-amber-500 drop-shadow-md" />,
            title: "72H Fast Delivery",
            text: "All orders under 5 cartons per color & size are shipped within 72 hours after confirmation — ensuring fast dispatch and reliable B2B logistics.",
            color: "from-yellow-50 to-amber-50",
        },
        {
            icon: <DollarSign className="w-10 h-10 text-emerald-600 drop-shadow-md" />,
            title: "Smart Logistics, Smarter Business",
            text: "Forget container stock. With Dima Handle, you order only what you need — when you need it. Our compact packaging is optimized for air shipping, giving you fast 72h delivery, low transport costs, and zero stock pressure. Your capital stays free — your business stays agile.",
            color: "from-emerald-50 to-lime-50",
        },
    ];

    return (
        // <section className="relative py-24 px-6 max-w-7xl mx-auto overflow-hidden bg-gradient-to-b from-white via-green-50/40 to-white">
        <section id="about" className=' bg-[#f8f9fa]'>
            <div className="container">

            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-5xl font-bold text-gray-900 mb-8 text-center"
            >
                B2B ADVANTAGES
            </motion.h2>

            <p className="text-lg text-gray-700 mb-16 max-w-3xl mx-auto text-center">
                Designed exclusively for professional distributors — Dima Handle makes business simple, profitable, and sustainable.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {sections.map((section, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <Card className={`bg-gradient-to-b ${section.color} shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 rounded-3xl h-full flex flex-col items-center text-center p-8`}>
                            <div className="mb-5 transform hover:scale-110 transition-transform duration-300">{section.icon}</div>
                            <h3 className="text-2xl font-semibold mb-3 text-gray-900 tracking-tight">
                                {section.title}
                            </h3>
                            <CardBody className="text-gray-700 text-sm leading-relaxed">
                                {section.text}
                            </CardBody>
                        </Card>
                    </motion.div>
                ))}
            </div>
            </div>
        </section>
    );
}
