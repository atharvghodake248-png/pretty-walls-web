"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const imagesList = siteConfig.portfolio.map(p => ({
    src: p.image,
    title: p.title,
    category: p.category
  }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextSlide = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < imagesList.length - 1 ? prev + 1 : 0));
  };

  const prevSlide = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : imagesList.length - 1));
  };

  return (
    <div className="pt-24 min-h-screen bg-bg-light">
      {/* Banner Header */}
      <div className="bg-secondary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Inspiration Stream</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mt-2">Photo Gallery</h1>
          <p className="text-white/60 text-sm md:text-base font-sans max-w-xl mx-auto mt-4 leading-relaxed">
            A visual stream of our premium residential, retail, modular furniture and false ceiling concepts.
          </p>
        </div>
      </div>

      {/* Masonry image feed */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {imagesList.map((img, idx) => (
            <div
              key={idx}
              onClick={() => openLightbox(idx)}
              className="relative break-inside-avoid overflow-hidden rounded-sm border border-primary/10 shadow-sm cursor-pointer group bg-white"
            >
              <Image
                src={img.src}
                alt={img.title}
                width={500}
                height={500}
                className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-secondary/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                <span className="text-[10px] uppercase tracking-widest text-primary font-bold">{img.category}</span>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-serif font-semibold">{img.title}</p>
                  <ZoomIn className="w-4 h-4 text-primary" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 select-none">
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-primary transition-colors focus:outline-none z-10"
              aria-label="Close lightbox"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Prev arrow */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none z-10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image display */}
            <div className="relative w-full max-w-5xl h-[70vh] flex flex-col justify-center items-center">
              <div className="relative w-full h-full">
                <Image
                  src={imagesList[lightboxIndex].src}
                  alt={imagesList[lightboxIndex].title}
                  fill
                  priority
                  className="object-contain"
                />
              </div>
              <div className="text-center mt-4">
                <p className="text-xs uppercase tracking-widest text-primary font-bold">
                  {imagesList[lightboxIndex].category}
                </p>
                <h3 className="text-xl font-serif text-white font-semibold">
                  {imagesList[lightboxIndex].title}
                </h3>
              </div>
            </div>

            {/* Next arrow */}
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

      {/* Call to action section */}
      <div className="bg-secondary text-white py-16 text-center border-t border-primary/20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">Inspired by Our Designs?</h2>
          <p className="text-white/70 text-xs sm:text-sm font-sans mb-8 leading-relaxed max-w-lg mx-auto">
            Bring these ideas to life in your home. Get in touch with our Dhule interior planning team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="bg-primary hover:bg-primary-light text-secondary font-bold px-8 py-3.5 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 gold-glow">
              Request Free Estimate
            </Link>
            <a href={`tel:${siteConfig.contacts.primaryPhone}`} className="border border-white/30 text-white hover:border-primary hover:text-primary px-8 py-3.5 text-xs uppercase tracking-widest rounded-sm transition-all duration-300">
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
