// components/Testimonials.tsx
"use client"; // Required for Framer Motion (client-side)

import { Star } from "lucide-react";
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

// Animation variants for the header and rating
const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Animation variants for the stars
const starVariants: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, type: "spring", stiffness: 100, damping: 10 } },
  hover: { scale: 1.2, transition: { duration: 0.2 } },
};

// Animation variants for testimonial cards
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
};

// Animation variants for company logos
const logoVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 0.4, x: 0, transition: { duration: 0.5 } }, // Maintain opacity-40
  hover: { opacity: 1, scale: 1.05, transition: { duration: 0.2 } }, // Remove grayscale on hover
};

export function Testimonials() {
  const testimonials = [
    {
      quote: "It feels like I'm on a vacation while I'm still working at Gopay. It is the one fund based on cloud so that's why I never need to work at any specific place ever. It is so easy to monitor the fund that happens in the one.",
      author: "Nevin Wright",
    },
    {
      quote: "Dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id.",
      author: "Lucy Wright",
    },
  ];

  const companies = [
    { name: "coinbase" },
    { name: "spotify" },
    { name: "slack" },
    { name: "stripe" },
    { name: "DigiCo" },
    { name: "lever" },
  ];

  return (
    <section className="w-full px-4 py-12 md:py-16 lg:py-20 md:px-8 lg:px-16 bg-gray-50">
      <motion.div
        className="max-w-[1400px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6"
          variants={containerVariants}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl max-w-md"
            variants={headerVariants}
          >
            Trusted By Over Our 450K Accounts
          </motion.h2>

          <motion.div
            className="flex items-center gap-3"
            variants={containerVariants}
          >
            <motion.div
              className="text-4xl md:text-5xl"
              variants={headerVariants}
            >
              4.8
            </motion.div>
            <motion.div className="flex gap-1" variants={containerVariants}>
              {[...Array(5)].map((_, i) => (
                <motion.div key={i} variants={starVariants} whileHover="hover">
                  <Star className="w-5 h-5 fill-black" />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          variants={containerVariants}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl p-8"
              variants={cardVariants}
              whileHover="hover"
            >
              <motion.div
                className="text-3xl mb-4"
                variants={cardVariants}
              >
                "
              </motion.div>
              <motion.p
                className="text-gray-600 mb-6 text-sm leading-relaxed"
                variants={cardVariants}
              >
                {testimonial.quote}
              </motion.p>
              <motion.p
                className="text-sm"
                variants={cardVariants}
              >
                — {testimonial.author}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>

        {/* Company Logos */}
        <motion.div
          className="flex flex-wrap items-center justify-center md:justify-between gap-8"
          variants={containerVariants}
        >
          {companies.map((company, index) => (
            <motion.div
              key={index}
              className="text-xl grayscale"
              variants={logoVariants}
              whileHover="hover"
            >
              {company.name}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}