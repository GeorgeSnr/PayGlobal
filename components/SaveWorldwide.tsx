// components/SaveWorldwide.tsx
"use client"; // Required for Framer Motion (client-side)

import { Check } from "lucide-react";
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

// Animation variants for the headline and description
const textVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Animation variants for feature list items
const featureVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

// Animation variants for the phone mockup
const phoneVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, type: "spring", stiffness: 100, damping: 15 } },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
};

// Animation variants for mockup content (logo, transaction items)
const contentVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function SaveWorldwide() {
  const features = [
    "No monthly fees for all cards",
    "Add recipients in bank details",
    "Verify your identity",
    "Pay local regular",
  ];

  return (
    <section className="w-full px-4 py-12 md:py-16 lg:py-20 md:px-8 lg:px-16 bg-[#0d3b2b] text-white">
      <motion.div
        className="max-w-[1400px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div className="space-y-8" variants={containerVariants}>
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl leading-tight"
              variants={textVariants}
            >
              Save When You Send Worldwide
            </motion.h2>
            <motion.p
              className="text-gray-300 max-w-md"
              variants={textVariants}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </motion.p>

            <motion.ul className="space-y-4" variants={containerVariants}>
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-3"
                  variants={featureVariants}
                >
                  <motion.div
                    className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0"
                    variants={featureVariants}
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                  <span>{feature}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right Content - Phone mockup */}
          <motion.div
            className="relative flex items-center justify-center lg:justify-end"
            variants={phoneVariants}
            whileHover="hover"
          >
            <div className="relative w-full max-w-[400px]">
              {/* Phone mockup placeholder */}
              <motion.div
                className="bg-white rounded-[3rem] p-4 shadow-2xl"
                variants={phoneVariants}
              >
                <div className="bg-gray-100 rounded-[2.5rem] aspect-[9/19] flex flex-col">
                  {/* Phone content */}
                  <motion.div
                    className="flex-1 p-6 space-y-4"
                    variants={containerVariants}
                  >
                    <motion.div
                      className="flex items-center justify-between"
                      variants={contentVariants}
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-[#c5ff3d] to-[#a5df1d] rounded-2xl flex items-center justify-center">
                        <span className="text-2xl">go</span>
                      </div>
                    </motion.div>

                    <motion.div
                      className="bg-white rounded-2xl p-4 space-y-3"
                      variants={contentVariants}
                    >
                      {[1, 2, 3].map((i) => (
                        <motion.div
                          key={i}
                          className="flex items-center justify-between py-2"
                          variants={contentVariants}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full" />
                            <div>
                              <div className="w-20 h-3 bg-gray-300 rounded mb-1" />
                              <div className="w-16 h-2 bg-gray-200 rounded" />
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="w-12 h-3 bg-gray-300 rounded" />
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}