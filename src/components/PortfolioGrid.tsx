"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig, PortfolioItem } from "@/content/site-config";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, MapPin, CheckCircle, ArrowRight, Video, ChevronLeft, ChevronRight } from "lucide-react";

export default function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    "All",
    "Living Room",
    "Bedroom",
    "TV Unit",
    "POP Design",
    "Dining Area",
    "Salon Interior",
    "Commercial Interior",
    "Renovation"
  ];

  const filteredItems = selectedCategory === "All"
    ? siteConfig.portfolio
    : siteConfig.portfolio.filter(item => item.category === selectedCategory);

  // Lightbox handlers
  const openLightbox = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextSlide = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  const prevSlide = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  return (
    <div className="w-full">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-12 overflow-x-auto pb-4 no-scrollbar">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2.5 text-xs uppercase tracking-wider font-bold rounded-sm border transition-all duration-300 whitespace-nowrap cursor-pointer ${
              selectedCategory === category
                ? "bg-primary text-secondary border-primary gold-glow"
                : "bg-white text-secondary-light border-primary/10 hover:border-primary/40 hover:text-primary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Masonry-like Responsive Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative overflow-hidden rounded-sm border border-primary/10 bg-white shadow-sm cursor-pointer hover:shadow-xl transition-all duration-300"
            >
              {/* Image box */}
              <div className="relative h-72 md:h-80 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                
                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-secondary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <button
                    onClick={(e) => openLightbox(e, index)}
                    className="w-12 h-12 rounded-full bg-primary text-secondary flex items-center justify-center hover:scale-110 transition-transform"
                    title="Fullscreen Lightbox"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </button>
                  <div className="w-12 h-12 rounded-full bg-white text-secondary flex items-center justify-center hover:scale-110 transition-transform">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Detail Info bar */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] tracking-widest text-primary font-bold uppercase">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-green-600 font-sans font-bold uppercase">
                    <CheckCircle className="w-3 h-3 text-green-600" />
                    <span>{item.status}</span>
                  </div>
                </div>
                <h4 className="text-lg font-serif font-bold text-secondary group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <div className="flex items-center gap-1 text-xs text-text-light font-sans mt-2">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span>{item.location}, Maharashtra</span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* 3D Walkthrough Consultation Card */}
          {selectedCategory === "All" && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-secondary text-white border border-primary/30 rounded-sm p-8 flex flex-col justify-between relative overflow-hidden h-full min-h-[380px] shadow-md"
            >
              {/* Decorative graphic background */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
              
              <div>
                <div className="w-12 h-12 rounded-sm bg-primary/25 border border-primary/30 flex items-center justify-center text-primary mb-6">
                  <Video className="w-6 h-6 animate-pulse-gold rounded-full" />
                </div>
                <span className="text-[10px] tracking-widest text-primary font-bold uppercase">Premium Experience</span>
                <h4 className="text-2xl font-serif font-bold text-white mt-1 mb-4 leading-snug">
                  Experience Your Home in Virtual Reality
                </h4>
                <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                  We render ultra-realistic 3D designs and VR Walkthroughs. Walk through your customized bedrooms, kitchen space, and lobbies before site excavation starts.
                </p>
              </div>

              <button
                onClick={() => {
                  const contactSection = document.getElementById("contact");
                  if (contactSection) {
                    const offset = 80;
                    const elementPosition = contactSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                  }
                }}
                className="mt-6 w-full bg-primary hover:bg-primary-light text-secondary font-bold py-3 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center justify-center gap-2 gold-glow cursor-pointer"
              >
                Book 3D Consult Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal Carousel */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 select-none">
            {/* Close Lightbox */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-primary transition-colors focus:outline-none z-10"
              aria-label="Close lightbox"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Left arrow */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none z-10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image display container */}
            <div className="relative w-full max-w-5xl h-[70vh] flex flex-col justify-center items-center">
              <div className="relative w-full h-full">
                <Image
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  fill
                  priority
                  className="object-contain"
                />
              </div>
              <div className="text-center mt-4">
                <p className="text-xs uppercase tracking-widest text-primary font-bold">
                  {filteredItems[lightboxIndex].category}
                </p>
                <h3 className="text-xl font-serif text-white font-semibold">
                  {filteredItems[lightboxIndex].title}
                </h3>
              </div>
            </div>

            {/* Right arrow */}
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none z-10"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </AnimatePresence>

      {/* Project Details Modal Drawer */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="absolute inset-0 bg-black"
            />

            {/* Drawer Box */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="w-full max-w-2xl bg-white border border-primary/20 rounded-md overflow-hidden relative shadow-2xl z-10 text-secondary"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 text-white hover:text-primary transition-colors focus:outline-none z-20 bg-secondary/80 w-8 h-8 rounded-full flex items-center justify-center border border-white/20"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Image */}
              <div className="relative h-64 md:h-80 w-full">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="text-[10px] tracking-widest text-primary font-bold uppercase">
                    {activeItem.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold mt-1">
                    {activeItem.title}
                  </h3>
                </div>
              </div>

              {/* Content Detail Panel */}
              <div className="p-8">
                <div className="grid grid-cols-2 gap-4 mb-6 border-b border-gray-100 pb-6 text-sm">
                  <div>
                    <span className="text-[10px] text-text-light uppercase tracking-widest block">Location</span>
                    <span className="font-bold text-secondary flex items-center gap-1 mt-1 font-sans">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      {activeItem.location}, Maharashtra
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-text-light uppercase tracking-widest block">Status</span>
                    <span className="font-bold text-secondary flex items-center gap-1 mt-1 font-sans">
                      <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
                      {activeItem.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-secondary font-bold">
                    Project Overview
                  </h4>
                  <p className="text-sm text-text-light font-sans leading-relaxed">
                    {activeItem.details}
                  </p>
                </div>

                <div className="flex gap-4 pt-8 border-t border-gray-100 mt-6">
                  <button
                    onClick={() => setActiveItem(null)}
                    className="flex-1 border border-primary/30 text-secondary hover:border-primary hover:text-primary font-bold py-3 text-xs uppercase tracking-widest rounded-sm text-center transition-all duration-300 cursor-pointer"
                  >
                    Close Project
                  </button>
                  <button
                    onClick={() => {
                      setActiveItem(null);
                      const contactSection = document.getElementById("contact");
                      if (contactSection) {
                        const offset = 80;
                        const elementPosition = contactSection.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                      }
                    }}
                    className="flex-1 bg-primary hover:bg-primary-light text-secondary font-bold py-3 text-xs uppercase tracking-widest rounded-sm text-center transition-all duration-300 gold-glow cursor-pointer"
                  >
                    Request Similar Design
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
