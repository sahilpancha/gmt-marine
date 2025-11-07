'use client'
import { Card, CardBody } from "@heroui/react";
import { motion } from "framer-motion";
import { Leaf, Factory, Handshake, Shield, Sparkles, Layers, Recycle } from "lucide-react";

export default function WhyChooseDimaHandle() {
    const sections = [
        {
            icon: <Leaf className="w-10 h-10 text-green-600 drop-shadow-md" />,
            title: "HEAVY-METAL-FREE TECHNOLOGY",
            text: "No nickel. No chrome. No cobalt. Our eco-PVDuv process is 100% solvent-free and heavy-metal-free, protecting both people and the planet. The new standard of sustainable decorative hardware.",
            color: "from-green-100 to-green-50",
        },
        {
            icon: <Layers className="w-10 h-10 text-gray-700 drop-shadow-md" />,
            title: "ONE PERFECT DESIGN",
            text: "Timeless. Durable. Eco-friendly. Each Dima Handle blends modern elegance with mechanical strength — designed to last for generations.",
            color: "from-gray-100 to-gray-50",
        },
        {
            icon: <Sparkles className="w-10 h-10 text-amber-500 drop-shadow-md" />,
            title: "EXCLUSIVE PVDuv FINISH",
            text: "Our proprietary PVDuv coating delivers unmatched brilliance, resistance, and longevity — available only from Dima Handle.",
            color: "from-amber-50 to-yellow-50",
        },
        {
            icon: <Factory className="w-10 h-10 text-gray-800 drop-shadow-md" />,
            title: "VERTICAL INTEGRATION",
            text: "From stainless steel to final assembly, every step happens in-house. That means total quality control and flawless finishing — every time.",
            color: "from-blue-50 to-cyan-50",
        },
        {
            icon: <Handshake className="w-10 h-10 text-blue-600 drop-shadow-md" />,
            title: "B2B EXCLUSIVE",
            text: "We work directly with distributors and professionals. No middlemen. Better margins. Exclusive access to our limited-edition finishes — available only from Dima Handle.",
            color: "from-indigo-50 to-sky-50",
        },
        {
            icon: <Shield className="w-10 h-10 text-slate-700 drop-shadow-md" />,
            title: "EXCEPTIONAL WARRANTIES — UNIQUE WORLDWIDE",
            text: "Pull & mechanism: lifetime mechanical resistance (when properly installed). Stainless-steel material: premium certified grade. Aluminium screws: 100% recyclable — a world first. PVDuv finish warranty: 3 years for interior use.",
            color: "from-slate-50 to-gray-50",
        },
        {
            icon: <Recycle className="w-10 h-10 text-green-700 drop-shadow-md" />,
            title: "ECO INNOVATION",
            text: "100% recyclable aluminium screws → zero rust, zero waste. Ecological PVDuv process → solvent-free, clean, and durable (25+ years lifespan). Fewer replacements = less waste.",
            color: "from-lime-50 to-emerald-50",
        },
    ];

    return (
        // <section className="relative py-24 px-6 max-w-7xl mx-auto overflow-hidden bg-gradient-to-b from-white via-green-50/40 to-white">
        <section id="about" className=' bg-[#f8f9fa]'>
            <div className="container">
                <div className="absolute inset-0 bg-[url('/textures/brushed-steel.png')] opacity-10 mix-blend-overlay animate-fadeIn" />

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl font-bold text-gray-900 mb-8 text-center"
                >
                    WHY CHOOSE <span className="text-green-700">DIMA HANDLE</span>
                </motion.h2>

                <p className="text-lg text-gray-700 mb-16 max-w-3xl mx-auto text-center">
                    We merge innovation, durability, and eco-design to create handles that redefine quality and sustainability. Each piece reflects precision, passion, and responsibility.
                </p>

                {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {sections.map((section, index) => {
                        const isLast = index === sections.length - 1;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={isLast ? "lg:col-span-3 flex justify-center" : ""}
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
                        )
                    })}
                </div> */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {sections.map((section, index) => {
                        const isLast = index === sections.length - 1; // Only true for last card

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={isLast ? "lg:col-span-3 flex justify-center" : ""}
                            >
                                <Card className={`bg-gradient-to-b ${section.color} shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 rounded-3xl h-full flex flex-col items-center text-center p-8 max-w-md`}>
                                    <div className="mb-5 transform hover:scale-110 transition-transform duration-300">
                                        {section.icon}
                                    </div>
                                    <h3 className="text-2xl font-semibold mb-3 text-gray-900 tracking-tight">
                                        {section.title}
                                    </h3>
                                    <CardBody className="text-gray-700 text-sm leading-relaxed">
                                        {section.text}
                                    </CardBody>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}