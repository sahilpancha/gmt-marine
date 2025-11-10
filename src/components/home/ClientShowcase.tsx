'use client'
import { motion } from "framer-motion";

export function ClientShowcase() {
  const clients = [
    { logo: "/berfino-logo.png", country: "Turkey", city: "Istanbul" },
    { logo: "/bloom-hardware-logo.png", country: "Australia", city: "Queensland" },
    // { logo: "/berfino-logo.png", country: "Turkey", city: "Istanbul" },
    // { logo: "/berfino-logo.png", country: "Turkey", city: "Istanbul" },
  ];

  // Duplicate list twice for fully seamless looping
  const scrollingClients = [...clients, ...clients, ...clients];

  return (
    <section className="py-20 bg-[#E2F9CB]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            Our Distributor Partners
          </h2>
          {/* <p className="text-gray-400 mt-2 font-medium">
            Delivering excellence across global markets
          </p> */}
        </motion.div>

        <div className="overflow-hidden">
          <motion.div
            className="flex items-center gap-24 whitespace-nowrap"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            {scrollingClients.map((client, idx) => (
              <div key={idx} className="flex flex-col items-center min-w-[180px] group">
                <img
                  src={client.logo}
                  alt={`${client.city}, ${client.country}`}
                  className="h-16 md:h-20 object-contain opacity-80 group-hover:opacity-100 transition-all duration-500"
                />

                <p className="text-black text-sm md:text-base font-semibold mt-3">
                  {client.city}, {client.country}
                </p>

                <div className="h-[3px] w-0 bg-[#c6e6a7] rounded-full group-hover:w-12 transition-all duration-500 mt-1" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
