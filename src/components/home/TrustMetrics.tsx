'use client';
import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedCounter";

export default function TrustMetrics({ translations }: any) {
  const stats = [
    { number: "10+", label: translations.years_warranty, icon: "🛡️" },
    { number: "50+", label: translations.countries_served, icon: "🌍" },
    { number: "100K+", label: translations.products_installed, icon: "⚡" },
    { number: "99.8%", label: translations.customer_satisfaction, icon: "⭐" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-[#E2F9CB]/40 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#709547] mb-12">
            {translations.trust_metrics_title || "Our Global Trust Metrics"}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="flex flex-col items-center group"
              >
                {/* Icon with smooth scale animation */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-4xl mb-3 text-[#709547]"
                >
                  {stat.icon}
                </motion.div>

                {/* Animated number */}
                <div className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-1">
                  <AnimatedCounter value={stat.number} duration={2000} />
                </div>

                {/* Label */}
                <p className="text-gray-600 text-sm md:text-base font-semibold mb-2">
                  {stat.label}
                </p>

                {/* Underline animation */}
                <motion.div
                  className="h-[3px] w-0 bg-[#709547] rounded-full group-hover:w-12 transition-all duration-500"
                  whileInView={{ width: "2rem" }}
                  transition={{ delay: index * 0.2 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
