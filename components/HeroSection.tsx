// components/HeroSection.tsx
"use client"; // Required for Framer Motion (client-side)

import { Grid3X3, Play } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { AnimatedTooltipPreview } from "./customerpreview";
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

// Animation variants for navigation links
const navLinkVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  hover: { scale: 1.1, transition: { duration: 0.2 } },
};

// Animation variants for the headline
const headlineVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Animation variants for the reviews section
const reviewVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

// Animation variants for the image
const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
};

// Animation variants for the stats card and play button
const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, type: "spring", stiffness: 100, damping: 15 } },
  hover: { scale: 1.05, transition: { duration: 0.2 } },
};

export default function HeroSection() {
  return (
    <div className="w-full bg-gradient-to-b from-white to-gray-50">
      {/* Navigation */}
      <motion.nav
        className="w-full px-4 md:px-8 py-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.div className="text-2xl md:text-3xl" variants={navLinkVariants}>
            PayGlobal
          </motion.div>

          {/* Desktop Navigation Links */}
          <motion.div
            className="hidden lg:flex items-center gap-8"
            variants={containerVariants}
          >
            {["features", "credit", "debit", "app", "contact"].map((link) => (
              <motion.a
                key={link}
                href={`#${link}`}
                className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors"
                variants={navLinkVariants}
                whileHover="hover"
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </motion.a>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div variants={navLinkVariants}>
            <Button
              variant="outline"
              className="text-sm uppercase tracking-wider rounded-full px-6 border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
              asChild
            >
              <motion.a
                href="/open-account"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Open an Account
              </motion.a>
            </Button>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="w-full px-4 md:px-8 py-8 md:py-16">
        <motion.div
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Content */}
          <motion.div className="space-y-8" variants={containerVariants}>
            {/* Headline */}
            <motion.div className="space-y-4" variants={headlineVariants}>
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
                variants={headlineVariants}
              >
                Digital Banking Made For{" "}
                <span className="inline-block relative">
                  <span className="relative z-10">+</span>
                  <span className="absolute inset-0 bg-[#C4F34A] rounded-full -rotate-12 scale-150"></span>
                </span>{" "}
                Digital Users
              </motion.h1>

              <motion.p
                className="text-gray-600 max-w-md text-sm md:text-base"
                variants={headlineVariants}
              >
                Gopay is an all-in-one mobile banking app. Check full of all the tools,
                tips, and tricks you need to take control of your finances.
              </motion.p>
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={headlineVariants}>
              <Button
                variant="outline"
                className="text-sm uppercase tracking-wider rounded-full px-6 border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
                asChild
              >
                <motion.a
                  href="/open-account"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Open an Account
                </motion.a>
              </Button>
            </motion.div>

            {/* Reviews Section */}
            <motion.div
              className="flex items-center gap-4"
              variants={containerVariants}
            >
              {/* Avatar Group */}
              <motion.div variants={reviewVariants}>
                <AnimatedTooltipPreview />
              </motion.div>
              {/* Badge */}
              <motion.div
                className="flex items-center gap-3 w-full"
                variants={reviewVariants}
              >
                <div className="bg-white border-2 border-gray-200 rounded-full px-4 py-2">
                  <p className="text-lg">5k+</p>
                </div>
                <div>
                  <p className="text-sm">Over 5,000+ Reviews</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Cards Image */}
          <motion.div className="relative" variants={containerVariants}>
            {/* Main Card Image */}
            <motion.div className="relative z-10" variants={imageVariants}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVkaXQlMjBjYXJkJTIwZGViaXQlMjBjYXJkJTIwbW9ja3VwfGVufDF8fHx8MTc2MDcxMDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Gopay debit cards"
                className="w-full h-auto"
              />
            </motion.div>

            {/* Stats Card */}
            <motion.div
              className="absolute top-8 right-0 lg:right-8 bg-white rounded-3xl p-6 shadow-lg z-20 w-48"
              variants={cardVariants}
              whileHover="hover"
            >
              <motion.div
                className="flex items-center gap-3 mb-4"
                variants={cardVariants}
              >
                <motion.div
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center"
                  variants={cardVariants}
                >
                  <Grid3X3 className="w-5 h-5" />
                </motion.div>
              </motion.div>
              <motion.p
                className="text-xs text-gray-500 mb-1 uppercase tracking-wider"
                variants={cardVariants}
              >
                Splits Numbers
              </motion.p>
              <motion.div className="space-y-3" variants={containerVariants}>
                <motion.div variants={cardVariants}>
                  <p className="text-2xl">7.5M</p>
                  <p className="text-xs text-gray-500">Total daily transactions</p>
                </motion.div>
                <motion.div variants={cardVariants}>
                  <p className="text-2xl">2.4%</p>
                  <p className="text-xs text-gray-500">Total daily transactions</p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Play Button */}
            <motion.div
              className="absolute bottom-12 right-8 lg:right-16 bg-gray-200 hover:bg-gray-300 transition-colors rounded-full w-16 h-16 flex items-center justify-center cursor-pointer z-20 shadow-lg"
              variants={cardVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="bg-[#0A3D2C] rounded-full w-10 h-10 flex items-center justify-center"
                variants={cardVariants}
              >
                <Play className="w-5 h-5 text-white fill-white ml-1" />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}