"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";

export default function TermsOfService() {
  return (
    <div className="pt-24 min-h-screen bg-bg-light">
      <div className="max-w-4xl mx-auto px-6 py-20 text-secondary">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-secondary mb-2">Terms of Service</h1>
        <p className="text-xs text-text-light font-sans mb-8">Last updated: June 8, 2026</p>

        <div className="space-y-6 text-sm text-text-light font-sans leading-relaxed">
          <p>
            Welcome to the website of <strong>{siteConfig.companyName}</strong>. By accessing or using our website, you agree to comply with and be bound by the following terms and conditions of use.
          </p>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">1. Consultation Scheduling</h2>
          <p>
            Any consultation requests or quote bookings made through our contact forms or popups do not constitute a legally binding agreement for interior services. A formal physical agreement specifying site dimensions, material brands, payment schedules, and carpentry timelines must be signed before on-site work begins.
          </p>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">2. 3D Visualization Ownership</h2>
          <p>
            Unless agreed otherwise, all architectural designs, elevations, 3D computer renders, and floor blueprints drafted by Pretty Walls team remain the intellectual property of the studio. Renders and layout files cannot be shared, reproduced, or executed by third-party contractors without our prior written permission.
          </p>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">3. Quotations & Pricing</h2>
          <p>
            Estimates provided on phone or text are based on standard dimensions and general wood/laminate rates in Dhule, Jalgaon, and Shirpur regions. Final pricing is subject to revision following physical site measurement audits, customized modular fittings selection, and selected hardware brands.
          </p>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">4. Vastu Disclaimer</h2>
          <p>
            While we accommodate Vastu layout preferences (directing main doors, bed heads, gas stoves, toilets), our designs are based on spatial ergonomics and aesthetic comfort. We do not provide spiritual or scientific guarantees regarding Vastu results.
          </p>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">5. Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of the State of Maharashtra, India, and any disputes will be subject to the exclusive jurisdiction of the courts of Dhule, Maharashtra.
          </p>
        </div>

        <div className="mt-12 pt-6 border-t border-primary/20 text-center">
          <Link href="/" className="text-primary font-bold text-xs uppercase tracking-wider hover:text-primary-light transition-colors">
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
