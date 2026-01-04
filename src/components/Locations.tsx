"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Navigation, ExternalLink } from "lucide-react";

const locations = [
  {
    name: "F-6 Super Market",
    address: "First Floor, Super Market, 6-C, Block F6c F-6, Islamabad, 44000",
    phone: "0332 55 99 944",
    timing: "11:00 AM - 7:30 PM",
    mapLink: "https://www.google.com/maps/place/Infinity+Salon/@33.7300996,73.0768921,17z",
    featured: true,
  },
  {
    name: "F-11 Markaz",
    address: "F-11 Markaz, Islamabad",
    phone: "0331 54 14 702",
    timing: "11:00 AM - 7:30 PM",
    mapLink: "https://www.google.com/maps/search/Infinity+Salon+F11+Islamabad",
    featured: false,
  },
  {
    name: "G-11 Markaz",
    address: "G-11 Markaz, Islamabad",
    phone: "0336 55 28 053",
    timing: "11:00 AM - 7:30 PM",
    mapLink: "https://www.google.com/maps/search/Infinity+Salon+G11+Islamabad",
    featured: false,
  },
  {
    name: "Bahria Phase 7",
    address: "Bahria Town Phase 7, Rawalpindi",
    phone: "0337 14 14 837",
    timing: "11:00 AM - 7:30 PM",
    mapLink: "https://www.google.com/maps/search/Infinity+Salon+Bahria+Phase+7",
    featured: false,
  },
];

export default function Locations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="locations"
      className="relative py-32 bg-[#0a0a0a] overflow-hidden"
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[#c9a96e]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-[#d4af37]/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-5 py-2 rounded-full border border-[#c9a96e]/30 text-[#c9a96e] text-sm font-medium tracking-wider uppercase mb-6"
          >
            Our Locations
          </motion.span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Find Us{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37]">
              Near You
            </span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-[#c9a96e] to-[#d4af37] mx-auto mb-8" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Visit any of our 4 conveniently located branches across Islamabad for
            premium beauty services
          </p>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden ${
                location.featured
                  ? "md:col-span-2 bg-gradient-to-br from-[#c9a96e]/10 to-[#d4af37]/5 border border-[#c9a96e]/30"
                  : "bg-[#111111] border border-white/5 hover:border-[#c9a96e]/30"
              } transition-all duration-500`}
            >
              {location.featured && (
                <div className="absolute top-6 right-6">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] text-sm font-semibold">
                    <MapPin size={14} />
                    Main Branch
                  </span>
                </div>
              )}

              <div className="p-8 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#c9a96e] to-[#d4af37] flex items-center justify-center">
                        <MapPin className="w-7 h-7 text-[#0a0a0a]" />
                      </div>
                      <h3 className="font-serif text-2xl lg:text-3xl font-bold text-white">
                        {location.name}
                      </h3>
                    </div>

                    <div className="space-y-4">
                      <p className="flex items-start gap-4 text-gray-400">
                        <Navigation className="w-5 h-5 mt-1 flex-shrink-0 text-[#c9a96e]" />
                        <span className="leading-relaxed">{location.address}</span>
                      </p>
                      <p className="flex items-center gap-4 text-gray-400">
                        <Clock className="w-5 h-5 flex-shrink-0 text-[#c9a96e]" />
                        <span>{location.timing}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={`tel:${location.phone.replace(/\s/g, "")}`}
                      className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] font-semibold hover:shadow-lg hover:shadow-[#c9a96e]/30 transition-all duration-300 hover:scale-105"
                    >
                      <Phone className="w-5 h-5" />
                      {location.phone}
                    </a>
                    <a
                      href={location.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-[#c9a96e] text-[#c9a96e] font-semibold hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-all duration-300"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Directions
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map Embed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 rounded-2xl overflow-hidden border border-white/10"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.5989!2d73.0768921!3d33.7300996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfb5bc402af3%3A0x68bea81d975b6d82!2sInfinity%20Salon!5e0!3m2!1sen!2s!4v1704000000000!5m2!1sen!2s"
            width="100%"
            height="400"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Infinity Salon Location"
            className="w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
