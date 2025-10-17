// components/FeatureCards.tsx
"use client"; // Required for Framer Motion (client-side)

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

// Animation variants for cards
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
};

// Animation variants for icons
const iconVariants: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, type: "spring", stiffness: 100, damping: 10 },
  },
  hover: { scale: 1.2, transition: { duration: 0.2 } },
};

// Animation variants for images
const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
};

// Animation variants for decorative elements
const decorativeVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

// Animation variants for the button
const buttonVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  hover: { scale: 1.05, transition: { duration: 0.2 } },
  tap: { scale: 0.95 },
};

export function FeatureCards() {
  return (
    <section className="w-full px-4 py-12 md:py-16 lg:py-20 md:px-8 lg:px-16">
      <motion.div
        className="max-w-[1400px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 - Send Money */}
          <motion.div
            className="bg-gray-200 rounded-3xl p-8 flex flex-col justify-between min-h-[320px]"
            variants={cardVariants}
            whileHover="hover"
          >
            <div>
              <motion.div
                className="w-10 h-10 bg-[#c5ff3d] rounded-xl flex items-center justify-center mb-6"
                variants={iconVariants}
                whileHover="hover"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </motion.div>
              <motion.h3
                className="text-xl mb-2"
                variants={cardVariants}
              >
                Send money from here to anywhere
              </motion.h3>
            </div>
            <motion.div variants={imageVariants}>
              <ImageWithFallback
                src="/transfer.jpg"
                alt="Gopay app interface"
                className="w-full h-auto rounded-3xl"
              />
            </motion.div>
          </motion.div>

          {/* Card 2 - Cards */}
          <motion.div
            className="bg-gray-200 rounded-3xl p-8 flex flex-col justify-between min-h-[320px] relative overflow-hidden"
            variants={cardVariants}
            whileHover="hover"
          >
            <div>
              <motion.div
                className="w-10 h-10 bg-[#c5ff3d] rounded-xl flex items-center justify-center mb-6"
                variants={iconVariants}
                whileHover="hover"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </motion.div>
              <motion.h3
                className="text-xl mb-2"
                variants={cardVariants}
              >
                Mastercard and Visa cards
              </motion.h3>
              <motion.div variants={imageVariants}>
                <ImageWithFallback
                  src="/card.jpg"
                  alt="Gopay app interface"
                  className="w-full h-auto rounded-3xl"
                />
              </motion.div>
            </div>
            {/* Decorative card elements */}
            <motion.div
              className="absolute bottom-4 right-4 flex gap-2"
              variants={containerVariants}
            >
              <motion.div
                className="w-16 h-24 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg"
                variants={decorativeVariants}
              />
              <motion.div
                className="w-16 h-24 bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-lg"
                variants={decorativeVariants}
              />
            </motion.div>
          </motion.div>

          {/* Card 3 - Explore */}
          <motion.div
            className="bg-[#0d3b2b] text-white rounded-3xl p-8 flex flex-col justify-between min-h-[320px] md:col-span-2 lg:col-span-1"
            variants={cardVariants}
            whileHover="hover"
          >
            <motion.div variants={cardVariants}>
              <h3 className="text-xl mb-4">Explore our other product feature</h3>
            </motion.div>
            <motion.button
              className="bg-[#c5ff3d] text-black px-6 py-3 rounded-xl text-sm hover:bg-[#b5ef2d] transition-colors w-fit"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Explore Now
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}