"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Instagram, Clock } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Locations", href: "#locations" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-[#0a0a0a] border-b border-[#c9a96e]/20 py-3">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center text-sm">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-[#c9a96e]" />
              <span className="text-gray-400">Mon - Sun: 11:00 AM - 7:30 PM</span>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <a
              href="tel:03325599944"
              className="flex items-center gap-2 text-gray-400 hover:text-[#c9a96e] transition-colors duration-300"
            >
              <Phone size={14} />
              <span>0332 55 99 944</span>
            </a>
            <a
              href="https://www.instagram.com/infinitybridalsalon/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-[#c9a96e] transition-colors duration-300"
            >
              <Instagram size={14} />
              <span>@infinitybridalsalon</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg shadow-black/20 py-4"
            : "bg-transparent py-6"
        } ${isScrolled ? "top-0" : "lg:top-12 top-0"}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="#home" className="group">
              <div className="text-white">
                <h1 className="font-serif text-3xl font-bold tracking-tight">
                  <span className="text-[#c9a96e]">Infinity</span>
                </h1>
                <p className="text-[10px] tracking-[0.35em] uppercase text-gray-400">
                  Bridal Salon
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-sm font-medium tracking-wide text-gray-300 hover:text-[#c9a96e] transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#c9a96e] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] text-sm font-semibold tracking-wide rounded-full hover:shadow-lg hover:shadow-[#c9a96e]/30 transition-all duration-300 hover:scale-105"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-80 bg-[#0a0a0a] border-l border-[#c9a96e]/20 shadow-2xl"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-12">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#c9a96e]">Infinity</h2>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-gray-500">Bridal Salon</p>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                  >
                    <X size={24} />
                  </button>
                </div>

                <nav className="space-y-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-4 text-gray-300 font-medium border-b border-white/10 hover:text-[#c9a96e] hover:pl-2 transition-all duration-300"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>

                <div className="mt-10 space-y-4">
                  <Link
                    href="/book"
                    className="block w-full py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] text-center font-semibold rounded-full hover:shadow-lg hover:shadow-[#c9a96e]/30 transition-all"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Book Appointment
                  </Link>
                  <a
                    href="tel:03325599944"
                    className="flex items-center justify-center gap-2 py-4 border border-[#c9a96e] text-[#c9a96e] font-medium rounded-full hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-colors"
                  >
                    <Phone size={18} />
                    Call Now
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
