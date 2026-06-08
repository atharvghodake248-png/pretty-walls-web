"use client";

import React, { useState } from "react";
import { Service, siteConfig } from "@/content/site-config";
import * as Icons from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Check, MessageSquare } from "lucide-react";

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

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const IconComponent = iconMap[service.iconName] || Icons.HelpCircle;

  return (
    <>
      {/* Service Card */}
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="bg-white border border-primary/10 rounded-sm p-8 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-primary/30 transition-all duration-300 relative group overflow-hidden"
      >
        {/* Subtle accent border */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        
        <div>
          <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center mb-6 text-secondary group-hover:bg-primary group-hover:text-secondary transition-colors duration-300">
            <IconComponent className="w-6 h-6" />
          </div>
          
          <h3 className="text-xl font-serif text-secondary font-bold mb-3">
            {service.title}
          </h3>
          
          <p className="text-sm text-text-light font-sans leading-relaxed mb-6">
            {service.shortDesc}
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="text-xs uppercase tracking-wider font-bold text-secondary hover:text-primary flex items-center gap-1.5 transition-colors group/btn cursor-pointer"
        >
          Learn More
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </motion.div>

      {/* Detail Popup Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-xl bg-white border border-primary/20 rounded-md p-8 relative shadow-2xl z-10 text-secondary"
            >
              {/* Close Button */}
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-text-light hover:text-secondary transition-colors focus:outline-none"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-sm bg-primary/15 flex items-center justify-center text-primary">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] tracking-widest text-primary font-bold uppercase">Our Services</span>
                  <h3 className="text-2xl font-serif font-bold text-secondary">{service.title}</h3>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <p className="text-sm text-text-light font-sans leading-relaxed">
                  {service.longDesc}
                </p>

                <h4 className="text-xs uppercase tracking-widest text-secondary font-bold pt-2">
                  What we deliver:
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-text-light font-sans">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
                <a
                  href={siteConfig.contacts.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-3 text-xs uppercase tracking-widest rounded-sm text-center flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  Inquire on WhatsApp
                </a>
                <button
                  onClick={() => {
                    setModalOpen(false);
                    const contactSection = document.getElementById("contact");
                    if (contactSection) {
                      const offset = 80;
                      const elementPosition = contactSection.getBoundingClientRect().top;
                      const offsetPosition = elementPosition + window.pageYOffset - offset;
                      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                    }
                  }}
                  className="flex-1 bg-secondary hover:bg-secondary-light text-white font-bold py-3 text-xs uppercase tracking-widest rounded-sm text-center cursor-pointer"
                >
                  Request Quotation
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
