"use client";

import React, { useState } from "react";
import { siteConfig } from "@/content/site-config";
import { Phone, ArrowRight, Sparkles, MessageCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
  const [leadForm, setLeadForm] = useState({ name: "", phone: "" });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (leadForm.name && leadForm.phone) {
      setSuccess(true);
      console.log("Quick consultation requested: ", leadForm);
      setTimeout(() => {
        setSuccess(false);
        setLeadForm({ name: "", phone: "" });
      }, 5000);
    }
  };

  // Deterministic floating gold particles config to prevent hydration mismatch
  const particles = [
    { id: 0, left: "12%", size: "4px", delay: "0.5s", duration: "8s" },
    { id: 1, left: "28%", size: "5px", delay: "1.5s", duration: "10s" },
    { id: 2, left: "42%", size: "3px", delay: "2.2s", duration: "7s" },
    { id: 3, left: "58%", size: "6px", delay: "0.1s", duration: "12s" },
    { id: 4, left: "72%", size: "4px", delay: "3.5s", duration: "9s" },
    { id: 5, left: "88%", size: "5px", delay: "1.0s", duration: "11s" },
    { id: 6, left: "18%", size: "3px", delay: "2.8s", duration: "8s" },
    { id: 7, left: "32%", size: "5px", delay: "0.7s", duration: "9.5s" },
    { id: 8, left: "48%", size: "4px", delay: "4.2s", duration: "10.5s" },
    { id: 9, left: "62%", size: "6px", delay: "1.8s", duration: "11.5s" },
    { id: 10, left: "78%", size: "3px", delay: "2.9s", duration: "7.5s" },
    { id: 11, left: "92%", size: "4px", delay: "0.3s", duration: "8.5s" },
    { id: 12, left: "5%", size: "5px", delay: "3.1s", duration: "10s" },
    { id: 13, left: "22%", size: "4px", delay: "1.2s", duration: "9s" },
    { id: 14, left: "38%", size: "3px", delay: "2.6s", duration: "7.5s" },
    { id: 15, left: "52%", size: "6px", delay: "0.9s", duration: "12s" },
    { id: 16, left: "68%", size: "5px", delay: "3.7s", duration: "11s" },
    { id: 17, left: "82%", size: "4px", delay: "1.6s", duration: "8.5s" },
    { id: 18, left: "96%", size: "3px", delay: "2.4s", duration: "6.5s" },
    { id: 19, left: "50%", size: "4px", delay: "5.0s", duration: "10s" }
  ];

  const handleBookClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const offset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 bg-secondary overflow-hidden">
      {/* Background Image with Zoom and overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=85')"
          }}
        />
        {/* Dark Charcoal gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40 md:from-secondary/90 md:via-secondary/70 md:to-transparent" />
      </div>

      {/* Floating Gold Particles */}
      <div className="absolute inset-0 pointer-events-none z-1 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute bottom-0 rounded-full bg-primary/70 animate-gold-float"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Typography entrance animations */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.3em]"
          >
            <Sparkles className="w-4 h-4 animate-pulse-gold rounded-full" />
            <span>Award-Winning Interior Designing Studio</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif text-white font-bold leading-tight"
            >
              Crafting <span className="gold-gradient-text">Beautiful Spaces</span> That Inspire Everyday Living
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-white/80 font-sans text-sm sm:text-base md:text-lg max-w-xl leading-relaxed"
          >
            Premium Interior Design, Renovation and Turnkey Execution Services across Dhule and Maharashtra. We turn your design aspirations into custom, structural realities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <button
              onClick={handleBookClick}
              className="bg-primary hover:bg-primary-light text-secondary font-bold px-8 py-4 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center justify-center gap-2 gold-glow cursor-pointer"
            >
              Get Free Consultation
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#portfolio"
              className="border border-white/30 text-white hover:border-primary hover:text-primary px-8 py-4 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Portfolio
            </a>
          </motion.div>
        </div>

        {/* Right column: Glassmorphic consultation card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 w-full"
        >
          <div className="glassmorphism p-8 rounded-lg relative overflow-hidden shadow-2xl">
            {success ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-white">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                </motion.div>
                <h3 className="text-xl font-serif text-primary font-semibold mb-2">
                  Request Submitted!
                </h3>
                <p className="text-white/80 text-sm max-w-xs leading-relaxed">
                  Thank you! Our structural and design consultants will contact you shortly to coordinate your space analysis.
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-lg md:text-xl font-serif text-white font-semibold mb-1">
                  Book a Consultation
                </h3>
                <p className="text-white/60 text-xs font-sans mb-6">
                  Fill in your details below for a quick call back regarding budgeting and custom layouts.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      required
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      placeholder="Your Full Name *"
                      className="w-full bg-secondary-light/40 border border-primary/20 text-white placeholder-white/50 px-4 py-3 text-xs rounded focus:outline-none focus:border-primary transition-colors font-sans"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      placeholder="Mobile Phone Number *"
                      className="w-full bg-secondary-light/40 border border-primary/20 text-white placeholder-white/50 px-4 py-3 text-xs rounded focus:outline-none focus:border-primary transition-colors font-sans"
                    />
                  </div>
                  
                  <div className="text-[10px] text-white/50 font-sans pb-1">
                    ✓ Zero obligations. We protect your privacy.
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-light text-secondary font-bold py-3.5 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center justify-center gap-2 gold-glow"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Request Quick Call
                  </button>
                </form>

                <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="text-left">
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">Or Call Us Directly</p>
                    <a
                      href={`tel:${siteConfig.contacts.primaryPhone}`}
                      className="text-white hover:text-primary font-bold text-sm transition-colors font-sans block mt-1"
                    >
                      {siteConfig.contacts.primaryPhoneFormatted}
                    </a>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary animate-pulse-gold">
                    <Phone className="w-4 h-4" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
