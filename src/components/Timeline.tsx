"use client";

import React from "react";
import { MessageSquare, Eye, Compass, HardHat, Sparkles, Key } from "lucide-react";
import { motion } from "framer-motion";

export default function Timeline() {
  const steps = [
    {
      step: "01",
      title: "Consultation",
      icon: <MessageSquare className="w-5 h-5 text-secondary" />,
      desc: "We align on your project criteria, space dimensions, favorite styles, budget, and structural goals."
    },
    {
      step: "02",
      title: "Site Visit & Analysis",
      icon: <Eye className="w-5 h-5 text-secondary" />,
      desc: "Our senior architect visits your property in Dhule region for precision measurement audits."
    },
    {
      step: "03",
      title: "3D Design & Blueprints",
      icon: <Compass className="w-5 h-5 text-secondary" />,
      desc: "We draw photorealistic 3D renders so you can visualize lighting, modular kitchen cabinets, and layouts."
    },
    {
      step: "04",
      title: "Material Selection",
      icon: <Sparkles className="w-5 h-5 text-secondary" />,
      desc: "You hand-select marble textures, paint shades, wood finishes, and lighting fixtures from our luxury catalog."
    },
    {
      step: "05",
      title: "Execution & Oversight",
      icon: <HardHat className="w-5 h-5 text-secondary" />,
      desc: "Our skilled carpenters, false ceiling installers, and painters execute details under strict quality supervision."
    },
    {
      step: "06",
      title: "Final Handover",
      icon: <Key className="w-5 h-5 text-secondary" />,
      desc: "We deliver a fully polished, dust-cleaned, structural masterpiece ready for you to move in."
    }
  ];

  return (
    <div className="relative max-w-5xl mx-auto px-4">
      {/* Central Connector line for desktop */}
      <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-primary/20 -translate-x-1/2 z-0" />

      <div className="space-y-12 lg:space-y-16 relative z-10">
        {steps.map((item, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx}
              className={`flex flex-col lg:flex-row items-center gap-6 lg:gap-12 relative ${
                isEven ? "" : "lg:flex-row-reverse"
              }`}
            >
              {/* Desktop Empty spacing Column */}
              <div className="hidden lg:block lg:w-1/2" />

              {/* Central Indicator Circle */}
              <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center border-4 border-secondary shadow-lg z-20 top-0 lg:top-1/2 lg:-translate-y-1/2">
                <span className="text-secondary font-bold text-sm">{item.step}</span>
              </div>

              {/* Timeline content Card */}
              <div className="w-full lg:w-1/2 bg-white border border-primary/10 rounded-sm p-6 md:p-8 shadow-sm relative hover:border-primary/30 transition-all duration-300">
                {/* Accent icon */}
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center mb-4">
                  {item.icon}
                </div>

                <h3 className="text-xl font-serif text-secondary font-bold mb-2">
                  {item.title}
                </h3>
                
                <p className="text-sm text-text-light font-sans leading-relaxed">
                  {item.desc}
                </p>

                {/* Decorative arrow element pointing to center */}
                <div
                  className={`hidden lg:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-t border-l border-primary/10 rotate-45 z-10 ${
                    isEven ? "-right-2 border-r-0 border-b-0" : "-left-2 border-r-0 border-b-0"
                  }`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
