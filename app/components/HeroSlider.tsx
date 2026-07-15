"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../lib/utils';

const ctaByCategory: Record<string, string> = {
  Hotels: "Explore the Hotel",
  Education: "Discover the Campus",
  Healthcare: "Learn About the Centre",
};

const slides = projects.map((p) => ({
  image: p.image,
  title: p.title,
  subtitle: p.description,
  location: `${p.location} • ${p.category}`,
  ctaText: ctaByCategory[p.category] || "View Project",
  ctaLink: `/projects/${p.slug}`,
}));

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    setCurrent(index);
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5800);
    return () => clearInterval(timer);
  }, []);

  if (slides.length === 0) return null;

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
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#C5A46E]/10 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-5xl mx-auto px-6 pt-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 rounded-full bg-white/10 backdrop-blur border border-white/30 text-white/90 text-xs tracking-[3px] font-medium">
              {currentSlide.location}
            </div>

            <h1 className="section-heading text-white text-[48px] sm:text-[64px] md:text-[78px] leading-[0.96] tracking-[-2.5px] md:tracking-[-3.4px] font-semibold mb-5">
              {currentSlide.title}
            </h1>

            <p className="text-xl md:text-2xl text-white/90 tracking-[-0.3px] max-w-2xl">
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

      <div className="absolute bottom-12 right-6 md:right-10 z-20 flex items-center gap-3">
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

      <div className="absolute bottom-12 left-6 md:left-10 z-20 text-xs tracking-[3px] text-white/60 font-mono">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </div>
  );
}
