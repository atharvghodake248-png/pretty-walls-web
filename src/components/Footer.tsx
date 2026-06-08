"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <footer className="bg-secondary text-white border-t border-primary/20 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative luxury lines */}
      <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Column 1: Brand details */}
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex flex-col group cursor-pointer">
            <span className="text-2xl font-serif tracking-widest text-primary font-bold transition-all duration-300 group-hover:text-primary-light">
              PRETTY WALLS
            </span>
            <span className="text-[10px] tracking-[0.25em] text-white/70 uppercase">
              Interior Designing Studio
            </span>
          </Link>
          <p className="text-white/60 text-sm font-sans leading-relaxed pt-2">
            Transforming spaces into beautiful experiences. From 3D visuals to turnkey construction, we construct luxury interiors tailored to your life.
          </p>
          <p className="text-primary italic text-xs pt-1">
            "Designed with passion for beautiful spaces."
          </p>
          {/* Social Icons */}
          <div className="flex items-center space-x-4 pt-4">
            <a
              href={siteConfig.socials.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary transition-all duration-300 hover:bg-primary hover:text-secondary hover:border-primary"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={siteConfig.contacts.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary transition-all duration-300 hover:bg-primary hover:text-secondary hover:border-primary"
              aria-label="WhatsApp"
            >
              <span className="text-xs font-bold font-sans">WA</span>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-base font-serif tracking-widest text-primary font-semibold uppercase relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-primary">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/#about" className="hover:text-primary transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/#services" className="hover:text-primary transition-colors">Our Services</Link>
            </li>
            <li>
              <Link href="/#portfolio" className="hover:text-primary transition-colors">Our Portfolio</Link>
            </li>
            <li>
              <Link href="/#process" className="hover:text-primary transition-colors">Our Process</Link>
            </li>
            <li>
              <Link href="/#contact" className="hover:text-primary transition-colors">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Featured Services */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-base font-serif tracking-widest text-primary font-semibold uppercase relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-primary">
            Services
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            {siteConfig.services.slice(0, 6).map((service) => (
              <li key={service.id}>
                <Link href="/#services" className="hover:text-primary transition-colors truncate block">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact & Newsletter */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-base font-serif tracking-widest text-primary font-semibold uppercase relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-primary">
            Get in Touch
          </h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{siteConfig.address.fullAddress}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <a href={`tel:${siteConfig.contacts.primaryPhone}`} className="hover:text-primary transition-colors">
                {siteConfig.contacts.primaryPhoneFormatted}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <a href={`tel:${siteConfig.contacts.altPhone}`} className="hover:text-primary transition-colors">
                {siteConfig.contacts.altPhoneFormatted}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <a href={`mailto:${siteConfig.contacts.email}`} className="hover:text-primary transition-colors truncate">
                {siteConfig.contacts.email}
              </a>
            </li>
          </ul>

          <div className="pt-2">
            <p className="text-xs text-white/50 mb-2">Subscribe to our newsletter for style trends</p>
            <form onSubmit={handleSubscribe} className="relative flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-secondary-light border border-primary/20 text-white placeholder-white/40 px-3 py-2 text-xs rounded-l-sm focus:outline-none focus:border-primary transition-all duration-300"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-light text-secondary px-4 rounded-r-sm transition-all duration-300 flex items-center justify-center"
              >
                {submitted ? <CheckCircle2 className="w-4 h-4 text-secondary" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>
            {submitted && (
              <p className="text-[10px] text-primary mt-1 font-sans animate-fade-in-up">
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/40 font-sans">
          &copy; 2026 {siteConfig.companyName}. All Rights Reserved.
        </p>
        <div className="flex space-x-6 text-xs text-white/40">
          <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
