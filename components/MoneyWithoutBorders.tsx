// components/MoneyWithoutBorders.tsx
"use client"; // Required for Framer Motion (client-side)

import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { motion, Variants } from "framer-motion";

// Animation variants for the container
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};

// Animation variants for the headline
const headlineVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Animation variants for the button
const buttonVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  hover: { scale: 1.05, transition: { duration: 0.2 } },
  tap: { scale: 0.95 },
};

// Animation variants for the image
const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
};

export function MoneyWithoutBorders() {
  return (
    <section className="w-full px-4 py-12 md:py-16 lg:py-20 md:px-8 lg:px-16 bg-gray-50">
      <motion.div
        className="max-w-[1400px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div
          className="mb-10 flex justify-between"
          variants={containerVariants}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl max-w-md"
            variants={headlineVariants}
          >
            Move Money Without Borders
          </motion.h2>
          <motion.div variants={buttonVariants}>
            <Button
              className="bg-[#0A3D2C] hover:bg-[#0A3D2C]/90 text-white px-8 py-6 rounded-full text-sm uppercase tracking-wider"
              asChild
            >
              <motion.a
                href="/open-account"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Send Money Now
              </motion.a>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div className="relative" variants={imageVariants}>
          <ImageWithFallback
            src="/express.png"
            alt="Gopay app interface"
            className="w-full h-auto rounded-3xl"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}