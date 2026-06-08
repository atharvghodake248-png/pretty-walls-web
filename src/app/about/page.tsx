"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { Compass, CheckSquare, Sparkles, Award } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      title: "Design Customization",
      desc: "No duplicate designs. We draft layouts based on your family habits, room sizes, and specific stylistic preferences."
    },
    {
      icon: <Compass className="w-6 h-6 text-primary" />,
      title: "Vastu Integration",
      desc: "For clients requesting traditional setups, we align entry gates, kitchen locations, and bed faces with Vastu principles."
    },
    {
      icon: <CheckSquare className="w-6 h-6 text-primary" />,
      title: "Quality Materials",
      desc: "We use marine grade plywood, boiling water resistant laminates, and premium hardware. No sub-standard particle boards."
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Transparent Budgets",
      desc: "Detailed modular sheets itemize every handle, channel, laminate type, and sq. ft rate before carpenters arrive."
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-bg-light">
      {/* Banner Header */}
      <div className="bg-secondary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">About Pretty Walls</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mt-2">Our Creative Story</h1>
          <p className="text-white/60 text-sm md:text-base font-sans max-w-xl mx-auto mt-4 leading-relaxed">
            Crafting premium, functional, and customized interiors for homes and commercial establishments across Maharashtra.
          </p>
        </div>
      </div>

      {/* Narrative grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs uppercase tracking-widest text-primary font-bold block mb-2">Since Inception</span>
          <h2 className="text-3xl font-serif font-bold text-secondary mb-6 leading-snug">
            We Design Interiors That Inspire Daily Happiness
          </h2>
          <p className="text-sm text-text-light font-sans leading-relaxed mb-4">
            Pretty Walls Interior Designing Studio started with a simple vision: to bridge the gap between high-end architectural concepts and actual on-site implementation. Based in Dhule, we have grown into a leading turnkey design firm by prioritizing materials transparency and client desires.
          </p>
          <p className="text-sm text-text-light font-sans leading-relaxed mb-6">
            We don't just coordinate labor; we manage your complete project lifecycle. Our design experts work with you from space visualization, electrical layouts, modular kitchen coordinates, false ceiling lighting, to structural handovers.
          </p>

          <div className="flex gap-8 border-t border-primary/10 pt-6">
            <div>
              <p className="text-3xl font-serif text-primary font-bold">50+</p>
              <p className="text-xs text-text-light mt-1 font-sans">Transformations Completed</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-primary font-bold">100%</p>
              <p className="text-xs text-text-light mt-1 font-sans">On-Site Supervision</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-primary font-bold">5★</p>
              <p className="text-xs text-text-light mt-1 font-sans">Google Review Rating</p>
            </div>
          </div>
        </div>

        {/* Story Illustration Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="relative h-64 rounded-sm overflow-hidden border border-primary/10 shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80"
                alt="Bedroom Design Showcase"
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-primary/10 p-6 rounded-sm border border-primary/20 text-center">
              <p className="text-2xl font-serif font-bold text-secondary">5 Year</p>
              <p className="text-[10px] text-text-light uppercase tracking-widest mt-1">Modular Warranty</p>
            </div>
          </div>
          <div className="space-y-4 pt-8">
            <div className="bg-secondary text-white p-6 rounded-sm border border-primary/20 text-center">
              <p className="text-2xl font-serif text-primary font-bold">100%</p>
              <p className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Turnkey Care</p>
            </div>
            <div className="relative h-64 rounded-sm overflow-hidden border border-primary/10 shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=600&q=80"
                alt="Dining Room Design Showcase"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Core values */}
      <div className="bg-white border-y border-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-primary font-bold block mb-2">Our Values</span>
            <h2 className="text-3xl font-serif font-bold text-secondary">The Pretty Walls Commitment</h2>
            <p className="text-xs sm:text-sm text-text-light font-sans mt-2">
              Every project follows these structural pillars to guarantee design quality, fixed rates, and stress-free completion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="flex flex-col space-y-4 p-6 bg-bg-light rounded-sm border border-primary/5 hover:border-primary/25 transition-colors">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                  {v.icon}
                </div>
                <h4 className="font-serif font-bold text-secondary text-lg">{v.title}</h4>
                <p className="text-xs sm:text-sm text-text-light font-sans leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="bg-secondary text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">Let's Design Your Dream Space Together</h3>
          <p className="text-white/70 text-xs sm:text-sm font-sans mb-8 max-w-lg mx-auto leading-relaxed">
            Get in touch with our design experts for a free budgeting analysis, site visit measurement survey, and photorealistic 3D concepts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="bg-primary hover:bg-primary-light text-secondary font-bold px-8 py-3.5 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 gold-glow">
              Book Free Consultation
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
