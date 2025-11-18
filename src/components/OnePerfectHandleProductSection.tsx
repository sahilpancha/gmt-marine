"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { DownloadMenu } from "./dropDownMenu";

type FileLinks = {
    image: string;
    datasheetPdf?: string;
    drawingPdf?: string;
    dwg?: string;
    dxf?: string;
    step?: string;
    iges?: string;
    obj?: string;
    skp?: string;
    zipAll?: string;
};

const products: Array<{ name: string; files: FileLinks }> = [
    {
        name: "Knob 40 mm",
        files: {
            image: "/hover_generate_product.png",
            datasheetPdf: "/dima-handle-price-list-2.pdf",
            drawingPdf: "/drawings/knob40.pdf",
            dwg: "/cad/knob40.dwg", dxf: "/cad/knob40.dxf",
            step: "/cad/knob40.step", iges: "/cad/knob40.igs",
            zipAll: "/downloads/knob40-all.zip"
        }
    },
    {
        name: "Pull 64 mm",
        files: {
            image: "/hover_generate_product.png",
            datasheetPdf: "/datasheets/pull64.pdf",
            drawingPdf: "/drawings/pull64.pdf",
            dwg: "/cad/pull64.dwg",
            dxf: "/cad/pull64.dxf",
            step: "/cad/pull64.step",
            iges: "/cad/pull64.igs",
            zipAll: "/downloads/pull64-all.zip"
        }
    },
    {
        name: "Pull 96 mm",
        files: {
            image: "/hover_generate_product.png",
            datasheetPdf: "/datasheets/pull96.pdf",
            drawingPdf: "/drawings/pull96.pdf",
            dwg: "/cad/pull96.dwg",
            dxf: "/cad/pull96.dxf",
            step: "/cad/pull96.step",
            iges: "/cad/pull96.igs",
            zipAll: "/downloads/pull96-all.zip"
        }
    },
    {
        name: "Knob 42 mm",
        files: {
            image: "/hover_generate_product.png",
            datasheetPdf: "/datasheets/knob40.pdf",
            drawingPdf: "/drawings/knob40.pdf",
            dwg: "/cad/knob40.dwg", dxf: "/cad/knob40.dxf",
            step: "/cad/knob40.step", iges: "/cad/knob40.igs",
            zipAll: "/downloads/knob40-all.zip"
        }
    },
    {
        name: "Pull 68 mm",
        files: {
            image: "/hover_generate_product.png",
            datasheetPdf: "/datasheets/pull64.pdf",
            drawingPdf: "/drawings/pull64.pdf",
            dwg: "/cad/pull64.dwg",
            dxf: "/cad/pull64.dxf",
            step: "/cad/pull64.step",
            iges: "/cad/pull64.igs",
            zipAll: "/downloads/pull64-all.zip"
        }
    },
    {
        name: "Pull 98 mm",
        files: {
            image: "/hover_generate_product.png",
            datasheetPdf: "/datasheets/pull96.pdf",
            drawingPdf: "/drawings/pull96.pdf",
            dwg: "/cad/pull96.dwg",
            dxf: "/cad/pull96.dxf",
            step: "/cad/pull96.step",
            iges: "/cad/pull96.igs",
            zipAll: "/downloads/pull96-all.zip"
        }
    },
];


export default function OnePerfectHandleProductSection() {


    return (
        <section className="relative py-24 px-6 max-w-7xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-b " />

            <div className="relative text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900">ONE PERFECT HANDLE</h2>
                <p className="text-lg text-gray-700 mt-2">
                    A timeless stainless-steel T-bar — available in multiple sizes and finishes.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                {products.map((p, i) => (
                    <motion.div
                        key={p.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.06 }}
                        viewport={{ once: true }}
                        className="bg-white border border-gray-400 rounded-3xl shadow-sm hover:shadow-2xl transition-all"
                    >
                        <div className="w-full h-60 sm:h-64 md:h-72 overflow-hidden rounded-t-3xl bg-gray-50 flex items-center justify-center">
                            <Image
                                src={p.files.image}
                                alt={p.name}
                                width={600}
                                height={600}
                                className="object-cover border-r-1.5 w-full h-full p-4 transition-transform duration-300 ease-in-out group-hover:scale-105"
                            />
                        </div>


                        <div className="p-6 text-center flex flex-col gap-3">
                            <h3 className="text-lg font-semibold text-gray-900">{p.name}</h3>
                            <p className="text-sm text-gray-600">Stainless steel + PVD eco finish</p>

                            <DownloadMenu f={p.files} />
                        </div>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-center mt-20"
            >
                <p className="text-gray-700 text-lg font-medium">
                    <strong>Forever Beautiful. Forever Functional.</strong>
                    <br />
                    The art of mastering one perfect handle.
                </p>
            </motion.div>

        </section>
    );
}
