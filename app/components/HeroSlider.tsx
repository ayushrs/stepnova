"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  location: string;
  ctaText: string;
  ctaLink: string;
}

const slides: Slide[] = [
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2000&q=85",
    title: "Stepnova Heritage Palaces",
    subtitle: "Rajasthan’s finest 5-star heritage hotel experiencess",
    location: "Jaipur",
    ctaText: "Explore the Hotel",
    ctaLink: "/projects/stepnova-heritage-palace"
  },
  {
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=2000&q=85",
    title: "Stepnova Global Academy",
    subtitle: "World-class education for the leaders of tomorrow",
    location: "Jaipur",
    ctaText: "Discover the Academy",
    ctaLink: "/projects/stepnova-global-academy"
  },
  {
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=2000&q=85",
    title: "Stepnova Multi-Specialty Hospital",
    subtitle: "Advanced healthcare with compassion and excellence",
    location: "Jaipur",
    ctaText: "Learn About Our Hospitals",
    ctaLink: "/projects/stepnova-multi-specialty-hospital"
  },
  {
    image: "https://images.unsplash.com/photo-1542314831-068cd1db6cf9?w=2000&q=85",
    title: "Aravalli Grand Hotel",
    subtitle: "Premium hospitality in the heart of Bhilwara",
    location: "Bhilwara",
    ctaText: "View the Hotel",
    ctaLink: "/projects/aravalli-grand-hotel"
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const next = () => {
    const newIndex = (current + 1) % slides.length;
    setDirection(1);
    setCurrent(newIndex);
  };

  const prev = () => {
    const newIndex = (current - 1 + slides.length) % slides.length;
    setDirection(-1);
    setCurrent(newIndex);
  };

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 5800);
    return () => clearInterval(timer);
  }, [current]);

  const currentSlide = slides[current];

  return (
    <div className="relative h-[100dvh] min-h-[620px] w-full overflow-hidden bg-[#0A192F]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/70" />
          {/* Subtle gold accent gradient from bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#C5A46E]/10 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-5xl mx-auto px-6 pt-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 rounded-full bg-white/10 backdrop-blur border border-white/30 text-white/90 text-xs tracking-[3px] font-medium">
              {currentSlide.location}
            </div>

            <h1 className="section-heading text-white text-[64px] md:text-[78px] leading-[0.96] tracking-[-3.4px] font-semibold mb-5">
              {currentSlide.title}
            </h1>

            <p className="text-2xl md:text-3xl text-white/90 tracking-[-0.5px] max-w-2xl">
              {currentSlide.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link 
                href={currentSlide.ctaLink} 
                className="group inline-flex items-center gap-3 bg-white text-[#0A192F] hover:bg-[#C5A46E] hover:text-white transition-all px-9 py-4 rounded-full font-semibold text-base"
              >
                {currentSlide.ctaText} 
                <ArrowRight className="group-hover:translate-x-0.5 transition" size={19} />
              </Link>

              <Link 
                href="/projects" 
                className="inline-flex items-center gap-2 border border-white/70 hover:bg-white/10 text-white px-8 py-4 rounded-full text-sm font-medium tracking-wider transition"
              >
                VIEW ALL PROJECTS
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-12 right-6 md:right-10 z-20 flex items-center gap-3">
        {/* Dots */}
        <div className="hidden sm:flex items-center gap-2 mr-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-[3px] rounded-full transition-all duration-300 ${current === index ? 'bg-[#C5A46E] w-8' : 'bg-white/40 hover:bg-white/70 w-4'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Arrows */}
        <button 
          onClick={prev}
          className="p-3 rounded-full border border-white/40 text-white hover:bg-white/10 hover:border-white/60 transition backdrop-blur"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={next}
          className="p-3 rounded-full border border-white/40 text-white hover:bg-white/10 hover:border-white/60 transition backdrop-blur"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Slide number */}
      <div className="absolute bottom-12 left-6 md:left-10 z-20 text-xs tracking-[3px] text-white/60 font-mono">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </div>
  );
}
