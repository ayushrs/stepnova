'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import clsx from 'clsx';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down more than 300px
      if (typeof window !== 'undefined') {
        if (window.scrollY > 300) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    // Initial check in case page starts scrolled down
    toggleVisibility();

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <button
      onClick={scrollToTop}
      className={clsx(
        "fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#0A192F] text-[#C5A46E] flex items-center justify-center shadow-lg transition-all duration-300 border border-[#C5A46E]/30 hover:border-[#C5A46E] hover:scale-105 active:scale-95 cursor-pointer back-to-top",
        isVisible ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-6 invisible pointer-events-none"
      )}
      id="backToTop"
      type="button"
      aria-label="Back to top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
