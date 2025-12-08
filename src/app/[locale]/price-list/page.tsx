'use client';
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import priceListService from '@/services/price-list-service';
import { convertInchValue, convertlbhValue, titleForType } from "@/utils/common-function";
import { Image } from "@heroui/react";

const PriceListPage = () => {
  const [expandedIndices, setExpandedIndices] = useState<number[]>([]);

  const handleDownloadPDF = () => {
    window.open("/dima-handle-price-list-2.pdf", "_blank");
  };

  const [priceListData, setPriceListData] = useState<any[]>([])

  // Simulating authentication - change to false to see the login state
  const isAuthenticated = true;

  const discountList = [
    { label: "PVDuv Standard", desc: "All order sizes available" },
    { label: "Custom & Double Finishes", desc: "MOQ 1000+ pieces only" },
    { label: "500+ Pieces Order", desc: "-10% discount (Standard only)" },
    { label: "1000+ Pieces Order", desc: "-20% discount (All finishes)" }
  ]


  const data = ''



  React.useEffect(() => {
    // (async () => {
    //   await getAllPriceLists(formRef.current?.values || initialState);
    // })();
    getPriceList()
  }, []);

  const getPriceList = async () => {
    try {
      const response = await priceListService.getAllPriceLists("", { page: 1, limit: 10 });
      console.log("🚀 ~ getPriceList ~ response:", response.data.data)
      const data = response.data.data || [];
      setPriceListData(data)
      // Open all accordions by default when data is loaded
      setExpandedIndices(data.map((_: any, i: number) => i));
      console.log("Got all data : ", data);
    } catch (error: any) {
      console.error('Price List Fetch Error:', error?.message);
    }
  };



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
            href="/became-a-partner/login?from=price-list"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-full transition-all shadow"
          >
            Become a Partner
          </a>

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

          {/* Accordion */}

          <div className="space-y-4">
            {priceListData.map((item, idx) => {
              console.log("Price List Data : ", priceListData);

              return (
                <motion.div
                  key={idx}
                  className="bg-green-100 rounded-2xl shadow overflow-hidden"
                >
                  {/* Accordion Header */}
                  <button
                    onClick={() => {
                      setExpandedIndices((prev) =>
                        prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                      );
                    }}
                    className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 text-left hover:bg-green-300 transition-colors gap-3 sm:gap-4"
                  >
                    {/* <div className="flex-1">
                      <h2 className="text-lg sm:text-xl font-bold text-gray-900">{item.product.name}</h2>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                      <div className="flex-1 sm:flex-initial flex flex-col items-center px-3 sm:px-6 py-2 rounded-3xl bg-white/80 backdrop-blur-sm shadow-sm border border-gray-200">
                        <span className="font-bold text-gray-900 text-sm sm:text-base tracking-wide">
                          {convertlbhValue(item.size.length, item.size.width, item.size.height)}
                        </span>
                        <span className="text-xs text-gray-600 mt-0.5">
                          {convertInchValue(item.size.length, item.size.width, item.size.height)}
                        </span>
                      </div>
                      <motion.svg
                        animate={{ rotate: expandedIndices.includes(idx) ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </div> */}
                    <div className="p-4 w-full sm:p-6 pt-4  rounded-2xl bg-green-100 hover:bg-green-300">
                      {/* Heading */}
                      <div>
                        <div className="flex justify-between">
                          <div></div>
                          <h2 className="text-center">Product Description & Price</h2>
                          <motion.svg
                            animate={{ rotate: expandedIndices.includes(idx) ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </motion.svg>
                        </div>
                        <div className="flex items-center justify-center w-full gap-3 mb-6">
                          <div className="flex items-center flex-1 justify-end">
                            <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#0f281e] to-[#0f281e]"></div>
                            <div className="w-1.5 h-1.5 bg-[#0f281e] rotate-45 -ml-[3px]"></div>
                          </div>

                          <h2 className="text-[#0f281e] font-sans text-lg md:text-xl font-medium whitespace-nowrap px-1">
                            {`${item.product.name} ${convertlbhValue(item.size.length, item.size.width, item.size.height)}`}
                          </h2>

                          <div className="flex items-center flex-1 justify-start">
                            <div className="w-1.5 h-1.5 bg-[#0f281e] rotate-45 -mr-[3px]"></div>
                            <div className="h-[1.5px] w-full bg-gradient-to-l from-transparent via-[#0f281e] to-[#0f281e]"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </button>

                  {/* Accordion Content */}
                  <AnimatePresence>
                    {expandedIndices.includes(idx) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 sm:p-6 pt-4 bg-green-100">
                          {/* Heading */}
                          {/* <div>
                            <h2 className="text-center">Product Description & Price</h2>
                            <div className="flex items-center justify-center w-full gap-3 mb-6">
                              <div className="flex items-center flex-1 justify-end">
                                <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#0f281e] to-[#0f281e]"></div>
                                <div className="w-1.5 h-1.5 bg-[#0f281e] rotate-45 -ml-[3px]"></div>
                              </div>

                              <h2 className="text-[#0f281e] font-sans text-lg md:text-xl font-medium whitespace-nowrap px-1">
                                Hobbit Knob 12mm X 40mm (0.47 inch X 1.5 inch)
                              </h2>

                              <div className="flex items-center flex-1 justify-start">
                                <div className="w-1.5 h-1.5 bg-[#0f281e] rotate-45 -mr-[3px]"></div>
                                <div className="h-[1.5px] w-full bg-gradient-to-l from-transparent via-[#0f281e] to-[#0f281e]"></div>
                              </div>
                            </div>
                          </div> */}

                          {/* Main Content Grid */}
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8">
                            {/* LEFT SIDE - Technical Diagram & Volume Discounts */}
                            <div className="lg:col-span-4 space-y-4 sm:space-y-6">
                              {/* Technical Diagram */}
                              <div className="bg-white w-full border-3 border-[#365f47] rounded-3xl">
                                <h3 className="text-xl sm:text-2xl font-bold text-[#365f47] text-center mt-4">
                                  TECHNICAL DIAGRAM
                                </h3>
                                <div className="rounded-2xl p-4 sm:p-6">
                                  <img
                                    src={`${process.env.NEXT_IMAGE_URL}${item.technical_diagram_url}`}
                                    alt="Technical Diagram"
                                    className="w-full h-auto object-contain rounded-md"
                                  />
                                </div>
                              </div>

                              {/* Order Volume Discounts */}
                              {/* <div className="w-96 sm:w-full md:w-96 bg-white border-3 border-yellow-600 rounded-3xl p-6">
                                <h3 className="text-xl font-bold text-[#D4B15F] mb-4 text-center">
                                  ORDER VOLUME DISCOUNTS
                                </h3>
                                <ul className="text-sm text-gray-800 space-y-3">
                                  <>
                                    {discountList.map((item: any, i: any) => {
                                      return (
                                        <li key={i} className="flex items-start gap-2">
                                          <span className="text-yellow-600 font-bold">•</span>
                                          <div>
                                            <span className="font-bold">{item.label}:</span> {item.desc}
                                          </div>
                                        </li>
                                      );

                                    })}
                                  </>
                                </ul>
                              </div> */}

                              {/* Logo & Brand */}
                              <div className="hidden lg:flex items-center gap-3 sm:gap-4 justify-center">
                                <div className="rounded-full p-1 sm:p-1.5 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                  <Image
                                    src="/pq_image.png"
                                    alt="Dima Handle - Premium Quality"
                                    className="w-full h-full object-cover rounded-full"
                                  />
                                </div>

                                <div>
                                  <h2 className="text-2xl sm:text-3xl font-bold text-[#365f47]">dima handle</h2>
                                  <p className="text-xs sm:text-sm text-amber-500 uppercase tracking-wide">
                                    The art of stainless & PVD finishes
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* RIGHT SIDE - Price Table & Logistics */}
                            <div className="lg:col-span-8 space-y-4 sm:space-y-6">
                              {/* Price Table */}
                              <div className="bg-white border-3 border-[#365f47] rounded-2xl sm:rounded-3xl overflow-hidden">
                                <div className="overflow-x-auto -mx-4 sm:mx-0">
                                  <table className="w-full min-w-[640px]">
                                    <thead>
                                      <tr className="bg-[#b5d7be] text-white">
                                        <th rowSpan={2} className="px-2 sm:px-3 py-2 sm:py-3 text-black text-center text-sm sm:text-lg font-bold"> FINISH TYPE</th>
                                        <th colSpan={3} className="px-2 sm:px-3 py-2 sm:py-3 text-center whitespace-nowrap text-black border-b-2 text-sm sm:text-lg font-bold border-l-2 border-[#365f47]">
                                          PRICE PER PIECE (USD)
                                        </th>
                                        <th colSpan={3} className="px-2 sm:px-3 py-2 sm:py-3 text-center text-black text-sm sm:text-lg font-bold border-b-2 border-l-2 border-[#365f47]">
                                          PRICE PER CARTON (USD)
                                        </th>
                                      </tr>
                                      <tr className="bg-[#b5d7be] text-gray-900 text-xs">
                                        {/* <th>FINISHES TYPE</th> */}
                                        <th className="px-1 sm:px-2 py-2 text-center text-sm sm:text-lg whitespace-nowrap font-bold border-l-2 border-[#365f47]">STANDARD</th>
                                        <th className="px-1 sm:px-2 py-2 text-center text-sm sm:text-lg whitespace-nowrap font-bold border-l-2 border-[#365f47]">500+ PCS</th>
                                        <th className="px-1 sm:px-2 py-2 text-center text-sm sm:text-lg whitespace-nowrap font-bold border-l-2 border-[#365f47]">1000+ PCS</th>
                                        <th className="px-1 sm:px-2 py-2 text-center text-sm sm:text-lg whitespace-nowrap font-bold border-l-2 border-[#365f47]">STANDARD</th>
                                        <th className="px-1 sm:px-2 py-2 text-center text-sm sm:text-lg whitespace-nowrap font-bold border-l-2 border-[#365f47]">500+ PCS</th>
                                        <th className="px-1 sm:px-2 py-2 text-center text-sm sm:text-lg whitespace-nowrap font-bold border-l-2 border-[#365f47]">1000+ PCS</th>
                                      </tr>
                                    </thead>

                                    <tbody>
                                      {item.priceList.map((p: any, i: any) => (
                                        <tr key={i} className="border-t-2 border-[#365f47] hover:bg-gray-50">
                                          <td className="px-1 sm:px-2 py-2 sm:py-3 text-sm sm:text-md font-bold">
                                            <div className="flex items-center gap-2">
                                              {/* <div className={`w-4 h-4 rounded-full ${p.color}`}></div> */}
                                              <span className="text-gray-800 font-semibold">{titleForType(p.type)}</span>
                                            </div>
                                          </td>

                                          <td className="px-3 sm:px-3 py-2 sm:py-3 text-center text-lg sm:text-lg border-l-2 border-[#365f47] text-gray-600 font-semibold">
                                            {i === 0 ? p.std_price_per_piece : <><p className="whitespace-normal">MOQ: <br /> 1000 Pcs</p></>}
                                          </td>
                                          <td className="px-1 sm:px-2 py-2 sm:py-3 text-center text-lg sm:text-lg border-l-2 border-[#365f47] bg-gray-50 text-gray-600 font-semibold">
                                            {i === 0 ? p.silver_price_per_piece : 'MOQ: 1000 Pcs'}

                                          </td>
                                          <td className="px-1 sm:px-2 py-2 sm:py-3 text-center text-lg sm:text-lg border-l-2 border-[#365f47] font-bold">
                                            {p.gold_price_per_piece}
                                          </td>

                                          <td className="px-1 sm:px-2 py-2 sm:py-3 text-center text-lg sm:text-lg border-l-2 border-[#365f47] text-gray-600 font-semibold">
                                            {i === 0 ? p.std_price_per_carton : <><p className="whitespace-normal">MOQ: <br /> 1000 Pcs</p></>}
                                          </td>
                                          <td className="px-1 sm:px-2 py-2 sm:py-3 text-center text-lg sm:text-lg border-l-2 border-[#365f47] bg-gray-50 text-gray-600 font-semibold">
                                            {i === 0 ? p.silver_price_per_carton : 'MOQ: 1000 Pcs'}
                                          </td>
                                          <td className="px-1 sm:px-2 py-2 sm:py-3 text-center text-lg sm:text-lg border-l-2 border-[#365f47] text-red-600 font-semibold">
                                            {p.gold_price_per_carton}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>

                              <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
                                {/* Logistic Information */}
                                <div className="bg-white border-3 border-[#365f47] rounded-2xl sm:rounded-3xl p-4 sm:p-6 w-full md:flex-1">
                                  <h3 className="text-lg sm:text-xl font-bold text-[#2A4D36] mb-3 sm:mb-4 text-center">
                                    LOGISTIC INFORMATION
                                  </h3>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                                    <div className="flex items-center gap-2 sm:gap-3 col-span-2">
                                      <div className="text-xl sm:text-2xl flex-shrink-0">📦</div>
                                      <div>
                                        <div className="font-bold text-gray-900 text-xs sm:text-sm">Carton size:</div>
                                        <div className="text-gray-700 text-lg sm:text-lg">{convertlbhValue(item.carton_length, item.carton_width, item.carton_width)} mm</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2 sm:gap-3">
                                      <div className="text-xl sm:text-2xl flex-shrink-0">📦</div>
                                      <div>
                                        <div className="font-bold text-gray-900 text-xs sm:text-sm">Quantity:</div>
                                        <div className="text-gray-700 text-lg sm:text-lg">{item.qty_per_carton}</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2 sm:gap-3">
                                      <div className="text-xl sm:text-2xl flex-shrink-0">⚖️</div>
                                      <div>
                                        <div className="font-bold text-gray-900 text-xs sm:text-sm">Net weight:</div>
                                        <div className="text-gray-700 text-lg sm:text-lg">{item.net_weight}</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2 sm:gap-3">
                                      <div className="text-xl sm:text-2xl flex-shrink-0">⚖️</div>
                                      <div>
                                        <div className="font-bold text-gray-900 text-xs sm:text-sm">Gross weight:</div>
                                        <div className="text-gray-700 text-xs sm:text-sm">{item.gross_weight} {item.gross_weight_unit}</div>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Order Volume Discounts */}
                                <div className="w-full md:flex-1 bg-white border-3 border-yellow-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6">
                                  <h3 className="text-lg sm:text-xl font-bold text-[#D4B15F] mb-3 sm:mb-4 text-center">
                                    ORDER VOLUME DISCOUNTS
                                  </h3>
                                  <ul className="text-xs sm:text-sm text-gray-800 space-y-2 sm:space-y-3">
                                    <>
                                      {discountList.map((item: any, i: any) => {
                                        return (
                                          <li key={i} className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold flex-shrink-0">•</span>
                                            <div>
                                              <span className="font-bold">{item.label}:</span> {item.desc}
                                            </div>
                                          </li>
                                        );

                                      })}
                                    </>
                                  </ul>
                                </div>

                                {/* Logo & Brand - Responsive (Mobile & Tablet) */}
                                <div className="flex lg:hidden items-center gap-3 sm:gap-5 justify-center mt-2 sm:mt-0">
                                  <div className="rounded-full p-1 w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                    <Image
                                      src="/pq_image.png"
                                      alt="Dima Handle - Premium Quality"
                                      className="w-full h-full object-cover rounded-full"
                                    />
                                  </div>

                                  <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-[#365f47]">dima handle</h2>
                                    <p className="text-[10px] sm:text-xs text-amber-500 uppercase tracking-wide">
                                      The art of stainless & PVD finishes
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default PriceListPage;