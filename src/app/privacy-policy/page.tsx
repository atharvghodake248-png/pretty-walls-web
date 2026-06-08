"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";

export default function PrivacyPolicy() {
  return (
    <div className="pt-24 min-h-screen bg-bg-light">
      <div className="max-w-4xl mx-auto px-6 py-20 text-secondary">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-secondary mb-2">Privacy Policy</h1>
        <p className="text-xs text-text-light font-sans mb-8">Last updated: June 8, 2026</p>

        <div className="space-y-6 text-sm text-text-light font-sans leading-relaxed">
          <p>
            At <strong>{siteConfig.companyName}</strong>, we respect your privacy and are committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit our website and our practices for collecting, using, maintaining, protecting, and disclosing that information.
          </p>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">1. Information We Collect</h2>
          <p>
            We collect personal information that you choose to provide to us, including:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Contact details:</strong> Name, phone numbers, email address, and physical location coordinates.</li>
            <li><strong>Project details:</strong> Type of space (flat, office, salon), estimated budgets, and message descriptions.</li>
          </ul>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">2. How We Use Your Information</h2>
          <p>
            We use the captured information to:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Contact you regarding your interior design inquiry or quotation request.</li>
            <li>Schedule site measurement visits or virtual 3D rendering presentations.</li>
            <li>Send style guides, modular kitchen offers, or newsletters (if you opted in).</li>
          </ul>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">3. Data Security & Storage</h2>
          <p>
            We implement appropriate security measures to safeguard your phone numbers and names against unauthorized access. We do not sell or rent your personal details to third-party marketing companies.
          </p>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">4. WhatsApp & External Links</h2>
          <p>
            Our website incorporates links to WhatsApp (via `wa.me` API). Clicking those links transfers you to WhatsApp’s interface, which is governed by their respective privacy terms.
          </p>

          <h2 className="text-xl font-serif font-bold text-secondary pt-4">5. Contact Us</h2>
          <p>
            If you have questions regarding this privacy policy, please contact our Dhule office at:
            <br />
            <strong>Email:</strong> {siteConfig.contacts.email}
            <br />
            <strong>Phone:</strong> {siteConfig.contacts.primaryPhoneFormatted}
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
