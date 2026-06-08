"use client";

import React, { useState, useEffect } from "react";
import { X, Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { motion, AnimatePresence } from "framer-motion";

export default function LeadPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Check if the user already dismissed or submitted the popup in this session
    const hasBeenShown = sessionStorage.getItem("pretty-walls-popup-triggered");
    if (hasBeenShown === "true") return;

    // Trigger 1: 15 seconds timer
    const timer = setTimeout(() => {
      triggerPopup();
    }, 15000);

    // Trigger 2: 50% scroll
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const scrolled = (window.scrollY / totalHeight) * 100;
        if (scrolled >= 50) {
          triggerPopup();
        }
      }
    };

    const triggerPopup = () => {
      setIsOpen(true);
      sessionStorage.setItem("pretty-walls-popup-triggered", "true");
      // Clean up event listener once triggered
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.phone) {
      setSubmitted(true);
      // Mock API trigger
      console.log("Lead captured: ", form);
      setTimeout(() => {
        setIsOpen(false);
      }, 3000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full max-w-lg glassmorphism text-white rounded-lg p-8 relative overflow-hidden shadow-2xl z-10"
          >
            {/* Ambient luxury particle backdrop */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white/70 hover:text-primary transition-colors focus:outline-none"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                </motion.div>
                <h3 className="text-2xl font-serif text-primary font-semibold mb-2">
                  Request Received
                </h3>
                <p className="text-white/80 text-sm max-w-sm">
                  Thank you, <span className="text-primary font-bold">{form.name}</span>. Our expert design consultant will call you shortly on <span className="text-primary font-semibold">{form.phone}</span>.
                </p>
              </div>
            ) : (
              <div>
                <span className="text-[10px] tracking-[0.25em] text-primary uppercase font-bold">
                  Exclusive Offer
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-white font-semibold mt-1 mb-2">
                  Get a Free Design Consultation
                </h3>
                <p className="text-white/70 text-xs md:text-sm font-sans mb-6">
                  Schedule a call with our senior architects and interior planners. We will discuss your budget, layout ideas, and materials.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Full Name *"
                      className="w-full bg-secondary-light/50 border border-primary/20 text-white placeholder-white/50 px-4 py-2.5 text-sm rounded focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number *"
                      className="w-full bg-secondary-light/50 border border-primary/20 text-white placeholder-white/50 px-4 py-2.5 text-sm rounded focus:outline-none focus:border-primary transition-colors"
                    />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="w-full bg-secondary-light/50 border border-primary/20 text-white placeholder-white/50 px-4 py-2.5 text-sm rounded focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <select
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className="w-full bg-secondary-light border border-primary/20 text-white/80 px-4 py-2.5 text-sm rounded focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="" className="bg-secondary text-white/50">Select Project Type</option>
                      <option value="Residential" className="bg-secondary">Residential (Flats/Bungalows)</option>
                      <option value="Commercial" className="bg-secondary">Commercial (Offices/Shops)</option>
                      <option value="Renovation" className="bg-secondary">Renovation & Remodeling</option>
                      <option value="Modular Kitchen" className="bg-secondary">Modular Kitchen / Cabinets</option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your space (Optional)"
                      className="w-full bg-secondary-light/50 border border-primary/20 text-white placeholder-white/50 px-4 py-2.5 text-sm rounded focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-light text-secondary font-bold py-3 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center justify-center gap-2 gold-glow"
                  >
                    <Send className="w-4 h-4" />
                    Book Free Consultation
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
