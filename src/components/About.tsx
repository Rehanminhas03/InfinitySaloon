"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Clock, Heart, Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const highlights = [
  { icon: Award, number: "10+", label: "Years Experience" },
  { icon: Users, number: "28.6K", label: "Instagram Followers" },
  { icon: Clock, number: "7 Days", label: "A Week Open" },
  { icon: Heart, number: "4.7", label: "Google Rating" },
];

const features = [
  "Premium quality products from top brands",
  "Hygienic and sanitized equipment",
  "Personalized consultation for every client",
  "Latest trends and techniques",
  "Comfortable and relaxing environment",
  "Competitive pricing with quality service",
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="relative py-32 bg-[#111111] overflow-hidden"
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#c9a96e]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#d4af37]/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side - Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80"
                alt="Infinity Salon Interior"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

              {/* Overlay Text */}
              <div className="absolute bottom-8 left-8 right-8">
                <span className="inline-block px-4 py-2 rounded-full bg-[#c9a96e] text-[#0a0a0a] text-sm font-semibold mb-4">
                  Since 2014
                </span>
                <p className="text-white text-2xl font-serif font-bold">
                  Creating Beauty Stories
                </p>
              </div>

              {/* Border Decoration */}
              <div className="absolute -inset-4 border border-[#c9a96e]/20 rounded-3xl -z-10" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 lg:-right-12 bg-[#0a0a0a] border border-[#c9a96e]/30 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#c9a96e] to-[#d4af37] flex items-center justify-center">
                  <Award className="w-7 h-7 text-[#0a0a0a]" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#c9a96e]">4.7</div>
                  <div className="text-gray-400 text-sm">Google Rating</div>
                </div>
              </div>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#d4af37] text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-500 text-sm mt-2">358+ Reviews</p>
            </motion.div>

            {/* Small Floating Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -top-8 -left-8 lg:-left-12 w-40 h-40 lg:w-48 lg:h-48 rounded-2xl overflow-hidden border-4 border-[#0a0a0a] shadow-2xl hidden md:block"
            >
              <img
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80"
                alt="Makeup Service"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block px-5 py-2 rounded-full border border-[#c9a96e]/30 text-[#c9a96e] text-sm font-medium tracking-wider uppercase mb-6"
            >
              About Us
            </motion.span>

            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
              Your Destination for
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37]">
                Luxury Beauty
              </span>
            </h2>

            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Welcome to <span className="text-white font-semibold">Infinity Salon</span> - Islamabad&apos;s premier
              destination for bridal makeup, hair styling, nail art, and spa
              services. With over a decade of experience, we&apos;ve transformed
              thousands of clients into their most beautiful selves.
            </p>

            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Led by the talented <span className="text-white font-semibold">Sonia</span>, our team of expert stylists
              and makeup artists brings creativity, precision, and passion to every
              service.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-[#c9a96e]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#c9a96e]" />
                  </div>
                  <span className="text-gray-300 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Link
              href="/book"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] font-semibold rounded-full hover:shadow-lg hover:shadow-[#c9a96e]/30 transition-all duration-300 hover:scale-105"
            >
              Book Your Visit
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-24"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center p-8 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:border-[#c9a96e]/30 transition-all duration-500 group"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-[#c9a96e]/10 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#c9a96e] group-hover:to-[#d4af37] transition-all duration-500">
                <item.icon className="w-7 h-7 text-[#c9a96e] group-hover:text-[#0a0a0a] transition-colors duration-500" />
              </div>
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37] mb-2">
                {item.number}
              </div>
              <div className="text-gray-400 text-sm">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
