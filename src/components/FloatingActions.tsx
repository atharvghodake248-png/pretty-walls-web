"use client";

import React, { useState, useEffect } from "react";
import { Phone, ArrowUp, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingActions() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }

      // Show scroll-to-top button
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-secondary-light/30 z-[100]">
        <div
          className="h-full bg-primary transition-all duration-100 ease-out gold-gradient"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Action Buttons container (Right bottom corner) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4 items-end">
        {/* Scroll To Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-secondary border border-primary/30 flex items-center justify-center text-primary shadow-lg hover:bg-primary hover:text-secondary hover:border-primary transition-all duration-300 focus:outline-none"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp Button */}
        <motion.a
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
          href={siteConfig.contacts.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform duration-300 relative group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
          <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-secondary text-primary border border-primary/20 text-xs px-3 py-1.5 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap font-medium font-sans">
            Chat on WhatsApp
          </span>
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#25D366]"></span>
          </span>
        </motion.a>
      </div>

      {/* Sticky Mobile bottom CTA bar (only visible on mobile/tablet screens < 768px) */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-secondary border-t border-primary/30 grid grid-cols-2 z-40 shadow-[0_-5px_15px_rgba(0,0,0,0.3)]">
        <a
          href={`tel:${siteConfig.contacts.primaryPhone}`}
          className="flex items-center justify-center gap-2 py-4 text-white text-xs uppercase tracking-wider font-bold border-r border-primary/20 hover:bg-white/5 active:bg-white/10 transition-colors"
        >
          <Phone className="w-4 h-4 text-primary" />
          Call Studio
        </a>
        <a
          href={siteConfig.contacts.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-4 bg-primary text-secondary text-xs uppercase tracking-wider font-bold hover:bg-primary-light transition-colors"
        >
          <MessageCircle className="w-4 h-4 fill-secondary text-primary" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
