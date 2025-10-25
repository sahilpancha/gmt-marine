'use client'
import React from "react";

const ProductStandardDesignPage = () => {
  return (
    <section className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 md:px-8 py-20">
      <div className="max-w-5xl text-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-800">
          Product & Standard Design
        </h1>
        <p className="text-lg text-gray-600 mb-12 leading-relaxed">
          Every Dima Handle product begins with one perfect design philosophy —
          blending durability, elegance, and sustainability. Our standard design
          ensures every product maintains consistent quality, precision, and
          style across collections.
        </p>

        {/* --- Feature Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-green-600">
              Timeless Design
            </h3>
            <p className="text-gray-600">
              Our handles are designed to remain elegant and functional for
              decades — no trends, just timeless appeal.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-green-600">
              Consistent Quality
            </h3>
            <p className="text-gray-600">
              With full in-house manufacturing, we ensure every product meets
              Dima Handle’s uncompromised standards.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-green-600">
              Sustainable Craft
            </h3>
            <p className="text-gray-600">
              From eco PVD finishes to recyclable screws, our process reflects
              true sustainability at every step.
            </p>
          </div>
        </div>

        {/* --- Highlight Section --- */}
        <div className="bg-green-50 border border-green-100 p-10 rounded-2xl shadow-inner">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            One Perfect Design Philosophy
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            The “One Perfect Design” principle means every Dima Handle product
            starts from the same foundation — minimalism, performance, and
            sustainability. This unified approach guarantees harmony across
            spaces, from doors to cabinets, maintaining visual and functional
            consistency.
          </p>
        </div>

        {/* --- CTA --- */}
        <div className="mt-12">
          <a
            href="/contact"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-full transition-all"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductStandardDesignPage;
