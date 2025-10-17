// components/FeaturesSection.tsx
"use client"; // Required for Framer Motion (client-side)

import { Wallet, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, Variants } from "framer-motion";

// Animation variants for the container
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.3,
    },
  },
};

// Animation variants for the header
const headerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Animation variants for feature cards
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// Animation variants for icons
const iconVariants: Variants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: {
      type: "spring" as const, // Explicitly cast to ensure type safety
      stiffness: 100,
      damping: 10,
    },
  },
  hover: {
    scale: 1.2,
    rotate: 5,
    transition: { duration: 0.2 },
  },
};

// Animation variants for images
const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
};

export default function FeaturesSection() {
  return (
    <div id="features" className="w-full py-12 px-4 md:py-20">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Header */}
        <motion.div className="text-center mb-12 md:mb-16" variants={headerVariants}>
          <motion.p className="text-gray-600 mb-3" variants={headerVariants}>
            Our Features
          </motion.p>
          <motion.h1
            className="text-3xl md:text-4xl lg:text-5xl max-w-3xl mx-auto"
            variants={headerVariants}
          >
            4 Quick Steps To Use Our Gopay Services
          </motion.h1>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
          variants={containerVariants}
        >
          {/* Card 1 - Get Paid */}
          <motion.div
            className="bg-[#F5F3ED] rounded-3xl p-8 md:p-10 flex flex-col"
            variants={cardVariants}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          >
            {/* Icon */}
            <motion.div
              className="w-16 h-16 bg-[#C4F34A] rounded-full flex items-center justify-center mb-6"
              variants={iconVariants}
              whileHover="hover"
            >
              <Wallet className="w-8 h-8 text-gray-900" />
            </motion.div>

            {/* Content */}
            <motion.h2 className="text-xl md:text-2xl mb-4" variants={cardVariants}>
              Get paid up within two days early.
            </motion.h2>
            <motion.p className="text-gray-600 mb-8 flex-grow" variants={cardVariants}>
              Use your Gopay debit card to earn automatic cash back rewards at select retailers, including grocery stores,
              apparel shops, restaurants and more.
            </motion.p>

            {/* Image */}
            <motion.div
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden"
              variants={imageVariants}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758526214018-a746f9554b8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBiYW5raW5nJTIwdHJhbnNhY3Rpb24lMjBhcHB8ZW58MXx8fHwxNzYwNzEwNTQxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mobile banking transaction interface"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Card 2 - Track Spending */}
          <motion.div
            className="bg-[#E8EAED] rounded-3xl p-8 md:p-10 flex flex-col"
            variants={cardVariants}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          >
            {/* Icon */}
            <motion.div
              className="w-16 h-16 bg-[#C4F34A] rounded-full flex items-center justify-center mb-6"
              variants={iconVariants}
              whileHover="hover"
            >
              <TrendingUp className="w-8 h-8 text-gray-900" />
            </motion.div>

            {/* Content */}
            <motion.h2 className="text-xl md:text-2xl mb-4" variants={cardVariants}>
              Track the spending money that matters to you
            </motion.h2>
            <motion.p className="text-gray-600 mb-8 flex-grow" variants={cardVariants}>
              That's the beauty of the Wiseshelf. You decide which spending categories need a little extra attention.
              Whether you're looking to cut back on dining out or make sure.
            </motion.p>

            {/* Image */}
            <motion.div
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden"
              variants={imageVariants}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBjaGFydHxlbnwxfHx8fDE3NjA3MTA1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Analytics dashboard with spending charts"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Call-to-Action Button */}
        <motion.div
          className="text-center mt-12"
          variants={headerVariants}
        >
          <a
            href="/open-account"
            className="inline-block py-3 px-6 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          >
            Open Your Account Now
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}