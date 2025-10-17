// components/DownloadApp.tsx
"use client"; // Required for Framer Motion (client-side)

import Image from "next/image";
import { Apple, Play, ChevronRight } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { Accordion } from "./Accordion";
import { Footer } from "./Footer";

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

// Animation variants for text (headline, description, CTA)
const textVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Animation variants for QR code
const qrVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, type: "spring", stiffness: 100, damping: 15 } },
  hover: { scale: 1.05, transition: { duration: 0.2 } },
};

// Animation variants for buttons
const buttonVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  hover: { scale: 1.05, transition: { duration: 0.2 } },
  tap: { scale: 0.95 },
};

// Animation variants for phone mockups
const phoneVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, type: "spring", stiffness: 100, damping: 15 } },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
};

// Animation variants for secondary phone
const secondaryPhoneVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 0.6, x: 0, transition: { duration: 0.5 } }, // Maintain opacity-60
};

// Animation variants for phone content (logo, menu items)
const contentVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function DownloadApp() {
  return (
    <>
      <section
        id="app"
        className="w-full px-4 py-12 md:py-16 lg:py-20 md:px-8 lg:px-16 bg-[#0d3b2b] text-white"
      >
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
                Download Our
                <br />
                PayGlobal App
              </motion.h2>

              <motion.p
                className="text-gray-300 max-w-md"
                variants={textVariants}
              >
                Experience seamless digital banking with PayGlobal. Send money worldwide, manage no-fee cards, and track transactions—all from your phone.
              </motion.p>

              {/* QR Code */}
              <motion.div
                className="inline-block bg-white p-6 rounded-2xl"
                variants={qrVariants}
                whileHover="hover"
              >
                <Image
                  src="/qr_code.jpg"
                  alt="Download PayGlobal App"
                  width={128}
                  height={128}
                  className="rounded-lg"
                  onError={() => console.log("QR code image failed to load")} // Debug image loading
                />
              </motion.div>

              {/* Download Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                variants={containerVariants}
              >
                <motion.a
                  href="https://www.apple.com/app-store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Apple className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-sm">App Store</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Play className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-xs">GET IT ON</div>
                    <div className="text-sm">Google Play</div>
                  </div>
                </motion.a>
              </motion.div>

              {/* CTA Link */}
              <motion.div variants={textVariants}>
                <a
                  href="/open-account"
                  className="inline-flex items-center gap-2 text-[#c5ff3d] hover:text-[#b5ef2d] transition-colors"
                >
                  Create an account to get started <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
            </motion.div>

            {/* Right Content - Phone mockups */}
            <motion.div
              className="relative flex items-center justify-center lg:justify-end"
              variants={containerVariants}
            >
              <div className="relative w-full max-w-[500px]">
                {/* Main phone */}
                <motion.div
                  className="relative z-10 bg-white rounded-[3rem] p-4 shadow-2xl max-w-[300px] mx-auto"
                  variants={phoneVariants}
                  whileHover="hover"
                >
                  <div className="bg-gray-100 rounded-[2.5rem] aspect-[9/19] overflow-hidden">
                    <motion.div
                      className="bg-[#c5ff3d] p-6 text-black"
                      variants={contentVariants}
                    >
                      <div className="text-4xl mb-2">PayGlobal</div>
                      <div className="text-sm">Digital Banking</div>
                    </motion.div>
                    <motion.div
                      className="p-6 space-y-4 bg-white"
                      variants={containerVariants}
                    >
                      <motion.div
                        className="grid grid-cols-2 gap-3"
                        variants={containerVariants}
                      >
                        {['Send', 'Request', 'Cards', 'More'].map((item) => (
                          <motion.div
                            key={item}
                            className="bg-gray-100 rounded-2xl p-4 text-center"
                            variants={contentVariants}
                            whileHover={{ scale: 1.05 }}
                          >
                            <div className="w-8 h-8 bg-gray-300 rounded-lg mx-auto mb-2" />
                            <div className="text-xs">{item}</div>
                          </motion.div>
                        ))}
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Secondary phone (partially visible) */}
                <motion.div
                  className="absolute -right-8 top-12 bg-white rounded-[3rem] p-4 shadow-xl w-64 opacity-60 hidden md:block"
                  variants={secondaryPhoneVariants}
                >
                  <div className="bg-gray-100 rounded-[2.5rem] aspect-[9/19]" />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Accordion Section */}
          <motion.div
            className="mt-16 max-w-[800px] mx-auto"
            variants={containerVariants}
          >
            <motion.h3
              className="text-2xl md:text-3xl font-semibold mb-8 text-center"
              variants={textVariants}
            >
              Why Choose the PayGlobal App?
            </motion.h3>
            <Accordion />
          </motion.div>
        </motion.div>
      </section>

      {/* Footer Section */}
      <Footer />
    </>
  );
}