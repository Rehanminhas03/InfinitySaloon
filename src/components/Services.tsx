"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Scissors,
  Sparkles,
  Heart,
  Palette,
  Crown,
  Flower2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Crown,
    title: "Bridal Makeup",
    description:
      "Transform into a stunning bride with our signature bridal packages. Expert makeup artists using premium products.",
    price: "Starting from PKR 25,000",
  },
  {
    icon: Scissors,
    title: "Hair Styling",
    description:
      "From trendy cuts to elegant updos, our skilled stylists create looks that turn heads.",
    price: "Starting from PKR 2,000",
  },
  {
    icon: Sparkles,
    title: "Nail Art",
    description:
      "Beautiful gel nails, manicures, and pedicures with intricate nail art designs.",
    price: "Starting from PKR 1,500",
  },
  {
    icon: Flower2,
    title: "Facials & Skin Care",
    description:
      "Rejuvenate your skin with our luxurious facials. Deep cleansing and anti-aging treatments.",
    price: "Starting from PKR 3,000",
  },
  {
    icon: Heart,
    title: "Spa & Massage",
    description:
      "Relax and unwind with our therapeutic massages and spa treatments.",
    price: "Starting from PKR 4,000",
  },
  {
    icon: Palette,
    title: "Party Makeup",
    description:
      "Look glamorous for any occasion with our party makeup services.",
    price: "Starting from PKR 8,000",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      className="relative py-32 bg-[#0a0a0a] overflow-hidden"
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-[#c9a96e]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-[#d4af37]/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-5 py-2 rounded-full border border-[#c9a96e]/30 text-[#c9a96e] text-sm font-medium tracking-wider uppercase mb-6"
          >
            Our Services
          </motion.span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Premium Beauty{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37]">
              Services
            </span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-[#c9a96e] to-[#d4af37] mx-auto mb-8" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Discover our comprehensive range of beauty services designed to make
            you look and feel absolutely stunning
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full p-8 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#c9a96e]/30 transition-all duration-500 overflow-hidden">
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#c9a96e]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#c9a96e]/20 to-[#d4af37]/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#c9a96e] group-hover:to-[#d4af37] transition-all duration-500">
                    <service.icon className="w-8 h-8 text-[#c9a96e] group-hover:text-[#0a0a0a] transition-colors duration-500" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-2xl font-bold text-white mb-4 group-hover:text-[#c9a96e] transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Price */}
                  <p className="text-[#c9a96e] text-sm font-medium mb-6">
                    {service.price}
                  </p>

                  {/* CTA */}
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 text-white text-sm font-medium group-hover:text-[#c9a96e] transition-colors"
                  >
                    Book Now
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                  <div className="absolute top-0 right-0 w-[1px] h-10 bg-gradient-to-b from-[#c9a96e]/50 to-transparent" />
                  <div className="absolute top-0 right-0 w-10 h-[1px] bg-gradient-to-l from-[#c9a96e]/50 to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-20"
        >
          <p className="text-gray-400 mb-6">
            Looking for something specific? We offer many more services!
          </p>
          <a
            href="tel:03325599944"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#c9a96e] text-[#c9a96e] font-semibold rounded-full hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-all duration-300"
          >
            Contact for Custom Packages
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
