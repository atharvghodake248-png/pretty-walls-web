"use client";

import React from "react";
import { siteConfig } from "@/content/site-config";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import ServiceCard from "@/components/ServiceCard";
import PortfolioGrid from "@/components/PortfolioGrid";
import BeforeAfter from "@/components/BeforeAfter";
import Timeline from "@/components/Timeline";
import Testimonials from "@/components/Testimonials";
import InstagramSection from "@/components/InstagramSection";
import Accordion from "@/components/Accordion";
import ContactForm from "@/components/ContactForm";
import { motion } from "framer-motion";
import { Compass, CheckSquare, ShieldCheck, Heart, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Home() {
  const whyChooseUsPoints = [
    "End-to-End Project Execution",
    "3D Visualization Before Work Begins",
    "Modern Design Concepts",
    "Affordable Luxury Interiors",
    "Quality Checked Materials",
    "Timely Delivery Assurance",
    "Personalized Consultation",
    "Local Expertise in Dhule Region"
  ];

  return (
    <div className="relative">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Stats Section */}
      <Stats />

      {/* 3. About Section */}
      <section id="about" className="py-24 bg-bg-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual accent layout */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full h-[450px] md:h-[500px] rounded-sm overflow-hidden border border-primary/20 shadow-lg">
              <motion.div
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80')"
                }}
              />
              {/* Overlay golden border visual accent */}
              <div className="absolute inset-0 bg-secondary/10 hover:bg-transparent transition-colors duration-300" />
            </div>
            
            {/* Overlay trust card */}
            <div className="absolute -bottom-6 -right-6 bg-secondary text-white border border-primary/30 p-6 rounded-sm max-w-xs shadow-2xl hidden sm:block">
              <span className="text-[10px] tracking-widest text-primary font-bold uppercase">Our Philosophy</span>
              <p className="font-serif italic text-sm mt-2 text-white/90">
                "We believe your home should tell the story of who you are, and be a collection of what you love."
              </p>
            </div>
          </div>

          {/* Right Column: Narrative details */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
                About Pretty Walls
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">
                Transforming Houses Into Luxurious Dream Homes
              </h2>
            </div>

            <p className="text-sm sm:text-base text-text-light font-sans leading-relaxed">
              Pretty Walls Interior Designing Studio is a client-focused interior design firm based in Dhule, Maharashtra. We specialize in residential and commercial interior solutions, offering complete design consultation, 3D visualization, space planning, renovation, modular furniture construction, and turnkey project execution.
            </p>

            <p className="text-sm sm:text-base text-text-light font-sans leading-relaxed">
              Our mission is to create interiors that combine beauty, comfort, functionality, and modern aesthetics while staying aligned with client expectations and budgets.
            </p>

            {/* Mission / Vision highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-serif font-bold text-secondary text-base">Our Vision</h4>
                <p className="text-xs text-text-light mt-1 font-sans leading-relaxed">
                  To be Maharashtra's most trusted luxury design firm, famous for transparency and structural elegance.
                </p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-serif font-bold text-secondary text-base">Our Mission</h4>
                <p className="text-xs text-text-light mt-1 font-sans leading-relaxed">
                  Deliver premium aesthetics at reasonable budgets with complete turnkey support, cutting carpenters stress.
                </p>
              </div>
            </div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {[
                { title: "Creative Design", label: "Unique Concepts" },
                { title: "Professional", label: "Expert Planners" },
                { title: "Timely Delivery", label: "Strict Timelines" },
                { title: "Client Sat.", label: "5★ Satisfaction" }
              ].map((card, i) => (
                <div key={i} className="bg-white border border-primary/5 p-4 rounded-sm text-center shadow-sm hover:border-primary/25 transition-colors">
                  <h5 className="font-serif font-bold text-secondary text-xs sm:text-sm">{card.title}</h5>
                  <p className="text-[10px] text-text-light font-sans mt-1">{card.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="py-24 bg-white border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
              Our Expertise
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
              End-to-End Interior Design Solutions
            </h2>
            <p className="text-sm text-text-light font-sans leading-relaxed">
              We provide comprehensive architectural and design solutions in Dhule. Every room is customized with material options and photorealistic drawings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {siteConfig.services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Portfolio Section */}
      <section id="portfolio" className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
              Our Portfolio
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
              Showcase of Luxury Transformations
            </h2>
            <p className="text-sm text-text-light font-sans leading-relaxed">
              Explore our completed residential and commercial projects. Filter by rooms to inspect material details, color configurations, and layout elevations.
            </p>
          </div>

          <PortfolioGrid />
        </div>
      </section>

      {/* 6. Before / After Section */}
      <section className="py-24 bg-white border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Text detail */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
                Renovation Spotlight
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
                Watch the Magic of Redesigning
              </h2>
            </div>
            <p className="text-sm text-text-light font-sans leading-relaxed">
              Drag the interactive slider handle to see how we transformed an empty concrete duplex in Chopda into a fully furnished, warm luxury home.
            </p>
            <div className="space-y-3">
              {[
                "Old partition walls demolished for open kitchen layout",
                "Gypsum board ceiling with integrated warm LED profiles",
                "Walnut veneer console and marble textured TV paneling",
                "High gloss vitrified tiling throughout living zones"
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-2.5 text-xs text-text-light font-sans">
                  <span className="text-primary font-bold">✓</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right: Drag Slider component */}
          <div className="lg:col-span-7 w-full">
            {siteConfig.portfolio.find(p => p.beforeImage) ? (
              <BeforeAfter
                beforeImage={siteConfig.portfolio.find(p => p.beforeImage)!.beforeImage!}
                afterImage={siteConfig.portfolio.find(p => p.beforeImage)!.afterImage!}
              />
            ) : (
              <div className="bg-gray-100 rounded h-[350px] flex items-center justify-center text-text-light">
                Before After Image Config Error
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. Work Process Section */}
      <section id="process" className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
              Our Process
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
              How We Create Beautiful Spaces
            </h2>
            <p className="text-sm text-text-light font-sans leading-relaxed">
              Our professional methodology ensures your interior project progresses smoothly, on budget, and exactly aligned with custom 3D drafts.
            </p>
          </div>

          <Timeline />
        </div>
      </section>

      {/* 8. Trust & Why Choose Us Section */}
      <section className="py-24 bg-white border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: points checklist */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
                Why Clients Trust Pretty Walls
              </h2>
              <p className="text-sm text-text-light font-sans leading-relaxed">
                We handle every detail of material sizing, labor supervision, modular assembly, and paint coats so you do not have to stress over carpenter schedules.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChooseUsPoints.map((point, index) => (
                <div key={index} className="flex items-center gap-3 bg-bg-light p-4 border border-primary/5 rounded-sm hover:border-primary/20 transition-all duration-300">
                  <ShieldCheck className="w-5 h-5 text-primary shrink-0 animate-pulse-gold rounded-full" />
                  <span className="text-xs sm:text-sm text-secondary font-sans font-semibold">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Graphic Promo Banner */}
          <div className="lg:col-span-5 bg-secondary text-white border border-primary/20 p-8 rounded-sm text-center relative overflow-hidden shadow-xl">
            <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 text-primary">
              <Compass className="w-6 h-6" />
            </div>

            <h4 className="text-xl font-serif font-bold text-primary mb-2">Local Region Specialists</h4>
            <p className="text-xs text-white/75 font-sans leading-relaxed mb-6">
              With over 50+ completed interior transformations in Dhule, Shirpur, and Chopda, we understand the local climate, material supply pipelines, and design preferences.
            </p>

            <div className="border-t border-white/10 pt-6 flex justify-around">
              <div>
                <p className="text-2xl font-serif text-white font-bold">100%</p>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Vastu Compliant</p>
              </div>
              <div className="w-[1px] h-10 bg-white/10" />
              <div>
                <p className="text-2xl font-serif text-white font-bold">5 Year</p>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Cabinet Warranty</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials Section */}
      <section id="testimonials" className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
              What Our Clients Say
            </h2>
            <p className="text-sm text-text-light font-sans leading-relaxed">
              Read how we helped families and commercial business owners in Dhule renovate their spaces with luxury designs.
            </p>
          </div>

          <Testimonials />
        </div>
      </section>

      {/* 10. Instagram Showcase Section */}
      <section className="py-24 bg-white border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
              Social Showcase
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
              Follow Our Design Journey
            </h2>
            <p className="text-sm text-text-light font-sans leading-relaxed">
              Follow our Instagram page to view daily updates of modular furniture installations, false ceiling profiles, and fresh blueprints.
            </p>
          </div>

          <InstagramSection />
        </div>
      </section>

      {/* 11. FAQ Section */}
      <section id="faq" className="py-24 bg-bg-light border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
              Got Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-text-light font-sans leading-relaxed">
              Find answers to common questions about interior design costs, execution timelines, materials, and 3D previews in Maharashtra.
            </p>
          </div>

          <Accordion />
        </div>
      </section>

      {/* 12. Contact Section */}
      <section id="contact" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Business info */}
            <div className="lg:col-span-5 flex flex-col space-y-8">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary block mb-2">
                  Contact Studio
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
                  Let’s Design Your Beautiful Space
                </h2>
                <p className="text-sm text-text-light font-sans leading-relaxed">
                  Have a flat, villa, modular kitchen, office, or salon renovation in Dhule? Fill the consultation form or connect directly over phone or WhatsApp.
                </p>
              </div>

              {/* Specific Contact slots */}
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
                    <span key={index} className="text-[10px] bg-bg-light text-secondary border border-primary/10 px-2.5 py-1 rounded-sm font-sans">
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
      </section>
    </div>
  );
}
