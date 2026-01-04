"use client";

import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  ArrowLeft,
  MessageCircle,
  Calendar,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const branches = [
  {
    name: "F-6 Super Market",
    address: "First Floor, Super Market, 6-C, Block F6c F-6, Islamabad",
    phone: "0332 55 99 944",
    featured: true,
  },
  {
    name: "F-11 Markaz",
    address: "F-11 Markaz, Islamabad",
    phone: "0331 54 14 702",
    featured: false,
  },
  {
    name: "G-11 Markaz",
    address: "G-11 Markaz, Islamabad",
    phone: "0336 55 28 053",
    featured: false,
  },
  {
    name: "Bahria Phase 7",
    address: "Bahria Town Phase 7, Rawalpindi",
    phone: "0337 14 14 837",
    featured: false,
  },
];

const services = [
  "Bridal Makeup",
  "Party Makeup",
  "Hair Styling",
  "Nail Art & Extensions",
  "Facials & Skin Care",
  "Spa & Massage",
  "Mani & Pedi",
  "Waxing",
];

export default function BookPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <header className="fixed w-full z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 text-gray-400 hover:text-[#c9a96e] transition-colors">
              <ArrowLeft size={20} />
              <span className="font-medium">Back to Home</span>
            </Link>
            <div className="text-white">
              <span className="font-serif text-2xl font-bold text-[#c9a96e]">Infinity</span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 block">Bridal Salon</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#c9a96e]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#d4af37]/5 rounded-full blur-[150px]" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#c9a96e]/30 text-[#c9a96e] text-sm font-medium tracking-wider uppercase mb-6"
            >
              <Calendar size={16} />
              Book Your Visit
            </motion.div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Ready for Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37]">
                Transformation?
              </span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Book your appointment at any of our 4 branches. Call us directly or reach out on Instagram for the fastest response.
            </p>
          </motion.div>

          {/* Quick Contact Options */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
          >
            {/* Call Now */}
            <a
              href="tel:03325599944"
              className="group p-8 rounded-2xl bg-gradient-to-br from-[#c9a96e]/10 to-[#d4af37]/5 border border-[#c9a96e]/30 hover:border-[#c9a96e] transition-all duration-500 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#c9a96e] to-[#d4af37] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Call Us Now</h3>
              <p className="text-gray-400 text-sm mb-4">Direct line to our main branch</p>
              <span className="text-[#c9a96e] font-semibold text-lg">0332 55 99 944</span>
            </a>

            {/* Instagram DM */}
            <a
              href="https://www.instagram.com/infinitybridalsalon/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#c9a96e]/30 transition-all duration-500 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Instagram className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">DM on Instagram</h3>
              <p className="text-gray-400 text-sm mb-4">Quick response on social media</p>
              <span className="text-[#c9a96e] font-semibold">@infinitybridalsalon</span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/923325599944"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#c9a96e]/30 transition-all duration-500 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-green-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">WhatsApp</h3>
              <p className="text-gray-400 text-sm mb-4">Message us directly</p>
              <span className="text-[#c9a96e] font-semibold">+92 332 5599944</span>
            </a>
          </motion.div>

          {/* Services List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-20"
          >
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Our Services</h2>
              <p className="text-gray-400">Select any service when you call</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {services.map((service) => (
                <span
                  key={service}
                  className="px-6 py-3 rounded-full bg-[#111111] border border-white/10 text-gray-300 text-sm font-medium hover:border-[#c9a96e]/30 hover:text-[#c9a96e] transition-all duration-300 cursor-default"
                >
                  {service}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Branch Locations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Choose Your Branch</h2>
              <p className="text-gray-400">All branches open 11:00 AM - 7:30 PM</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {branches.map((branch, index) => (
                <motion.div
                  key={branch.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className={`relative p-8 rounded-2xl ${
                    branch.featured
                      ? "bg-gradient-to-br from-[#c9a96e]/10 to-[#d4af37]/5 border border-[#c9a96e]/30"
                      : "bg-[#111111] border border-white/5"
                  }`}
                >
                  {branch.featured && (
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] text-xs font-semibold">
                      Main Branch
                    </span>
                  )}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#c9a96e]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[#c9a96e]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-white mb-1">{branch.name}</h3>
                      <p className="text-gray-400 text-sm">{branch.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Clock size={16} className="text-[#c9a96e]" />
                      11:00 AM - 7:30 PM
                    </div>
                  </div>
                  <a
                    href={`tel:${branch.phone.replace(/\s/g, "")}`}
                    className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-full bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] font-semibold hover:shadow-lg hover:shadow-[#c9a96e]/30 transition-all duration-300"
                  >
                    <Phone size={18} />
                    {branch.phone}
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-20 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#111111] border border-white/10">
              <Sparkles size={18} className="text-[#c9a96e]" />
              <span className="text-gray-400">
                Follow us on Instagram for latest updates:{" "}
                <a
                  href="https://www.instagram.com/infinitybridalsalon/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c9a96e] hover:underline"
                >
                  @infinitybridalsalon
                </a>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Infinity Salon. All rights reserved.
            </p>
            <Link href="/" className="text-[#c9a96e] hover:underline text-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
