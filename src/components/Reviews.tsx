"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const reviews = [
  {
    name: "Shifa Safdar",
    role: "Local Guide",
    rating: 5,
    text: "I tried infinity's mani pedi months ago and since then I have not went to any other place for that. Moreover, I recently took their massage and hairstyling services and I can say this without a doubt that it was my best experience. The staff is so polite and makes sure you're satisfied!",
    service: "Mani Pedi & Massage",
  },
  {
    name: "Anooshay Abid",
    role: "Verified Customer",
    rating: 5,
    text: "Been going here for years and I love their service! Everyone is so professional and nice! Also their nail and hair styles services are really good!",
    service: "Nail & Hair",
  },
  {
    name: "Shehreen Muneeb",
    role: "Verified Customer",
    rating: 5,
    text: "My gel nails were done by Mishel on my own natural nails. And like always she has done a phenomenal job. The staff at Infinity is always super accommodating and always gives the best advice with nail art too. Highly recommended!",
    service: "Gel Nails",
  },
  {
    name: "Gul-e-Rana Hameed",
    role: "Local Guide",
    rating: 5,
    text: "I'm currently visiting Pakistan from the UK and was really in need of a break and some relaxation. My cousin took me to Infinity Salon in Islamabad, and it turned out to be just what I needed. I had a facial with Sana, which was absolutely amazing!",
    service: "Facial",
  },
  {
    name: "Neelofer Khan",
    role: "Verified Customer",
    rating: 5,
    text: "Beautiful services. Amazing customer care, immaculate salon, happy and surprised to see such talent in Islamabad for the first time. I am very particular about my nails as I live in USA and Vietnamese are known for their work in nails, I must say infinity beats that!",
    service: "Nail Art",
  },
  {
    name: "Saba Mujahid",
    role: "Verified Customer",
    rating: 5,
    text: "Infinity F6 is my absolute go-to salon in Islamabad! The staff are incredibly professional, skilled, and always make you feel welcome. The salon itself is spotless, beautifully maintained, and offers such a calm, relaxing ambiance.",
    service: "Multiple Services",
  },
];

const stats = [
  { label: "Total Reviews", value: "358+" },
  { label: "Average Rating", value: "4.7" },
  { label: "5-Star Reviews", value: "85%" },
  { label: "Would Recommend", value: "98%" },
];

export default function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const reviewsPerPage = 3;

  const nextReviews = () => {
    setCurrentIndex((prev) =>
      prev + reviewsPerPage >= reviews.length ? 0 : prev + reviewsPerPage
    );
  };

  const prevReviews = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, reviews.length - reviewsPerPage) : prev - reviewsPerPage
    );
  };

  return (
    <section
      id="reviews"
      className="relative py-32 bg-[#111111] overflow-hidden"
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
            Testimonials
          </motion.span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37]">
              Clients Say
            </span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-[#c9a96e] to-[#d4af37] mx-auto mb-8" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Real reviews from our valued clients. Join thousands of satisfied customers
            who have experienced the Infinity difference.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="text-center p-6 rounded-xl bg-[#0a0a0a] border border-white/5"
            >
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37] mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Reviews Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(currentIndex, currentIndex + reviewsPerPage).map((review, index) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:border-[#c9a96e]/30 transition-all duration-500"
              >
                {/* Quote & Stars */}
                <div className="flex justify-between items-start mb-6">
                  <Quote className="w-10 h-10 text-[#c9a96e]/30" />
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${
                          i < review.rating
                            ? "text-[#d4af37] fill-[#d4af37]"
                            : "text-gray-600"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-gray-300 mb-6 leading-relaxed line-clamp-4">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Service Badge */}
                <div className="mb-6">
                  <span className="inline-block px-4 py-2 rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/20 text-[#c9a96e] text-sm font-medium">
                    {review.service}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#d4af37] flex items-center justify-center text-[#0a0a0a] font-bold text-lg">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{review.name}</div>
                    <div className="text-gray-500 text-sm">{review.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={prevReviews}
              className="p-4 rounded-full bg-[#0a0a0a] border border-white/10 hover:border-[#c9a96e] hover:bg-[#c9a96e] text-white hover:text-[#0a0a0a] transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextReviews}
              className="p-4 rounded-full bg-[#0a0a0a] border border-white/10 hover:border-[#c9a96e] hover:bg-[#c9a96e] text-white hover:text-[#0a0a0a] transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Google Reviews Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="https://www.google.com/maps/place/Infinity+Salon/@33.7300996,73.0768921,17z"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#c9a96e] text-[#c9a96e] font-semibold rounded-full hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-all duration-300"
          >
            View All 358+ Reviews on Google
            <ExternalLink size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
