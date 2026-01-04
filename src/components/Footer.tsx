"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  ArrowUp,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About Us", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Locations", href: "#locations" },
];

const services = [
  "Bridal Makeup",
  "Hair Styling",
  "Nail Art",
  "Facials",
  "Spa & Massage",
  "Party Makeup",
];

const branches = [
  { name: "F-6 Super Market", phone: "0332 55 99 944" },
  { name: "F-11 Markaz", phone: "0331 54 14 702" },
  { name: "G-11 Markaz", phone: "0336 55 28 053" },
  { name: "Bahria Phase 7", phone: "0337 14 14 837" },
];

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-[#0a0a0a]" ref={ref}>
      {/* CTA Section */}
      <div className="relative py-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#c9a96e]/10 via-[#d4af37]/5 to-[#c9a96e]/10" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/50 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a96e]/5 rounded-full blur-[150px]" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block px-5 py-2 rounded-full border border-[#c9a96e]/30 text-[#c9a96e] text-sm font-medium tracking-wider uppercase mb-6"
            >
              Book Your Appointment
            </motion.span>

            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready for Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37]">
                Transformation?
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Book your appointment today and experience the luxury of Infinity Salon.
              Our expert team is ready to make you look and feel beautiful.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/book"
                className="flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] rounded-full font-semibold hover:shadow-lg hover:shadow-[#c9a96e]/30 transition-all duration-300 hover:scale-105"
              >
                Book Now
                <ArrowRight size={20} />
              </Link>
              <a
                href="https://www.instagram.com/infinitybridalsalon/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-10 py-5 border border-[#c9a96e] text-[#c9a96e] rounded-full font-semibold hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-all duration-300"
              >
                <Instagram size={20} />
                DM on Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="mb-6">
                <div className="font-serif text-3xl font-bold">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37]">
                    Infinity
                  </span>
                </div>
                <div className="text-xs tracking-[0.3em] uppercase text-gray-500 mt-1">
                  Bridal Salon
                </div>
              </div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Islamabad&apos;s premier destination for bridal makeup, hair styling,
                and beauty services. Where beauty meets perfection.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/infinitybridalsalon/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center hover:scale-110 transition-transform duration-300"
                >
                  <Instagram size={20} className="text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center hover:scale-110 transition-transform duration-300"
                >
                  <Facebook size={20} className="text-white" />
                </a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-white font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#c9a96e] transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]/50 group-hover:bg-[#c9a96e] transition-colors" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-white font-semibold text-lg mb-6">Our Services</h4>
              <ul className="space-y-4">
                {services.map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      className="text-gray-400 hover:text-[#c9a96e] transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]/50 group-hover:bg-[#c9a96e] transition-colors" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="text-white font-semibold text-lg mb-6">Contact Us</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#c9a96e]/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Working Hours</p>
                    <p className="text-gray-400 text-sm">11:00 AM - 7:30 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#c9a96e]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Main Branch</p>
                    <p className="text-gray-400 text-sm">F-6 Super Market, Islamabad</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-white font-medium mb-4">All Branches:</p>
                  <div className="space-y-3">
                    {branches.map((branch) => (
                      <a
                        key={branch.name}
                        href={`tel:${branch.phone.replace(/\s/g, "")}`}
                        className="flex items-center gap-3 text-gray-400 hover:text-[#c9a96e] transition-colors text-sm"
                      >
                        <Phone size={14} className="text-[#c9a96e]" />
                        <span className="font-medium">{branch.name}:</span> {branch.phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Infinity Salon. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Made with <span className="text-[#c9a96e]">♥</span> in Islamabad
            </p>
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] hover:shadow-lg hover:shadow-[#c9a96e]/30 transition-all duration-300 hover:scale-110"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
