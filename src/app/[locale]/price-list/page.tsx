'use client';
import React from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

const PriceListPage = () => {
  const t = useTranslations();
  const params = useParams();
  const userData = useSelector((state: any) => state?.UserData);
  const locale =
    (params && (params as any).locale) ||
    (typeof window !== "undefined"
      ? window.location.pathname.split("/")[1]
      : "en");

  const handleDownloadPDF = () => {
    window.open("/dima-handle-price-list-2.pdf", "_blank");
  };

  const isAuthenticated =
    userData && userData.id !== null && userData.id !== "" ? true : false;

  const priceList = [
    {
      name: "DIMA HANDLE ELITE PULL 12D X 128MM",
      specification: {
        type: "Elite Pull",
        diameter: "12mm",
        center: "128mm",
        length: "184mm",
      },
      logistic: {
        carton: "200x200x150mm",
        quantity: "240 pieces/carton",
        netWeight: "14kg",
        grossWeight: "10kg",
      },
      image: "/handle-with-size.png",
      price: [
        {
          finish: "PVDuv Standard Finishes",
          perPiece: { std: "0.65", silver: "0.55", gold: "0.46" },
          perCarton: {
            std: "156.00",
            silver: "132.60 (-23.40)",
            gold: "109.20 (-46.80)",
          },
        },
        {
          finish: "PVDuv Custom Finishes",
          perPiece: { std: "0.78", silver: "0.66", gold: "0.55" },
          perCarton: {
            std: "187.20",
            silver: "159.12 (-28.08)",
            gold: "131.04 (-56.16)",
          },
        },
        {
          finish: "Double Standard PVDuv Finishes",
          perPiece: { std: "0.94", silver: "0.80", gold: "0.68" },
          perCarton: {
            std: "224.64",
            silver: "190.94 (-33.70)",
            gold: "157.25 (-67.39)",
          },
        },
        {
          finish: "Double Customised PVDuv Finishes",
          perPiece: { std: "1.12", silver: "0.95", gold: "0.78" },
          perCarton: {
            std: "269.57",
            silver: "229.13 (-40.44)",
            gold: "188.70 (-80.87)",
          },
        },
      ],
    },
  ];

  return (
    <section className="min-h-screen bg-gray-50 px-6 md:px-8 py-12">
      {!isAuthenticated ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto text-center py-12"
        >
          <h1 className="text-4xl font-bold mb-4 text-gray-800">
            Join the Dima Handle Partner Network
          </h1>
          <p className="text-lg text-gray-600 mb-10">
            To access our exclusive product price list, become a certified Dima Handle partner.
          </p>

          <a
            href={`/${locale}/became-a-partner/login?from=price-list`}
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-full transition-all shadow"
          >
            Become a Partner
          </a>

          {/* 👇 New Cards Section */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Exclusive Pricing",
                desc: "Get access to partner-only discounted rates and seasonal offers.",
                icon: "💰",
              },
              {
                title: "Dedicated Support",
                desc: "Enjoy priority assistance from our expert team whenever needed.",
                icon: "🤝",
              },
              {
                title: "Marketing Materials",
                desc: "Receive branded assets and promotional content to boost sales.",
                icon: "📦",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition-all border border-gray-100"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-7xl mx-auto w-full"
        >
          {/* Download CTA */}
          <div className="flex items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                Product & Standard Design
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Explore technical specs, logistics and pricing for each design.
              </p>
            </div>

            <div>
              <button
                onClick={handleDownloadPDF}
                className="bg-green-600 cursor-pointer hover:bg-green-700 text-white font-medium py-2 px-5 rounded-full shadow"
              >
                Download Price List (PDF)
              </button>
            </div>
          </div>

          {/* Main layout: left info column(s) + right price table */}
          {priceList.map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-2xl shadow p-6 md:p-10 mb-12"
            >
              {/* 1️⃣ Product name centered */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">{item.name}</h2>
                <div className="h-1 w-32 bg-yellow-500 mx-auto mt-3 rounded"></div>
              </div>

              {/* 2️⃣ 4-column information row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {/* SPECIFICATIONS */}
                <div className="bg-gray-50 border border-yellow-100 rounded-lg p-4">
                  <h3 className="text-sm text-yellow-600 font-semibold mb-3">
                    SPECIFICATIONS
                  </h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li><strong>{item.specification.type}</strong></li>
                    <li>Diameter: {item.specification.diameter}</li>
                    <li>Center: {item.specification.center}</li>
                    <li>Length: {item.specification.length}</li>
                  </ul>
                </div>

                {/* LOGISTIC */}
                <div className="bg-gray-50 border border-yellow-100 rounded-lg p-4">
                  <h3 className="text-sm text-yellow-600 font-semibold mb-3">
                    LOGISTIC INFORMATION
                  </h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>Carton size: {item.logistic.carton}</li>
                    <li>Quantity: {item.logistic.quantity}</li>
                    <li>Net weight: {item.logistic.netWeight}</li>
                    <li>Gross weight: {item.logistic.grossWeight}</li>
                  </ul>
                </div>

                {/* ART OF FINISHES */}
                <div className="bg-gray-50 border border-yellow-100 rounded-lg p-4">
                  <h4 className="text-sm text-yellow-600 font-semibold mb-3">
                    The Art of Finishes
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gray-800 inline-block" /> PVDuv Standard Finishes</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" /> PVDuv Custom Finishes</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gray-400 inline-block" /> Double Standard PVDuv Finishes</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-yellow-300 inline-block" /> Double Customised PVDuv Finishes</li>
                  </ul>
                </div>

                {/* VOLUME DISCOUNTS */}
                <div className="bg-gray-50 border border-yellow-100 rounded-lg p-4">
                  <h4 className="text-sm text-yellow-600 font-semibold mb-3">
                    Volume Discounts
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li><strong>Standard:</strong> Catalog price</li>
                    <li><strong>Silver:</strong> -15% (2,000+ USD)</li>
                    <li><strong>Gold:</strong> -30% (5,000+ USD)</li>
                  </ul>
                </div>
              </div>

              {/* 3️⃣ Image + Price table section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

                {/* Left: Image */}
                <div className="flex flex-col items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-100 object-contain"
                  />
                  <span className="mt-4 inline-block bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded">
                    PREMIUM QUALITY
                  </span>
                </div>

                {/* Right: Price Table */}
                <div className="overflow-x-auto w-full">
                  <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-black text-white text-md">
                        <th className="px-3 py-3 text-left">FINISH TYPE</th>
                        <th colSpan={3} className="px-3 py-3 text-center">PRICE PER PIECE (USD)</th>
                        <th colSpan={3} className="px-3 py-3 text-center">PRICE PER CARTON (USD)</th>
                      </tr>
                      <tr className="bg-gray-100 text-gray-800 text-sm">
                        <th></th>
                        <th className="px-3 py-2 text-center">STD</th>
                        <th className="px-3 py-2 text-center bg-gray-200">SILVER</th>
                        <th className="px-3 py-2 text-center bg-yellow-100">GOLD</th>
                        <th className="px-3 py-2 text-center">STD</th>
                        <th className="px-3 py-2 text-center bg-gray-200">SILVER</th>
                        <th className="px-3 py-2 text-center bg-yellow-100">GOLD</th>
                      </tr>
                    </thead>

                    <tbody>
                      {item.price.map((p, i) => (
                        <tr key={i} className="border-b text-sm hover:bg-gray-50">
                          <td className="px-3 py-3 font-medium text-gray-800">{p.finish}</td>

                          <td className="px-3 py-3 text-center">{p.perPiece.std}</td>
                          <td className="px-3 py-3 text-center bg-gray-100">{p.perPiece.silver}</td>
                          <td className="px-3 py-3 text-center bg-yellow-100">{p.perPiece.gold}</td>

                          <td className="px-3 py-3 text-center">{p.perCarton.std}</td>
                          <td className="px-3 py-3 text-center bg-gray-100 text-black">{p.perCarton.silver}</td>
                          <td className="px-3 py-3 text-center bg-yellow-100 text-red-600">{p.perCarton.gold}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          ))}

        </motion.div>
      )}
    </section>
  );
};

export default PriceListPage;
