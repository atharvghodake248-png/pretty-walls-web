"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import * as Icons from "lucide-react";
import { Check, ArrowRight, MessageSquare } from "lucide-react";

// Typesafe lookup for Lucide icons
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home: Icons.Home,
  Briefcase: Icons.Briefcase,
  Compass: Icons.Compass,
  Maximize: Icons.Maximize,
  Layers: Icons.Layers,
  Boxes: Icons.Boxes,
  Sparkles: Icons.Sparkles,
  Tv: Icons.Tv,
  Bed: Icons.Bed,
  Utensils: Icons.Utensils,
  Scissors: Icons.Scissors,
  Hammer: Icons.Hammer,
  Wrench: Icons.Wrench,
};

export default function ServicesPage() {
  return (
    <div className="pt-24 min-h-screen bg-bg-light">
      {/* Banner Header */}
      <div className="bg-secondary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">What We Offer</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mt-2">Our Interior Services</h1>
          <p className="text-white/60 text-sm md:text-base font-sans max-w-xl mx-auto mt-4 leading-relaxed">
            From customized bedrooms to modular TV units and turnkey salon interiors, we design luxurious, structural spaces in Maharashtra.
          </p>
        </div>
      </div>

      {/* Services detailed listing */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.map((service) => {
            const IconComponent = iconMap[service.iconName] || Icons.HelpCircle;
            return (
              <div
                key={service.id}
                className="bg-white border border-primary/10 rounded-sm p-8 shadow-sm flex flex-col justify-between hover:shadow-lg hover:border-primary/30 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Visual accent */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center mb-6 text-secondary group-hover:bg-primary group-hover:text-secondary transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-serif text-secondary font-bold mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-text-light font-sans leading-relaxed mb-6">
                    {service.longDesc}
                  </p>

                  <div className="space-y-2 mb-8">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-text-light font-sans">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-50 mt-auto">
                  <a
                    href={siteConfig.contacts.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-primary hover:bg-primary-light text-secondary font-bold py-2.5 text-[10px] uppercase tracking-wider rounded-sm text-center flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                  <Link
                    href="/#contact"
                    className="flex-1 border border-primary/30 text-secondary hover:border-primary hover:text-primary font-bold py-2.5 text-[10px] uppercase tracking-wider rounded-sm text-center flex items-center justify-center gap-1 cursor-pointer"
                  >
                    Get Quote
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Call to action section */}
      <div className="bg-secondary text-white py-16 text-center border-t border-primary/20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">Looking for a Customized Budget Layout?</h2>
          <p className="text-white/70 text-xs sm:text-sm font-sans mb-8 leading-relaxed max-w-lg mx-auto">
            Contact Pretty Walls designing office. We itemize every board thickness, laminate surface cost, and installation timeline.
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
