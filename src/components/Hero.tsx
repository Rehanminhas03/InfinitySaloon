"use client";

import { motion } from "framer-motion";
import { Star, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background Image with Zoom Animation */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/50" />
      </div>

      {/* Animated Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#c9a96e] rounded-full"
            style={{
              left: `${15 + i * 10}%`,
              top: `${20 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Pulsing Gold Glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.03, 0.08, 0.03],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#c9a96e] rounded-full blur-[150px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.03, 0.1, 0.03],
        }}
        transition={{ duration: 8, repeat: Infinity, delay: 1, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#d4af37] rounded-full blur-[120px]"
      />

      {/* Animated Decorative Lines */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 80, opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.5 }}
        className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent to-[#c9a96e]/50 hidden lg:block"
      />
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 80, opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.5 }}
        className="absolute right-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-l from-transparent to-[#c9a96e]/50 hidden lg:block"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Rating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-[#c9a96e]/30 backdrop-blur-sm mb-8"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 200 }}
                  >
                    <Star size={14} className="text-[#d4af37] fill-[#d4af37]" />
                  </motion.div>
                ))}
              </div>
              <span className="text-gray-300 text-sm font-medium">
                4.7 Rating • 358+ Reviews
              </span>
            </motion.div>

            {/* Main Heading with Stagger Animation */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
              >
                Where Beauty
                <br />
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] via-[#d4af37] to-[#c9a96e]"
                >
                  Meets Perfection
                </motion.span>
              </motion.h1>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              Experience luxury beauty services at Islamabad&apos;s premier bridal salon.
              Expert stylists, premium products, and unforgettable transformations.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/book"
                  className="group relative flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] font-semibold rounded-full overflow-hidden shadow-lg shadow-[#c9a96e]/20"
                >
                  <span className="relative z-10">Book Appointment</span>
                  <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#e5c76b]"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </Link>
              </motion.div>
              <motion.a
                href="tel:03325599944"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(201, 169, 110, 0.1)" }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 px-8 py-4 border border-[#c9a96e]/50 text-[#c9a96e] font-semibold rounded-full transition-all duration-300"
              >
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Phone size={18} />
                </motion.div>
                0332 55 99 944
              </motion.a>
            </motion.div>
          </div>

          {/* Right Side - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:grid grid-cols-2 gap-6"
          >
            {[
              { number: "10+", label: "Years of Excellence", delay: 0 },
              { number: "28.6K", label: "Instagram Followers", delay: 0.15 },
              { number: "4", label: "Branches in Islamabad", delay: 0.3 },
              { number: "358+", label: "5-Star Reviews", delay: 0.45 },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 + stat.delay, type: "spring", stiffness: 80 }}
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(201, 169, 110, 0.5)",
                  backgroundColor: "rgba(201, 169, 110, 0.05)"
                }}
                className="group p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 cursor-default"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + stat.delay, type: "spring", stiffness: 150 }}
                  className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37] mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="lg:hidden grid grid-cols-2 gap-4 mt-16"
        >
          {[
            { number: "10+", label: "Years" },
            { number: "28.6K", label: "Followers" },
            { number: "4", label: "Branches" },
            { number: "358+", label: "Reviews" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
              className="text-center p-6 rounded-xl bg-white/5 border border-white/10"
            >
              <div className="text-2xl font-bold text-[#c9a96e] mb-1">{stat.number}</div>
              <div className="text-gray-400 text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Mouse Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#services"
          whileHover={{ scale: 1.1 }}
          className="block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-[#c9a96e]/40 flex justify-center pt-2 hover:border-[#c9a96e] transition-colors duration-300"
          >
            <motion.div
              animate={{
                y: [0, 12, 0],
                opacity: [1, 0.2, 1],
                scaleY: [1, 1.5, 1]
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 bg-[#c9a96e] rounded-full"
            />
          </motion.div>
        </motion.a>
      </motion.div>
    </section>
  );
}
