"use client";

import React from "react";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/content/site-config";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-24 min-h-screen bg-bg-light">
      {/* Banner Header */}
      <div className="bg-secondary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Get In Touch</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mt-2">Contact Our Studio</h1>
          <p className="text-white/60 text-sm md:text-base font-sans max-w-xl mx-auto mt-4 leading-relaxed">
            Have a residential or commercial space in Dhule? Connect with us for consultations, measurements, and budgets.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Coordinates */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-primary font-bold block mb-2">Our Office</span>
              <h2 className="text-3xl font-serif font-bold text-secondary mb-4 leading-snug">
                Let's Design Your Dream Space
              </h2>
              <p className="text-sm text-text-light font-sans leading-relaxed">
                Connect with our expert design planners today. We offer structural consultations, 3D visual mockups, modular carpentry selection, and fixed turnkey budgeting sheets.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center text-secondary shrink-0 border border-primary/10">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-secondary text-sm">Studio Location</h4>
                  <p className="text-xs text-text-light mt-1 font-sans leading-relaxed">
                    {siteConfig.legalName}<br />
                    Dhule, Maharashtra, India - 424005
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center text-secondary shrink-0 border border-primary/10">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-secondary text-sm">Call Our Planners</h4>
                  <p className="text-xs text-text-light mt-1 font-sans">
                    Primary: <a href={`tel:${siteConfig.contacts.primaryPhone}`} className="hover:text-primary transition-colors font-semibold text-secondary">{siteConfig.contacts.primaryPhoneFormatted}</a>
                  </p>
                  <p className="text-xs text-text-light mt-0.5 font-sans">
                    Alternate: <a href={`tel:${siteConfig.contacts.altPhone}`} className="hover:text-primary transition-colors font-semibold text-secondary">{siteConfig.contacts.altPhoneFormatted}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center text-secondary shrink-0 border border-primary/10">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-secondary text-sm">Email Inquiry</h4>
                  <p className="text-xs text-text-light mt-1 font-sans">
                    <a href={`mailto:${siteConfig.contacts.email}`} className="hover:text-primary transition-colors font-semibold text-secondary">{siteConfig.contacts.email}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center text-secondary shrink-0 border border-primary/10">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-secondary text-sm">Business Hours</h4>
                  <p className="text-xs text-text-light mt-1 font-sans leading-relaxed">
                    Mon - Sat: 10:00 AM - 08:00 PM<br />
                    Sunday: Closed / By Prior Appointment Only
                  </p>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="pt-4 border-t border-primary/10">
              <h4 className="font-serif font-bold text-secondary text-xs uppercase tracking-wider mb-2">Service Areas</h4>
              <div className="flex flex-wrap gap-1.5">
                {siteConfig.serviceAreas.map((area, index) => (
                  <span key={index} className="text-[10px] bg-white text-secondary border border-primary/10 px-2.5 py-1 rounded-sm font-sans shadow-sm">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7 w-full">
            <ContactForm />
          </div>

        </div>

        {/* Interactive Google Map Section */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <h3 className="text-xl font-serif font-bold text-secondary mb-2">Visit Our Studio</h3>
            <p className="text-xs text-text-light font-sans">Come sit with our designer team to inspect modular cabinet samples and layout templates.</p>
          </div>
          
          <div className="w-full h-[400px] border border-primary/20 rounded-sm overflow-hidden shadow-md">
            <iframe
              title="Pretty Walls Interior Studio Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119330.40798224773!2d74.70881907604313!3d20.908272895696085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3dec57511ef0bbff%3A0x19a0a14b533cb279!2sDhule%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1717800000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
