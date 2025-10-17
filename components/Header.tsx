import { Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full px-4 py-6 md:px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <span className="text-2xl md:text-3xl tracking-tight">gopay</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          <a href="#features" className="text-sm tracking-wider hover:opacity-70 transition-opacity">
            FEATURES
          </a>
          <a href="#credit" className="text-sm tracking-wider hover:opacity-70 transition-opacity">
            CREDIT
          </a>
          <a href="#debit" className="text-sm tracking-wider hover:opacity-70 transition-opacity">
            DEBIT
          </a>
          <a href="#app" className="text-sm tracking-wider hover:opacity-70 transition-opacity">
            APP
          </a>
          <a href="#contact" className="text-sm tracking-wider hover:opacity-70 transition-opacity">
            CONTACT
          </a>
        </nav>

        {/* CTA Button - Desktop */}
        <button className="hidden md:block px-6 py-3 border-2 border-black rounded-xl text-sm tracking-wider hover:bg-black hover:text-white transition-colors">
          OPEN AN ACCOUNT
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
          <a href="#features" className="text-sm tracking-wider py-2">
            FEATURES
          </a>
          <a href="#credit" className="text-sm tracking-wider py-2">
            CREDIT
          </a>
          <a href="#debit" className="text-sm tracking-wider py-2">
            DEBIT
          </a>
          <a href="#app" className="text-sm tracking-wider py-2">
            APP
          </a>
          <a href="#contact" className="text-sm tracking-wider py-2">
            CONTACT
          </a>
          <button className="px-6 py-3 border-2 border-black rounded-xl text-sm tracking-wider mt-2">
            OPEN AN ACCOUNT
          </button>
        </nav>
      )}
    </header>
  );
}
