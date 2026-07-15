"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { socialLinks } from '../lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/businesses', label: 'Businesses' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Make header transparent on top of hero, solid after scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const isHome = pathname === '/';
  const isTransparent = isHome && !scrolled;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
        isTransparent 
          ? 'bg-transparent' 
          : 'bg-[#F8F5F0]/95 backdrop-blur-lg border-b border-[#E5E7EB]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group z-10">
          <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${isTransparent ? 'bg-white/90' : 'bg-[#0A192F]'}`}>
            <span className={`text-[15px] font-serif tracking-[-1.5px] font-semibold ${isTransparent ? 'text-[#0A192F]' : 'text-[#C5A46E]'}`}>SN</span>
          </div>
          <div>
            <div className={`font-semibold text-2xl tracking-[-1.2px] transition-colors ${isTransparent ? 'text-white' : 'text-[#0A192F] group-hover:text-[#C5A46E]'}`}>
              STEPNOVA
            </div>
            <div className={`text-[10px] -mt-1.5 tracking-[2px] transition-colors ${isTransparent ? 'text-white/70' : 'text-[#475569]'}`}>PVT LTD</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link transition-colors ${
                isTransparent 
                  ? 'text-white hover:text-[#C5A46E]' 
                  : 'text-[#0F172A] hover:text-[#C5A46E]'
              } ${isActive(link.href) ? 'active text-[#C5A46E]' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA + Social Icons */}
        <div className="hidden md:flex items-center gap-5">
          {/* Social Icons */}
          <div className="flex items-center gap-3 pr-3 border-r border-white/30">
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
               className={`transition-colors ${isTransparent ? 'text-white/80 hover:text-white' : 'text-[#0A192F] hover:text-[#C5A46E]'}`} aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer"
               className={`transition-colors ${isTransparent ? 'text-white/80 hover:text-white' : 'text-[#0A192F] hover:text-[#C5A46E]'}`} aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer"
               className={`transition-colors ${isTransparent ? 'text-white/80 hover:text-white' : 'text-[#0A192F] hover:text-[#C5A46E]'}`} aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href={socialLinks.x} target="_blank" rel="noopener noreferrer"
               className={`transition-colors ${isTransparent ? 'text-white/80 hover:text-white' : 'text-[#0A192F] hover:text-[#C5A46E]'}`} aria-label="X (Twitter)">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>
            </a>
          </div>

          <Link
            href="/contact"
            className={`${isTransparent ? 'bg-white text-[#0A192F] hover:bg-[#C5A46E] hover:text-white' : 'btn-gold'} px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center transition-all`}
          >
            Enquire Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 transition-colors ${isTransparent ? 'text-white' : 'text-[#0F172A]'}`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-[#F8F5F0] mobile-menu"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-lg font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`transition-colors ${isActive(link.href) ? 'text-[#C5A46E]' : 'text-[#0F172A]'}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-gold px-6 py-3 rounded-full text-base font-semibold text-center mt-2"
              >
                Enquire Now
              </Link>
              <div className="flex items-center gap-5 pt-2 border-t border-[#E5E7EB]">
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#0A192F] hover:text-[#C5A46E]" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-[#0A192F] hover:text-[#C5A46E]" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-[#0A192F] hover:text-[#C5A46E]" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                </a>
                <a href={socialLinks.x} target="_blank" rel="noopener noreferrer" className="text-[#0A192F] hover:text-[#C5A46E]" aria-label="X (Twitter)">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
