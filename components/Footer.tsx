// components/Footer.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const footerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function Footer() {
  return (
    <motion.footer
      className="w-full px-4 py-12 md:px-8 lg:px-16 bg-[#0d3b2b] text-white border-t border-gray-300/30"
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <motion.div variants={footerVariants}>
          <h3 className="text-2xl font-bold text-[#c5ff3d]">PayGlobal</h3>
          <p className="mt-2 text-gray-300 text-sm">
            Seamless digital banking for a global world.
          </p>
        </motion.div>

        {/* Social Media Links */}
        <motion.div className="flex flex-col gap-4" variants={footerVariants}>
          <h4 className="text-lg font-semibold">Follow Us</h4>
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#c5ff3d] transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#c5ff3d] transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#c5ff3d] transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#c5ff3d] transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Legal Links */}
        <motion.div className="flex flex-col gap-4" variants={footerVariants}>
          <h4 className="text-lg font-semibold">Legal</h4>
          <a
            href="/privacy-policy"
            className="text-gray-300 hover:text-[#c5ff3d] transition-colors text-sm"
          >
            Privacy & Policy
          </a>
          <a
            href="/terms"
            className="text-gray-300 hover:text-[#c5ff3d] transition-colors text-sm"
          >
            Terms of Service
          </a>
        </motion.div>
      </div>

      {/* Copyright */}
      <motion.div
        className="mt-8 text-center text-gray-400 text-sm"
        variants={footerVariants}
      >
        &copy; {new Date().getFullYear()} PayGlobal. All rights reserved.
      </motion.div>
    </motion.footer>
  );
}