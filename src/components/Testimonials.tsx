"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/content/site-config";
import { Star, ShieldCheck, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const list = siteConfig.testimonials;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev < list.length - 1 ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : list.length - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Google Reviews Trust Badge Header */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12 text-center sm:text-left bg-white border border-primary/10 rounded-sm p-6 shadow-sm">
        <div className="flex flex-col">
          <div className="flex items-center justify-center sm:justify-start gap-1 mb-1 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary" />
            ))}
          </div>
          <span className="text-sm font-bold text-secondary font-sans uppercase tracking-wider">
            5.0 rating on Google Reviews
          </span>
        </div>
        <div className="hidden sm:block w-[1px] h-12 bg-primary/20" />
        <p className="text-xs text-text-light font-sans max-w-sm">
          Verified testimonials from home owners and salon business owners across Dhule, Shirpur, and Jalgaon region.
        </p>
      </div>

      {/* Main Testimonial Carousel */}
      <div className="relative bg-secondary border border-primary/20 rounded-sm p-8 md:p-12 shadow-lg overflow-hidden min-h-[320px] md:min-h-[280px] flex items-center">
        {/* Quote watermark background */}
        <Quote className="absolute -top-6 -left-6 w-36 h-36 text-primary/5 pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="w-full flex flex-col space-y-6 text-white text-left"
          >
            {/* Rating Stars */}
            <div className="flex items-center gap-1 text-primary">
              {Array.from({ length: list[activeIndex].rating }).map((_, i) => (
                <Star key={i} className="w-4.5 h-4.5 fill-primary text-primary" />
              ))}
            </div>

            {/* Testimonial Quote Text */}
            <p className="text-base sm:text-lg md:text-xl font-serif italic leading-relaxed text-white/90">
              "{list[activeIndex].text}"
            </p>

            {/* Author Meta Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-serif text-lg font-bold text-primary">
                    {list[activeIndex].name}
                  </h4>
                  {list[activeIndex].verified && (
                    <div className="flex items-center gap-1 text-[10px] text-green-400 font-sans border border-green-500/30 bg-green-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      <ShieldCheck className="w-3 h-3 text-green-400" />
                      <span>Verified Client</span>
                    </div>
                  )}
                </div>
                
                <p className="text-xs text-white/50 mt-1 font-sans">
                  Project: <span className="text-white/80">{list[activeIndex].projectType}</span>
                </p>
              </div>

              <span className="text-xs text-white/40 font-sans font-medium">
                {list[activeIndex].date}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons and Dots */}
      <div className="flex items-center justify-between mt-6 px-2">
        {/* Navigation Dot Indicators */}
        <div className="flex items-center space-x-2">
          {list.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index ? "w-8 bg-primary" : "w-2 bg-secondary/20"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Carousel buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-secondary/20 hover:border-primary text-secondary hover:text-primary flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-secondary/20 hover:border-primary text-secondary hover:text-primary flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
