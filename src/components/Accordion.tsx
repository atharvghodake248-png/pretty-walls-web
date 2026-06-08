"use client";

import React, { useState } from "react";
import { siteConfig } from "@/content/site-config";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Accordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {siteConfig.faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className="bg-white border border-primary/10 rounded-sm overflow-hidden hover:border-primary/30 transition-all duration-300 shadow-sm"
          >
            {/* Header / Question bar */}
            <button
              onClick={() => toggleAccordion(faq.id)}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
              aria-expanded={isOpen}
            >
              <span className="text-base md:text-lg font-serif font-bold text-secondary group-hover:text-primary transition-colors pr-4">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Answer Content Panel */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-6 pb-6 pt-1 text-sm text-text-light font-sans leading-relaxed border-t border-gray-50">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
