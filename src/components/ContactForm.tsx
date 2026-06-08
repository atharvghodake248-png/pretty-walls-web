"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    location: "",
    budget: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.location) return;

    setLoading(true);
    // Mock API request
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      console.log("Contact form submitted: ", form);
      // Clear form
      setForm({
        name: "",
        phone: "",
        email: "",
        projectType: "",
        location: "",
        budget: "",
        message: ""
      });
      // Clear success notification after 7 seconds
      setTimeout(() => setSuccess(false), 7000);
    }, 1500);
  };

  return (
    <div className="bg-white border border-primary/10 p-8 md:p-10 rounded-sm shadow-sm relative overflow-hidden">
      {/* Accent strip */}
      <div className="absolute top-0 left-0 w-full h-[4px] bg-primary" />

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-green-50 border border-green-200 text-green-800 p-4 rounded flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm">Consultation Scheduled!</h4>
            <p className="text-xs text-green-700 mt-1">
              Thank you for requesting a quotation. Pretty Walls designing team will review your project parameters and contact you within 24 hours.
            </p>
          </div>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-xs uppercase tracking-wider font-bold text-secondary mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              className="w-full bg-bg-light border border-primary/10 text-secondary placeholder-secondary/30 px-4 py-3 text-sm rounded focus:outline-none focus:border-primary transition-colors font-sans"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-bold text-secondary mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. +91 98765 43210"
              className="w-full bg-bg-light border border-primary/10 text-secondary placeholder-secondary/30 px-4 py-3 text-sm rounded focus:outline-none focus:border-primary transition-colors font-sans"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-xs uppercase tracking-wider font-bold text-secondary mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. rahul@example.com"
              className="w-full bg-bg-light border border-primary/10 text-secondary placeholder-secondary/30 px-4 py-3 text-sm rounded focus:outline-none focus:border-primary transition-colors font-sans"
            />
          </div>

          {/* Project Type */}
          <div>
            <label htmlFor="projectType" className="block text-xs uppercase tracking-wider font-bold text-secondary mb-2">
              Project Type
            </label>
            <select
              id="projectType"
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
              className="w-full bg-bg-light border border-primary/10 text-secondary/70 px-4 py-3 text-sm rounded focus:outline-none focus:border-primary transition-colors font-sans"
            >
              <option value="">Select Project Category</option>
              <option value="Residential Home">Residential Home (Bungalow/Flat)</option>
              <option value="Commercial Office">Commercial Office / Workspace</option>
              <option value="Salon & Beauty Parlour">Salon & Beauty Parlour</option>
              <option value="False Ceiling & POP">False Ceiling & POP Lighting</option>
              <option value="Renovation & Remodeling">Renovation & Remodeling</option>
              <option value="Turnkey Interior Project">Complete Turnkey Execution</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-xs uppercase tracking-wider font-bold text-secondary mb-2">
              Project Location *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              required
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Dhule, Shirpur, Jalgaon"
              className="w-full bg-bg-light border border-primary/10 text-secondary placeholder-secondary/30 px-4 py-3 text-sm rounded focus:outline-none focus:border-primary transition-colors font-sans"
            />
          </div>

          {/* Budget */}
          <div>
            <label htmlFor="budget" className="block text-xs uppercase tracking-wider font-bold text-secondary mb-2">
              Estimated Budget
            </label>
            <select
              id="budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              className="w-full bg-bg-light border border-primary/10 text-secondary/70 px-4 py-3 text-sm rounded focus:outline-none focus:border-primary transition-colors font-sans"
            >
              <option value="">Select Budget Range</option>
              <option value="Under 2 Lakhs">Under ₹2 Lakhs</option>
              <option value="2-5 Lakhs">₹2 Lakhs - ₹5 Lakhs</option>
              <option value="5-10 Lakhs">₹5 Lakhs - ₹10 Lakhs</option>
              <option value="10-20 Lakhs">₹10 Lakhs - ₹20 Lakhs</option>
              <option value="20+ Lakhs">₹20 Lakhs +</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-xs uppercase tracking-wider font-bold text-secondary mb-2">
            Tell us about your requirements
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Describe the rooms, design themes, materials, or timelines you are planning..."
            className="w-full bg-bg-light border border-primary/10 text-secondary placeholder-secondary/30 px-4 py-3 text-sm rounded focus:outline-none focus:border-primary transition-colors resize-none font-sans"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-secondary hover:bg-secondary-light text-white font-bold py-4 text-xs uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center justify-center gap-2 relative ${
            loading ? "opacity-75 cursor-not-allowed" : ""
          }`}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Submitting Details...
            </span>
          ) : (
            <>
              <Send className="w-4 h-4 text-primary" />
              Book Consult & Request Quote
            </>
          )}
        </button>
      </form>
    </div>
  );
}
