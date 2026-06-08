"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Phone, MessageSquare } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/#about" },
    { name: "Services", href: "/#services" },
    { name: "Portfolio", href: "/#portfolio" },
    { name: "Process", href: "/#process" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "FAQ", href: "/#faq" },
    { name: "Contact", href: "/#contact" }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    
    // Check if scroll target is on homepage
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const targetId = href.substring(2);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const offset = 80; // height of navbar
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-secondary/90 backdrop-blur-md border-b border-primary/20 py-4 shadow-lg"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Typographic Logo */}
          <Link href="/" className="flex flex-col group cursor-pointer">
            <span className="text-xl md:text-2xl font-serif tracking-widest text-primary font-bold transition-all duration-300 group-hover:text-primary-light">
              PRETTY WALLS
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.25em] text-white/70 uppercase">
              Interior Designing Studio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || (pathname === "/" && link.href.startsWith("/#") && false); // anchor highlights handled by scroll-spys if needed
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm tracking-wider uppercase font-sans font-medium transition-all duration-300 relative py-1 hover:text-primary ${
                    isActive ? "text-primary" : "text-white"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-primary scale-x-0 origin-right transition-transform duration-300 hover:scale-x-100 hover:origin-left ${
                      isActive ? "scale-x-100" : ""
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Call-to-Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={`tel:${siteConfig.contacts.primaryPhone}`}
              className="flex items-center gap-2 text-white border border-primary/40 px-4 py-2 text-xs uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-primary/15 hover:border-primary"
            >
              <Phone className="w-3.5 h-3.5 text-primary" />
              Call Now
            </a>
            <a
              href={siteConfig.contacts.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-primary text-secondary px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-primary-light gold-glow"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Free Consultation
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-primary transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-45 flex flex-col justify-center items-center lg:hidden"
          >
            <nav className="flex flex-col items-center space-y-6">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-xl tracking-widest uppercase font-serif text-white hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.3 }}
                className="flex flex-col space-y-4 pt-6 w-60"
              >
                <a
                  href={`tel:${siteConfig.contacts.primaryPhone}`}
                  className="flex items-center justify-center gap-2 text-white border border-primary/50 py-3 rounded-sm text-sm uppercase tracking-widest hover:bg-primary/20"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  Call {siteConfig.contacts.primaryPhoneFormatted}
                </a>
                <a
                  href={siteConfig.contacts.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-primary text-secondary py-3 rounded-sm text-sm font-bold uppercase tracking-widest hover:bg-primary-light"
                >
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp Consultation
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
