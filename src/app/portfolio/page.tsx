"use client";

import React from "react";
import PortfolioGrid from "@/components/PortfolioGrid";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";

export default function PortfolioPage() {
  return (
    <div className="pt-24 min-h-screen bg-bg-light">
      {/* Banner Header */}
      <div className="bg-secondary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Our Work</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mt-2">Design Portfolio</h1>
          <p className="text-white/60 text-sm md:text-base font-sans max-w-xl mx-auto mt-4 leading-relaxed">
            Take a tour of our completed interior transformations in Dhule, Shirpur, Jalgaon, and across Maharashtra.
          </p>
        </div>
      </div>

      {/* Main Portfolio Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <PortfolioGrid />
      </div>

      {/* Trust banner CTA */}
      <div className="bg-secondary text-white py-16 text-center border-t border-primary/20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">Want to Transform Your Property?</h2>
          <p className="text-white/70 text-xs sm:text-sm font-sans mb-8 leading-relaxed max-w-lg mx-auto">
            Book a physical site measurement visit with our planners. We will analyze your room layouts and provide detailed 3D designs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="bg-primary hover:bg-primary-light text-secondary font-bold px-8 py-3.5 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 gold-glow">
              Get Free Quote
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
