// components/MoneyMoveFaster.tsx
"use client"; // Required for Framer Motion (client-side)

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

// Animation variants for stats
const statVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

// Animation variants for the card
const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, type: "spring", stiffness: 100, damping: 15 } },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
};

// Animation variants for card details (logo, card number, etc.)
const detailVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

// Animation variants for the green accent circle
const circleVariants: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, type: "spring", stiffness: 80, damping: 12 } },
  hover: { scale: 1.1, transition: { duration: 0.2 } },
};

export function MoneyMoveFaster() {
  return (
    <section className="w-full px-4 py-12 md:py-16 lg:py-20 md:px-8 lg:px-16">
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
            <motion.div variants={textVariants}>
              <motion.div className="flex items-center gap-2 mb-4" variants={textVariants}>
                <div className="w-8 h-8 border-2 border-black rounded-lg" />
                <h2 className="text-3xl md:text-4xl lg:text-5xl">Make Your</h2>
              </motion.div>
              <motion.h2 className="text-3xl md:text-4xl lg:text-5xl" variants={textVariants}>
                Money Move
              </motion.h2>
              <motion.h2 className="text-3xl md:text-4xl lg:text-5xl" variants={textVariants}>
                Faster
              </motion.h2>
            </motion.div>

            <motion.p className="text-gray-600 max-w-md" variants={textVariants}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
            </motion.p>

            {/* Stats */}
            <motion.div className="flex gap-12" variants={containerVariants}>
              <motion.div variants={statVariants}>
                <div className="text-3xl md:text-4xl mb-1">7.5m</div>
                <p className="text-sm text-gray-600">Total daily transactions</p>
              </motion.div>
              <motion.div variants={statVariants}>
                <div className="text-3xl md:text-4xl mb-1">+2%</div>
                <p className="text-sm text-gray-600">Growth rate</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Card visual */}
          <motion.div
            className="relative flex items-center justify-center lg:justify-end"
            variants={containerVariants}
          >
            <motion.div className="relative w-full max-w-[500px]" variants={cardVariants} whileHover="hover">
              {/* Card mockup */}
              <motion.div
                className="relative"
                variants={cardVariants}
              >
                <div className="w-full aspect-[1.586/1] bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-8 shadow-xl">
                  <motion.div
                    className="flex items-center justify-between mb-12"
                    variants={detailVariants}
                  >
                    <div className="w-12 h-12 bg-white rounded-xl" />
                    <span className="text-xs text-gray-600">Mastercard</span>
                  </motion.div>

                  <motion.div className="space-y-6" variants={containerVariants}>
                    <motion.div className="flex items-center gap-2" variants={detailVariants}>
                      <div className="w-12 h-12 bg-gray-300 rounded-full" />
                      <div className="text-4xl">go</div>
                    </motion.div>

                    <motion.div variants={detailVariants}>
                      <div className="text-xs text-gray-600 mb-1">Card Number</div>
                      <div className="text-lg tracking-wider">•••• •••• •••• 1234</div>
                    </motion.div>

                    <motion.div className="flex gap-8" variants={containerVariants}>
                      <motion.div variants={detailVariants}>
                        <div className="text-xs text-gray-600 mb-1">Exp Date</div>
                        <div>12/25</div>
                      </motion.div>
                      <motion.div variants={detailVariants}>
                        <div className="text-xs text-gray-600 mb-1">CVV</div>
                        <div>•••</div>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Green accent circle */}
                <motion.div
                  className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#c5ff3d] rounded-full"
                  variants={circleVariants}
                  whileHover="hover"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}