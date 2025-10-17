"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

export function GopayHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full px-4 py-6 md:px-8 lg:px-16 border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#c5ff3d] rounded-lg flex items-center justify-center">
            <span className="text-black">go</span>
          </div>
          <span className="text-xl md:text-2xl">gopay</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          <a href="#features" className="text-sm hover:opacity-70 transition-opacity">
            Features
          </a>
          <a href="#credit" className="text-sm hover:opacity-70 transition-opacity">
            Credit
          </a>
          <a href="#debit" className="text-sm hover:opacity-70 transition-opacity">
            Debit
          </a>
          <a href="#app" className="text-sm hover:opacity-70 transition-opacity">
            App
          </a>
          <a href="#contact" className="text-sm hover:opacity-70 transition-opacity">
            Contact
          </a>
        </nav>

        {/* CTA Button - Desktop */}
        <button className="hidden md:block px-6 py-3 bg-black text-white rounded-xl text-sm hover:bg-gray-800 transition-colors">
          Open an Account
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 flex flex-col gap-4 px-4">
          <a href="#features" className="text-sm py-2">Features</a>
          <a href="#credit" className="text-sm py-2">Credit</a>
          <a href="#debit" className="text-sm py-2">Debit</a>
          <a href="#app" className="text-sm py-2">App</a>
          <a href="#contact" className="text-sm py-2">Contact</a>
          <button className="px-6 py-3 bg-black text-white rounded-xl text-sm mt-2">
            Open an Account
          </button>
        </nav>
      )}
    </header>
  );
}
