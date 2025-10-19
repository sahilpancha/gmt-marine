import React from "react";

export const metadata = {
  title: "Reseller Program | Your Brand Name",
  description: "Join our reseller program and grow your business with us.",
};

const ResellerPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 md:px-8 py-20">
      <div className="max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-800">
          Become a Reseller
        </h1>
        <p className="text-lg text-gray-600 mb-10 leading-relaxed">
          Partner with us and unlock exclusive benefits designed to help you
          scale your business. Join our reseller program and gain access to
          premium products, dedicated support, and competitive pricing.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-2 text-green-600">
              Exclusive Discounts
            </h3>
            <p className="text-gray-600">
              Enjoy reseller-only pricing and offers to maximize your margins.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-2 text-green-600">
              Dedicated Support
            </h3>
            <p className="text-gray-600">
              Get direct assistance from our team to help your business grow.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-2 text-green-600">
              Marketing Resources
            </h3>
            <p className="text-gray-600">
              Access branded materials and marketing assets for your campaigns.
            </p>
          </div>
        </div>

        <a
          href="/contact"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-full transition-all"
        >
          Apply Now
        </a>
      </div>
    </section>
  );
};

export default ResellerPage;
