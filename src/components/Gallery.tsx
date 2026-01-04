"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X, Instagram, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Salon Interior",
    category: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Bridal Makeup",
    category: "Bridal",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Makeup Session",
    category: "Makeup",
  },
  {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Nail Art",
    category: "Nails",
  },
  {
    src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Hair Styling",
    category: "Hair",
  },
  {
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Spa Treatment",
    category: "Spa",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Facial Treatment",
    category: "Facial",
  },
  {
    src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Hair Coloring",
    category: "Hair",
  },
];

const categories = ["All", "Bridal", "Makeup", "Hair", "Nails", "Spa"];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1
      );
    }
  };

  return (
    <section
      id="gallery"
      className="relative py-32 bg-[#0a0a0a] overflow-hidden"
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-[#c9a96e]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-[#d4af37]/5 rounded-full blur-[150px]" />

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
            Our Portfolio
          </motion.span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Beauty{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#d4af37]">
              Gallery
            </span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-[#c9a96e] to-[#d4af37] mx-auto mb-8" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our portfolio of stunning transformations and beautiful creations
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] shadow-lg shadow-[#c9a96e]/20"
                  : "bg-[#111111] text-gray-400 border border-white/10 hover:border-[#c9a96e]/30 hover:text-[#c9a96e]"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setSelectedImage(index)}
              className={`relative rounded-xl overflow-hidden cursor-pointer group ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover transition-all duration-700 group-hover:scale-110 ${
                  index === 0 ? "h-full min-h-[300px] md:min-h-[450px]" : "h-48 md:h-56"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="inline-block px-3 py-1 rounded-full bg-[#c9a96e] text-[#0a0a0a] text-xs font-semibold">
                  {image.category}
                </span>
                <p className="text-white mt-2 font-medium">{image.alt}</p>
              </div>
              {/* Hover Border */}
              <div className="absolute inset-0 border-2 border-[#c9a96e]/0 group-hover:border-[#c9a96e]/50 rounded-xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-20"
        >
          <div className="inline-block p-10 rounded-2xl bg-[#111111] border border-white/5">
            <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center">
              <Instagram className="w-8 h-8 text-white" />
            </div>
            <p className="text-gray-400 mb-6 text-lg">
              Follow us on Instagram for more stunning transformations
            </p>
            <a
              href="https://www.instagram.com/infinitybridalsalon/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4af37] text-[#0a0a0a] font-semibold rounded-full hover:shadow-lg hover:shadow-[#c9a96e]/30 transition-all duration-300"
            >
              @infinitybridalsalon
              <ExternalLink size={18} />
            </a>
            <p className="text-[#c9a96e] mt-6 font-bold text-xl">28.6K+ Followers</p>
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={24} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-6 p-3 rounded-full bg-white/10 hover:bg-[#c9a96e] text-white transition-all"
          >
            <ChevronLeft size={24} />
          </button>

          <motion.img
            key={selectedImage}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={filteredImages[selectedImage].src}
            alt={filteredImages[selectedImage].alt}
            className="max-w-full max-h-[80vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-6 p-3 rounded-full bg-white/10 hover:bg-[#c9a96e] text-white transition-all"
          >
            <ChevronRight size={24} />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-[#c9a96e] text-[#0a0a0a] text-sm font-semibold mb-3">
              {filteredImages[selectedImage].category}
            </span>
            <p className="text-lg font-medium">{filteredImages[selectedImage].alt}</p>
          </div>
        </motion.div>
      )}
    </section>
  );
}
